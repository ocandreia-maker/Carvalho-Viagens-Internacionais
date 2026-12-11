export const INTEREST_FORM_URL = 'https://forms.gle/xXYj6Mf2Er6PNVfa8';

export type RegionFilter = 'Todos' | 'Europa' | 'Ásia' | 'Américas';

export interface TravelPackage {
  id: string;
  title: string;
  country: string;
  region: Exclude<RegionFilter, 'Todos'>;
  durationDays: number;
  hotelTier: string;
  departureWindow: string;
  priceBrl: string;
  installments: string;
  summary: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  itinerary: {
    day: string;
    title: string;
    detail: string;
  }[];
  includedItems: string[];
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_amalfi_coast_1797028213785.jpg',
  alt: 'Vista panorâmica da Costa Amalfitana na Itália ao entardecer com vilarejo à beira-mar e águas azul-profundo',
  caption: 'Costa Amalfitana, Itália · Temporada 2026',
};

export const TRAVEL_PACKAGES: TravelPackage[] = [
  {
    id: 'italia-roma-amalfi',
    title: 'Roma Clássica & Costa Amalfitana',
    country: 'Itália',
    region: 'Europa',
    durationDays: 11,
    hotelTier: 'Hotelaria 4★ central',
    departureWindow: 'Maio a Outubro de 2026',
    priceBrl: 'R$ 13.890',
    installments: '12x de R$ 1.157 sem juros',
    summary:
      'Combine o patrimônio histórico de Roma e o Vaticano com travessias de trem de alta velocidade até Positano, Ravello e a Ilha de Capri.',
    image: '/src/assets/images/pkg_italy_rome_1797028214003.jpg',
    imageAlt: 'Praça histórica em Roma com arquitetura clássica em pedra e ciprestes sob luz dourada da tarde',
    featured: true,
    itinerary: [
      {
        day: 'Dias 1 a 4',
        title: 'Roma Antiga & Museus do Vaticano',
        detail: 'Chegada com traslado privativo, caminhada guiada pelo Coliseu, Fórum Romano e acesso antecipado à Capela Sistina.',
      },
      {
        day: 'Dias 5 a 7',
        title: 'Sorrento, Positano e Amalfi',
        detail: 'Trem Frecciarossa para Nápoles e motorista privativo pela estrada panorâmica até a Costa Amalfitana com passeio de barco em Capri.',
      },
      {
        day: 'Dias 8 a 11',
        title: 'Ravello & Retorno ao Brasil',
        detail: 'Degustação em vinícola aos pés do Vesúvio, tarde livre nos jardins da Villa Cimbrone e traslado ao aeroporto internacional.',
      },
    ],
    includedItems: [
      'Passagem aérea internacional ida e volta com bagagem despachada (23 kg)',
      '10 noites em hotéis 4★ selecionados com café da manhã diário',
      'Bilhetes de trem de alta velocidade Roma – Nápoles – Roma',
      'Seguro viagem internacional com cobertura de US$ 60.000',
    ],
  },
  {
    id: 'japao-toquio-quioto',
    title: 'Tóquio & Quioto Imperial',
    country: 'Japão',
    region: 'Ásia',
    durationDays: 12,
    hotelTier: 'Hotelaria 4★ & Ryokan',
    departureWindow: 'Abril, Outubro e Novembro de 2026',
    priceBrl: 'R$ 17.450',
    installments: '12x de R$ 1.454 sem juros',
    summary:
      'Da arquitetura contemporânea de Shibuya aos templos de bambu e lanternas de madeira de Gion, com Shinkansen e pernoite em ryokan tradicional.',
    image: '/src/assets/images/pkg_japan_kyoto_1797028214229.jpg',
    imageAlt: 'Rua histórica de madeira em Gion, Quioto, ao anoitecer com lanternas acesas sobre calçamento de pedra',
    itinerary: [
      {
        day: 'Dias 1 a 5',
        title: 'Tóquio & Monte Fuji',
        detail: 'Hospedagem em Shinjuku ou Ginza, visita a Asakusa, mercado de Tsukiji e excursão de dia inteiro à região dos Cinco Lagos do Fuji.',
      },
      {
        day: 'Dias 6 a 9',
        title: 'Quioto Histórica & Nara',
        detail: 'Viagem no trem-bala Shinkansen, floresta de Arashiyama, santuário Fushimi Inari e passeio cultural por Gion ao entardecer.',
      },
      {
        day: 'Dias 10 a 12',
        title: 'Hakone & Retorno',
        detail: 'Experiência em ryokan com jantar kaiseki tradicional e águas termais onsen antes do embarque de volta.',
      },
    ],
    includedItems: [
      'Voos internacionais com despacho de bagagem e assistência no embarque',
      'Passe ferroviário regional incluindo trecho em trem-bala Shinkansen',
      '11 noites de hospedagem (incluindo 1 noite em ryokan com jantar e café)',
      'Suporte em português via WhatsApp durante todo o roteiro na Ásia',
    ],
  },
  {
    id: 'grecia-santorini-atenas',
    title: 'Ilhas Gregas: Atenas & Santorini',
    country: 'Grécia',
    region: 'Europa',
    durationDays: 9,
    hotelTier: 'Hotéis Boutique 4★/5★',
    departureWindow: 'Junho a Setembro de 2026',
    priceBrl: 'R$ 14.620',
    installments: '12x de R$ 1.218 sem juros',
    summary:
      'Acrópole de Atenas combinada a cinco noites à beira da caldeira de Oia e travessia em catamarã pelas águas cristalinas do Mar Egeu.',
    image: '/src/assets/images/pkg_greece_santorini_1797028214567.jpg',
    imageAlt: 'Terraços brancos de Oia em Santorini com vista aberta para o Mar Egeu azul-cobalto ao pôr do sol',
    itinerary: [
      {
        day: 'Dias 1 a 3',
        title: 'Atenas & Acrópole',
        detail: 'Visita guiada ao Partenon e ao Museu da Acrópole, além de caminhada gastronômica pelo bairro histórico de Plaka.',
      },
      {
        day: 'Dias 4 a 7',
        title: 'Santorini & Navegação pela Caldeira',
        detail: 'Voo doméstico para a ilha, hospedagem em suíte com vista mar, passeio de catamarã ao pôr do sol e degustação de vinhos vulcânicos.',
      },
      {
        day: 'Dias 8 a 9',
        title: 'Retorno via Atenas',
        detail: 'Manhã livre em Fira e conexão programada para o voo internacional de retorno ao Brasil.',
      },
    ],
    includedItems: [
      'Aéreo internacional ida e volta + trechos internos Atenas / Santorini',
      '8 noites em hotéis boutique selecionados com café da manhã',
      'Passeio de catamarã pela caldeira com almoço mediterrâneo a bordo',
      'Traslados privativos aeroporto–hotel e seguro viagem completo',
    ],
  },
  {
    id: 'chile-patagonia',
    title: 'Patagônia Chilena & Torres del Paine',
    country: 'Chile',
    region: 'Américas',
    durationDays: 7,
    hotelTier: 'Lodges de Montanha 4★',
    departureWindow: 'Setembro a Março',
    priceBrl: 'R$ 9.780',
    installments: '12x de R$ 815 sem juros',
    summary:
      'Expedição fotográfica e de conforto pelos maciços graníticos de Torres del Paine, lagos glaciais turquesa e navegação até a geleira Grey.',
    image: '/src/assets/images/pkg_patagonia_chile_1797028214921.jpg',
    imageAlt: 'Picos graníticos de Torres del Paine na Patagônia Chilena refletidos em lago glacial turquesa ao amanhecer',
    itinerary: [
      {
        day: 'Dias 1 a 2',
        title: 'Santiago & Puerto Natales',
        detail: 'Voo direto para Santiago e conexão para Puerto Natales com recepção no lodge às margens do fiorde Última Esperanza.',
      },
      {
        day: 'Dias 3 a 5',
        title: 'Parque Nacional Torres del Paine',
        detail: 'Circuitos panorâmicos pelos mirantes Cuernos del Paine, Lago Pehoé e navegação até a parede frontal da Geleira Grey.',
      },
      {
        day: 'Dias 6 a 7',
        title: 'Estância Patagônica & Retorno',
        detail: 'Almoço típico em estância local e voos coordenados de regresso ao Brasil.',
      },
    ],
    includedItems: [
      'Passagem aérea Brasil – Santiago – Puerto Natales (ida e volta)',
      '6 noites em lodges selecionados com café da manhã e dois jantares',
      'Ingressos ao Parque Nacional e navegação pelo Lago Grey',
      'Seguro viagem internacional com cobertura para atividades de natureza',
    ],
  },
  {
    id: 'franca-paris-loire',
    title: 'Paris & Castelos do Vale do Loire',
    country: 'França',
    region: 'Europa',
    durationDays: 9,
    hotelTier: 'Hotelaria Boutique 4★',
    departureWindow: 'Abril a Outubro de 2026',
    priceBrl: 'R$ 13.190',
    installments: '12x de R$ 1.099 sem juros',
    summary:
      'Hospedagem no coração de Saint-Germain-des-Prés, cruzeiro noturno pelo Sena e dois dias pelos châteaux renascentistas de Chambord e Chenonceau.',
    image: '/src/assets/images/pkg_paris_loire_1797028215338.jpg',
    imageAlt: 'Fachadas clássicas parisienses às margens do rio Sena sob luz suave da manhã e ponte de pedra histórica',
    itinerary: [
      {
        day: 'Dias 1 a 5',
        title: 'Paris Essencial & Bairros Históricos',
        detail: 'Roteiro a pé por Le Marais e Île de la Cité, ingresso com hora marcada para o Louvre e navegação privativa pelo rio Sena.',
      },
      {
        day: 'Dias 6 a 7',
        title: 'Vale do Loire & Degustação de Vinhos',
        detail: 'Deslocamento em veículo executivo até Amboise com visitas guiadas aos castelos de Chenonceau e Chambord.',
      },
      {
        day: 'Dias 8 a 9',
        title: 'Montmartre & Embarque',
        detail: 'Última tarde livre nas galerias parisienses e traslado privativo ao aeroporto Charles de Gaulle.',
      },
    ],
    includedItems: [
      'Aéreo internacional direto ou com conexão única + bagagem 23 kg',
      '8 noites em hotelaria 4★ bem localizada com café da manhã francês',
      'Ingressos reservados para Louvre, Chenonceau e Chambord sem filas',
      'Traslados aeroporto–hotel privativos e assistência integral em português',
    ],
  },
];

