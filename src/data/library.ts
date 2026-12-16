// @see https://github.com/iajaydandge/iajaydandge.github.io/blob/main/AGENTS.md
// Data source for /library: anime, books, music, and bookmarks

export interface AnimeItem {
  title: string;
  url: string;
}

export interface BookItem {
  title: string;
  url: string;
  author: string;
}

export interface SongItem {
  title: string;
  url: string;
  artist: string;
}

export interface BookmarkItem {
  title: string;
  url: string;
  description?: string;
}

export interface FontItem {
  title: string;
  url: string;
  designer: string;
}

export type MediaItem = AnimeItem | BookItem | SongItem | BookmarkItem | FontItem;

export const anime: AnimeItem[] = [
  {
    title: "Naruto",
    url: "https://myanimelist.net/anime/20/Naruto",
  },
  {
    title: "Naruto: Shippuden",
    url: "https://myanimelist.net/anime/1735/Naruto__Shippuuden",
  },
  {
    title: "Attack on Titan",
    url: "https://myanimelist.net/anime/16498/Shingeki_no_Kyojin",
  },
  {
    title: "Fullmetal Alchemist: Brotherhood",
    url: "https://myanimelist.net/anime/5114/Fullmetal_Alchemist__Brotherhood",
  },
  {
    title: "Death Note",
    url: "https://myanimelist.net/anime/1535/Death_Note",
  },
  {
    title: "Bleach",
    url: "https://myanimelist.net/anime/269/Bleach",
  },
  {
    title: "Jujutsu Kaisen",
    url: "https://myanimelist.net/anime/40748/Jujutsu_Kaisen",
  },
  {
    title: "Demon Slayer",
    url: "https://myanimelist.net/anime/38000/Kimetsu_no_Yaiba",
  },
  {
    title: "Hell's Paradise",
    url: "https://myanimelist.net/anime/46569/Jigokuraku",
  },
  {
    title: "Kaiju No. 8",
    url: "https://myanimelist.net/anime/52588/Kaijuu_8-gou",
  },
  {
    title: "Chainsaw Man",
    url: "https://myanimelist.net/anime/44511/Chainsaw_Man",
  },
  {
    title: "Solo Leveling",
    url: "https://myanimelist.net/anime/52299/Ore_dake_Level_Up_na_Ken",
  },
  {
    title: "Classroom of the Elite",
    url: "https://myanimelist.net/anime/35507/Youkoso_Jitsuryoku_Shijou_Shugi_no_Kyoushitsu_e_TV",
  },
  {
    title: "Bleach: Thousand-Year Blood War",
    url: "https://myanimelist.net/anime/41467/Bleach__Sennen_Kessen-hen",
  },
  {
    title: "Tokyo Ghoul",
    url: "https://myanimelist.net/anime/22319/Tokyo_Ghoul",
  },
  {
    title: "Dororo",
    url: "https://myanimelist.net/anime/37520/Dororo",
  },
  {
    title: "Blue Lock",
    url: "https://myanimelist.net/anime/49596/Blue_Lock",
  },
  {
    title: "Haikyu!!",
    url: "https://myanimelist.net/anime/20583/Haikyuu",
  },
  {
    title: "Wind Breaker",
    url: "https://myanimelist.net/anime/54900/Wind_Breaker",
  },
  {
    title: "Spy x Family",
    url: "https://myanimelist.net/anime/50265/Spy_x_Family",
  },
  {
    title: "Your Name",
    url: "https://myanimelist.net/anime/32281/Kimi_no_Na_wa",
  },
  {
    title: "A Silent Voice",
    url: "https://myanimelist.net/anime/28851/Koe_no_Katachi",
  },
  {
    title: "I Want to Eat Your Pancreas",
    url: "https://myanimelist.net/anime/36098/Kimi_no_Suizou_wo_Tabetai",
  },
  {
    title: "Suzume",
    url: "https://myanimelist.net/anime/50594/Suzume_no_Tojimari",
  },
  {
    title: "Weathering with You",
    url: "https://myanimelist.net/anime/38826/Tenki_no_Ko",
  },
  {
    title: "The Garden of Words",
    url: "https://myanimelist.net/anime/16782/Kotonoha_no_Niwa",
  },
  {
    title: "5 Centimeters per Second",
    url: "https://myanimelist.net/anime/1689/Byousoku_5_Centimeter",
  },
  {
    title: "Josee, the Tiger and the Fish",
    url: "https://myanimelist.net/anime/40787/Josee_to_Tora_to_Sakana-tachi",
  },
  {
    title: "Tokyo Revengers",
    url: "https://myanimelist.net/anime/42249/Tokyo_Revengers",
  },
  {
    title: "Horimiya",
    url: "https://myanimelist.net/anime/42897/Horimiya",
  },
  {
    title: "Howl's Moving Castle",
    url: "https://myanimelist.net/anime/431/Howl_no_Ugoku_Shiro",
  },
  {
    title: "Patema Inverted",
    url: "https://myanimelist.net/anime/12477/Sakasama_no_Patema",
  },
  {
    title: "My Dress-Up Darling",
    url: "https://myanimelist.net/anime/48736/Sono_Bisque_Doll_wa_Koi_wo_Suru",
  },
  {
    title: "Mashle: Magic and Muscles",
    url: "https://myanimelist.net/anime/52211/Mashle",
  },
  {
    title: "Kaguya-sama: Love Is War",
    url: "https://myanimelist.net/anime/37999/Kaguya-sama_wa_Kokurasetai__Tensai-tachi_no_Renai_Zunousen",
  },
  {
    title: "The Eminence in Shadow",
    url: "https://myanimelist.net/anime/48316/Kage_no_Jitsuryokusha_ni_Naritakute",
  },
  {
    title: "Summer Time Rendering",
    url: "https://myanimelist.net/anime/47194/Summertime_Render",
  },
  {
    title: "Fruits Basket",
    url: "https://myanimelist.net/anime/38680/Fruits_Basket_1st_Season",
  },
  {
    title: "To Me, The One Who Loved You",
    url: "https://myanimelist.net/anime/49835/Kimi_wo_Aishita_Hitori_no_Boku_e",
  },
  {
    title: "To Every You I've Loved Before",
    url: "https://myanimelist.net/anime/49834/Boku_ga_Aishita_Subete_no_Kimi_e",
  },
  {
    title: "Kimi ni Todoke: From Me to You",
    url: "https://myanimelist.net/anime/6045/Kimi_ni_Todoke",
  },
];

