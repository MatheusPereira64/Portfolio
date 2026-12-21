import addressCard from '@fortawesome/fontawesome-free/svgs/solid/address-card.svg?raw'
import arrowUpRight from '@fortawesome/fontawesome-free/svgs/solid/arrow-up-right-from-square.svg?raw'
import briefcase from '@fortawesome/fontawesome-free/svgs/solid/briefcase.svg?raw'
import envelope from '@fortawesome/fontawesome-free/svgs/solid/envelope.svg?raw'
import fileArrowDown from '@fortawesome/fontawesome-free/svgs/solid/file-arrow-down.svg?raw'
import fileLines from '@fortawesome/fontawesome-free/svgs/solid/file-lines.svg?raw'
import folderOpen from '@fortawesome/fontawesome-free/svgs/solid/folder-open.svg?raw'
import graduationCap from '@fortawesome/fontawesome-free/svgs/solid/graduation-cap.svg?raw'
import layerGroup from '@fortawesome/fontawesome-free/svgs/solid/layer-group.svg?raw'
import paperPlane from '@fortawesome/fontawesome-free/svgs/solid/paper-plane.svg?raw'
import penToSquare from '@fortawesome/fontawesome-free/svgs/solid/pen-to-square.svg?raw'
import phone from '@fortawesome/fontawesome-free/svgs/solid/phone.svg?raw'
import screwdriverWrench from '@fortawesome/fontawesome-free/svgs/solid/screwdriver-wrench.svg?raw'
import user from '@fortawesome/fontawesome-free/svgs/solid/user.svg?raw'
import github from '@fortawesome/fontawesome-free/svgs/brands/github.svg?raw'
import linkedin from '@fortawesome/fontawesome-free/svgs/brands/linkedin.svg?raw'
import whatsapp from '@fortawesome/fontawesome-free/svgs/brands/whatsapp.svg?raw'

/**
 * Ícones dos botões do chatbot (no lugar dos emojis).
 * Ficam neste arquivo, e não no Icon do site, para só serem baixados junto com o chatbot.
 */
const ICONS = {
  about: user,
  contact: addressCard,
  cv: fileArrowDown,
  details: fileLines,
  education: graduationCap,
  email: envelope,
  experience: briefcase,
  external: arrowUpRight,
  github,
  linkedin,
  phone,
  projects: folderOpen,
  send: paperPlane,
  services: screwdriverWrench,
  skills: layerGroup,
  whatsapp,
  write: penToSquare,
}

const ChatLinkIcon = ({ name }) => {
  const svg = ICONS[name]
  if (!svg) return null
  return <span className="message-link-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />
}

export default ChatLinkIcon
