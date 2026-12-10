export type CareerProfile = "support" | "fullstack" | "soc";

export const content = {
  pt: {
    skip: "Pular para o conteúdo",
    nav: {
      about: "Sobre",
      projects: "Projetos",
      experience: "Experiência profissional",
      learningPath: "Trilha",
      careerAreas: "Atuação",
      resume: "Currículos",
      contact: "Contato",
      menu: "Abrir menu",
      closeMenu: "Fechar menu",
      theme: "Alternar tema",
      language: "Switch to English",
      light: "Mudar para tema claro",
      dark: "Mudar para tema escuro",
    },
    hero: {
      eyebrow: "Brasília, Brasil · Aberto a oportunidades",
      title: "Tecnologia com propósito. Segurança com cuidado.",
      profilePickerLabel: "Escolha o perfil profissional",
      profiles: {
        support: {
          label: "Suporte",
          intro:
            "Tenho experiência em suporte corporativo e infraestrutura de TI, com foco em atendimento, diagnóstico e continuidade dos serviços.",
          imageKeywords: "Suporte · Infraestrutura · Troubleshooting",
          knowledge: "Suporte técnico · Infraestrutura",
          resumeAction: "Baixar currículo de Suporte",
        },
        fullstack: {
          label: "Dev Full Stack",
          intro:
            "Desenvolvo projetos web com React e TypeScript e concluí a carreira Full Stack da Alura, incluindo conteúdos de back-end.",
          imageKeywords: "React · TypeScript · APIs REST",
          knowledge: "Desenvolvimento web · React · TypeScript",
          resumeAction: "Baixar currículo Full Stack",
        },
        soc: {
          label: "Cibersegurança - Blue Team - SOC",
          intro:
            "Estou estudando a carreira de Analista de SOC na Alura e direcionando minha experiência em TI para operações de segurança.",
          imageKeywords: "Cibersegurança · Blue Team · SOC",
          knowledge: "Analista de SOC · Formação Alura",
          resumeAction: "Currículo SOC em desenvolvimento",
        },
      },
      primary: "Conheça meus projetos",
      portraitAlt: "Retrato ilustrado de Samuel Almeida em estilo tecnológico, com cores do perfil selecionado.",
      portraitDetails: {
        nameLabel: "Nome",
        years: "anos",
        gender: "Masculino",
        cityLabel: "Cidade",
        city: "Brasília, DF",
      },
      socialLabel: "Links profissionais",
      interestsLabel: "Interesses que me movem",
      interests: ["Tecnologia", "Programação", "Informática", "Jogos", "Cibersegurança"],
      focus: "Conhecimentos",
    },
    about: {
      eyebrow: "Um pouco sobre mim",
      title: "Experiência prática, curiosidade constante.",
      intro:
        "Minha trajetória combina atendimento técnico, infraestrutura corporativa e desenvolvimento de software. Gosto de entender o problema de ponta a ponta e tornar a tecnologia mais simples para quem usa.",
      portraitAlt: "Foto de Samuel Almeida, profissional de tecnologia.",
      profileLabel: "POR TRÁS DA TECNOLOGIA",
      profileCaption: "Brasília, Brasil · Curioso por natureza",
      experience: "Experiência",
      jobTitle: "Analista de Infraestrutura Júnior",
      company: "BBTS · Sede do Banco do Brasil",
      period: "2025–2026",
      jobDetails: [
        "Suporte técnico presencial e remoto à alta administração: presidente, vice-presidentes, conselheiros, gerentes-gerais e gerentes executivos.",
        "Diagnóstico de incidentes em computadores, dispositivos móveis, conectividade e acesso a sistemas.",
        "Apoio a reuniões e videoconferências em ambientes Microsoft Teams, Cisco, Huawei e Avaya.",
      ],
      learning: "Estudos atuais",
      learningTitle: "Carreira de Analista de SOC",
      learningDetails:
        "Em andamento na Alura, com foco em operações de segurança e análise de incidentes. Entre as formações recentes de destaque estão a carreira Full Stack da Alura, concluída e com conteúdos de back-end, e um curso de ITIL.",
      learningNote:
        "Conhecimentos e certificações de cibersegurança serão adicionados conforme forem concluídos.",
      skills: "Conhecimentos",
      skillGroups: [
        {
          title: "Desenvolvimento",
          items: "React · JavaScript · TypeScript · HTML · CSS · APIs REST",
        },
        {
          title: "Suporte e infraestrutura",
          items: "Atendimento · troubleshooting · Windows · conectividade",
        },
        {
          title: "Em desenvolvimento",
          items: "Operações de SOC · segurança da informação",
        },
      ],
    },
    supportExperience: {
      eyebrow: "BBTS · Banco do Brasil Tecnologia e Serviços",
      title: "Suporte Técnico de TI à alta administração",
      intro:
        "Atuação na sede do Banco do Brasil, com suporte técnico especializado presencial e remoto ao presidente, vice-presidentes, conselheiros, gerentes-gerais e gerentes executivos, em ambiente corporativo de alta criticidade.",
      highlights: [
        {
          title: "Equipamentos e sistemas",
          details: [
            "Suporte a notebooks, computadores, smartphones, tablets e iPads com Windows, iOS e Android.",
            "Diagnóstico e resolução de incidentes de hardware, software, sistemas operacionais, aplicativos corporativos e periféricos.",
          ],
        },
        {
          title: "Acessos, certificados e mobilidade",
          details: [
            "Desbloqueio e redefinição de senhas, configuração de acessos e geração, instalação e configuração de certificados digitais, conforme procedimentos autorizados.",
            "Configuração e suporte a dispositivos móveis, aplicativos institucionais, autenticação e recursos de segurança.",
          ],
        },
        {
          title: "Conectividade e recursos corporativos",
          details: [
            "Diagnóstico e solução de problemas de internet, redes Wi-Fi e cabeadas e acesso a recursos corporativos.",
          ],
        },
        {
          title: "Salas e videoconferência",
          details: [
            "Testes, configuração e validação de sistemas de videoconferência Cisco, Huawei e Avaya; verificação de câmeras, microfones, áudio, monitores e demais recursos audiovisuais.",
          ],
        },
        {
          title: "Microsoft Teams e reuniões",
          details: [
            "Preparação de salas, testes preventivos e acompanhamento de reuniões pelo Microsoft Teams para apoiar o funcionamento dos equipamentos e a estabilidade da conexão.",
            "Diagnóstico e resolução de falhas de áudio, vídeo, conectividade e compartilhamento de conteúdo.",
          ],
        },
        {
          title: "Incidentes, SLAs e continuidade",
          details: [
            "Registro e acompanhamento de incidentes e solicitações, cumprimento de SLAs e escalonamento de demandas para equipes especializadas.",
            "Atuação pautada pela segurança da informação, confidencialidade, agilidade, continuidade operacional e excelência no atendimento executivo.",
          ],
        },
      ],
    },
    projects: {
      eyebrow: "Trabalho em evolução",
      title: "Projetos que mostram como aprendo.",
      profileContent: {
        fullstack: {
          intro:
            "Aplicações web que mostram minha prática com interfaces, lógica e desenvolvimento usando tecnologias atuais.",
          empty: "",
        },
        soc: {
          intro:
            "A formação em SOC está em andamento na Alura. Vou incluir projetos de segurança quando concluir atividades que possa compartilhar.",
          empty: "Ainda não há projetos públicos de SOC ou cibersegurança.",
        },
      },
      github: "Ver todos os repositórios",
      code: "Código",
      demo: "Demonstração",
      featured: "Em destaque",
      technologies: "Tecnologias",
      items: [
        {
          name: "GamerFlow",
          image: "/img/projects/gamerflow-demo.jpg",
          profiles: ["fullstack"],
          category: "Comunidade gamer",
          description:
            "Rede social para compartilhar jogos, avaliações e progresso, construída com uma interface moderna.",
          stack: ["React", "TypeScript", "Vite"],
          repository: "https://github.com/SamuelWSGIT/gamer-flow",
          demo: "https://gamerflow-six.vercel.app/",
        },
        {
          name: "NEON//FOCUS",
          image: "/img/projects/neon-focus-demo.jpg",
          profiles: ["fullstack"],
          category: "Produtividade",
          description:
            "Aplicação Pomodoro com temporizador personalizável e organização de tarefas para apoiar sessões de foco.",
          stack: ["React", "TypeScript", "Vite"],
          repository: "https://github.com/SamuelWSGIT/HoraDeFocar",
          demo: "https://hora-de-focar.vercel.app/",
        },
        {
          name: "Hermex",
          image: "/img/projects/hermex-demo.jpg",
          profiles: ["fullstack"],
          category: "Locação de veículos",
          description:
            "Projeto de aplicação para locadora de veículos, com foco na construção de uma experiência web funcional.",
          stack: ["JavaScript", "Web"],
          repository: "https://github.com/SamuelWSGIT/LocadoraDeVeiculos",
          demo: "https://locadora-de-veiculos-omega.vercel.app/",
        },
      ],
    },
    learningPath: {
      title: "Trilha de aprendizado",
      intro: "Os fundamentos que estudei, como os apliquei e o que estou aprendendo hoje em cada área.",
      tracks: [
        {
          id: "development",
          title: "Desenvolvimento web",
          steps: [
            {
              title: "Lógica de programação",
              description: "Comecei dividindo problemas em etapas e praticando com variáveis, condições, laços e funções.",
            },
            {
              title: "HTML e CSS",
              description: "Aprendi a estruturar páginas com HTML semântico e a usar CSS para criar layouts responsivos.",
            },
            {
              title: "JavaScript e Git",
              description: "Passei a usar eventos e o DOM para tornar as páginas interativas. Usei Git e GitHub para registrar a evolução do código.",
            },
            {
              title: "React e TypeScript",
              description: "Apliquei componentes, estado e tipagem em interfaces como GamerFlow e NEON//FOCUS.",
            },
            {
              title: "Back-end e integração Full Stack",
              description: "Concluí a carreira Full Stack da Alura, com estudos de back-end. Em projetos como o Neon Notas, conectei a interface a uma API REST com persistência em SQL.",
            },
          ],
        },
        {
          id: "support",
          title: "Suporte e infraestrutura",
          steps: [
            {
              title: "Informática e sistemas operacionais",
              description: "Aprendi a identificar problemas em hardware, periféricos e software, com prática em Windows e dispositivos móveis.",
            },
            {
              title: "Redes, acessos e certificados",
              description: "Aprofundei o diagnóstico de conexões Wi-Fi e cabeadas e o suporte à autenticação e a certificados digitais.",
            },
            {
              title: "Atendimento e gestão de incidentes",
              description: "Aprendi a registrar, acompanhar e escalonar chamados conforme os SLAs. Também estudei ITIL para entender a gestão de serviços de TI.",
            },
            {
              title: "Infraestrutura corporativa",
              description: "Na BBTS, apliquei essa base em suporte técnico à alta administração do Banco do Brasil e em reuniões e videoconferências.",
            },
          ],
        },
        {
          id: "security",
          title: "Cibersegurança e SOC",
          steps: [
            {
              title: "Fundamentos de segurança",
              description: "A prática com conectividade, autenticação, certificados digitais e confidencialidade no suporte formou minha base para estudar segurança.",
            },
            {
              title: "Triagem de incidentes de TI",
              description: "Usei o diagnóstico, o registro e o escalonamento de incidentes no suporte para desenvolver uma base aplicável à investigação de ocorrências de segurança.",
            },
            {
              title: "Formação em operações de segurança",
              description: "Estou cursando a carreira de Analista de SOC na Alura, com foco em operações de segurança e análise de incidentes.",
            },
          ],
        },
      ],
    },
    careerAreas: {
      title: "Áreas de atuação",
      intro: "Possíveis funções a partir da minha experiência em TI, dos projetos web e dos estudos em andamento.",
      roles: [
        {
          id: "it-support",
          title: "Suporte de TI e Service Desk",
          description: "Atendimento presencial e remoto, diagnóstico de hardware, software e acessos, registro de chamados e acompanhamento de SLAs.",
        },
        {
          id: "infrastructure",
          title: "Infraestrutura de TI Júnior",
          description: "Suporte a Windows e dispositivos móveis, redes Wi-Fi e cabeadas, certificados digitais e sistemas de videoconferência corporativa.",
        },
        {
          id: "frontend",
          title: "Desenvolvimento Front-end Júnior",
          description: "HTML semântico, CSS responsivo, JavaScript, TypeScript e componentes React, aplicados em projetos como GamerFlow e NEON//FOCUS.",
        },
        {
          id: "backend",
          title: "Desenvolvimento Back-end Júnior",
          description: "APIs REST com Node.js e Express ou Java e Spring Boot, persistência SQL, controle de versão com Git e execução com Docker.",
        },
        {
          id: "fullstack",
          title: "Desenvolvimento Full Stack Júnior",
          description: "Integração de interface, autenticação e persistência. No Neon Notas, reuni React, Express e SQLite no mesmo projeto.",
        },
        {
          id: "soc",
          title: "Analista de SOC Nível 1",
          status: "Formação em andamento",
          description: "Redes, autenticação e triagem de incidentes de TI são minha base para os estudos de operações de segurança e análise de incidentes na Alura.",
        },
      ],
    },
    resume: {
      eyebrow: "Próximo passo",
      title: "Currículos direcionados para sua oportunidade.",
      intro:
        "Baixe as versões focadas em Suporte de TI e Full Stack. A trilha de Cibersegurança está em desenvolvimento e ainda não possui currículo para download.",
      download: "Baixar currículo PDF",
      inDevelopment: "Em desenvolvimento",
      available: "Currículos de Suporte e Full Stack disponíveis em português e inglês",
      learningKeywordsLabel: "Em formação",
      selected: "Perfil selecionado",
      roles: [
        {
          id: "support",
          title: "Analista de Suporte",
          description:
            "Experiência em suporte corporativo, infraestrutura, diagnóstico e atendimento a usuários.",
          tag: "Suporte técnico · Infraestrutura",
          file: "/curriculos/Samuel-Almeida-Analista-de-Suporte.pdf",
          keywords: [
            "Suporte técnico",
            "Infraestrutura de TI",
            "Service Desk",
            "Atendimento a usuários",
            "Troubleshooting",
            "Hardware e software",
            "Windows",
            "macOS · iOS · Android",
            "Redes Wi-Fi",
            "Certificados digitais",
            "Microsoft Teams",
            "Cisco · Huawei · Avaya",
          ],
          learningKeywords: [],
        },
        {
          id: "fullstack",
          title: "Desenvolvedor Full Stack Júnior",
          description:
            "Projetos web com React e TypeScript. Disponível para trabalho remoto, presencial ou híbrido.",
          tag: "Full Stack Júnior · Front-end Júnior · Back-end Júnior",
          file: "/curriculos/Samuel-Almeida-Full-Stack.pdf",
          keywords: [
            "React",
            "Next.js",
            "TypeScript",
            "JavaScript",
            "HTML5 · CSS3",
            "Vite",
            "APIs REST",
            "Git · GitHub",
            "Design responsivo",
            "Acessibilidade web",
            "Desenvolvedor Full Stack Júnior",
            "Desenvolvedor Front-end Júnior",
            "Desenvolvedor Back-end Júnior",
            "Node.js",
            "Java",
            "Spring Boot",
            "SQL",
            "Docker",
          ],
          learningKeywords: [],
        },
        {
          id: "soc",
          title: "Cibersegurança",
          description:
            "Estudando a carreira de Analista de SOC na Alura. Currículo específico será publicado após consolidar a formação.",
          tag: "Trilha SOC · Alura",
          file: null,
          keywords: [],
          learningKeywords: ["SOC · cibersegurança"],
        },
      ],
    },
    footer: {
      eyebrow: "Vamos conversar?",
      title: "Tecnologia fica melhor quando é feita em conjunto.",
      intro:
        "Estou disponível para propostas de trabalho e oportunidades em que possa contribuir e continuar evoluindo.",
      contacts: {
        label: "Canais para propostas de trabalho",
        whatsapp: "WhatsApp",
        teams: "Microsoft Teams",
        email: "E-mail",
        github: "GitHub",
        linkedin: "LinkedIn",
        discord: "Discord",
      },
      location: "Brasília, DF · Brasil",
      rights: "Feito por Samuel Almeida",
      top: "Voltar ao topo ↑",
    },
  },
  en: {
    skip: "Skip to content",
    nav: {
      about: "About",
      projects: "Projects",
      experience: "Professional experience",
      learningPath: "Learning path",
      careerAreas: "Career paths",
      resume: "Resumes",
      contact: "Contact",
      menu: "Open menu",
      closeMenu: "Close menu",
      theme: "Toggle theme",
      language: "Mudar para português",
      light: "Switch to light theme",
      dark: "Switch to dark theme",
    },
    hero: {
      eyebrow: "Brasília, Brazil · Open to opportunities",
      title: "Technology with purpose. Security with care.",
      profilePickerLabel: "Choose a career profile",
      profiles: {
        support: {
          label: "IT Support",
          intro:
            "I have experience in corporate IT support and infrastructure, focused on user assistance, troubleshooting and service continuity.",
          imageKeywords: "Support · Infrastructure · Troubleshooting",
          knowledge: "IT support · Infrastructure",
          resumeAction: "Download IT Support resume",
        },
        fullstack: {
          label: "Full Stack Dev",
          intro:
            "I build web projects with React and TypeScript and completed Alura's Full Stack learning path, including backend content.",
          imageKeywords: "React · TypeScript · REST APIs",
          knowledge: "Web development · React · TypeScript",
          resumeAction: "Download Full Stack resume",
        },
        soc: {
          label: "Cybersecurity - Blue Team - SOC",
          intro:
            "I'm studying Alura's SOC Analyst learning path and applying my IT experience toward security operations.",
          imageKeywords: "Cybersecurity · Blue Team · SOC",
          knowledge: "SOC Analyst · Alura training",
          resumeAction: "SOC resume in development",
        },
      },
      primary: "Explore my projects",
      portraitAlt: "Illustrated portrait of Samuel Almeida in a technology-inspired style, tinted for the selected profile.",
      portraitDetails: {
        nameLabel: "Name",
        years: "years old",
        gender: "Male",
        cityLabel: "City",
        city: "Brasília, DF",
      },
      socialLabel: "Professional links",
      interestsLabel: "Interests that keep me curious",
      interests: ["Technology", "Programming", "Computing", "Games", "Cybersecurity"],
      focus: "Knowledge",
    },
    about: {
      eyebrow: "A little about me",
      title: "Hands-on experience, constant curiosity.",
      intro:
        "My journey brings together technical support, corporate infrastructure and software development. I enjoy understanding problems end to end and making technology simpler for the people who use it.",
      portraitAlt: "Photo of Samuel Almeida, technology professional.",
      profileLabel: "THE PERSON BEHIND THE TECH",
      profileCaption: "Brasília, Brazil · Curious by nature",
      experience: "Experience",
      jobTitle: "Junior Infrastructure Analyst",
      company: "BBTS · Banco do Brasil Headquarters",
      period: "2025–2026",
      jobDetails: [
        "On-site and remote technical support for senior leadership: the president, vice presidents, board members, general managers and executive managers.",
        "Troubleshooting computers, mobile devices, connectivity and system access.",
        "Meeting and video conference support across Microsoft Teams, Cisco, Huawei and Avaya environments.",
      ],
      learning: "Current learning",
      learningTitle: "SOC Analyst learning path",
      learningDetails:
        "Currently studying at Alura, focusing on security operations and incident analysis. Recent highlights include Alura's completed Full Stack learning path, with backend content, and an ITIL course.",
      learningNote:
        "Cybersecurity skills and certifications will be added as they are completed.",
      skills: "Knowledge",
      skillGroups: [
        {
          title: "Development",
          items: "React · JavaScript · TypeScript · HTML · CSS · REST APIs",
        },
        {
          title: "IT support & infrastructure",
          items: "User support · troubleshooting · Windows · connectivity",
        },
        {
          title: "Currently developing",
          items: "SOC operations · information security",
        },
      ],
    },
    supportExperience: {
      eyebrow: "BBTS · Banco do Brasil Tecnologia e Serviços",
      title: "IT technical support for senior leadership",
      intro:
        "Provided specialized on-site and remote IT support at Banco do Brasil headquarters to the president, vice presidents, board members, general managers and executive managers in a high-criticality corporate environment.",
      highlights: [
        {
          title: "Devices and systems",
          details: [
            "Supported laptops, desktop computers, smartphones, tablets and iPads running Windows, iOS and Android.",
            "Diagnosed and resolved hardware, software, operating system, corporate application and peripheral incidents.",
          ],
        },
        {
          title: "Access, certificates and mobile support",
          details: [
            "Unlocked and reset passwords; configured access and generated, installed and configured digital certificates in accordance with authorized procedures.",
            "Configured and supported mobile devices, institutional apps, authentication and security features.",
          ],
        },
        {
          title: "Connectivity and corporate resources",
          details: [
            "Diagnosed and resolved internet, Wi-Fi and wired network connectivity issues and access to corporate resources.",
          ],
        },
        {
          title: "Meeting rooms and video conferencing",
          details: [
            "Tested, configured and validated Cisco, Huawei and Avaya video-conferencing systems; checked cameras, microphones, audio, monitors and other audiovisual equipment.",
          ],
        },
        {
          title: "Microsoft Teams and meetings",
          details: [
            "Prepared meeting rooms, ran preventive checks and supported Microsoft Teams meetings to help ensure equipment worked and connections remained stable.",
            "Diagnosed and resolved audio, video, connectivity and content-sharing issues.",
          ],
        },
        {
          title: "Incident management and continuity",
          details: [
            "Logged and tracked incidents and service requests, met SLAs and escalated requests to specialist teams.",
            "Worked with a focus on information security, confidentiality, timely resolution, operational continuity and high-quality executive support.",
          ],
        },
      ],
    },
    projects: {
      eyebrow: "Work in progress",
      title: "Projects that show how I learn.",
      profileContent: {
        fullstack: {
          intro:
            "Web applications that show my hands-on work with interfaces, logic and modern development technologies.",
          empty: "",
        },
        soc: {
          intro:
            "My SOC training is underway at Alura. I'll add security projects after completing work that I can share.",
          empty: "There are no public SOC or cybersecurity projects yet.",
        },
      },
      github: "Explore all repositories",
      code: "Source",
      demo: "Live demo",
      featured: "Featured",
      technologies: "Technologies",
      items: [
        {
          name: "GamerFlow",
          image: "/img/projects/gamerflow-demo.jpg",
          profiles: ["fullstack"],
          category: "Gaming community",
          description:
            "A social app for sharing games, reviews and progress, built with a modern interface.",
          stack: ["React", "TypeScript", "Vite"],
          repository: "https://github.com/SamuelWSGIT/gamer-flow",
          demo: "https://gamerflow-six.vercel.app/",
        },
        {
          name: "NEON//FOCUS",
          image: "/img/projects/neon-focus-demo.jpg",
          profiles: ["fullstack"],
          category: "Productivity",
          description:
            "A Pomodoro app with a customizable timer and task organization to support focused work.",
          stack: ["React", "TypeScript", "Vite"],
          repository: "https://github.com/SamuelWSGIT/HoraDeFocar",
          demo: "https://hora-de-focar.vercel.app/",
        },
        {
          name: "Hermex",
          image: "/img/projects/hermex-demo.jpg",
          profiles: ["fullstack"],
          category: "Vehicle rental",
          description:
            "A vehicle-rental application project focused on creating a functional web experience.",
          stack: ["JavaScript", "Web"],
          repository: "https://github.com/SamuelWSGIT/LocadoraDeVeiculos",
          demo: "https://locadora-de-veiculos-omega.vercel.app/",
        },
      ],
    },
    learningPath: {
      title: "Learning path",
      intro: "The fundamentals I studied, how I applied them and what I am learning today in each area.",
      tracks: [
        {
          id: "development",
          title: "Web development",
          steps: [
            {
              title: "Programming logic",
              description: "I started by breaking problems down into steps and practicing with variables, conditions, loops and functions.",
            },
            {
              title: "HTML and CSS",
              description: "I learned to structure pages with semantic HTML and create responsive layouts with CSS.",
            },
            {
              title: "JavaScript and Git",
              description: "I used events and the DOM to make pages interactive. I used Git and GitHub to track changes to my code.",
            },
            {
              title: "React and TypeScript",
              description: "I applied components, state and types to interfaces such as GamerFlow and NEON//FOCUS.",
            },
            {
              title: "Backend and full-stack integration",
              description: "I completed Alura's Full Stack learning path, including backend studies. In projects such as Neon Notas, I connected the interface to a REST API with SQL persistence.",
            },
          ],
        },
        {
          id: "support",
          title: "IT support and infrastructure",
          steps: [
            {
              title: "Computing and operating systems",
              description: "I learned to identify hardware, peripheral and software issues, with hands-on practice in Windows and mobile devices.",
            },
            {
              title: "Networks, access and certificates",
              description: "I developed my skills in troubleshooting Wi-Fi and wired connections and supporting authentication and digital certificates.",
            },
            {
              title: "User support and incident management",
              description: "I learned to log, track and escalate tickets in line with SLAs. I also studied ITIL to understand IT service management.",
            },
            {
              title: "Corporate infrastructure",
              description: "At BBTS, I applied these skills to technical support for Banco do Brasil's senior leadership, including meetings and video conferencing.",
            },
          ],
        },
        {
          id: "security",
          title: "Cybersecurity and SOC",
          steps: [
            {
              title: "Security fundamentals",
              description: "Working with connectivity, authentication, digital certificates and confidentiality in IT support gave me a foundation for studying security.",
            },
            {
              title: "IT incident triage",
              description: "Diagnosing, logging and escalating incidents in IT support gave me skills I can apply to investigating security events.",
            },
            {
              title: "Security operations training",
              description: "I am taking Alura's SOC Analyst learning path, focusing on security operations and incident analysis.",
            },
          ],
        },
      ],
    },
    careerAreas: {
      title: "Career paths",
      intro: "Potential roles that build on my IT experience, web projects and ongoing studies.",
      roles: [
        {
          id: "it-support",
          title: "IT Support and Service Desk",
          description: "On-site and remote support, hardware, software and access troubleshooting, ticket logging and SLA tracking.",
        },
        {
          id: "infrastructure",
          title: "Junior IT Infrastructure",
          description: "Support for Windows and mobile devices, Wi-Fi and wired networks, digital certificates and corporate video conferencing systems.",
        },
        {
          id: "frontend",
          title: "Junior Front-end Development",
          description: "Semantic HTML, responsive CSS, JavaScript, TypeScript and React components, applied in projects such as GamerFlow and NEON//FOCUS.",
        },
        {
          id: "backend",
          title: "Junior Backend Development",
          description: "REST APIs with Node.js and Express or Java and Spring Boot, SQL persistence, Git version control and Docker.",
        },
        {
          id: "fullstack",
          title: "Junior Full Stack Development",
          description: "Connecting interfaces, authentication and persistence. In Neon Notas, I used React, Express and SQLite in the same project.",
        },
        {
          id: "soc",
          title: "Tier 1 SOC Analyst",
          status: "Training in progress",
          description: "Networking, authentication and IT incident triage are the foundation for my studies in security operations and incident analysis at Alura.",
        },
      ],
    },
    resume: {
      eyebrow: "Next step",
      title: "Resumes tailored to your next opportunity.",
      intro:
        "Download the IT Support and Full Stack versions. Cybersecurity is still in development, so a resume for that track is not available yet.",
      download: "Download resume PDF",
      inDevelopment: "In development",
      available: "IT Support and Full Stack resumes available in Portuguese and English",
      learningKeywordsLabel: "In progress",
      selected: "Selected profile",
      roles: [
        {
          id: "support",
          title: "IT Support Analyst",
          description:
            "Corporate support, IT infrastructure, troubleshooting and end-user assistance.",
          tag: "Technical support · Infrastructure",
          file: "/curriculos/Samuel-Almeida-IT-Support-Analyst-EN.pdf",
          keywords: [
            "IT support",
            "IT infrastructure",
            "Service Desk",
            "User support",
            "Troubleshooting",
            "Hardware and software",
            "Windows",
            "macOS · iOS · Android",
            "Wi-Fi networks",
            "Digital certificates",
            "Microsoft Teams",
            "Cisco · Huawei · Avaya",
          ],
          learningKeywords: [],
        },
        {
          id: "fullstack",
          title: "Junior Full Stack Developer",
          description:
            "React and TypeScript web projects. Available for remote, on-site, or hybrid work.",
          tag: "Junior Full Stack · Junior Front-end · Junior Back-end",
          file: "/curriculos/Samuel-Almeida-Junior-Full-Stack-Developer-EN.pdf",
          keywords: [
            "React",
            "Next.js",
            "TypeScript",
            "JavaScript",
            "HTML5 · CSS3",
            "Vite",
            "REST APIs",
            "Git · GitHub",
            "Responsive design",
            "Web accessibility",
            "Junior Full Stack Developer",
            "Junior Front-end Developer",
            "Junior Back-end Developer",
            "Node.js",
            "Java",
            "Spring Boot",
            "SQL",
            "Docker",
          ],
          learningKeywords: [],
        },
        {
          id: "soc",
          title: "Cybersecurity",
          description:
            "Currently studying the SOC Analyst learning path at Alura. A dedicated resume will follow as the training progresses.",
          tag: "SOC learning path · Alura",
          file: null,
          keywords: [],
          learningKeywords: ["SOC · cybersecurity"],
        },
      ],
    },
    footer: {
      eyebrow: "Let's talk",
      title: "Technology is better when we build it together.",
      intro:
        "I'm available for job proposals and opportunities where I can contribute and keep growing.",
      contacts: {
        label: "Channels for job opportunities",
        whatsapp: "WhatsApp",
        teams: "Microsoft Teams",
        email: "Email",
        github: "GitHub",
        linkedin: "LinkedIn",
        discord: "Discord",
      },
      location: "Brasília, DF · Brazil",
      rights: "Made by Samuel Almeida",
      top: "Back to top ↑",
    },
  },
};

export type Locale = keyof typeof content;
export type PortfolioContent = (typeof content)["pt"];
