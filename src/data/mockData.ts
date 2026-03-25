import { Program, VideoContent, MusicVideo, NewsItem, LiveProgram } from '../types';

// ใช้ picsum.photos — stable, ไม่มี CORS, รองรับ custom size
// seed ต่างกัน = รูปต่างกัน, format: https://picsum.photos/seed/{seed}/{w}/{h}

export const liveProgram: LiveProgram = {
  id: '1',
  title: 'ชิงช้าสวรรค์ 2026',
  thumbnail: 'https://picsum.photos/seed/live01/800/450',
  startTime: '15.45',
  endTime: '16.45',
  isLive: true,
};

// ─── Top 10 Programs ─────────────────────────────────────────────────────────
// portrait ratio 3:4 (300x400)
export const top10Programs: Program[] = [
  {
    id: 'top-1',
    title: 'ร้องข้ามกำแพง THE WALL SONG',
    thumbnail: 'https://picsum.photos/seed/top01/300/400',
    ranking: 1,
    airDay: 'ทุกวันพฤหัสบดี',
    airTime: '20.05 น.',
  },
  {
    id: 'top-2',
    title: 'โอมเพี้ยง อาจารย์คง',
    thumbnail: 'https://picsum.photos/seed/top02/300/400',
    ranking: 2,
    airDay: 'ทุกวันเสาร์',
    airTime: '12.00 น.',
  },
  {
    id: 'top-3',
    title: 'GOODBYE ตายไม่รู้ตัว',
    thumbnail: 'https://picsum.photos/seed/top02/300/400',
    ranking: 3,
    airDay: 'ทุกวันจันทร์',
    airTime: '20.05 น.',
  },
  {
    id: 'top-4',
    title: 'SONG RIDER 2',
    thumbnail: 'https://picsum.photos/seed/top04/300/400',
    ranking: 4,
    airDay: 'ทุกวันพุธ',
    airTime: '20.05 น.',
  },
  {
    id: 'top-5',
    title: 'ชิงช้าสวรรค์ 2026',
    thumbnail: 'https://picsum.photos/seed/top05/300/400',
    ranking: 5,
    airDay: 'ทุกวันเสาร์',
    airTime: '15.45 น.',
  },
  {
    id: 'top-6',
    title: 'WHO IS MY CHEF โต๊ะนี้มีจอง',
    thumbnail: 'https://picsum.photos/seed/top06/300/400',
    ranking: 6,
    airDay: 'ทุกวันศุกร์',
    airTime: '20.05 น.',
  },
  {
    id: 'top-7',
    title: 'หกฉากครบจารย์',
    thumbnail: 'https://picsum.photos/seed/top07/300/400',
    ranking: 7,
    airDay: 'ทุกวันอาทิตย์',
    airTime: '12.00 น.',
  },
  {
    id: 'top-8',
    title: '9 มงคล',
    thumbnail: 'https://picsum.photos/seed/top08/300/400',
    ranking: 8,
    airDay: 'ทุกวันจันทร์-พฤหัสบดี',
    airTime: '18.00 น.',
  },
  {
    id: 'top-9',
    title: 'เวทีทอง ริ่นวงการ',
    thumbnail: 'https://picsum.photos/seed/top09/300/400',
    ranking: 9,
    airDay: 'ทุกวันจันทร์และอังคาร',
    airTime: '19.00 น.',
  },
  {
    id: 'top-10',
    title: 'ไมค์ทองคำ สามวัย 6',
    thumbnail: 'https://picsum.photos/seed/top10/300/400',
    ranking: 10,
    airDay: 'ทุกวันเสาร์',
    airTime: '18.00 น.',
  },
];

// ─── Featured Videos (Carousel) ──────────────────────────────────────────────
// landscape 16:9 (800x450)
export const featuredVideos: VideoContent[] = [
  {
    id: 'featured-1',
    title: 'SONG RIDER 2 | เซิ้งครัว EP.08',
    thumbnail: 'https://picsum.photos/seed/feat01/800/450',
    hasPlayButton: true,
    category: 'FULL EP. EP.08',
  },
  {
    id: 'featured-2',
    title: 'ร้องข้ามกำแพง | Highlight',
    thumbnail: 'https://picsum.photos/seed/feat02/800/450',
    hasPlayButton: true,
    category: 'HIGHLIGHT',
  },
  {
    id: 'featured-3',
    title: 'ชิงช้าสวรรค์ 2026 | Best Moment',
    thumbnail: 'https://picsum.photos/seed/feat03/800/450',
    hasPlayButton: true,
    category: 'BEST MOMENT',
  },
  {
    id: 'featured-4',
    title: 'โอมเพี้ยง อาจารย์คง | Full Episode',
    thumbnail: 'https://picsum.photos/seed/feat04/800/450',
    hasPlayButton: true,
    category: 'FULL EP',
  },
  {
    id: 'featured-5',
    title: '4EVE รับจบ MV Behind The Scene',
    thumbnail: 'https://picsum.photos/seed/feat05/800/450',
    hasPlayButton: true,
    category: 'BEHIND THE SCENE',
  },
  {
    id: 'featured-6',
    title: 'GOODBYE ตายไม่รู้ตัว | Full Episode',
    thumbnail: 'https://picsum.photos/seed/feat06/800/450',
    hasPlayButton: true,
    category: 'FULL EP',
  },
];

