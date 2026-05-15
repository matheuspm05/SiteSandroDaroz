import assetPath from '../utils/assetPath'

export const dentist = {
  name: 'Dr. Sandro Daroz',
  cro: 'CRO-ES 2549',
  specialty: 'Implantodontia',
  experience: 'Mais de 30 anos de experiência',
  heroEyebrow: 'Implantodontia em Cachoeiro de Itapemirim\ne Vitória',
  heroTitle: 'Dr. Sandro Daroz',
  heroStatement:
    'Odontologia conduzida com experiência, clareza e atenção real a cada etapa do tratamento.',
  heroDescription:
    'Há mais de 30 anos, o Dr. Sandro une implantodontia, escuta cuidadosa e explicações objetivas para que cada paciente entenda o próprio caso antes de decidir o próximo passo.',
  description:
    'Com uma trajetória consolidada na odontologia e atuação voltada à implantodontia, o Dr. Sandro Daroz construiu um atendimento que combina precisão técnica com proximidade. A avaliação é feita com calma, o plano é explicado com clareza e cada indicação considera saúde, função, estética e bem-estar.',
  portrait: assetPath('images/foto sandro perfil.png'),
}

export const heroStats = [
  { value: '30+', label: 'anos de experiência' },
  { value: 'Implantes', label: 'especialidade em destaque' },
  { value: '2', label: 'consultórios no ES' },
]

export const highlights = [
  'Atendimento claro e próximo',
  'Planejamento individualizado',
  'Foco em implantodontia',
  'CRO-ES 2549',
]

export const aboutContent = {
  eyebrow: 'Sobre',
  title: 'Uma odontologia que explica antes de indicar.',
}

export const trustContent = {
  eyebrow: 'Por que escolher',
  title: 'Confiança se constrói nos detalhes.',
}

export const trustReasons = [
  {
    title: 'Experiência que orienta',
    description:
      'Mais de três décadas de prática ajudam a transformar dúvidas em decisões bem explicadas.',
  },
  {
    title: 'Avaliação antes da pressa',
    description:
      'Cada tratamento começa entendendo o caso, a saúde bucal e o que realmente faz sentido para o paciente.',
  },
  {
    title: 'Cuidado com continuidade',
    description:
      'Implantes, estética e prevenção são pensados como parte de um plano de saúde oral completo.',
  },
]

export const clinics = [
  {
    id: 'cachoeiro',
    city: 'Cachoeiro de Itapemirim - ES',
    address:
      'R. Dom Fernando, 14 - Independência, Cachoeiro de Itapemirim - ES, 29306-350',
    whatsapp: '5528999021409',
    whatsappDisplay: '(28) 99902-1409',
    schedule: 'Horário em breve',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=R.%20Dom%20Fernando%2C%2014%20-%20Independ%C3%AAncia%2C%20Cachoeiro%20de%20Itapemirim%20-%20ES%2C%2029306-350',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=R.%20Dom%20Fernando%2C%2014%20-%20Independ%C3%AAncia%2C%20Cachoeiro%20de%20Itapemirim%20-%20ES%2C%2029306-350&output=embed',
    note: 'Atendimento próximo para pacientes do sul do Espírito Santo.',
  },
  {
    id: 'vitoria',
    city: 'Vitória - ES',
    address:
      'Rua Constante Sodré, 750 - Ed. New York Plaza, salas 413/414, Santa Lúcia, Vitória - ES',
    reference: 'Em frente ao Colégio Primeiro Mundo.',
    whatsapp: '5527988790247',
    whatsappDisplay: '(27) 98879-0247',
    schedule: 'Horário em breve',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Rua%20Constante%20Sodr%C3%A9%2C%20750%20-%20Ed.%20New%20York%20Plaza%2C%20Santa%20L%C3%BAcia%2C%20Vit%C3%B3ria%20-%20ES',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=Rua%20Constante%20Sodr%C3%A9%2C%20750%20-%20Ed.%20New%20York%20Plaza%2C%20Santa%20L%C3%BAcia%2C%20Vit%C3%B3ria%20-%20ES&output=embed',
    note: 'Uma segunda opção de atendimento para quem está na capital.',
  },
]

