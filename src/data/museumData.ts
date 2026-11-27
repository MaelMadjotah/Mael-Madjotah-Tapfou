export type MediaType = 'image' | 'video';

export interface MusicTrack {
  title: string;
  ensemble: string;
  tradition: 'Pinpeat' | 'Mohori' | 'Musique de cour khmère';
  youtubeVideoId: string;
  youtubeStartSeconds?: number;
  youtubeWatchUrl: string;
  officialLinks: { label: string; url: string }[];
  synthProfile: {
    tempoBpm: number;
    rootHz: number;
    pattern: number[];
    timbre: 'bright-xylophone' | 'warm-gong' | 'chamber-string' | 'ceremonial-wind';
  };
}

export interface ReimaginedVariant {
  imageUrl: string;
  title: string;
  interpretationNote: string;
}

export interface AngleView {
  id: string;
  label: string;
  caption: string;
  type: 'image' | 'video';
  src: string;
  objectPosition?: string;
  zoomScale?: number;
}

export interface MuseumArtwork {
  id: string;
  mediaNumber: number;
  title: string;
  subtitle: string;
  mediaType: MediaType;
  mediaUrl: string;
  aspectClass: string;
  dimensionsNote: string;
  material: string;
  yearNote: string;
  music: MusicTrack;
  narrationTitle: string;
  narrationText: string;
  sculptureDetails: string[];
  reimagined?: ReimaginedVariant;
  angles?: AngleView[];
}

export const HERO_FEATURE_IMAGE =
  'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_%C3%A9cran_2026-11-27_%C3%A0_11.52.12';

export const ARTIST_ATELIER_PORTRAIT =
  'https://res.cloudinary.com/g89slk3o/image/upload/v1795792736/img-6654-960x640.jpg';

