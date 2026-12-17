// @see https://github.com/iajaydandge/iajaydandge.github.io/blob/main/AGENTS.md
// Data source for /library: anime, books, music, and bookmarks

export interface AnimeItem {
  title: string;
  url: string;
  cover?: string;
}

export interface BookItem {
  title: string;
  url: string;
  author: string;
  cover?: string;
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
    cover: "/images/library/animes/naruto.webp",
  },
  {
    title: "Naruto: Shippuden",
    url: "https://myanimelist.net/anime/1735/Naruto__Shippuuden",
    cover: "/images/library/animes/naruto-shippuden.webp",
  },
  {
    title: "Attack on Titan",
    url: "https://myanimelist.net/anime/16498/Shingeki_no_Kyojin",
    cover: "/images/library/animes/attack-on-titan.webp",
  },
  {
    title: "Fullmetal Alchemist: Brotherhood",
    url: "https://myanimelist.net/anime/5114/Fullmetal_Alchemist__Brotherhood",
    cover: "/images/library/animes/fullmetal-alchemist-brotherhood.webp",
  },
  {
    title: "Death Note",
    url: "https://myanimelist.net/anime/1535/Death_Note",
    cover: "/images/library/animes/death-note.webp",
  },
  {
    title: "Bleach",
    url: "https://myanimelist.net/anime/269/Bleach",
    cover: "/images/library/animes/bleach.webp",
  },
  {
    title: "Jujutsu Kaisen",
    url: "https://myanimelist.net/anime/40748/Jujutsu_Kaisen",
    cover: "/images/library/animes/jujutsu-kaisen.webp",
  },
  {
    title: "Demon Slayer",
    url: "https://myanimelist.net/anime/38000/Kimetsu_no_Yaiba",
    cover: "/images/library/animes/demon-slayer.webp",
  },
  {
    title: "Hell's Paradise",
    url: "https://myanimelist.net/anime/46569/Jigokuraku",
    cover: "/images/library/animes/hells-paradise.webp",
  },
  {
    title: "Kaiju No. 8",
    url: "https://myanimelist.net/anime/52588/Kaijuu_8-gou",
    cover: "/images/library/animes/kaiju-no-8.webp",
  },
  {
    title: "Chainsaw Man",
    url: "https://myanimelist.net/anime/44511/Chainsaw_Man",
    cover: "/images/library/animes/chainsaw-man.webp",
  },
  {
    title: "Solo Leveling",
    url: "https://myanimelist.net/anime/52299/Ore_dake_Level_Up_na_Ken",
    cover: "/images/library/animes/solo-leveling.webp",
  },
  {
    title: "Classroom of the Elite",
    url: "https://myanimelist.net/anime/35507/Youkoso_Jitsuryoku_Shijou_Shugi_no_Kyoushitsu_e_TV",
    cover: "/images/library/animes/classroom-of-the-elite.webp",
  },
  {
    title: "Bleach: Thousand-Year Blood War",
    url: "https://myanimelist.net/anime/41467/Bleach__Sennen_Kessen-hen",
    cover: "/images/library/animes/bleach-thousand-year-blood-war.webp",
  },
  {
    title: "Tokyo Ghoul",
    url: "https://myanimelist.net/anime/22319/Tokyo_Ghoul",
    cover: "/images/library/animes/tokyo-ghoul.webp",
  },
  {
    title: "Dororo",
    url: "https://myanimelist.net/anime/37520/Dororo",
    cover: "/images/library/animes/dororo.webp",
  },
  {
    title: "Blue Lock",
    url: "https://myanimelist.net/anime/49596/Blue_Lock",
    cover: "/images/library/animes/blue-lock.webp",
  },
  {
    title: "Haikyu!!",
    url: "https://myanimelist.net/anime/20583/Haikyuu",
    cover: "/images/library/animes/haikyu.webp",
  },
  {
    title: "Wind Breaker",
    url: "https://myanimelist.net/anime/54900/Wind_Breaker",
    cover: "/images/library/animes/wind-breaker.webp",
  },
  {
    title: "Spy x Family",
    url: "https://myanimelist.net/anime/50265/Spy_x_Family",
    cover: "/images/library/animes/spy-x-family.webp",
  },
  {
    title: "Your Name",
    url: "https://myanimelist.net/anime/32281/Kimi_no_Na_wa",
    cover: "/images/library/animes/your-name.webp",
  },
  {
    title: "A Silent Voice",
    url: "https://myanimelist.net/anime/28851/Koe_no_Katachi",
    cover: "/images/library/animes/a-silent-voice.webp",
  },
  {
    title: "I Want to Eat Your Pancreas",
    url: "https://myanimelist.net/anime/36098/Kimi_no_Suizou_wo_Tabetai",
    cover: "/images/library/animes/i-want-to-eat-your-pancreas.webp",
  },
  {
    title: "Suzume",
    url: "https://myanimelist.net/anime/50594/Suzume_no_Tojimari",
    cover: "/images/library/animes/suzume.webp",
  },
  {
    title: "Weathering with You",
    url: "https://myanimelist.net/anime/38826/Tenki_no_Ko",
    cover: "/images/library/animes/weathering-with-you.webp",
  },
  {
    title: "The Garden of Words",
    url: "https://myanimelist.net/anime/16782/Kotonoha_no_Niwa",
    cover: "/images/library/animes/the-garden-of-words.webp",
  },
  {
    title: "5 Centimeters per Second",
    url: "https://myanimelist.net/anime/1689/Byousoku_5_Centimeter",
    cover: "/images/library/animes/5-centimeters-per-second.webp",
  },
  {
    title: "Josee, the Tiger and the Fish",
    url: "https://myanimelist.net/anime/40787/Josee_to_Tora_to_Sakana-tachi",
    cover: "/images/library/animes/josee-the-tiger-and-the-fish.webp",
  },
  {
    title: "Tokyo Revengers",
    url: "https://myanimelist.net/anime/42249/Tokyo_Revengers",
    cover: "/images/library/animes/tokyo-revengers.webp",
  },
  {
    title: "Horimiya",
    url: "https://myanimelist.net/anime/42897/Horimiya",
    cover: "/images/library/animes/horimiya.webp",
  },
  {
    title: "Howl's Moving Castle",
    url: "https://myanimelist.net/anime/431/Howl_no_Ugoku_Shiro",
    cover: "/images/library/animes/howls-moving-castle.webp",
  },
  {
    title: "Patema Inverted",
    url: "https://myanimelist.net/anime/12477/Sakasama_no_Patema",
    cover: "/images/library/animes/patema-inverted.webp",
  },
  {
    title: "My Dress-Up Darling",
    url: "https://myanimelist.net/anime/48736/Sono_Bisque_Doll_wa_Koi_wo_Suru",
    cover: "/images/library/animes/my-dress-up-darling.webp",
  },
  {
    title: "Mashle: Magic and Muscles",
    url: "https://myanimelist.net/anime/52211/Mashle",
    cover: "/images/library/animes/mashle-magic-and-muscles.webp",
  },
  {
    title: "Kaguya-sama: Love Is War",
    url: "https://myanimelist.net/anime/37999/Kaguya-sama_wa_Kokurasetai__Tensai-tachi_no_Renai_Zunousen",
    cover: "/images/library/animes/kaguya-sama-love-is-war.webp",
  },
  {
    title: "The Eminence in Shadow",
    url: "https://myanimelist.net/anime/48316/Kage_no_Jitsuryokusha_ni_Naritakute",
    cover: "/images/library/animes/the-eminence-in-shadow.webp",
  },
  {
    title: "Summer Time Rendering",
    url: "https://myanimelist.net/anime/47194/Summertime_Render",
    cover: "/images/library/animes/summer-time-rendering.webp",
  },
  {
    title: "Fruits Basket",
    url: "https://myanimelist.net/anime/38680/Fruits_Basket_1st_Season",
    cover: "/images/library/animes/fruits-basket.webp",
  },
  {
    title: "To Me, The One Who Loved You",
    url: "https://myanimelist.net/anime/49835/Kimi_wo_Aishita_Hitori_no_Boku_e",
    cover: "/images/library/animes/to-me-the-one-who-loved-you.webp",
  },
  {
    title: "To Every You I've Loved Before",
    url: "https://myanimelist.net/anime/49834/Boku_ga_Aishita_Subete_no_Kimi_e",
    cover: "/images/library/animes/to-every-you-ive-loved-before.webp",
  },
  {
    title: "Kimi ni Todoke: From Me to You",
    url: "https://myanimelist.net/anime/6045/Kimi_ni_Todoke",
    cover: "/images/library/animes/kimi-ni-todoke-from-me-to-you.webp",
  },
];

