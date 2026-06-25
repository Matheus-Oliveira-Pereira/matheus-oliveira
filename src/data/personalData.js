export const personalData = {
  name: 'Matheus Oliveira Pereira',
  role: 'Desenvolvedor Full Stack',
  email: 'ma.pe.oli.1998@gmail.com',
  linkedin: 'https://www.linkedin.com/in/matheus-oliveira-pereira/',
  github: 'https://github.com/Matheus-Oliveira-Pereira',
  resumeFile: '/curriculo.pdf',
  bio: `Desenvolvedor Full Stack com experiência em aplicações web modernas utilizando React, Next.js, Java e Spring Boot. Formado em Engenharia de Controle e Automação, com background técnico em Mecatrônica e atualmente cursando Pós-graduação em Engenharia Aplicada de IA. Busco sempre unir performance, acessibilidade e boas práticas de desenvolvimento.`,
}

export const education = [
  {
    title: 'Pós-graduação em Engenharia de Software em IA Aplicada.',
    institution: 'Em andamento',
    status: 'current',
  },
  {
    title: 'Curso de Front-end',
    institution: 'Rocketseat',
    status: 'completed',
  },
  {
    title: 'Bacharelado em Engenharia de Controle e Automação',
    institution: 'Universidade Técnológica Federal do Paraná (UTFPR)',
    status: 'completed',
  },
  {
    title: 'Técnico em Mecatrônica',
    institution: 'ETEC Rubens de Faria e Sousa',
    status: 'completed',
  },
]

export const experience = [
  {
    company: 'TZM Informática e Telecomunicações',
    role: 'Desenvolvedor Full Stack Júnior',
    period: 'setembro/2022 - maio/2026',
    description:
      'Desenvolvimento de aplicações web full stack, trabalhando com tecnologias front-end e back-end em projetos de telecomunicações.',
  },
  {
    company: 'TZM Informática e Telecomunicações',
    role: 'Estagiário',
    period: 'Anterior a 2022',
    description:
      'Início da carreira em desenvolvimento, atuando como estagiário em projetos de informática e telecomunicações.',
  },
]

export const skills = [
  { name: 'React', category: 'frontend' },
  { name: 'Next.js', category: 'frontend' },
  { name: 'TypeScript', category: 'frontend' },
  { name: 'JavaScript', category: 'frontend' },
  { name: 'HTML5', category: 'frontend' },
  { name: 'CSS', category: 'frontend' },
  { name: 'Sass', category: 'frontend' },
  { name: 'CSS-in-JS', category: 'frontend' },
  { name: 'React Native', category: 'mobile' },
  { name: 'Expo', category: 'mobile' },
  { name: 'Java', category: 'backend' },
  { name: 'Spring Boot', category: 'backend' },
  { name: 'REST API', category: 'backend' },
  { name: 'PostgreSQL', category: 'backend' },
  { name: 'Git', category: 'tools' },
  { name: 'GitHub', category: 'tools' },
  { name: 'GitLab', category: 'tools' },
]

export const projects = [
  {
    name: 'Projeto Base',
    description:
      'Boilerplate full stack com autenticação JWT, sistema de permissões granular, auditoria automática, notificações em tempo real via WebSocket, paginação server-side e suporte a tema claro/escuro.',
    tech: ['Java 17', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'SCSS'],
    image: 'projeto-1',
    github: 'https://github.com/Matheus-Oliveira-Pereira/projeto-base',
    demo: null,
  },
  {
    name: 'Hub Feat Creators',
    description:
      'Sistema de gestão de assessoria de influenciadores. Centraliza cadastro de creators e marcas, gera media kits profissionais em PDF e extrai insights de redes sociais via IA (Claude Vision).',
    tech: ['Java 17', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Claude API'],
    image: 'projeto-2',
    github: 'https://github.com/Matheus-Oliveira-Pereira/hub-feat-creators-4.0',
    demo: null,
  },
]

export const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contato', href: '#contato' },
]