export const INCLUSION_PILLARS = [
  {
    number: '01.',
    title: 'Aéreo internacional com franquia garantida',
    description:
      'Emitimos suas passagens com companhias aéreas regulares, bagagem despachada de 23 kg incluída e conexões planejadas para evitar esperas longas.',
  },
  {
    number: '02.',
    title: 'Hotelaria auditada pela localização',
    description:
      'Selecionamos hotéis 4★ e 5★ a curta distância a pé de centros históricos e estações centrais — nada de hospedagens afastadas para baratear o pacote.',
  },
  {
    number: '03.',
    title: 'Traslados, trens e ingressos coordenados',
    description:
      'Do motorista esperando no desembarque aos trechos de trem-bala e entradas com hora marcada em museus, você já embarca com os vouchers emitidos.',
  },
  {
    number: '04.',
    title: 'Consultoria de documentação e suporte 24h',
    description:
      'Orientação clara sobre vistos, passaporte, seguro viagem internacional obrigatório e atendimento direto em português durante toda a viagem.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01.',
    title: 'Manifeste seu interesse no formulário',
    description:
      'Clique em “Tenho interesse”, informe o destino desejado, a previsão de datas e quantas pessoas vão viajar em menos de dois minutos.',
  },
  {
    step: '02.',
    title: 'Receba seu roteiro detalhado em até 24h',
    description:
      'Um especialista internacional prepara opções de voos, hotéis reais com mapa e valor fechado em reais com parcelamento em até 12x.',
  },
  {
    step: '03.',
    title: 'Embarque com tudo emitido e acompanhado',
    description:
      'Após a aprovação, entregamos seu dossiê digital e impresso com reservas, seguros e contato direto da equipe de plantão.',
  },
];

