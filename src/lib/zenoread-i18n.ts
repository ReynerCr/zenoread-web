import i18next from "i18next";
import { initReactI18next } from "react-i18next";

const en = {
  demo: "Demo",
  features: "Features",
  download: "Downloads",
  navLabel: "Main navigation",
  web: "Try Web App",
  eyebrow: "FEWER DISTRACTIONS. MORE READING.",
  headline: "Read faster,",
  headlineRest: "eliminating unnecessary eye movements.",
  subtitle:
    "One word at a time. All your attention in one place. Discover a new way to read, with your files always on your device.",
  try: "Try on the Web",
  github: "View on GitHub",
  local: "Local-first",
  open: "Open source",
  free: "Free, no sign-up",
  demoLabel: "01 / FIND YOUR RHYTHM",
  demoTitle: "Less movement. More focus.",
  demoSubtitle: "Let the words come to you.",
  fixed: "Fixed demo at 200 WPM",
  words: "words",
  play: "Play",
  pause: "Pause",
  restart: "Restart",
  complete: "Reading complete",
  ready: "Ready to read",
  reading: "Reading",
  paused: "Paused",
  sample:
    "ZenoRead presents text block by block in a fixed area, allowing you to read faster without visual fatigue.",
  focal: "One fixed point. One word at a time.",
  featureLabel: "02 / BUILT FOR READING",
  featureTitle: "Everything you need.",
  featureTitleRest: "Nothing to distract you.",
  featureSubtitle:
    "A lightweight reader that respects your attention, your pace, and your privacy.",
  featureList: {
    rsvp: {
      name: "RSVP reading",
      text: "Words in one fixed point, at your pace. Adjust the words per minute and find your own rhythm.",
    },
    progress: {
      name: "Your progress, saved",
      text: "Pick up exactly where you left off. Your reading position is automatically saved for every document.",
    },
    files: {
      name: "Your files, without limits",
      text: "Open your .txt and .pdf files. Processed locally, without uploading documents to a server.",
    },
    privacy: {
      name: "Privacy by design",
      text: "Your documents and history stay on your device. No accounts, no tracking, no middlemen.",
    },
  },
  downloadLabel: "03 / READ YOUR WAY",
  downloadTitle: "Your next read starts here.",
  downloadSubtitle: "Open ZenoRead in your browser, or make it your own from the source code.",
  browser: "Available in your browser",
  platformNote:
    "Compiled installers are not currently distributed. You can compile the code or run it directly from the repository.",
  source: "Explore the source code",
  project: "a project by",
  made: "Made for reading. Built for you.",
  theme: "Change theme",
  light: "Light",
  dark: "Dark",
  menu: "Open menu",
  top: "Back to top",
  close: "Close",
};

const es: typeof en = {
  demo: "Demo",
  features: "Características",
  download: "Descargas",
  navLabel: "Navegación principal",
  web: "Probar Web App",
  eyebrow: "MENOS DISTRACCIONES. MÁS LECTURA.",
  headline: "Lee más rápido,",
  headlineRest: "sin distracciones ni movimientos oculares.",
  subtitle:
    "Una palabra a la vez. Todo tu enfoque en un solo punto. Descubre una nueva forma de leer, con tus archivos siempre en tu dispositivo.",
  try: "Probar en la Web",
  github: "Ver en GitHub",
  local: "Local-first",
  open: "Código abierto",
  free: "Gratis, sin registro",
  demoLabel: "01 / ENCUENTRA TU RITMO",
  demoTitle: "Menos movimiento. Más enfoque.",
  demoSubtitle: "Deja que las palabras vengan a ti.",
  fixed: "Demostración fija a 200 WPM",
  words: "palabras",
  play: "Reproducir",
  pause: "Pausar",
  restart: "Reiniciar",
  complete: "Lectura completada",
  ready: "Listo para leer",
  reading: "Leyendo",
  paused: "En pausa",
  sample:
    "ZenoRead presenta el texto bloque a bloque en una zona fija, permitiéndote leer a mayor velocidad sin fatiga visual.",
  focal: "Un punto fijo. Una palabra a la vez.",
  featureLabel: "02 / DISEÑADO PARA LEER",
  featureTitle: "Todo lo que necesitas.",
  featureTitleRest: "Nada que te distraiga.",
  featureSubtitle: "Un lector ligero que respeta tu atención, tu ritmo y tu privacidad.",
  featureList: {
    rsvp: {
      name: "Lectura RSVP",
      text: "Palabras en un punto fijo, a tu velocidad. Ajusta las palabras por minuto y encuentra tu ritmo.",
    },
    progress: {
      name: "Tu progreso, guardado",
      text: "Retoma justo donde lo dejaste. Tu posición de lectura se guarda automáticamente en cada documento.",
    },
    files: {
      name: "Tus archivos, sin límites",
      text: "Abre tus archivos .txt y .pdf. Procesamiento local, sin subir documentos a ningún servidor.",
    },
    privacy: {
      name: "Privacidad por diseño",
      text: "Tus documentos e historial se quedan en tu dispositivo. Sin cuentas, sin rastreo, sin intermediarios.",
    },
  },
  downloadLabel: "03 / LEE A TU MANERA",
  downloadTitle: "Tu próxima lectura empieza aquí.",
  downloadSubtitle: "Abre ZenoRead en tu navegador o hazlo tuyo desde el código fuente.",
  browser: "Disponible en tu navegador",
  platformNote:
    "Actualmente no se distribuyen instaladores ejecutables compilados. Puedes compilar el código o ejecutarlo directamente desde el repositorio.",
  source: "Explorar el código fuente",
  project: "un proyecto de",
  made: "Hecho para leer. Pensado para ti.",
  theme: "Cambiar tema",
  light: "Claro",
  dark: "Oscuro",
  menu: "Abrir menú",
  top: "Volver arriba",
  close: "Cerrar",
};

export const zenoI18n = i18next.createInstance();

void zenoI18n.use(initReactI18next).init({
  lng: "en",
  supportedLngs: ["es", "en"],
  fallbackLng: "en",
  load: "languageOnly",
  initAsync: false,
  interpolation: { escapeValue: false },
  resources: {
    en: { translation: en },
    es: { translation: es },
  },
});

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    resources: { translation: typeof en };
  }
}