export const MUSEUM_ARTWORKS: MuseumArtwork[] = [
  {
    id: 'media-1',
    mediaNumber: 1,
    title: 'Les Deux Gardiennes aux Tresses',
    subtitle: 'Silhouettes dressées dans la clairière de la Dhuys',
    mediaType: 'image',
    mediaUrl:
      'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_écran_2026-11-27_à_14.37.20',
    aspectClass: 'aspect-[3/4]',
    dimensionsNote: 'Calcaire monumental · env. 2,80 m',
    material: "Pierre calcaire de l'ancien aqueduc de la Dhuys",
    yearNote: 'Sculpture du Jardin de Chessy',
    music: {
      title: 'Si Nuorn',
      ensemble: 'The Pinn Peat Orchestra of Wat Rajabo',
      tradition: 'Pinpeat',
      youtubeVideoId: '7R2cCodRBgE',
      youtubeStartSeconds: 2482,
      youtubeWatchUrl: 'https://www.youtube.com/watch?v=7R2cCodRBgE&t=2482s',
      officialLinks: [
        {
          label: 'Album officiel (Bandcamp)',
          url: 'https://prophet-label.bandcamp.com/album/khm-re-cambodge-musique-khm-re',
        },
        {
          label: 'Écouter sur YouTube',
          url: 'https://www.youtube.com/watch?v=7R2cCodRBgE&t=2482s',
        },
      ],
      synthProfile: {
        tempoBpm: 68,
        rootHz: 261.63,
        pattern: [0, 2, 4, 5, 4, 2, 1, 0],
        timbre: 'bright-xylophone',
      },
    },
    narrationTitle: 'Légende des Sœurs du Passage',
    narrationText:
      "Interprétation artistique libre. Devant la lisière du bois, deux silhouettes élancées semblent détourner leur regard vers un horizon invisible. Leurs longues tresses sculptées dans le calcaire tombent comme des rivières figées le long de leur dos. Dans cet imaginaire, elles sont les gardiennes silencieuses de l'eau disparue, deux sœurs changées en pierre pour veiller sur le sentier de la Dhuys.",
    sculptureDetails: [
      'Tresses profondément ciselées descendant entre les omoplates',
      'Patine naturelle grise et mousse claire sur les hanches de calcaire',
      'Dialogue spatial entre les deux figures alignées le long du chemin',
    ],
    reimagined: {
      imageUrl: '/src/assets/images/reimagined_braided_sisters_1795791059511.jpg',
      title: 'Les Veilleuses du Sentier',
      interpretationNote:
        'Interprétation artistique imaginée à partir des sculptures originales de Jacques Servières.',
    },
    angles: [
      {
        id: 'm1-back',
        label: 'Vue arrière complète',
        caption: 'Perspective depuis le sentier mettant en valeur la verticalité et la seconde figure.',
        type: 'image',
        src: 'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_écran_2026-11-27_à_14.37.20',
        objectPosition: '50% 50%',
      },
      {
        id: 'm1-braid',
        label: 'Gros plan — La tresse minérale',
        caption: 'Détail du tressage sculpté dans le bloc brut et de la patine du temps.',
        type: 'image',
        src: 'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_écran_2026-11-27_à_14.37.20',
        objectPosition: '38% 22%',
        zoomScale: 2.1,
      },
      {
        id: 'm1-pair',
        label: 'Perspective — La seconde figure',
        caption: 'Mise en perspective de la deuxième statue dans le lointain arboré.',
        type: 'image',
        src: 'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_écran_2026-11-27_à_14.37.20',
        objectPosition: '85% 38%',
        zoomScale: 2.2,
      },
    ],
  },
  {
    id: 'media-2',
    mediaNumber: 2,
    title: "Le Penseur Monolithique et le Portail d'Angkor",
    subtitle: 'Dialogue entre recueillement et architecture sacrée',
    mediaType: 'image',
    mediaUrl:
      'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_%C3%A9cran_2026-11-27_%C3%A0_12.03.38',
    aspectClass: 'aspect-[4/3]',
    dimensionsNote: 'Ensemble monumental · jusqu’à 3,80 m',
    material: "Blocs d'appareil de l'aqueduc bombardé en 1939",
    yearNote: 'Composition emblématique du jardin',
    music: {
      title: "Reamker's Airs",
      ensemble: 'The Pinn Peat Orchestra of Wat Rajabo',
      tradition: 'Pinpeat',
      youtubeVideoId: '7R2cCodRBgE',
      youtubeStartSeconds: 1834,
      youtubeWatchUrl: 'https://www.youtube.com/watch?v=7R2cCodRBgE&t=1834s',
      officialLinks: [
        {
          label: 'Album officiel (Bandcamp)',
          url: 'https://prophet-label.bandcamp.com/album/khm-re-cambodge-musique-khm-re',
        },
        {
          label: 'Écouter sur YouTube',
          url: 'https://www.youtube.com/watch?v=7R2cCodRBgE&t=1834s',
        },
      ],
      synthProfile: {
        tempoBpm: 62,
        rootHz: 220.0,
        pattern: [0, 3, 4, 7, 5, 4, 2, 0],
        timbre: 'warm-gong',
      },
    },
    narrationTitle: "L'Ancien du Seuil",
    narrationText:
      "Interprétation artistique libre. Assis à même la terre, les bras repliés sur ses genoux, ce visage allongé porte le calme des grandes statues khmères et des colosses insulaires. Derrière lui se dresse une arche de blocs assemblés où grimpent des silhouettes de pierre. Il semble écouter le vent qui traverse l'ouverture, comme un sage gardant la mémoire d'un temple reconstruit après la tourmente.",
    sculptureDetails: [
      'Visage monolithique orienté de profil vers la lumière',
      'Arche en appareil sec évoquant les portails anciens d’Angkor',
      'Figures sculptées gravissant les voussoirs de l’arc',
    ],
    reimagined: {
      imageUrl: '/src/assets/images/reimagined_monolith_thinker_1795791058552.jpg',
      title: 'Le Sage devant le Portail',
      interpretationNote:
        'Interprétation artistique imaginée à partir des sculptures originales de Jacques Servières.',
    },
    angles: [
      {
        id: 'm2-full',
        label: 'Vue générale du site',
        caption: "Mise en scène du Penseur face à l'arche et aux autres stèles du jardin.",
        type: 'image',
        src: 'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_%C3%A9cran_2026-11-27_%C3%A0_12.03.38',
        objectPosition: '50% 50%',
      },
      {
        id: 'm2-profile',
        label: 'Profil du Penseur monolithique',
        caption: 'Focus sur le visage sombre patiné par la pluie et les bras croisés.',
        type: 'image',
        src: 'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_%C3%A9cran_2026-11-27_%C3%A0_12.03.38',
        objectPosition: '22% 48%',
        zoomScale: 1.9,
      },
      {
        id: 'm2-arch',
        label: "Détail — L'arche aux figures",
        caption: "Observation des blocs assemblés et des silhouettes animant l'arc de pierre.",
        type: 'image',
        src: 'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_%C3%A9cran_2026-11-27_%C3%A0_12.03.38',
        objectPosition: '66% 52%',
        zoomScale: 2.0,
      },
    ],
  },
  {
    id: 'media-3',
    mediaNumber: 3,
    title: 'Orbite sur le Jardin de Pierre',
    subtitle: 'Survol aérien et lecture spatiale des monolithes',
    mediaType: 'video',
    mediaUrl:
      'https://res.cloudinary.com/g89slk3o/video/upload/v1795789930/orbite_sculpture_drone.mp4',
    aspectClass: 'aspect-video',
    dimensionsNote: 'Séquence vidéo par drone · Mouvement orbital',
    material: 'Vue d’ensemble en plein air — Chessy',
    yearNote: 'Espace 1 & Espace 3',
    music: {
      title: 'Nang Sbêk Thom',
      ensemble: 'Pinpeat Orchestra of Siemreap-Angkor',
      tradition: 'Pinpeat',
      youtubeVideoId: 'wDM2p2wKRYo',
      youtubeWatchUrl: 'https://www.youtube.com/watch?v=wDM2p2wKRYo',
      officialLinks: [
        {
          label: 'Notice officielle Smithsonian Folkways',
          url: 'https://folkways.si.edu/pinpeat-orchestra-of-the-shadow-theater-of-siemreap-angkor-chhuon/nang-sbek-thom/music/track/smithsonian',
        },
        {
          label: 'Enregistrement vérifié (YouTube)',
          url: 'https://www.youtube.com/watch?v=wDM2p2wKRYo',
        },
      ],
      synthProfile: {
        tempoBpm: 76,
        rootHz: 246.94,
        pattern: [0, 4, 2, 5, 7, 5, 4, 2],
        timbre: 'warm-gong',
      },
    },
    narrationTitle: "Les Ombres d'Angkor en Seine-et-Marne",
    narrationText:
      "Interprétation artistique libre. Vue du ciel, la prairie de la Dhuys révèle un sanctuaire silencieux. Tout comme les grandes figures découpées du théâtre d'ombres cambodgien Nang Sbêk Thom, chaque pierre dressée projette sur l'herbe l'ombre d'un mythe ancien. L'œil qui tourne autour de la sculpture découvre soudain des visages cachés que l'on ne devinait pas depuis le sol.",
    sculptureDetails: [
      'Circulation complète autour de l’œuvre dans son écrin végétal',
      'Lecture des volumes bruts et des arêtes taillées à la main',
      'Mise en relation avec les arbres bordant l’ancien tracé de l’aqueduc',
    ],
  },
  {
    id: 'media-4',
    mediaNumber: 4,
    title: "L'Arche de la Ronde Céleste (Soleil zénithal)",
    subtitle: 'Chœur de figures gravissant la clé de voûte',
    mediaType: 'image',
    mediaUrl:
      'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_%C3%A9cran_2026-11-27_%C3%A0_11.52.12',
    aspectClass: 'aspect-[4/3]',
    dimensionsNote: 'Composition monumentale · près de 4 m',
    material: "Blocs assemblés et taillés de l'aqueduc de la Dhuys",
    yearNote: 'Pièce maîtresse de la clairière',
    music: {
      title: 'Phléng Khlom',
      ensemble: 'Pinpeat Orchestra of Siemreap-Angkor',
      tradition: 'Pinpeat',
      youtubeVideoId: 'EL1ZGDwTeAk',
      youtubeWatchUrl: 'https://www.youtube.com/watch?v=EL1ZGDwTeAk',
      officialLinks: [
        {
          label: 'Notice officielle Smithsonian Folkways',
          url: 'https://folkways.si.edu/pinpeat-orchestra-of-siemreap-angkor-chhuon/phleng-khlom/music/track/smithsonian',
        },
        {
          label: 'Enregistrement UNESCO (YouTube)',
          url: 'https://www.youtube.com/watch?v=EL1ZGDwTeAk',
        },
      ],
      synthProfile: {
        tempoBpm: 84,
        rootHz: 293.66,
        pattern: [0, 2, 3, 5, 7, 5, 3, 1],
        timbre: 'ceremonial-wind',
      },
    },
    narrationTitle: 'La Danse des Porteurs du Ciel',
    narrationText:
      "Interprétation artistique libre. Sous un ciel bleu franc, une mêlée de corps et de créatures s'élance pour former un cercle vivant. Chacun tend les bras, cambre le dos ou s'agrippe à l'autre afin de maintenir tout en haut un lourd bloc de pierre rectangulaire — dernier fragment intact de l'aqueduc bombardé. Dans cette légende sculptée, l'humanité et les esprits unissent leurs forces pour soulever le poids de l'histoire.",
    sculptureDetails: [
      'Plus de dix figures entrelacées en ronde ascendante',
      'Bloc sommital laissé volontairement brut en souvenir du vestige d’origine',
      'Tension dynamique entre gravité et élévation',
    ],
    reimagined: {
      imageUrl: '/src/assets/images/reimagined_arch_acrobats_1795791059457.jpg',
      title: 'Les Porteurs du Vestige',
      interpretationNote:
        'Interprétation artistique imaginée à partir des sculptures originales de Jacques Servières.',
    },
    angles: [
      {
        id: 'm4-front-sun',
        label: 'Vue frontale — Lumière vive',
        caption: 'Contraste profond des reliefs sculptés sous le ciel bleu.',
        type: 'image',
        src: 'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_%C3%A9cran_2026-11-27_%C3%A0_11.52.12',
        objectPosition: '50% 50%',
      },
      {
        id: 'm4-wide-spring',
        label: 'Vue élargie — Contexte du jardin',
        caption: "Recul montrant la passerelle du parc et l'intégration paysagère.",
        type: 'image',
        src: 'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_écran_2026-11-27_à_14.41.44',
        objectPosition: '50% 50%',
      },
      {
        id: 'm4-keystone',
        label: 'Gros plan — Le bloc sommital',
        caption: "Détail des figures soutenant la pierre d'aqueduc au sommet de l'arche.",
        type: 'image',
        src: 'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_%C3%A9cran_2026-11-27_%C3%A0_11.52.12',
        objectPosition: '50% 18%',
        zoomScale: 2.2,
      },
      {
        id: 'm4-left-arch',
        label: 'Détail — Le veilleur du côté gauche',
        caption: 'Figure au visage casqué soutenant la courbe occidentale de la ronde.',
        type: 'image',
        src: 'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_%C3%A9cran_2026-11-27_%C3%A0_11.52.12',
        objectPosition: '22% 35%',
        zoomScale: 2.1,
      },
    ],
  },
  {
    id: 'media-5',
    mediaNumber: 5,
    title: 'Éveil de la Matière',
    subtitle: 'Métamorphose animée du bloc brut vers la forme vivante',
    mediaType: 'video',
    mediaUrl:
      'https://res.cloudinary.com/g89slk3o/video/upload/v1795790089/gemini_generated_video_e2dd5f7e.mp4',
    aspectClass: 'aspect-video',
    dimensionsNote: 'Séquence de création · Mouvement et lumière',
    material: 'Calcaire sculpté et interprétation numérique',
    yearNote: 'Salle 1 — Genèse des formes',
    music: {
      title: 'Buong Suong',
      ensemble: 'Pinpeat Orchestra of the Royal Ballet and choirs of the Royal Palace',
      tradition: 'Musique de cour khmère',
      youtubeVideoId: 'Ha_oqRuP5Ho',
      youtubeWatchUrl: 'https://www.youtube.com/watch?v=Ha_oqRuP5Ho',
      officialLinks: [
        {
          label: 'Écouter sur Spotify',
          url: 'https://open.spotify.com/track/73z20p4brQ4vBawAhwDO7L',
        },
        {
          label: 'Enregistrement officiel (YouTube)',
          url: 'https://www.youtube.com/watch?v=Ha_oqRuP5Ho',
        },
      ],
      synthProfile: {
        tempoBpm: 60,
        rootHz: 233.08,
        pattern: [0, 2, 5, 7, 5, 4, 2, 0],
        timbre: 'ceremonial-wind',
      },
    },
    narrationTitle: "Invocation de la Pierre Endormie",
    narrationText:
      "Interprétation artistique libre. Au rythme solennel du Buong Suong — chant royal d'offrande et de bénédiction — la pierre inerte semble respirer à nouveau. Ce que l'éclat des obus avait brisé en 1939 retrouve un souffle intérieur sous le ciseau du sculpteur. Chaque ligne dégagée de la gangue calcaire devient un geste suspendu entre terre et lumière.",
    sculptureDetails: [
      'Passage progressif de l’ébauche minérale au relief expressif',
      'Résonance avec les rituels khmers de consécration',
      'Observation du grain calcaire sous lumière rasante',
    ],
  },
  {
    id: 'media-6',
    mediaNumber: 6,
    title: 'Le Baiser de Pierre',
    subtitle: 'Tendresse gravée au cœur du bloc monumental',
    mediaType: 'video',
    mediaUrl:
      'https://res.cloudinary.com/g89slk3o/video/upload/v1795789984/baiser_statue.mp4',
    aspectClass: 'aspect-video',
    dimensionsNote: 'Séquence vidéo · Perspective intime',
    material: 'Calcaire sculpté en plein air',
    yearNote: 'Salle 1 & Salle 3',
    music: {
      title: 'Hang Meas (The Sacred Golden Bird)',
      ensemble: 'Mohori Orchestra and Choirs of the Royal Palace',
      tradition: 'Mohori',
      youtubeVideoId: 'cJfRu9BF1nk',
      youtubeWatchUrl: 'https://www.youtube.com/watch?v=cJfRu9BF1nk',
      officialLinks: [
        {
          label: 'Notice officielle Smithsonian Folkways',
          url: 'https://folkways.si.edu/mohori-orchestra-and-choirs-of-the-royal-palace/hang-meas-the-sacred-golden-bird/music/track/smithsonian',
        },
        {
          label: 'Album Royal Music (YouTube)',
          url: 'https://www.youtube.com/watch?v=cJfRu9BF1nk',
        },
      ],
      synthProfile: {
        tempoBpm: 72,
        rootHz: 293.66,
        pattern: [0, 4, 5, 7, 9, 7, 5, 4],
        timbre: 'chamber-string',
      },
    },
    narrationTitle: "L'Oiseau d'Or et l'Étreinte",
    narrationText:
      "Interprétation artistique libre. Portée par la douceur des cordes de l'orchestre Mohori évoquant Hang Meas, l'oiseau d'or sacré, cette scène révèle la part la plus intime du jardin : deux visages de pierre inclinés l'un vers l'autre. Même la roche la plus lourde garde la mémoire d'un souffle partagé, d'une alliance fragile défiant l'usure des saisons.",
    sculptureDetails: [
      'Courbes adoucies contrastant avec la rugosité des blocs bruts',
      'Jeu d’ombres changeant au fil de la rotation de la caméra',
      'Expression de sérénité et d’union dans la matière minérale',
    ],
  },
  {
    id: 'media-7',
    mediaNumber: 7,
    title: "L'Arche de la Ronde Céleste (Lumière de Printemps)",
    subtitle: 'Perspective paysagère au cœur du Jardin de Chessy',
    mediaType: 'image',
    mediaUrl:
      'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_écran_2026-11-27_à_14.41.44',
    aspectClass: 'aspect-[4/3]',
    dimensionsNote: 'Vue d’ensemble · Jardin de sculptures de la Dhuys',
    material: 'Calcaire patiné dans son environnement verdoyant',
    yearNote: 'Perspective printanière',
    music: {
      title: 'Traditional Cambodian Pin Peat Music',
      ensemble: 'Ensemble traditionnel Pinpeat',
      tradition: 'Pinpeat',
      youtubeVideoId: 'WPT5UsOs3Zg',
      youtubeWatchUrl: 'https://www.youtube.com/watch?v=WPT5UsOs3Zg',
      officialLinks: [
        {
          label: 'Enregistrement cérémoniel vérifié (YouTube)',
          url: 'https://www.youtube.com/watch?v=WPT5UsOs3Zg',
        },
      ],
      synthProfile: {
        tempoBpm: 74,
        rootHz: 261.63,
        pattern: [0, 2, 4, 7, 5, 4, 2, 1],
        timbre: 'bright-xylophone',
      },
    },
    narrationTitle: 'Le Sanctuaire dans l’Herbe Haute',
    narrationText:
      "Interprétation artistique libre. Sous une lumière pâle de printemps, la grande arche de figures dialogue avec la passerelle et les jeunes frondaisons de Seine-et-Marne. À travers l'ouverture centrale de la sculpture, le regard traverse le temps : la pierre de 1860, brisée en 1939 et relevée à partir de 1987, devient une fenêtre ouverte sur le paysage vivant.",
    sculptureDetails: [
      'Lecture complète du socle et de la portée horizontale de l’œuvre',
      'Contraste entre l’ivoire du calcaire lavé par la pluie et le vert tendre',
      'Dialogue architectural avec l’environnement du parc de la Dhuys',
    ],
    reimagined: {
      imageUrl: '/src/assets/images/reimagined_arch_acrobats_1795791059457.jpg',
      title: 'Les Porteurs dans la Clairière',
      interpretationNote:
        'Interprétation artistique imaginée à partir des sculptures originales de Jacques Servières.',
    },
  },
  {
    id: 'media-8',
    mediaNumber: 8,
    title: 'La Stèle au Cimier de Lune',
    subtitle: 'Totem sculpté en bas-relief parmi les arbres',
    mediaType: 'image',
    mediaUrl:
      'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_écran_2026-11-27_à_14.43.21',
    aspectClass: 'aspect-[4/3]',
    dimensionsNote: 'Stèle verticale · env. 3,40 m',
    material: 'Monolithe calcaire sculpté en haut et bas-relief',
    yearNote: 'Secteur nord du jardin',
    music: {
      title: 'Ancient Khmer Royal Court Music',
      ensemble: 'Pinpeat de la Cour Royale à Angkor Vat',
      tradition: 'Musique de cour khmère',
      youtubeVideoId: 'xIv7yqiyeeI',
      youtubeWatchUrl: 'https://www.youtube.com/watch?v=xIv7yqiyeeI',
      officialLinks: [
        {
          label: 'Enregistrement à Angkor Vat (YouTube)',
          url: 'https://www.youtube.com/watch?v=xIv7yqiyeeI',
        },
      ],
      synthProfile: {
        tempoBpm: 66,
        rootHz: 207.65,
        pattern: [0, 3, 5, 7, 8, 7, 5, 3],
        timbre: 'warm-gong',
      },
    },
    narrationTitle: 'Le Veilleur au Diadème',
    narrationText:
      "Interprétation artistique libre. Dressée seule au milieu des hautes herbes, cette stèle s'élance vers le ciel coiffée d'un large croissant organique, tel un cimier royal ou une lune naissante. Sur son fût, une nuée de petits personnages, de mains et de signes s'anime dans la pierre claire, comme si tout un peuple s'était rassemblé à l'abri de ce grand gardien immobile.",
    sculptureDetails: [
      'Coiffe sommitale en courbe asymétrique évoquant une crête ou un croissant',
      'Bas-reliefs narratifs finement gravés dans la partie inférieure',
      'Mise en réseau visuel avec les autres totems à l’arrière-plan',
    ],
    reimagined: {
      imageUrl: '/src/assets/images/reimagined_crested_guardian_1795791059733.jpg',
      title: 'Le Gardien au Cimier',
      interpretationNote:
        'Interprétation artistique imaginée à partir des sculptures originales de Jacques Servières.',
    },
    angles: [
      {
        id: 'm8-full',
        label: 'Vue frontale dans la prairie',
        caption: 'Perspective complète montrant la stèle et ses voisines dans l’herbe.',
        type: 'image',
        src: 'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_écran_2026-11-27_à_14.43.21',
        objectPosition: '50% 50%',
      },
      {
        id: 'm8-relief',
        label: 'Gros plan — Les bas-reliefs du fût',
        caption: 'Observation des personnages et motifs sculptés dans le calcaire clair.',
        type: 'image',
        src: 'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_écran_2026-11-27_à_14.43.21',
        objectPosition: '48% 58%',
        zoomScale: 2.3,
      },
      {
        id: 'm8-crest',
        label: 'Détail — La crête sommitale',
        caption: 'Silhouette organique du sommet patiné par la mousse et le vent.',
        type: 'image',
        src: 'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_écran_2026-11-27_à_14.43.21',
        objectPosition: '48% 18%',
        zoomScale: 2.2,
      },
    ],
  },
  {
    id: 'media-9',
    mediaNumber: 9,
    title: 'La Chimère au Cavalier Céleste',
    subtitle: 'Figure mi-humaine mi-équine portant un sage méditant',
    mediaType: 'image',
    mediaUrl:
      'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_écran_2026-11-27_à_14.45.19',
    aspectClass: 'aspect-[4/3]',
    dimensionsNote: 'Totem sur fût cylindrique · env. 3,10 m',
    material: 'Calcaire sculpté sur socle minéral sombre',
    yearNote: 'Allégorie mythologique',
    music: {
      title: 'Cambodian Traditional Ceremonial Music',
      ensemble: 'Ensemble Pinpeat du temple Preah Ang Chek Ang Chorm',
      tradition: 'Pinpeat',
      youtubeVideoId: 'jWgegDkGveI',
      youtubeWatchUrl: 'https://www.youtube.com/watch?v=jWgegDkGveI',
      officialLinks: [
        {
          label: 'Enregistrement au temple de Siem Reap (YouTube)',
          url: 'https://www.youtube.com/watch?v=jWgegDkGveI',
        },
      ],
      synthProfile: {
        tempoBpm: 70,
        rootHz: 246.94,
        pattern: [0, 2, 5, 4, 7, 5, 2, 0],
        timbre: 'ceremonial-wind',
      },
    },
    narrationTitle: 'Le Messager des Deux Mondes',
    narrationText:
      "Interprétation artistique libre. Un torse puissant aux épaules larges se prolonge par un museau allongé, évoquant un cheval mythique ou un gardien des forêts khmères. Tout en haut de sa tête repose une seconde silhouette recroquevillée, paisible, portée comme une pensée silencieuse. Ensemble, la force animale et la sagesse humaine veillent sur l'horizon.",
    sculptureDetails: [
      'Superposition verticale : buste athlétique, tête animale et figure méditative',
      'Socle cylindrique sombre contrastant avec la clarté du calcaire',
      'Symétrie frontale solennelle face au visiteur',
    ],
    reimagined: {
      imageUrl: '/src/assets/images/reimagined_horse_sage_1795791061937.jpg',
      title: 'La Chimère et l’Enfant Sage',
      interpretationNote:
        'Interprétation artistique imaginée à partir des sculptures originales de Jacques Servières.',
    },
    angles: [
      {
        id: 'm9-front',
        label: 'Vue frontale complète',
        caption: 'Axe frontal mettant en évidence la superposition des trois registres.',
        type: 'image',
        src: 'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_écran_2026-11-27_à_14.45.19',
        objectPosition: '50% 50%',
      },
      {
        id: 'm9-crown',
        label: 'Gros plan — Le sage au sommet',
        caption: 'Détail de la figure lovée au sommet du crâne animal.',
        type: 'image',
        src: 'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_écran_2026-11-27_à_14.45.19',
        objectPosition: '45% 20%',
        zoomScale: 2.3,
      },
      {
        id: 'm9-torso',
        label: 'Détail — Le buste hybride',
        caption: 'Transition sculpturale entre le torse humain et la tête allongée.',
        type: 'image',
        src: 'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_écran_2026-11-27_à_14.45.19',
        objectPosition: '45% 55%',
        zoomScale: 2.0,
      },
    ],
  },
  {
    id: 'media-10',
    mediaNumber: 10,
    title: "L'Arche au Linteau des Animaux",
    subtitle: 'Porte monumentale peuplée de singes et de créatures khmères',
    mediaType: 'image',
    mediaUrl:
      'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_écran_2026-11-27_à_14.47.01',
    aspectClass: 'aspect-[3/4]',
    dimensionsNote: 'Double arche sculptée · Signée JS 95',
    material: 'Calcaire sculpté et mosaïque blanche en sous-face',
    yearNote: 'Datée 1995 (inscription JS 95)',
    music: {
      title: 'Khmer Buddhist Temple Instrumental Music',
      ensemble: 'Ensemble instrumental traditionnel Khmer',
      tradition: 'Pinpeat',
      youtubeVideoId: 'AnwIAtuJkCw',
      youtubeWatchUrl: 'https://www.youtube.com/watch?v=AnwIAtuJkCw',
      officialLinks: [
        {
          label: 'Enregistrement traditionnel vérifié (YouTube)',
          url: 'https://www.youtube.com/watch?v=AnwIAtuJkCw',
        },
      ],
      synthProfile: {
        tempoBpm: 64,
        rootHz: 220.0,
        pattern: [0, 2, 4, 5, 7, 4, 2, 0],
        timbre: 'chamber-string',
      },
    },
    narrationTitle: 'Le Pont de la Jungle Oubliée',
    narrationText:
      "Interprétation artistique libre. Deux grandes jambes voûtées s'inclinent sous le poids d'une longue corniche où se pressent singes bondissants et bêtes fabuleuses, comme sur les linteaux des temples du Bayon. Plus bas, blottie contre le pilier de pierre, une petite figure aux cheveux droits observe les passants. Ici, le bestiaire d'Angkor a pris racine au cœur de la forêt française.",
    sculptureDetails: [
      'Signature gravée « JS 95 » visible sur la jambe droite de l’arche',
      'Linteau supérieur animé d’un cortège de singes et quadrupèdes',
      'Petite figure sculptée nichée au pied du pilier droit',
    ],
    reimagined: {
      imageUrl: '/src/assets/images/reimagined_lintel_bearers_1795791061284.jpg',
      title: 'Les Porteurs du Linteau Vivant',
      interpretationNote:
        'Interprétation artistique imaginée à partir des sculptures originales de Jacques Servières.',
    },
    angles: [
      {
        id: 'm10-full',
        label: 'Vue d’ensemble en contre-plongée',
        caption: 'Mise en valeur de la voûte et du cortège animalier supérieur.',
        type: 'image',
        src: 'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_écran_2026-11-27_à_14.47.01',
        objectPosition: '50% 50%',
      },
      {
        id: 'm10-lintel',
        label: 'Gros plan — Le linteau aux singes',
        caption: 'Lecture des silhouettes animales sculptées le long de la poutre de pierre.',
        type: 'image',
        src: 'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_écran_2026-11-27_à_14.47.01',
        objectPosition: '55% 22%',
        zoomScale: 2.1,
      },
      {
        id: 'm10-figure',
        label: 'Détail — La figure et la signature JS 95',
        caption: 'Observation du personnage au pied de l’arche et de l’inscription de 1995.',
        type: 'image',
        src: 'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_écran_2026-11-27_à_14.47.01',
        objectPosition: '82% 72%',
        zoomScale: 2.2,
      },
    ],
  },
];