export const TRAVELER_METRICS = [
  {
    value: '98,4%',
    label: 'Índice de aprovação pós-viagem registrado nas pesquisas de retorno de 2025',
  },
  {
    value: '4.200+',
    label: 'Viajantes brasileiros embarcados em roteiros internacionais desde 2019',
  },
  {
    value: '0 taxas',
    label: 'Transparência integral no orçamento: impostos e IOF apresentados antes do fechamento',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Mariana Alencar & Rodrigo Viana',
    origin: 'São Paulo, SP · Médica e Arquiteto',
    trip: 'Roma Clássica & Costa Amalfitana (Outubro)',
    quote:
      'Queríamos fazer Roma e Positano sem passar horas pesquisando conexões de trem e balsa. A Meridiano ajustou os hotéis perto das estações e incluiu o traslado em Nápoles; em dez dias não tivemos um único imprevisto logístico.',
  },
  {
    name: 'Henrique Bastos',
    origin: 'Curitiba, PR · Diretor Financeiro',
    trip: 'Tóquio & Quioto Imperial (Novembro)',
    quote:
      'A barreira do idioma no Japão era minha maior preocupação antes de fechar. Recebemos os passes do Shinkansen já validados, recomendações precisas de restaurantes e retorno imediato no WhatsApp sempre que precisamos adaptar um passeio.',
  },
  {
    name: 'Camila Duarte',
    origin: 'Belo Horizonte, MG · Advogada',
    trip: 'Patagônia Chilena & Torres del Paine (Janeiro)',
    quote:
      'Eu tinha receio de pacotes engessados em grupo grande. O roteiro veio com passeios em grupos pequenos, tempo livre para fotografar os lagos glaciais e orçamento fechado em reais antes mesmo da emissão das passagens.',
  },
];
