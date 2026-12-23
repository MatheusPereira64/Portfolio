/**
 * Teste rápido do site já buildado (pasta docs/), servido pelo `vite preview`.
 * Roda com: npm run test:e2e   (faz o build antes)
 * No CI, o Chromium do Playwright é instalado antes deste passo.
 */
import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chromium } from 'playwright'
import { preview } from 'vite'
import { TYPED_ROLES } from '../src/constants/typedRoles.js'
import { CERTIFICATIONS } from '../src/data/certifications.js'
import { PROJECTS } from '../src/data/projects.js'
import { classifyLink } from '../src/utils/analytics.js'

/** SMOKE_PORT permite rodar partes dos testes em paralelo (--test-name-pattern). */
const PORT = Number(process.env.SMOKE_PORT) || 4179
const ROOT = `http://localhost:${PORT}/Portfolio/`

const CASE_STUDIES = PROJECTS.filter((project) => project.slug)

let server
let browser

before(async () => {
  server = await preview({ preview: { port: PORT, strictPort: true }, logLevel: 'silent' })
  browser = await chromium.launch()
})

after(async () => {
  await browser?.close()
  await new Promise((resolve) => server?.httpServer.close(resolve))
})

/** Repete a leitura até a condição valer (o React atualiza depois do clique; o CI é mais lento). */
async function eventually(read, check, label, timeout = 8000) {
  const start = Date.now()
  let value
  while (Date.now() - start < timeout) {
    value = await read()
    if (check(value)) return value
    await new Promise((resolve) => setTimeout(resolve, 100))
  }
  assert.fail(`${label}: último valor ${JSON.stringify(value)}`)
}

const heroButton = (page) => page.locator('.hero-actions a').first().innerText()

/** Página nova, sem animações, com erros de console coletados. */
async function openPage(url = ROOT, locale = 'pt-BR', reducedMotion = 'reduce') {
  const context = await browser.newContext({ locale, reducedMotion, viewport: { width: 1280, height: 800 } })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.goto(url, { waitUntil: 'networkidle' })
  return { page, errors, close: () => context.close() }
}

test('a página abre em português, sem erros no console', async () => {
  const { page, errors, close } = await openPage()
  assert.equal(await page.locator('h1').first().isVisible(), true)
  await eventually(() => heroButton(page), (text) => text === 'Ver projetos', 'botão do início')
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'pt-BR')
  assert.deepEqual(errors, [], `erros no console: ${errors.join(' | ')}`)
  await close()
})

test('/en/ abre o site em inglês e volta para a raiz', async () => {
  const { page, close } = await openPage(`${ROOT}en/`)
  await eventually(() => new URL(page.url()).pathname, (path) => path === '/Portfolio/', 'endereço')
  await eventually(() => heroButton(page), (text) => text === 'View projects', 'botão em inglês')
  await eventually(() => page.title(), (title) => /Full Stack Software Engineer/.test(title), 'título em inglês')
  await close()
})

test('as páginas de idioma têm prévia de link própria', () => {
  const es = readFileSync('docs/es/index.html', 'utf8')
  assert.match(es, /<html lang="es">/)
  assert.match(es, /<meta property="og:locale" content="es_ES" \/>/)
  assert.match(es, /<link rel="canonical" href="https:\/\/matheuspereira64\.github\.io\/Portfolio\/es\/" \/>/)
  const sitemap = readFileSync('docs/sitemap.xml', 'utf8')
  assert.equal(sitemap.match(/<loc>/g).length, 3 + CASE_STUDIES.length)
})

test('cada estudo de caso tem página própria e abre pelo link direto', async () => {
  for (const { slug } of CASE_STUDIES) {
    const html = readFileSync(`docs/projetos/${slug}/index.html`, 'utf8')
    assert.ok(html.includes(`<link rel="canonical" href="https://matheuspereira64.github.io/Portfolio/projetos/${slug}/" />`), slug)
  }
  const { page, errors, close } = await openPage(`${ROOT}projetos/${CASE_STUDIES[0].slug}/`)
  assert.equal(await page.locator('h1').first().innerText(), CASE_STUDIES[0].title.pt)
  assert.deepEqual(errors, [])
  await close()
})

test('cada projeto do ITEGAM abre o certificado do próprio software', () => {
  const fileOf = (id) => CERTIFICATIONS.find((cert) => cert.id === id).file
  const certificateOf = (slug) => PROJECTS.find((project) => project.slug === slug).certificate
  assert.equal(certificateOf('parametrizacao-de-maquinas-com-ia'), 'certificado-crpc-inpi-03.pdf')
  assert.equal(certificateOf('monitoramento-de-producao'), 'certificado-crpc-inpi-02.pdf')
  assert.equal(fileOf('crpc-2'), certificateOf('parametrizacao-de-maquinas-com-ia'))
  assert.equal(fileOf('crpc-3'), certificateOf('monitoramento-de-producao'))
})

