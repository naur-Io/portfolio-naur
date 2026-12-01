import { createI18n } from 'vue-i18n'

export const messages = {
  en: {
    intro: {
      role: 'Software Engineer',
      title: "Hi, I'm Naur",
      location: 'Recife - Brasil',
      description: 'Software engineer, Photography and Audio-Visual Storytelling'
    },
    about: {
      title: 'About',
      description: 'know a little more about my kind of work'
    },
    language: {
      label: 'Language',
      en: 'EN',
      pt: 'PT-BR'
    },
    theme: {
      label: 'Theme',
      dark: 'Dark',
      light: 'Light',
      switchToDark: 'Switch to dark theme',
      switchToLight: 'Switch to light theme'
    },
    badge: {
      new: 'New',
      updated: 'Updated'
    },
    social: {
      temporarilyDisabled: 'Temporarily unavailable'
    },
    projects: {
      contentCreator: 'Content Creator',
      blogs: 'Blogs & Studies',
      visualPortfolio: 'Visual Portfolio'
    },
    recentProjects: {
      title: 'Recent Projects',
      subtitle: 'Explore systems, R&D tools and interactive apps'
    },
    stack: {
      title: 'Work Stack'
    },
    contact: {
      title: 'Do you have any projects in mind?',
      subtitle: "Let's create something.",
      emailCopied: 'Email copied to clipboard!',
      copyFailed: 'Failed to copy email',
      anyIdeas: 'Any ideas in mind?',
      contactMe: 'Contact Me',
      emailCopiedShort: 'Email copied!',
      copyFailedShort: 'Failed to copy'
    },
    resources: {
      title: 'Resources',
      subtitle: 'Explore curated tools and links'
    },
    newsletter: {
      description: 'Content and insights sent directly to your email',
      emailPlaceholder: 'Your email address',
      subscribe: 'Subscribe',
      subscribing: 'Subscribing...',
      successMsg: 'Thank you! Check your email to confirm.',
      invalidMsg: 'Please enter a valid email address.'
    },
    aboutMe: {
      title: 'Life is movement',
      labelAbout: 'ABOUT ME',
      labelCurrent: 'WHAT I CURRENTLY DO',
      companyExperience: 'Professional & Academic Trajectory',
      certificationsTitle: 'Certifications & Research',
      whatIDoBest: 'WHAT I DO BEST',
      stackUse: 'Stack I use',
      at: 'at'
    },
    resourceModal: {
      title: 'Projects',
      subtitle: 'Recently Developed Systems, R&D Automation and Web Apps',
      learnMore: 'Learn More'
    },
    resourcePage: {
      seeGithub: 'See in GitHub',
      liveDeploy: 'Live Deploy',
      privateRepo: 'Private Project',
      description: 'Context & Solution',
      features: 'Highlights & Results'
    },
    blogsModal: {
      obsidianSection: 'Technical Study Notes',
      devtoSection: 'Published Articles (Dev.to)',
      readNote: 'Open interactive study',
      viewOnDevto: 'Read on DEV.to',
      readArticle: 'Read article',
      backToList: 'Back to studies & articles',
      loading: 'Loading articles...',
      error: 'Unable to load external articles right now.'
    },
    projectDetail: {
      company: 'COMPANY',
      role: 'MY ROLE',
      tools: 'TOOLS',
      timeline: 'TIMELINE',
      description: 'DESCRIPTION',
      context: 'CONTEXT',
      thumbPortfolio: 'Thumbnail Portfolio'
    },
    visualGallery: {
      recentShoots: 'Recent Shoots',
      viewFullscreen: 'View Fullscreen',
      viewProject: 'View Project'
    }
  },
  'pt-BR': {
    intro: {
      role: 'Engenheiro de Software',
      title: 'Olá, eu sou o Naur',
      location: 'Recife - Brasil',
      description: 'Engenheiro de software, Fotografia e Narrativa Audiovisual'
    },
    about: {
      title: 'Sobre',
      description: 'conheça um pouco mais sobre o meu tipo de trabalho'
    },
    language: {
      label: 'Idioma',
      en: 'EN',
      pt: 'PT-BR'
    },
    theme: {
      label: 'Tema',
      dark: 'Escuro',
      light: 'Claro',
      switchToDark: 'Ativar tema escuro',
      switchToLight: 'Ativar tema claro'
    },
    badge: {
      new: 'Novo',
      updated: 'Atualizado'
    },
    social: {
      temporarilyDisabled: 'Temporariamente indisponível'
    },
    projects: {
      contentCreator: 'Criador de Conteúdo',
      blogs: 'Blogs & Estudos',
      visualPortfolio: 'Portfólio Visual'
    },
    recentProjects: {
      title: 'Projetos Recentes',
      subtitle: 'Veja sistemas, automações de P&D e aplicações recentes'
    },
    stack: {
      title: 'Tecnologias'
    },
    contact: {
      title: 'Tem algum projeto em mente?',
      subtitle: 'Vamos criar algo juntos.',
      emailCopied: 'E-mail copiado para a área de transferência!',
      copyFailed: 'Falha ao copiar e-mail',
      anyIdeas: 'Tem alguma ideia em mente?',
      contactMe: 'Entre em Contato',
      emailCopiedShort: 'E-mail copiado!',
      copyFailedShort: 'Falha ao copiar'
    },
    resources: {
      title: 'Recursos',
      subtitle: 'Explore ferramentas e links selecionados'
    },
    newsletter: {
      description: 'Conteúdos e insights enviados diretamente para o seu e-mail',
      emailPlaceholder: 'Seu endereço de e-mail',
      subscribe: 'Inscrever-se',
      subscribing: 'Inscrevendo-se...',
      successMsg: 'Obrigado! Verifique seu e-mail para confirmar.',
      invalidMsg: 'Por favor, insira um endereço de e-mail válido.'
    },
    aboutMe: {
      title: 'A vida é movimento',
      labelAbout: 'SOBRE MIM',
      labelCurrent: 'O QUE FAÇO ATUALMENTE',
      companyExperience: 'Trajetória Profissional & Acadêmica',
      certificationsTitle: 'Certificações & Pesquisa',
      whatIDoBest: 'O QUE FAÇO DE MELHOR',
      stackUse: 'Tecnologias que utilizo',
      at: 'na'
    },
    resourceModal: {
      title: 'Projetos',
      subtitle: 'Sistemas, Automações de P&D e Aplicações Desenvolvidas Recentemente',
      learnMore: 'Saiba Mais'
    },
    resourcePage: {
      seeGithub: 'Ver no GitHub',
      liveDeploy: 'Acessar Projeto',
      privateRepo: 'Projeto Privado',
      description: 'Contexto & Solução',
      features: 'Destaques & Resultados'
    },
    blogsModal: {
      obsidianSection: 'Notas de Estudo Técnico',
      devtoSection: 'Artigos Publicados (Dev.to)',
      readNote: 'Abrir estudo interativo',
      viewOnDevto: 'Ler no DEV.to',
      readArticle: 'Ler artigo',
      backToList: 'Voltar para estudos e artigos',
      loading: 'Carregando artigos...',
      error: 'Não foi possível carregar os artigos externos no momento.'
    },
    projectDetail: {
      company: 'EMPRESA',
      role: 'MEU PAPEL',
      tools: 'FERRAMENTAS',
      timeline: 'PERÍODO',
      description: 'DESCRIÇÃO',
      context: 'CONTEXTO',
      thumbPortfolio: 'Portfólio de Thumbnails'
    },
    visualGallery: {
      recentShoots: 'Ensaios Recentes',
      viewFullscreen: 'Ver em Tela Cheia',
      viewProject: 'Ver Projeto'
    }
  }
}

export const i18n = createI18n({
  legacy: false,
  locale: 'pt-BR',
  fallbackLocale: 'pt-BR',
  messages
})

export default i18n