export interface TimelineEntry {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  mediaNote: string;
  imageUrl?: string;
  schematicType?: 'aqueduct-1860' | 'ruins-1939';
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    year: '1860',
    title: "L'AQUEDUC",
    subtitle: "L'ingénierie hydraulique du XIXe siècle",
    description:
      "L'ancien aqueduc de la Dhuys participe à l'acheminement de l'eau jusqu'au réservoir de Ménilmontant à Paris. Ses immenses blocs de pierre calcaire assurent la traversée des vallées de Seine-et-Marne.",
    mediaNote:
      'Schéma architectural de référence — Aucune photographie d’archive n’est fabriquée.',
    schematicType: 'aqueduct-1860',
  },
  {
    year: '1939',
    title: 'LA DESTRUCTION',
    subtitle: 'Les vestiges du bombardement',
    description:
      "L'aqueduc est bombardé pendant la Seconde Guerre mondiale. Ses pierres deviennent des vestiges de cette époque, dispersées et abandonnées au cœur de la végétation de Chessy.",
    mediaNote:
      'Évocation graphique des blocs fragmentés — Sans reconstitution photographique artificielle.',
    schematicType: 'ruins-1939',
  },
  {
    year: '1987',
    title: 'LA RENAISSANCE',
    subtitle: "Sous l'inspiration d'Angkor",
    description:
      "Jacques Servières commence à travailler les blocs de pierre récupérés sur le site. Il s'inspire notamment d'Angkor au Cambodge pour ses premières réalisations, réveillant la mémoire enfouie dans le calcaire.",
    mediaNote: 'Photographie réelle du site — Arche au Linteau des Animaux (JS 95)',
    imageUrl:
      'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_écran_2026-11-27_à_14.47.01',
  },
  {
    year: "AUJOURD'HUI",
    title: 'UN MUSÉE À CIEL OUVERT',
    subtitle: 'Le Jardin de la Dhuys à Chessy',
    description:
      "Une quarantaine de sculptures monumentales composent le jardin de la Dhuys à Chessy. Certaines atteignent près de quatre mètres de hauteur, formant un dialogue permanent entre patrimoine historique et nature.",
    mediaNote: 'Photographie réelle du Jardin de sculptures de la Dhuys',
    imageUrl:
      'https://res.cloudinary.com/jdqamah3/image/upload/f_auto,q_auto/Capture_d_écran_2026-11-27_à_14.41.44',
  },
];

