/**
 * ============================================================
 *  CONTENU DU SITE — tout ce qu'il y a à personnaliser est ici.
 * ============================================================
 *
 *  Tu n'as normalement JAMAIS besoin de toucher à script.js ou
 *  style.css pour changer les textes, les photos, la musique
 *  ou le nombre de pages de la lettre : tout se fait ici.
 *
 *  Structure d'une page de lettre (LETTER_PAGES) :
 *  {
 *    paragraphs: ["...", "..."],      -> un ou plusieurs paragraphes
 *    photo: { src, alt } | null,       -> une photo optionnelle
 *    surprise: { ... } | null,         -> un bouton "ouvrir ♡" qui révèle
 *                                          une photo ou un texte caché
 *    heart: { text } | null,           -> un petit cœur discret cliquable
 *                                          qui révèle une phrase
 *  }
 *
 *  Pour ajouter/enlever une page de la lettre : ajoute ou supprime
 *  simplement un objet dans le tableau LETTER_PAGES.
 * ============================================================
 */

window.SITE_CONTENT = {

  // ------------------------------------------------------------
  // Écran 1 — Accueil
  // ------------------------------------------------------------
  landing: {
    title: "pour toi.",
    openLabel: "ouvrir",
  },

  // ------------------------------------------------------------
  // Écran 2 — Introduction
  // ------------------------------------------------------------
  intro: {
    line1: "j'ai quelque chose à te dire.",
    line2: "mais je préfère te le laisser découvrir.",
    continueLabel: "continuer",
  },

  // ------------------------------------------------------------
  // Écrans 3 à 9 — La lettre
  // Remplace les paragraphes par tes propres mots. Le texte entre
  // guillemets peut contenir plusieurs phrases séparées normalement.
  // ------------------------------------------------------------
  letterPages: [
    // Page 1 — introduction
    {
      paragraphs: [
        "Je ne sais jamais très bien comment commencer ce genre de choses, alors je vais juste commencer.",
        "Il y a des choses que je n'arrive pas toujours à dire à voix haute. Alors je les ai écrites, ici, pour toi.",
      ],
      photo: null,
      surprise: null,
      heart: null,
    },

    // Page 2 — un premier souvenir (avec photo)
    {
      paragraphs: [
        "Je repense souvent à ce jour-là. Un moment tout simple, sur le coup, mais qui n'a plus vraiment quitté ma tête depuis.",
        "C'est étrange comme certains instants restent, sans qu'on les ait choisis.",
      ],
      photo: {
        // Dépose ton image dans assets/images/ et mets le nom du fichier ici.
        src: "assets/images/souvenir-1.jpg",
        alt: "Un premier souvenir ensemble",
      },
      surprise: null,
      heart: null,
    },

    // Page 3 — ce que je ressens
    {
      paragraphs: [
        "Ce que je ressens, la plupart du temps, c'est une forme de calme. Comme si les choses étaient enfin à leur place.",
        "Et parfois, l'inverse : une envie de tout te dire d'un coup, sans savoir par où commencer.",
      ],
      photo: null,
      surprise: null,
      heart: null,
    },

    // Page 4 — les choses que j'aime chez elle
    {
      paragraphs: [
        "Il y a plein de petites choses. La façon dont tu racontes une histoire en oubliant la moitié des détails importants.",
        "Ta manière de t'énerver pour rien et de le regretter deux minutes après. Ta façon d'être là, tout simplement, sans en faire trop.",
      ],
      photo: null,
      surprise: null,
      heart: null,
    },

    // Page 5 — un souvenir important (avec surprise à révéler)
    {
      paragraphs: [
        "Il y a un moment en particulier dont je n'ai jamais vraiment reparlé, mais qui a beaucoup compté.",
      ],
      photo: null,
      surprise: {
        prompt: "j'ai encore quelque chose à te montrer...",
        buttonLabel: "ouvrir ♡",
        type: "photo", // "photo" ou "text"
        photo: {
          src: "assets/images/surprise-1.jpg",
          alt: "Un souvenir important",
        },
        text: null, // utilisé seulement si type === "text"
      },
      heart: null,
    },

    // Page 6 — une partie plus personnelle (avec petit cœur discret)
    {
      paragraphs: [
        "Il y a des choses que je n'ai jamais dites à personne d'autre.",
        "Ce n'est pas facile à écrire, mais je préfère que ce soit toi qui le lises, plutôt que de continuer à le garder pour moi.",
      ],
      photo: null,
      surprise: null,
      heart: {
        text: "Depuis, tu es un peu devenue le premier endroit où je vais quand quelque chose m'arrive.",
      },
    },

    // Page 7 — ce que j'admire chez toi
    {
      paragraphs: [
        "Il y a une force chez toi que tu ne vois pas toujours, mais moi je la vois.",
        "Ta manière d'avancer, même les jours où c'est plus dur que ce que tu montres.",
      ],
      photo: null,
      surprise: null,
      heart: null,
    },

    // Page 8 — joyeux anniversaire
    {
      paragraphs: [
        "Et puisqu'on y est : joyeux anniversaire, Aya.",
        "Je voulais que ce soit écrit quelque part, pas juste dit en passant.",
        "J'espère que cette année t'apporte tout ce que tu mérites — et un peu plus encore.",
      ],
      photo: null,
      surprise: null,
      heart: null,
    },

    // Page 9 — conclusion
    {
      paragraphs: [
        "Voilà. Ce n'était pas grand-chose, juste des mots que je voulais poser quelque part.",
        "Merci d'être arrivée jusqu'ici, avec moi.",
      ],
      photo: null,
      surprise: null,
      heart: null,
    },
  ],

  // ------------------------------------------------------------
  // Écran final
  // ------------------------------------------------------------
  ending: {
    thanks: "merci d'avoir lu jusqu'ici.",
    birthday: "joyeux anniversaire, Aya.",
    final: "je t'aime, mon ange.",
    photo: {
      // Photo finale optionnelle.
      src: "assets/images/finale.jpg",
      alt: "",
    },
  },

  // ------------------------------------------------------------
  // Navigation / interface (petits libellés)
  // ------------------------------------------------------------
  ui: {
    continueLabel: "continuer",
    backLabel: "retour",
    musicPlayLabel: "activer la musique",
    musicPauseLabel: "mettre en pause",
  },

  // ------------------------------------------------------------
  // Musique — optionnelle
  // ------------------------------------------------------------
  music: {
    // Dépose un fichier audio léger (mp3, <5 Mo idéalement) dans
    // assets/audio/ et indique son nom ici. Si le fichier n'existe
    // pas, le petit bouton musique disparaît automatiquement.
    src: "assets/audio/musique.mp3",
  },
};
