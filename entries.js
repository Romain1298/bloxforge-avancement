window.BLOXFORGE_DATA = {
  updated: "03.12.2026",

  nextUp: [
    { label: "Arbres & feuillages", state: "R&D en cours", detail: "Suppression des sphères internes, passage en bouquets volumiques." },
    { label: "Falaises & terrain", state: "R&D en cours", detail: "Massif continu style Genshin à la place des blocs juxtaposés." },
    { label: "Coiffures & attaches", state: "R&D en cours", detail: "Convergence réelle des mèches dans l'élastique (suppression du vide sur C3)." },
    { label: "Accessoires modulaires", state: "Prêt", detail: "Kit hard-surface (casques, gilets, poches, armes) sur corps R15 pur." },
    { label: "Mode 2.5D HD-2D", state: "À suivre", detail: "Sprites éclairés dynamiquement avec ombres portées dans les décors 3D." }
  ],

  feed: [
    {
      date: "03 DÉC · EN COURS",
      category: "wip",
      title: "Points refusés au zoom 1:1 & nouvelles pistes",
      lead: "Les armures et l'architecture sont validées, mais les arbres, les falaises et l'attache de la queue de cheval repartent en R&D.",
      layout: "grid-4",
      items: [
        {
          type: "image",
          src: "assets/img/defaut-queue-c3.jpg",
          title: "Queue de cheval C3 (à corriger)",
          caption: "Vide entre le crâne et l'anneau + mèches non tirées vers l'attache."
        },
        {
          type: "image",
          src: "assets/img/macro-canopee-defaut.jpg",
          title: "Canopée de près (à corriger)",
          caption: "Les sphères internes ajoutées pour boucher le ciel restent visibles."
        },
        {
          type: "image",
          src: "assets/img/cible-tactique-modulaire.jpg",
          title: "Prochain chantier — Accessoires modulaires",
          caption: "Membres Blocky purs + empilement d'accessoires 3D sur points d'attache."
        },
        {
          type: "image",
          src: "assets/img/piste-25d-hd2d.jpg",
          title: "Piste à tester — Rendu 2.5D éclairé",
          caption: "Personnages 2D recevant la lumière 3D et les ombres du décor."
        }
      ]
    },
    {
      date: "03 DÉC · PASSE V4",
      category: "persos",
      title: "Chevalier & Ninja — Version v4",
      lead: "Ajout des gravures dorées, gantelets articulés, fourreau sanglé, et suppression complète des bugs de collision en course.",
      turntables: [
        {
          src: "assets/video/chevalier-v4-360.mp4",
          poster: "assets/img/chevalier-apres-v4.jpg",
          title: "Chevalier v4 · Rotation 360°",
          caption: "Armure damasquinée bleu & or, demi-cape brodée, épée et écu."
        },
        {
          src: "assets/video/ninja-v4-360.mp4",
          poster: "assets/img/ninja-apres-v4.jpg",
          title: "Ninja v4 · Rotation 360°",
          caption: "Épaulière dragon en relief, mitaines, demi-masque laqué et katana."
        }
      ],
      sliders: [
        {
          title: "Chevalier · Base R15 → v4",
          beforeImg: "assets/img/chevalier-avant-e1.jpg",
          beforeLabel: "Étape 1",
          afterImg: "assets/img/chevalier-apres-v4.jpg",
          afterLabel: "v4",
          aspect: "600 / 760"
        },
        {
          title: "Ninja · Base R15 → v4",
          beforeImg: "assets/img/ninja-avant-e1.jpg",
          beforeLabel: "Étape 1",
          afterImg: "assets/img/ninja-apres-v4.jpg",
          afterLabel: "v4",
          aspect: "800 / 1000"
        }
      ],
      layout: "grid-3",
      items: [
        {
          type: "image",
          src: "assets/img/macro-gantelet.jpg",
          title: "Gantelet articulé",
          caption: "4 doigts refermés proprement autour de la fusée."
        },
        {
          type: "image",
          src: "assets/img/macro-fourreau.jpg",
          title: "Attache du fourreau",
          caption: "Sangles cuir reliées à la ceinture, 0 contact avec la main."
        },
        {
          type: "image",
          src: "assets/img/ninja-epaule-corrigee.jpg",
          title: "Épaule en course",
          caption: "0 traversée de la manche dans l'épaulière laquée."
        },
        {
          type: "image",
          src: "assets/img/planche-03-chevalier.jpg",
          title: "Planche complète — Chevalier v4",
          caption: "Repos, marche, course, garde et vues de détail."
        },
        {
          type: "image",
          src: "assets/img/planche-02-ninja.jpg",
          title: "Planche complète — Ninja v4",
          caption: "Poses dynamiques, katana et variantes."
        },
        {
          type: "image",
          src: "assets/img/planche-01-coiffures.jpg",
          title: "Planche coiffures v4c",
          caption: "Dôme capillaire sombre ajouté pour éliminer les trous sur C1 et C2."
        }
      ]
    },
    {
      date: "03 DÉC · MONDE V4",
      category: "monde",
      title: "Sanctuaire & Heure Dorée",
      lead: "Passage en éclairage rasant, mer de nuages et regroupement des textures (-70 % de mémoire VRAM, de 956 Mo à 288 Mo).",
      sliders: [
        {
          title: "Entrée du sanctuaire · v3 → v4",
          beforeImg: "assets/img/monde-v3-entree.jpg",
          beforeLabel: "v3",
          afterImg: "assets/img/monde-v4-entree.jpg",
          afterLabel: "v4 Golden Hour",
          aspect: "16 / 9",
          wide: true
        }
      ],
      layout: "grid-4",
      items: [
        {
          type: "image",
          src: "assets/img/monde-v4-plongee.jpg",
          title: "Vue plongeante",
          caption: "37 pièces uniques instanciées 624 fois."
        },
        {
          type: "image",
          src: "assets/img/macro-tuiles.jpg",
          title: "Toiture modulaire",
          caption: "Tuiles vernissées à variations de teinte automatiques."
        },
        {
          type: "image",
          src: "assets/img/macro-lanterne.jpg",
          title: "Lanterne de pierre",
          caption: "Papier émissif chaud séparé de l'atlas."
        },
        {
          type: "image",
          src: "assets/img/macro-interieur.jpg",
          title: "Intérieur du bâtiment",
          caption: "Portes en treillis bois et colonnes laquées."
        }
      ]
    },
    {
      date: "02 DÉC · CORRECTIONS",
      category: "monde",
      title: "Reprise des rochers, des plis du buste et des teints de peau",
      lead: "Remplacement des premiers rochers cassés par des volumes continus, nettoyage des plis pincés sur le torse et validation multi-carnations.",
      sliders: [
        {
          title: "Rocher · Empilement cassé → Bloc continu",
          beforeImg: "assets/img/rocher-avant-rate.jpg",
          beforeLabel: "1er essai refusé",
          afterImg: "assets/img/rocher-apres-monolithe.jpg",
          afterLabel: "Version refaite",
          aspect: "1000 / 760"
        }
      ],
      layout: "grid-4",
      items: [
        {
          type: "image",
          src: "assets/img/ninja-torse-corrige.jpg",
          title: "Torse nettoyé",
          caption: "Suppression des pincements étoilés sur la poitrine."
        },
        {
          type: "image",
          src: "assets/img/ninja-apres-v4.jpg",
          title: "Peau joueur · Claire",
          caption: "Visage et mitaines calés sur le teint de l'avatar."
        },
        {
          type: "image",
          src: "assets/img/ninja-peau-mate.jpg",
          title: "Peau joueur · Mate",
          caption: "Même modèle, couleur dynamique."
        },
        {
          type: "image",
          src: "assets/img/ninja-peau-foncee.jpg",
          title: "Peau joueur · Foncée",
          caption: "Zéro trou aux coudes ni aux genoux."
        }
      ]
    }
  ]
};
