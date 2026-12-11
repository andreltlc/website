// Conteúdo padrão (fallback) usado enquanto o Firebase não está configurado
// ou enquanto não existe nenhum conteúdo salvo no Firestore ainda.
export const defaultContent = {
  hero: {
    name: 'André Carvalho',
    title: 'Desenvolvedor de Software que Transforma Ideias em Soluções Digitais.',
    description:
      'Crio sites e sistemas de automação sob medida para pequenos negócios que querem vender mais e perder menos tempo com tarefas manuais.',
    ctaLabel: 'Veja o que eu faço',
    ctaHref: '#servicos',
    secondaryCtaLabel: 'Pedir orçamento',
    secondaryCtaHref: '#contato',
  },
  about: {
    photoUrl: '',
    paragraph1:
      'Olá! Sou formado em Ciências da Computação e hoje foco em construir sites e automações sob medida para pequenos negócios — unindo técnica e praticidade pra quem precisa de resultado no dia a dia, sem complicação.',
    paragraph2:
      'Fora do código, sou apaixonado por velocidade: grande fã de carros e de Fórmula 1. Também curto música eletrônica (entre outros gêneros) para manter o foco durante o desenvolvimento. Essa mesma busca por performance e precisão é o que trago para o trabalho — gosto de otimizar processos e entregar soluções rápidas e eficientes.',
  },
  services: [
    {
      icon: 'code',
      title: 'Soluções Web Completas (Front-End)',
      description:
        'Da prototipagem no Figma ao desenvolvimento de sites responsivos e aplicações web interativas (SPAs), crio a experiência completa e de alta performance para o seu usuário',
    },
    {
      icon: 'server',
      title: 'Sistemas e APIs (Back-End)',
      description:
        'Desenvolvo o back-end e as APIs que alimentam suas aplicações, garantindo segurança, escalabilidade e performance.',
    },
    {
      icon: 'support',
      title: 'Consultoria e Manutenção',
      description:
        'Ofereço consultoria técnica para diagnosticar e evoluir sistemas existentes, além de planos de manutenção para garantir que sua aplicação continue segura e atualizada.',
    },
  ],
  projects: [
    {
      title: 'Gerenciamento de Máquinas',
      description:
        'Plataforma interna para gerenciar computadores e máquinas da empresa, centralizando controle e acompanhamento dos equipamentos.',
      githubUrl: '',
      siteUrl: '',
      linkNote: '',
      imageUrl: '',
    },
    {
      title: 'Agenda para Advogados',
      description:
        'Sistema de agendamento voltado a escritórios de advocacia, organizando compromissos e prazos de forma simples.',
      githubUrl: '',
      siteUrl: '',
      imageUrl: '',
    },
    {
      title: 'Plataforma de Videoaulas',
      description:
        'Plataforma de streaming de videoaulas, permitindo hospedar e assistir conteúdos em vídeo de forma organizada.',
      githubUrl: '',
      siteUrl: '',
      imageUrl: '',
    },
  ],
  contact: {
    email: '',
    linkedin: '',
    github: '',
    whatsapp: '',
  },
  projectsVisible: false,
};