export const clinicsContent = {
  eyebrow: 'Consultórios',
  title: 'Dois endereços, o mesmo cuidado.',
  description:
    'Escolha o local mais conveniente para sua avaliação e fale com a equipe pelo WhatsApp do consultório desejado.',
}

export const treatmentsIntro = {
  eyebrow: 'Tratamentos',
  title: 'A melhor indicação começa por entender o seu caso.',
  description:
    'A avaliação odontológica é a porta de entrada. A partir dela, o plano pode envolver prevenção, estética ou reabilitação, sempre com foco no que é adequado para você.',
}

export const treatments = [
  {
    id: 'implantes',
    title: 'Implantes dentários',
    description:
      'Planejamento para reposição de dentes com atenção à função mastigatória, estética e segurança do tratamento.',
    icon: 'tooth',
    role: 'featured',
  },
  {
    id: 'avaliacao',
    title: 'Avaliação odontológica',
    description:
      'Primeira consulta para ouvir sua queixa, examinar o caso e indicar o caminho mais adequado.',
    icon: 'clipboard',
    role: 'entry',
  },
  {
    id: 'limpeza',
    title: 'Limpeza',
    description:
      'Cuidado preventivo para manter a saúde bucal acompanhada ao longo do tempo.',
  },
  {
    id: 'clareamento',
    title: 'Clareamento dental',
    description:
      'Tratamento estético planejado de acordo com a avaliação profissional.',
  },
  {
    id: 'restauracao',
    title: 'Restauração',
    description:
      'Recuperação de dentes comprometidos por cáries, fraturas ou desgaste.',
  },
  {
    id: 'facetas',
    title: 'Facetas e lentes de contato dental',
    description:
      'Procedimentos indicados para harmonizar forma, cor e proporção do sorriso.',
  },
  {
    id: 'extracao',
    title: 'Extração',
    description:
      'Procedimento realizado quando há indicação clínica e acompanhamento adequado.',
  },
]

export const galleryContent = {
  eyebrow: 'Consultórios',
  title: 'Espaços preparados para receber com tranquilidade.',
  description:
    'Ambientes claros, organizados e acolhedores ajudam a tornar cada visita mais tranquila desde a chegada.',
}

export const galleryImages = [
  {
    id: 1,
    src: assetPath('images/generated/clinic-interior.webp'),
    alt: 'Sala clínica odontológica moderna',
    layout: 'featured',
  },
  {
    id: 2,
    src: assetPath('images/generated/reception.webp'),
    alt: 'Recepção acolhedora de consultório odontológico',
    layout: 'stacked',
  },
  {
    id: 3,
    src: assetPath('images/generated/facade.webp'),
    alt: 'Fachada moderna de consultório odontológico',
    layout: 'stacked',
  },
  {
    id: 4,
    src: assetPath('images/generated/hero-dentist.webp'),
    alt: 'Profissional em ambiente odontológico',
    layout: 'wide',
  },
]

export const ctaContent = {
  eyebrow: 'Primeiro passo',
  title:
    'Agende uma avaliação e entenda com clareza o melhor tratamento para o seu caso.',
  description:
    'O primeiro contato é feito pelo WhatsApp: por lá, você pode tirar dúvidas, combinar o agendamento com a equipe.',
  buttonLabel: 'Agendar pelo WhatsApp',
}

export const footerContent = {
  eyebrow: 'Contato',
  description:
    'Atendimento em Cachoeiro de Itapemirim e Vitória, com foco em implantodontia e cuidado odontológico humanizado.',
  disclaimer:
    'As informações deste site não substituem uma avaliação profissional presencial.',
}

export const socialLinks = {
  instagram: 'https://www.instagram.com/drsandrodaroz/',
}

export const navItems = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Tratamentos', href: '#tratamentos' },
  { label: 'Consultórios', href: '#consultorios' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Contato', href: '#contato' },
]
