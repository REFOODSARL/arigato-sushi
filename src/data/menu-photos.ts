export type MenuPhoto = {
    id: string
    src: string
    alt: string
    caption?: string
    order?: number
  }
  
  export const MENU_PHOTOS: MenuPhoto[] = [
    {
      id: "menu-01",
      src: "/menu-photos/menu-01.png",
      alt: "Menu cover – Arigato Sushi branding with chopsticks and sushi roll",
      caption: "Menu Cover",
      order: 1,
    },
    {
      id: "menu-02",
      src: "/menu-photos/menu-02.png",
      alt: "Menu page 2 – Nigiri, Gunkan, Futomaki, Maki, Fresh Roll, Blossom, Aromaki, Spring Roll",
      caption: "Sushi Rolls & Traditional",
      order: 2,
    },
    {
      id: "menu-03",
      src: "/menu-photos/menu-03.png",
      alt: "Menu page 3 – California, Banbury Roll, Roll Signature, Tama Roll",
      caption: "Specialty Rolls",
      order: 3,
    },
    {
      id: "menu-04",
      src: "/menu-photos/menu-04.png",
      alt: "Menu page 4 – Fry Roll, Pizza Sushi, Wok dishes",
      caption: "Fried Rolls & Hot Dishes",
      order: 4,
    },
    {
      id: "menu-05",
      src: "/menu-photos/menu-05.png",
      alt: "Menu page 5 – Starters, Yakitori, Poke Bowl, Tacos, Tartare, Carpaccio, Temaki, Chirashi, Tataki, Sashimi",
      caption: "Starters & Raw Fish",
      order: 5,
    },
    {
      id: "menu-06",
      src: "/menu-photos/menu-06.png",
      alt: "Menu page 6 – Tapas, Soupes, Salades",
      caption: "Tapas, Soups & Salads",
      order: 6,
    },
    {
      id: "menu-07",
      src: "/menu-photos/menu-07.png",
      alt: "Menu page 7 – Plats Sautés, Thai, Riz, Bento, Marmite de Chef, Plateaux de Chef",
      caption: "Hot Dishes & Chef Specials",
      order: 7,
    },
    {
      id: "menu-08",
      src: "/menu-photos/menu-08.png",
      alt: "Menu page 8 – Formules Midi lunch combinations",
      caption: "Lunch Formulas",
      order: 8,
    },
    {
      id: "menu-09",
      src: "/menu-photos/menu-09.png",
      alt: "Menu back cover – Contact information and thank you message",
      caption: "Contact & Information",
      order: 9,
    },
  ]
  