// ─── Replay Programs ──────────────────────────────────────────────────────────
// landscape 16:9 (360x203)
export const replayPrograms: VideoContent[] = [
  {
    id: 'replay-1',
    title: 'ร้องข้ามกำแพง THE WALL SONG EP.12',
    thumbnail: 'https://picsum.photos/seed/rep01/360/203',
    hasPlayButton: true,
    category: 'FULL EP',
  },
  {
    id: 'replay-2',
    title: 'โต๊ะหนูหนู ตอนพิเศษ',
    thumbnail: 'https://picsum.photos/seed/rep02/360/203',
    hasPlayButton: true,
    category: 'SPECIAL',
  },
  {
    id: 'replay-3',
    title: 'SONG RIDER 2 | เซิ้งครัว EP.08',
    thumbnail: 'https://picsum.photos/seed/rep03/360/203',
    hasPlayButton: true,
    category: 'FULL EP',
  },
  {
    id: 'replay-4',
    title: 'ชิงช้าสวรรค์ 2026 | EP.15',
    thumbnail: 'https://picsum.photos/seed/rep04/360/203',
    hasPlayButton: true,
    category: 'FULL EP',
  },
  {
    id: 'replay-5',
    title: 'WHO IS MY CHEF โต๊ะนี้มีจอง EP.07',
    thumbnail: 'https://picsum.photos/seed/rep05/360/203',
    hasPlayButton: true,
    category: 'HIGHLIGHT',
  },
  {
    id: 'replay-6',
    title: 'ไมค์ทองคำ สามวัย 6 | รอบชิงฯ',
    thumbnail: 'https://picsum.photos/seed/rep06/360/203',
    hasPlayButton: true,
    category: 'FULL EP',
  },
  {
    id: 'replay-7',
    title: 'หกฉากครบจารย์ EP.20',
    thumbnail: 'https://picsum.photos/seed/rep07/360/203',
    hasPlayButton: true,
    category: 'FULL EP',
  },
  {
    id: 'replay-8',
    title: 'GOODBYE ตายไม่รู้ตัว EP.05',
    thumbnail: 'https://picsum.photos/seed/rep08/360/203',
    hasPlayButton: true,
    category: 'FULL EP',
  },
  {
    id: 'replay-9',
    title: '9 มงคล | ตอนพิเศษปีใหม่',
    thumbnail: 'https://picsum.photos/seed/rep09/360/203',
    hasPlayButton: true,
    category: 'SPECIAL',
  },
  {
    id: 'replay-10',
    title: 'เวทีทอง ริ่นวงการ EP.33',
    thumbnail: 'https://picsum.photos/seed/rep10/360/203',
    hasPlayButton: true,
    category: 'FULL EP',
  },
];