test('trocar o idioma muda textos e título da aba', async () => {
  const { page, close } = await openPage()
  await page.locator('.nav-circle-lang').click()
  await page.locator('.language-option', { hasText: 'Español' }).click()
  await eventually(() => heroButton(page), (text) => text === 'Ver proyectos', 'botão em espanhol')
  await eventually(() => page.title(), (title) => /Ingeniero de Software/.test(title), 'título em espanhol')
  await eventually(() => page.evaluate(() => document.documentElement.lang), (lang) => lang === 'es', 'lang')
  await close()
})

test('modal de projeto abre e fecha com Esc, devolvendo o foco', async () => {
  const { page, close } = await openPage()
  const opener = page.locator('.project-card-open').first()
  await opener.scrollIntoViewIfNeeded()
  await opener.click()
  await page.locator('dialog.project-modal[open]').waitFor()
  await page.keyboard.press('Escape')
  await page.locator('dialog.project-modal').waitFor({ state: 'detached' })
  await eventually(() => opener.evaluate((element) => element === document.activeElement), Boolean, 'foco de volta')
  await close()
})

test('visualizador de certificado abre e fecha pelo X', async () => {
  const { page, close } = await openPage()
  const opener = page.locator('#certifications button.cert-card-action').first()
  await opener.scrollIntoViewIfNeeded()
  await opener.click()
  const viewer = page.locator('dialog.cert-viewer[open]')
  await viewer.waitFor()
  await eventually(() => viewer.locator('img').evaluate((img) => img.naturalWidth), (width) => width > 0, 'imagem do certificado')
  await page.locator('.cert-viewer-close').click()
  await viewer.waitFor({ state: 'detached' })
  await close()
})

test('Serviços troca a demonstração e o projeto, também pelo teclado', async () => {
  const { page, errors, close } = await openPage()
  const tabs = page.locator('.services-tab')
  const proof = page.locator('.service-proof strong')
  const titles = new Set([await proof.innerText()])
  await tabs.first().focus()
  for (let index = 1; index < await tabs.count(); index += 1) {
    await page.keyboard.press('ArrowDown')
    assert.equal(await tabs.nth(index).getAttribute('aria-selected'), 'true')
    assert.ok(await page.locator('.service-link').getAttribute('href'))
    titles.add(await proof.innerText())
  }
  assert.equal(titles.size, await tabs.count(), 'cada serviço mostra um projeto diferente')
  assert.deepEqual(errors, [])
  await close()
})

test('Reconhecimentos mostram cinco registros distintos e os artigos com DOI', async () => {
  const { page, errors, close } = await openPage()
  const files = await page.locator('#inpi-registrations a.cert-card-action').evaluateAll((links) => links.map((link) => link.href))
  assert.equal(new Set(files).size, 5)
  for (const file of files) assert.equal((await page.request.get(file)).status(), 200, file)
  const articles = await page.locator('.is-articles a').evaluateAll((links) => links.map((link) => link.href))
  assert.equal(new Set(articles).size, 3)
  assert.ok(articles.every((href) => href.startsWith('https://doi.org/10.5935/jetia.')))
  assert.deepEqual(errors, [])
  await close()
})

test('formulário vazio não envia e marca os campos', async () => {
  const { page, close } = await openPage()
  const submit = page.locator('.contact-form button[type="submit"]')
  await submit.scrollIntoViewIfNeeded()
  await submit.click()
  await eventually(() => page.locator('.contact-form [aria-invalid="true"]').count(), (count) => count >= 1, 'campos marcados')
  await close()
})

test('o chatbot só é baixado quando aberto', async () => {
  const { page, close } = await openPage()
  const chatChunk = (url) => /\/assets\/Chatbot-[^/]+\.js$/.test(url)
  const loaded = await page.evaluate(() => performance.getEntriesByType('resource').map((entry) => entry.name))
  assert.equal(loaded.some(chatChunk), false)
  const request = page.waitForRequest((req) => chatChunk(req.url()))
  await page.locator('.chatbot-toggle').click()
  await request
  await page.locator('#chatbot-panel').waitFor()
  await page.keyboard.press('Escape')
  await page.locator('#chatbot-panel').waitFor({ state: 'detached' })
  await close()
})

test('analytics reconhece currículo e canais de contato', () => {
  assert.deepEqual(classifyLink('/Portfolio/curriculo/CV%20-%20Matheus%20Pereira%20-%20December%202026%20-%20English.pdf'), {
    event: 'Download CV',
    props: { idioma: 'en' },
  })
  assert.equal(classifyLink('https://wa.me/5592992138870').props.canal, 'whatsapp')
  assert.equal(classifyLink('https://www.linkedin.com/in/matheus-pereira64/').props.canal, 'linkedin')
  assert.equal(classifyLink('mailto:alguem@example.com').props.canal, 'email')
  assert.equal(classifyLink('#about'), null)
})