export const books: BookItem[] = [
  {
    title: "Harry Potter and the Philosopher's Stone",
    url: "https://www.goodreads.com/book/show/42844155-harry-potter-and-the-philosopher-s-stone",
    author: "J.K. Rowling",
    cover: "/images/library/books/harry-potter-and-the-philosophers-stone.webp",
  },
  {
    title: "Harry Potter and the Chamber of Secrets",
    url: "https://www.goodreads.com/book/show/28699254-harry-potter-and-the-chamber-of-secrets",
    author: "J.K. Rowling",
    cover: "/images/library/books/harry-potter-and-the-chamber-of-secrets.webp",
  },
  {
    title: "Harry Potter and the Prisoner of Azkaban",
    url: "https://www.goodreads.com/book/show/28143415-harry-potter-and-the-prisoner-of-azkaban",
    author: "J.K. Rowling",
    cover: "/images/library/books/harry-potter-and-the-prisoner-of-azkaban.webp",
  },
  {
    title: "Harry Potter and the Goblet of Fire",
    url: "https://www.goodreads.com/book/show/28754622-harry-potter-and-the-goblet-of-fire",
    author: "J.K. Rowling",
    cover: "/images/library/books/harry-potter-and-the-goblet-of-fire.webp",
  },
  {
    title: "Harry Potter and the Order of the Phoenix",
    url: "https://www.goodreads.com/book/show/29411529-harry-potter-and-the-order-of-the-phoenix",
    author: "J.K. Rowling",
    cover: "/images/library/books/harry-potter-and-the-order-of-the-phoenix.webp",
  },
  {
    title: "Harry Potter and the Half-Blood Prince",
    url: "https://www.goodreads.com/book/show/28767931-harry-potter-and-the-half-blood-prince",
    author: "J.K. Rowling",
    cover: "/images/library/books/harry-potter-and-the-half-blood-prince.webp",
  },
  {
    title: "Harry Potter and the Deathly Hallows",
    url: "https://www.goodreads.com/book/show/28143118-harry-potter-and-the-deathly-hallows",
    author: "J.K. Rowling",
    cover: "/images/library/books/harry-potter-and-the-deathly-hallows.webp",
  },
  {
    title: "The Alchemist",
    url: "https://www.goodreads.com/book/show/1175481.The_Alchemist",
    author: "Paulo Coelho",
    cover: "/images/library/books/the-alchemist.webp",
  },
  {
    title: "Chandragupta: Path of a Fallen Demigod",
    url: "https://www.goodreads.com/book/show/36342569-chandragupta",
    author: "Rajat Pillai",
    cover: "/images/library/books/chandragupta-path-of-a-fallen-demigod.webp",
  },
  {
    title: "Shriman Yogi",
    url: "https://www.goodreads.com/book/show/6727757-shriman-yogi",
    author: "Ranjit Desai",
    cover: "/images/library/books/shriman-yogi.webp",
  },
  {
    title: "Kagurabachi, Vol. 1",
    url: "https://www.goodreads.com/book/show/209695974-kagurabachi-vol-1",
    author: "Takeru Hokazono",
    cover: "/images/library/books/kagurabachi-vol-1.webp",
  },
  {
    title: "Kagurabachi, Vol. 2",
    url: "https://www.goodreads.com/book/show/214151742-kagurabachi-vol-2",
    author: "Takeru Hokazono",
    cover: "/images/library/books/kagurabachi-vol-2.webp",
  },
  {
    title: "Kagurabachi, Vol. 3",
    url: "https://www.goodreads.com/book/show/220161041-kagurabachi-vol-3",
    author: "Takeru Hokazono",
    cover: "/images/library/books/kagurabachi-vol-3.webp",
  },
  {
    title: "Kagurabachi, Vol. 4",
    url: "https://www.goodreads.com/book/show/220161272-kagurabachi-vol-4",
    author: "Takeru Hokazono",
    cover: "/images/library/books/kagurabachi-vol-4.webp",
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
  {
    title: "Personas — Juan Di Nella",
    url: "https://juandinella.com/experiments/personas",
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