// ─── Singing Contest Programs ─────────────────────────────────────────────────
// portrait 3:4 (300x400)
export const singingContestPrograms: Program[] = [
  {
    id: 'singing-1',
    title: 'เพชรตัดเพชร ลูกทุ่งรวมดาว',
    thumbnail: 'https://picsum.photos/seed/sing01/300/400',
    airDay: 'ทุกวันอาทิตย์',
    airTime: '18.00 น.',
  },
  {
    id: 'singing-2',
    title: 'SONG RIDER 2',
    thumbnail: 'https://picsum.photos/seed/sing02/300/400',
    airDay: 'ทุกวันพุธ',
    airTime: '20.05 น.',
  },
  {
    id: 'singing-3',
    title: 'ไมค์ทองคำ สามวัย 6',
    thumbnail: 'https://picsum.photos/seed/sing03/300/400',
    airDay: 'ทุกวันเสาร์',
    airTime: '18.00 น.',
  },
  {
    id: 'singing-4',
    title: 'The Mask Singer Thailand',
    thumbnail: 'https://picsum.photos/seed/sing04/300/400',
    airDay: 'ทุกวันพุธ',
    airTime: '20.05 น.',
  },
  {
    id: 'singing-5',
    title: 'ร้องข้ามกำแพง THE WALL SONG',
    thumbnail: 'https://picsum.photos/seed/sing05/300/400',
    airDay: 'ทุกวันพฤหัสบดี',
    airTime: '20.05 น.',
  },
  {
    id: 'singing-6',
    title: 'เวทีทอง ริ่นวงการ',
    thumbnail: 'https://picsum.photos/seed/sing06/300/400',
    airDay: 'ทุกวันจันทร์และอังคาร',
    airTime: '19.00 น.',
  },
  {
    id: 'singing-7',
    title: 'The Rapper Thailand Season 5',
    thumbnail: 'https://picsum.photos/seed/sing07/300/400',
    airDay: 'ทุกวันศุกร์',
    airTime: '22.30 น.',
  },
  {
    id: 'singing-8',
    title: 'Blind Audition Season 3',
    thumbnail: 'https://picsum.photos/seed/sing08/300/400',
    airDay: 'ทุกวันเสาร์',
    airTime: '20.05 น.',
  },
  {
    id: 'singing-9',
    title: 'T-POP Stage All Stars',
    thumbnail: 'https://picsum.photos/seed/sing09/300/400',
    airDay: 'ทุกวันอาทิตย์',
    airTime: '20.05 น.',
  },
  {
    id: 'singing-10',
    title: 'เพลงนี้มีที่มา Season 4',
    thumbnail: 'https://picsum.photos/seed/sing10/300/400',
    airDay: 'ทุกวันอังคาร',
    airTime: '21.30 น.',
  },
];

// ─── Sitcom Programs ──────────────────────────────────────────────────────────
// portrait 3:4 (300x400)
export const sitcomPrograms: Program[] = [
  {
    id: 'sitcom-1',
    title: 'ออฟฟิศใหม่ ใกล้ฉัน',
    thumbnail: 'https://picsum.photos/seed/sit01/300/400',
    airDay: 'ทุกวันพุธ',
    airTime: '21.30 น.',
  },
  {
    id: 'sitcom-2',
    title: 'โอมเพี้ยง อาจารย์คง',
    thumbnail: 'https://picsum.photos/seed/sit02/300/400',
    airDay: 'ทุกวันเสาร์',
    airTime: '12.00 น.',
  },
  {
    id: 'sitcom-3',
    title: 'หกฉากครบจารย์',
    thumbnail: 'https://picsum.photos/seed/sit03/300/400',
    airDay: 'ทุกวันอาทิตย์',
    airTime: '12.00 น.',
  },
  {
    id: 'sitcom-4',
    title: 'บ้านนี้มีรัก Season 2',
    thumbnail: 'https://picsum.photos/seed/sit04/300/400',
    airDay: 'ทุกวันจันทร์',
    airTime: '21.30 น.',
  },
  {
    id: 'sitcom-5',
    title: 'ครอบครัวตัวแสบ',
    thumbnail: 'https://picsum.photos/seed/sit05/300/400',
    airDay: 'ทุกวันอังคาร',
    airTime: '21.30 น.',
  },
  {
    id: 'sitcom-6',
    title: 'แฟนฉัน..ใจดีมาก',
    thumbnail: 'https://picsum.photos/seed/sit06/300/400',
    airDay: 'ทุกวันพฤหัสบดี',
    airTime: '21.30 น.',
  },
  {
    id: 'sitcom-7',
    title: 'ป๋าตึ๊บ ปัญหาโลกแตก',
    thumbnail: 'https://picsum.photos/seed/sit07/300/400',
    airDay: 'ทุกวันศุกร์',
    airTime: '21.30 น.',
  },
  {
    id: 'sitcom-8',
    title: 'ลูกหลานหลายวัย',
    thumbnail: 'https://picsum.photos/seed/sit08/300/400',
    airDay: 'ทุกวันเสาร์-อาทิตย์',
    airTime: '11.00 น.',
  },
  {
    id: 'sitcom-9',
    title: 'เพื่อนบ้านใจดี',
    thumbnail: 'https://picsum.photos/seed/sit09/300/400',
    airDay: 'ทุกวันพุธ-พฤหัสบดี',
    airTime: '12.00 น.',
  },
  {
    id: 'sitcom-10',
    title: 'ซุปเปอร์แม่บ้าน',
    thumbnail: 'https://picsum.photos/seed/sit10/300/400',
    airDay: 'ทุกวันจันทร์-ศุกร์',
    airTime: '12.30 น.',
  },
];