export const books: BookItem[] = [
  {
    title: "Harry Potter and the Philosopher's Stone",
    url: "https://www.goodreads.com/book/show/72193.Harry_Potter_and_the_Sorcerer_s_Stone",
    author: "J.K. Rowling",
  },
  {
    title: "Harry Potter and the Chamber of Secrets",
    url: "https://www.goodreads.com/book/show/15881.Harry_Potter_and_the_Chamber_of_Secrets",
    author: "J.K. Rowling",
  },
  {
    title: "Harry Potter and the Prisoner of Azkaban",
    url: "https://www.goodreads.com/book/show/5.Harry_Potter_and_the_Prisoner_of_Azkaban",
    author: "J.K. Rowling",
  },
  {
    title: "Harry Potter and the Goblet of Fire",
    url: "https://www.goodreads.com/book/show/6.Harry_Potter_and_the_Goblet_of_Fire",
    author: "J.K. Rowling",
  },
  {
    title: "Harry Potter and the Order of the Phoenix",
    url: "https://www.goodreads.com/book/show/2.Harry_Potter_and_the_Order_of_the_Phoenix",
    author: "J.K. Rowling",
  },
  {
    title: "Harry Potter and the Half-Blood Prince",
    url: "https://www.goodreads.com/book/show/1.Harry_Potter_and_the_Half_Blood_Prince",
    author: "J.K. Rowling",
  },
  {
    title: "Harry Potter and the Deathly Hallows",
    url: "https://www.goodreads.com/book/show/136251.Harry_Potter_and_the_Deathly_Hallows",
    author: "J.K. Rowling",
  },
  {
    title: "The Alchemist",
    url: "https://www.goodreads.com/book/show/18144590-the-alchemist",
    author: "Paulo Coelho",
  },
  {
    title: "Chandragupta: Path of a Fallen Demigod",
    url: "https://www.goodreads.com/book/show/13424653-chandragupta-path-of-a-fallen-demigod",
    author: "Rajat Pillai",
  },
  {
    title: "Shriman Yogi",
    url: "https://www.goodreads.com/book/show/6727757-shriman-yogi",
    author: "Ranjit Desai",
  },
  {
    title: "Kagurabachi, Vol. 1",
    url: "https://www.goodreads.com/book/show/209695974-kagurabachi-vol-1",
    author: "Takeru Hokazono",
  },
  {
    title: "Kagurabachi, Vol. 2",
    url: "https://www.goodreads.com/book/show/214151742-kagurabachi-vol-2",
    author: "Takeru Hokazono",
  },
  {
    title: "Kagurabachi, Vol. 3",
    url: "https://www.goodreads.com/book/show/220161041-kagurabachi-vol-3",
    author: "Takeru Hokazono",
  },
  {
    title: "Kagurabachi, Vol. 4",
    url: "https://www.goodreads.com/book/show/220161272-kagurabachi-vol-4",
    author: "Takeru Hokazono",
  },
];

