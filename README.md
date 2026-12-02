# Portfólio de Matheus Pereira

<div align="center">

[![Site no ar](https://img.shields.io/badge/🌐_Site_no_ar-Acessar-dc143c?style=for-the-badge&logo=github)](https://matheuspereira64.github.io/Portfolio/)
[![React](https://img.shields.io/badge/⚛️_React-18-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/⚡_Vite-5-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)

**[matheuspereira64.github.io/Portfolio](https://matheuspereira64.github.io/Portfolio/)**

</div>

Portfólio pessoal em React, com projetos, experiência, formação e contato em português, inglês e espanhol, nos temas claro e escuro.

## 🖼️ Prévias

### Início

Nome, títulos que se alternam no "Eu sou …", janela de código com abas e os botões Ver projetos e Falar comigo.

![Tela inicial em vermelho com o nome Matheus Pereira, o texto Eu sou Dev Front-end, a janela de código matheus.js e os botões Ver projetos e Falar comigo](readme-assets/inicio.webp)

### Sobre mim

![Seção Sobre mim com o título Transformo ideias complexas em soluções digitais inteligentes, escaláveis e de alto impacto, o resumo profissional e a foto animada](readme-assets/sobre.webp)

### Projetos

Carrossel com contador e setas. Cada cartão abre um modal com detalhes, botão para o GitHub e, nos projetos com deploy, botão para ver o projeto.

![Seção Meus Projetos no tema escuro, com o carrossel de cartões](readme-assets/projetos.webp)

<details>
<summary>Ver no tema claro</summary>

![Seção Meus Projetos no tema claro](readme-assets/projetos-claro.webp)

</details>

### Experiência

![Linha do tempo de experiência, com a Diga Inova, o trabalho atual, no topo e os ícones das tecnologias](readme-assets/experiencia.webp)

### Formação

![Formação Acadêmica com os cartões da FAMETRO e do ICBEU](readme-assets/formacao.webp)

### Certificados e registros

Registros de software no INPI e cursos no mesmo formato de cartão. Certificados em imagem abrem num visualizador com botão de fechar.

![Seção Certificados e registros com os três registros de software no INPI](readme-assets/certificados.webp)

<details>
<summary>Ver certificado aberto</summary>

![Visualizador mostrando o certificado de Segurança em Computação em Nuvem, com o botão de fechar no canto](readme-assets/certificado-aberto.webp)

</details>

### Contato

![Seção de contato com canais diretos, currículo em português e inglês, formulário e o rodapé](readme-assets/contato.webp)

### Chatbot

![Chatbot aberto respondendo sobre o projeto Cunoku, com links e sugestões](readme-assets/chatbot.webp)

### No celular

<p>
  <img src="readme-assets/celular-inicio.webp" alt="Tela inicial no celular" width="200">
  <img src="readme-assets/celular-sobre.webp" alt="Sobre mim no celular" width="200">
  <img src="readme-assets/celular-projetos.webp" alt="Carrossel de projetos no celular" width="200">
  <img src="readme-assets/celular-experiencia.webp" alt="Experiência no celular" width="200">
</p>

> As prévias são geradas com `npm run readme:previews`. Nos cartões de projeto, as imagens com o selo "Ilustração" são mocks, não telas reais.

## ✨ Funcionalidades

- **3 idiomas:** português, inglês e espanhol, com seletor acessível por teclado
- **Tema claro e escuro:** segue o sistema e guarda a escolha
- **Projetos:** carrossel com links para GitHub, deploy e estudos de caso
- **Chatbot:** respostas instantâneas sobre projetos, tecnologias, experiência e contato, com IA opcional via proxy
- **Contato:** formulário com validação, enviado por EmailJS ou pelo app de email do visitante
- **Currículo:** download em português e inglês
- **Acessibilidade:** navegação por teclado, foco gerenciado e respeito a `prefers-reduced-motion`
- **Responsivo:** do celular ao desktop

## 📱 Seções

1. **Início:** abertura animada `<MP/>`, "Eu sou …" com títulos que se alternam, janela de código e botões Ver projetos e Falar comigo
2. **Sobre mim:** resumo profissional, números (registros no INPI, projetos, anos de experiência, repositórios), foto animada e tecnologias
3. **Projetos:** carrossel com os projetos em destaque e modal de detalhes
4. **Experiência:** linha do tempo profissional
5. **Formação:** graduação e idiomas
6. **Certificados e registros:** registros de software no INPI e cursos, com visualizador de certificados
7. **Serviços:** o que posso construir ou melhorar
8. **Blog:** publicações do LinkedIn, quando houver posts cadastrados
9. **Contato:** canais diretos, currículo e formulário

## 🛠️ Tecnologias

- **React 18** e **Vite 5**
- **CSS** próprio, sem framework
- **react-intersection-observer:** entrada das seções ao rolar
- **EmailJS:** envio do formulário de contato
- **Font Awesome:** ícones
- **Playwright** (só em desenvolvimento): geração de imagens e prévias

## 📦 Instalação

Requer Node.js 20 (a versão usada nos workflows do repositório).

```bash
git clone https://github.com/MatheusPereira64/Portfolio.git
cd Portfolio
npm install
npm run dev
```

O site abre em **`http://localhost:5173/Portfolio/`**.

### Variáveis de ambiente (opcionais)

Copie `.env.example` para `.env` na raiz do repositório.

**Formulário de contato:** crie no [EmailJS](https://www.emailjs.com/) um Service e um Template com os campos `from_name`, `from_email`, `reply_to`, `subject` e `message`. Depois preencha:

```env
VITE_EMAILJS_SERVICE_ID=...
VITE_EMAILJS_TEMPLATE_ID=...
VITE_EMAILJS_PUBLIC_KEY=...
```

Sem EmailJS, o formulário abre o app de email do visitante com a mensagem pronta.

**Chatbot com IA:** funciona só via proxy. Defina `VITE_GEMINI_PROXY_URL` e mantenha a chave no servidor, como em `api/gemini-proxy.example.mjs`. Veja [CHATBOT_SETUP.md](CHATBOT_SETUP.md). Sem proxy, o chatbot usa apenas as respostas instantâneas.

### Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção em `docs/` (fora do Git) |
| `npm run preview` | Serve o build localmente |
| `npm run og:install` | Baixa o Chromium do Playwright (uma vez) |
| `npm run og:image` | Regenera a imagem de prévia do link |
| `npm run projects:images` | Regenera as imagens dos cartões de projeto |
| `npm run readme:previews` | Regenera as prévias deste README |
| `npm run test:e2e` | Builda e roda o teste rápido no navegador (página, idiomas, modais, formulário, chatbot) |

## 📁 Estrutura

```
Portfolio/
├── src/
│   ├── components/
│   ├── constants/
│   ├── context/          ← idioma e tema
│   ├── data/             ← projetos, certificações e base do chatbot
│   └── utils/
├── public/               ← imagens, currículos e certificados
├── readme-assets/        ← prévias deste README
├── scripts/              ← geração de imagens
├── api/                  ← exemplo de proxy do chatbot
├── .github/workflows/
└── vite.config.js
```

## 🚀 Deploy

O site tem um único caminho de publicação: a cada push na `main`, o workflow `.github/workflows/deploy-pages.yml` faz o build e publica no GitHub Pages. Pushes que alteram apenas arquivos `.md` não disparam o deploy.

A `development` serve para testar: o push nela roda o build de verificação (`ci.yml`), mas não publica o site.

O GitHub precisa estar em **Settings → Pages → Source: GitHub Actions**. Veja [DEPLOY.md](DEPLOY.md).

> Não abra o `index.html` direto no navegador ou com Live Server: o JSX precisa do Vite. Use `npm run dev` ou `npm run preview`.

## 📧 Contato

- **Email:** matheuspereira6464@gmail.com
- **LinkedIn:** [Matheus Pereira](https://www.linkedin.com/in/matheus-pereira64/)
- **Telefone:** +55 (92) 99213-8870

## 📄 Licença

O código deste projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).

A licença não cobre minha foto, meus currículos e certificados, nem as imagens de projetos. As fontes em `src/assets/fonts` seguem a licença OFL.

---

**Desenvolvido por Matheus Pereira de Souza**