// ─── Latest Music ─────────────────────────────────────────────────────────────
// landscape 16:9 (320x180)
export const latestMusic: MusicVideo[] = [
  {
    id: 'music-1',
    title: 'รับจบ | OFFICIAL MV',
    artist: '4EVE',
    thumbnail: 'https://picsum.photos/seed/mus01/320/180',
  },
  {
    id: 'music-2',
    title: 'SOMTAM (ส้มตำ) Prod. by JAP T.',
    artist: 'ATLAS',
    thumbnail: 'https://picsum.photos/seed/mus02/320/180',
  },
  {
    id: 'music-3',
    title: 'Salsa | OFFICIAL MV',
    artist: '4EVE',
    thumbnail: 'https://picsum.photos/seed/mus03/320/180',
  },
  {
    id: 'music-4',
    title: 'เพลงรัก | OFFICIAL MV',
    artist: 'PROXIE',
    thumbnail: 'https://picsum.photos/seed/mus04/320/180',
  },
  {
    id: 'music-5',
    title: 'คนดี | OFFICIAL MV',
    artist: 'PALMY',
    thumbnail: 'https://picsum.photos/seed/mus05/320/180',
  },
  {
    id: 'music-6',
    title: 'ไม่มีเธอ | OFFICIAL MV',
    artist: 'MEAN',
    thumbnail: 'https://picsum.photos/seed/mus06/320/180',
  },
  {
    id: 'music-7',
    title: 'จะรักเธอตลอดไป | MV',
    artist: 'STAMP',
    thumbnail: 'https://picsum.photos/seed/mus07/320/180',
  },
  {
    id: 'music-8',
    title: 'โลกสีชมพู | OFFICIAL MV',
    artist: 'MILLI',
    thumbnail: 'https://picsum.photos/seed/mus08/320/180',
  },
  {
    id: 'music-9',
    title: 'เธอยังสวย | OFFICIAL MV',
    artist: 'BODYSLAM',
    thumbnail: 'https://picsum.photos/seed/mus09/320/180',
  },
  {
    id: 'music-10',
    title: 'สายลม | OFFICIAL MV',
    artist: 'POTATO',
    thumbnail: 'https://picsum.photos/seed/mus10/320/180',
  },
];

// ─── News Items ───────────────────────────────────────────────────────────────
// landscape 16:9 (320x180)
export const newsItems: NewsItem[] = [
  {
    id: 'news-1',
    title: 'มกราคม 69 แล้วเจอกัน!',
    thumbnail: 'https://picsum.photos/seed/news01/320/180',
  },
  {
    id: 'news-2',
    title: 'THE MASK SOULMATE | SPOT | เริ่ม พุธ 4 ธ.ค. 67',
    thumbnail: 'https://picsum.photos/seed/news02/320/180',
  },
  {
    id: 'news-3',
    title: 'เพราะทุกบทเพลง ชีวิต มีความหมาย',
    thumbnail: 'https://picsum.photos/seed/news03/320/180',
  },
  {
    id: 'news-4',
    title: 'Workpoint เตรียมเปิดตัวรายการใหม่ปี 2026',
    thumbnail: 'https://picsum.photos/seed/news04/320/180',
  },
  {
    id: 'news-5',
    title: 'SONG RIDER 2 ทำสถิติเรตติ้งสูงสุดในรอบปี',
    thumbnail: 'https://picsum.photos/seed/news05/320/180',
  },
  {
    id: 'news-6',
    title: '4EVE คว้ารางวัล Best Group ประจำปี 2025',
    thumbnail: 'https://picsum.photos/seed/news06/320/180',
  },
  {
    id: 'news-7',
    title: 'ชิงช้าสวรรค์ 2026 ฉลองครบ 30 ปี',
    thumbnail: 'https://picsum.photos/seed/news07/320/180',
  },
  {
    id: 'news-8',
    title: 'Workpoint เปิดตัวแอปใหม่ ดูสดได้ทุกที่',
    thumbnail: 'https://picsum.photos/seed/news08/320/180',
  },
  {
    id: 'news-9',
    title: 'ไมค์ทองคำ สามวัย 6 เริ่มรับสมัครแล้ว!',
    thumbnail: 'https://picsum.photos/seed/news09/320/180',
  },
  {
    id: 'news-10',
    title: 'ประกาศผล SONG RIDER 2 รอบ Final',
    thumbnail: 'https://picsum.photos/seed/news10/320/180',
  },
];