export const songs: SongItem[] = [
  {
    title: "Believer",
    url: "https://music.youtube.com/watch?v=Kx7B-XvmFtE",
    artist: "Imagine Dragons",
  },
  {
    title: "Thunder",
    url: "https://music.youtube.com/watch?v=9ssQKlLxBdQ",
    artist: "Imagine Dragons",
  },
  {
    title: "Closer",
    url: "https://music.youtube.com/watch?v=r7zTKRonHXM",
    artist: "The Chainsmokers",
  },
  {
    title: "Hymn for the Weekend",
    url: "https://music.youtube.com/watch?v=H3Kzh6RrnMc",
    artist: "Coldplay",
  },
];

export const bookmarks: BookmarkItem[] = [
  {
    title: "AI Skills for UI by Emil Kowalski",
    url: "https://aiforui.dev/skills",
  },
  {
    title: "Designing with AI — Agenti-quette",
    url: "https://www.agentiquette.dev/designing",
  },
  {
    title: "The AI Engineering Loop",
    url: "https://langfuse.com/academy/ai-engineering-loop",
  },
  {
    title: "The KV Cache, and Why Decode Is Memory-Bound",
    url: "https://bearbearyu1223.github.io/posts/llm-architectures-kv-cache/",
  },
  {
    title: "AI Evals: Everything You Need to Know",
    url: "https://hamel.dev/blog/posts/evals-faq",
  },
  {
    title: "LLM Inference Handbook",
    url: "https://handbook.modular.com",
  },
  {
    title: "Textures - Tactile image filters",
    url: "https://texture.fayaz.workers.dev",
  },
  {
    title: "Database Scaling — PlanetScale",
    url: "https://planetscale.com/learn/courses/database-scaling",
  },
];

export const fonts: FontItem[] = [
  {
    title: "Inter",
    url: "https://fonts.google.com/specimen/Inter",
    designer: "Rasmus Andersson",
  },
  {
    title: "Inter Tight",
    url: "https://fonts.google.com/specimen/Inter+Tight",
    designer: "Rasmus Andersson",
  },
  {
    title: "Fira Code",
    url: "https://fonts.google.com/specimen/Fira+Code",
    designer: "Nikita Prokopov",
  },
  {
    title: "Source Code Pro",
    url: "https://fonts.google.com/specimen/Source+Code+Pro",
    designer: "Paul D. Hunt",
  },
  {
    title: "Cardo",
    url: "https://fonts.google.com/specimen/Cardo",
    designer: "David Perry",
  },
  {
    title: "Monaco",
    url: "https://en.wikipedia.org/wiki/Monaco_(typeface)",
    designer: "Susan Kare",
  },
  {
    title: "Intel One Mono",
    url: "https://fonts.google.com/specimen/Intel+One+Mono",
    designer: "Frere-Jones Type",
  },
  {
    title: "Geist Sans",
    url: "https://fonts.google.com/specimen/Geist",
    designer: "Vercel",
  },
  {
    title: "Geist Mono",
    url: "https://fonts.google.com/specimen/Geist+Mono",
    designer: "Vercel",
  },
];