export interface TeamMember {
  name: string;
  role: string;
  school: string;
  bio: string;
  focus: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Mael Madjotah Tapfou',
    role: 'Coordination & Conception digitale',
    school: 'EMCD Paris',
    bio: "Passionné de sport, Mael est animé par l'esprit d'équipe, le goût du challenge et le dépassement de soi. Toujours motivé à relever de nouveaux défis, il aborde chaque projet avec dynamisme, curiosité et envie d'apprendre.",
    focus: "Esprit d'équipe · Challenge · Innovation",
  },
  {
    name: 'Faty Hassak',
    role: 'Direction éditoriale & Univers sonore',
    school: 'EMCD Paris',
    bio: "Passionnée de musique et de création de contenu, Faty s'intéresse particulièrement à l'univers des réseaux sociaux, aux tendances digitales et aux nouvelles façons de communiquer. Sa créativité et sa sensibilité aux contenus numériques sont de véritables atouts pour notre projet.",
    focus: 'Musique · Création de contenu · Communication',
  },
  {
    name: 'Kaoutar Mani',
    role: 'Médiation culturelle & Ouverture',
    school: 'EMCD Paris',
    bio: "Passionnée de voyages et de découvertes, Kaoutar aime explorer de nouveaux horizons, découvrir différentes cultures et saisir de nouvelles opportunités. Curieuse et ambitieuse, elle partage avec nous le goût de l'entrepreneuriat et l'envie de construire des projets qui ont du sens.",
    focus: 'Cultures · Exploration · Entrepreneuriat',
  },
];