test('Experiência e Formação se montam ao aparecer e terminam sem nada escondido', async () => {
  const { page, errors, close } = await openPage(ROOT, 'pt-BR', 'no-preference')
  for (const section of ['#experience', '#education']) {
    const stage = page.locator(`${section} .build-stage`)
    assert.equal(await stage.evaluate((node) => node.classList.contains('is-armed')), true, section)
    for (const group of await page.locator(`${section} [data-build-group]`).all()) {
      await group.scrollIntoViewIfNeeded()
      await eventually(() => group.getAttribute('data-build-group-state'), (state) => state === 'done', `bloco montado em ${section}`, 15000)
    }
    // A última peça ainda pode estar terminando a entrada (0,3 s).
    const countHidden = () =>
      page.locator(`${section} [data-build], ${section} [data-build] > li`).evaluateAll((nodes) =>
        nodes.filter((node) => Number(getComputedStyle(node).opacity) < 0.99 || node.dataset.buildState === 'wire').length
      )
    await eventually(countHidden, (count) => count === 0, `peças escondidas em ${section}`)
  }
  assert.deepEqual(errors, [])
  await close()
})

test('os títulos do início passam uma vez e param no cargo principal', async () => {
  const { page, close } = await openPage(ROOT, 'pt-BR', 'no-preference')
  // Temporizadores 20 vezes mais rápidos: a passada completa leva uns 35 s em tempo real.
  await page.addInitScript(() => {
    const real = window.setTimeout.bind(window)
    window.setTimeout = (fn, ms = 0, ...args) => real(fn, ms / 20, ...args)
    window.rolesSeen = []
    new MutationObserver(() => {
      const text = document.querySelector('.hero-roles-word')?.textContent
      if (text && window.rolesSeen.at(-1) !== text) window.rolesSeen.push(text)
    }).observe(document, { subtree: true, childList: true, characterData: true })
  })
  await page.reload()
  await page.locator('.hero-roles-caret.is-done').waitFor({ state: 'attached', timeout: 20000 })
  const seen = await page.evaluate(() => window.rolesSeen)
  for (const role of TYPED_ROLES.pt) assert.ok(seen.includes(role), role)
  assert.equal(seen.at(-1), TYPED_ROLES.pt[0])
  await page.waitForTimeout(500)
  assert.equal(await page.evaluate(() => window.rolesSeen.length), seen.length, 'continuou digitando')
  await close()
})

test('o botão de pausar para as animações, guarda a escolha e some com movimento reduzido', async () => {
  const { page, close } = await openPage(ROOT, 'pt-BR', 'no-preference')
  const running = () => page.evaluate(() =>
    document.getAnimations().filter((a) => a.playState === 'running' && a.effect.getTiming().iterations === Infinity).length)
  const toggle = page.locator('.motion-toggle')
  await eventually(running, (count) => count > 0, 'animações rodando')
  await toggle.click()
  await eventually(running, (count) => count === 0, 'animações paradas')
  const word = await page.locator('.hero-roles-word').textContent()
  assert.ok(TYPED_ROLES.pt.includes(word), word)
  await page.waitForTimeout(700)
  assert.equal(await page.locator('.hero-roles-word').textContent(), word)
  // As seções que se montam ao aparecer já ficam prontas, agora e na próxima visita.
  const armed = page.locator('.build-stage.is-armed')
  await eventually(() => armed.count(), (count) => count === 0, 'seções prontas')
  await page.reload()
  assert.equal(await toggle.getAttribute('aria-label'), 'Retomar animações')
  assert.equal(await armed.count(), 0)
  await toggle.click()
  await eventually(running, (count) => count > 0, 'animações retomadas')
  await close()

  const reduced = await openPage()
  assert.equal(await reduced.page.locator('.motion-toggle').count(), 0)
  await reduced.close()
})

test('com movimento reduzido a lista de títulos aparece inteira', async () => {
  const { page, close } = await openPage()
  assert.equal(await page.locator('.hero-roles').innerText(), `Eu sou ${TYPED_ROLES.pt.join(', ')}`)
  await close()
})

test('com movimento reduzido Experiência e Formação aparecem prontas, sem cursores', async () => {
  const { page, close } = await openPage()
  for (const stage of await page.locator('.build-stage').all()) {
    assert.equal(await stage.evaluate((node) => node.classList.contains('is-armed')), false)
  }
  assert.equal(await page.locator('.build-cursor').count(), 0)
  await close()
})
