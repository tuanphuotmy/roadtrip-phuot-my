// Thư viện ảnh & video. Ảnh thật lấy từ Google Drive "ALL MEDIA" của Phượt Mỹ,
// đã nén sang WebP (bản lớn 1600px + bản nhỏ 800px) trong public/media.
// Thêm ảnh mới: chép file vào public/media (tên-anh.webp và tên-anh-sm.webp) rồi khai báo 1 dòng ở đây.

export type IllusTheme = 'graduation' | 'river' | 'autumn' | 'ocean' | 'canyon' | 'geyser' | 'desert' | 'forest' | 'lake' | 'coast' | 'city';

export interface Photo {
  kind: 'photo';
  file: string; // tên file không đuôi trong public/media
  alt: string;
  caption?: string;
  w: number;
  h: number;
}
export interface Illustration {
  kind: 'illus';
  theme: IllusTheme;
  alt: string;
}
export type Media = Photo | Illustration;

const p = (file: string, alt: string, w: number, h: number, caption?: string): Photo => ({ kind: 'photo', file, alt, w, h, caption });
// Mẫu chú thích ảnh thống nhất toàn site (đổi năm tại đây)
export const CAPTION_YEAR = 2026;
export const photoLabel = (place?: string) => place ? `Đoàn Roadtrip Caravan Phượt Mỹ_ ${place}_Năm ${CAPTION_YEAR}` : '';

const i = (theme: IllusTheme, alt: string): Illustration => ({ kind: 'illus', theme, alt });

export const MEDIA = {
  caravanTuyet: p('caravan-tuyet', 'Đoàn caravan Phượt Mỹ dừng xe giữa rừng thông phủ tuyết', 1600, 900, 'Hành trình mùa đông'),
  doanYosemite: p('doan-yosemite', 'Đoàn khách Phượt Mỹ trong thung lũng Yosemite', 1600, 900, 'Yosemite, California'),
  doanArizona: p('doan-arizona', 'Đoàn Fam Caravan 2026 trên vùng đất đỏ miền Tây nước Mỹ', 1600, 900, 'Arizona'),
  vachDaDo: p('vach-da-do', 'Hai khách Phượt Mỹ tạo dáng trên vách đá đỏ', 1600, 1067, 'Arizona'),
  buaToiDoan: p('bua-toi-doan', 'Đoàn khách Phượt Mỹ nâng ly trong bữa ăn', 1600, 900, 'Bữa tối của đoàn'),
  doanVancouver: p('doan-vancouver', 'Đoàn khách bên các cột totem ở Vancouver, Canada', 1280, 960, 'Vancouver, Canada'),
  doanAlberta: p('doan-alberta', 'Đoàn caravan Mỹ – Canada bên biển chào mừng Alberta', 1600, 1200, 'Alberta, Canada'),
  capDoiAlberta: p('cap-doi-alberta', 'Cặp đôi khách Phượt Mỹ vui mừng trước biển Welcome to Alberta', 1200, 1600, 'Alberta, Canada'),
  hoaAnhDaoDC: p('hoa-anh-dao-dc', 'Hai khách Phượt Mỹ dưới hàng hoa anh đào bên sông Potomac, Washington DC', 1200, 1600, 'Washington DC'),
  lasVegas: p('las-vegas', 'Khách Phượt Mỹ trước biển Welcome to Fabulous Las Vegas', 1200, 1600, 'Las Vegas, Nevada'),
  route66: p('route-66', 'Dấu Route 66 khắc trên vỉa hè', 1600, 900, 'Route 66'),
  // Ảnh đoàn bổ sung (Drive ALL MEDIA, 11/2026)
  heroUtah: p('hero-utah', 'Đoàn caravan Phượt Mỹ xếp hàng trước dàn xe và biển Welcome to Utah', 1600, 900, 'Cửa ngõ Utah'),
  heroNapa: p('hero-napa', 'Đoàn khách Phượt Mỹ xếp hàng cạnh dàn xe SUV của đoàn caravan', 1600, 950, 'Hành trình California'),
  heroRedCanyon: p('doan-red-canyon', 'Đoàn khách ngồi trên thùng xe bán tải đỏ trước đường hầm đá đỏ Red Canyon, Utah', 1600, 930, 'Red Canyon, Utah'),
  heroGlenCanyon: p('doan-glen-canyon', 'Đoàn khách Phượt Mỹ trước trung tâm du khách Carl Hayden, đập Glen Canyon', 1600, 900, 'Đập Glen Canyon, Arizona'),
  doanKhachSan: p('hero-khach-san', 'Đoàn khách Phượt Mỹ xếp hàng trước xe SUV ở sảnh khách sạn', 1125, 650, 'Ngày khởi hành'),
  doanUtahBang: p('doan-utah-bang', 'Đoàn caravan dưới biển chào mừng bang Utah lúc hoàng hôn', 1600, 900, 'Cửa ngõ Utah'),
  doanNapaBang: p('doan-napa-bang', 'Đoàn khách trước biển chào mừng thung lũng rượu vang Napa Valley', 1600, 900, 'Napa Valley, California'),
  doanBaoTangXe: p('doan-bao-tang-xe-reno', 'Đoàn khách tham quan một bảo tàng xe cổ trên hành trình', 1600, 900, 'Bảo tàng xe cổ'),
  doanMeta: p('doan-meta', 'Đoàn khách ngồi trước biển logo Meta ở trụ sở Meta, Thung lũng Silicon', 1600, 1124, 'Thung lũng Silicon'),
  doanSantaBarbara: p('doan-santa-barbara', 'Bốn khách Phượt Mỹ mặc áo đồng phục bên bánh lái tàu trên cầu tàu Santa Barbara', 1600, 900, 'Cầu tàu Santa Barbara'),
  doanSolvang: p('doan-solvang', 'Khách Phượt Mỹ ngồi quán ven đường ở làng Đan Mạch Solvang, cối xay gió phía sau', 1600, 900, 'Làng Solvang, California'),
  doanRoute66: p('doan-route66-kingman', 'Nhóm khách khoanh tay dưới cổng Route 66 Kingman, Arizona', 1600, 901, 'Route 66, Kingman, Arizona'),
  doanAntelope: p('doan-antelope', 'Đoàn khách Phượt Mỹ trong hẻm núi Antelope Canyon, vách cát đỏ uốn lượn', 1200, 1600, 'Antelope Canyon, Arizona'),
  xeZion: p('doan-xe-zion', 'Xe của đoàn nối hàng trên đường nhựa đỏ trong công viên quốc gia Zion', 1600, 901, 'Zion, Utah'),
  doanAlaskaTuyet: p('doan-alaska-tuyet', 'Đoàn khách vui đùa trên tuyết giữa rừng thông Alaska', 1600, 900, 'Alaska'),
  doanAlaskaTurnagain: p('doan-alaska-turnagain', 'Đoàn khách vẫy tay bên vịnh Turnagain Arm, núi tuyết Alaska phía sau', 1600, 900, 'Turnagain Arm, Alaska'),
  doanAlaskaSongBang: p('doan-alaska-song-bang', 'Đoàn khách trên tàu ngắm sông băng ở Alaska', 1600, 900, 'Sông băng Alaska'),
  doanAlaskaSealife: p('doan-alaska-sealife', 'Đoàn khách tại Alaska SeaLife Center, Seward', 1600, 900, 'Seward, Alaska'),
  doanSeattle: p('doan-starbucks-seattle', 'Đoàn khách mùa thu trước tòa nhà trụ sở Starbucks, Seattle', 900, 1600, 'Seattle, Washington'),
  doanBoeing: p('doan-boeing', 'Đoàn khách trước Boeing Future of Flight, Everett', 1600, 1123, 'Boeing Future of Flight, Everett'),
  doanColumbia: p('doan-columbia-gorge', 'Nhóm khách giơ tay trên đài ngắm cảnh sông Columbia, bang Washington', 1600, 900, 'Sông Columbia, Washington'),
  doanOldFaithful: p('doan-old-faithful', 'Nhóm khách trước mạch nước phun Old Faithful, Yellowstone', 960, 1280, 'Old Faithful, Yellowstone'),
  doanPhaCanada: p('doan-pha-canada', 'Đoàn khách chụp ảnh dưới lá cờ Canada trên phà BC Ferries', 1600, 888, 'Phà BC Ferries, Canada'),
  doanVictoria: p('doan-victoria', 'Khách Phượt Mỹ bên xe ngựa trước khách sạn Empress, Victoria', 1280, 720, 'Victoria, Canada'),
  doanKelowna: p('doan-kelowna', 'Đoàn khách bên bến du thuyền hồ Okanagan, Kelowna', 1280, 720, 'Kelowna, Canada'),
  buaCuaSeattle: p('bua-cua-seattle', 'Đoàn khách quây quần bên mâm cua tuyết và bắp ở nhà hàng hải sản', 1600, 901, 'Bữa hải sản của đoàn'),
  buaPho: p('bua-pho-seattle', 'Đoàn khách ăn phở ở quán Việt trên đường đi', 960, 1280, 'Bữa phở giữa hành trình'),

  archesDelicate: p('arches-delicate', 'Du khách bên một vòm đá cát đỏ trong Arches National Park, Utah', 900, 1600, 'Arches National Park'),
  archesVom: p('arches-vom-da', 'Vòm đá cát đỏ khổng lồ trong Arches National Park, Utah', 900, 1600, 'Arches National Park'),
  monumentXe: p('monument-utah-xe', 'Xe bán tải dừng ở biển chào mừng Utah, các khối đá Monument Valley phía sau', 1600, 901, 'Cửa ngõ Monument Valley'),
  monumentValley: p('monument-valley-hoang-hon', 'Các khối đá đỏ Monument Valley lúc chạng vạng', 1600, 901, 'Monument Valley'),
  duongArizona: p('duong-arizona', 'Con đường thẳng tắp giữa các mesa đá đỏ miền Bắc Arizona', 1600, 901, 'Đường xuyên Arizona'),
  // Ảnh hero do anh Tuấn gửi (11/2026)
  heroBanner: p('hero-banner-phuot-my', 'Banner Phượt Mỹ: những đoàn caravan trên cung đường và thiên nhiên nước Mỹ', 1440, 720),
  heroZion: p('hero-doan-zion', 'Đoàn caravan Phượt Mỹ ngồi trên dàn xe dán logo Phượt Mỹ giữa hẻm núi đá đỏ Zion', 1393, 929, 'Zion National Park, Utah'),
  heroFlagstaff: p('hero-flagstaff-route66', 'Đoàn Phượt Mỹ ngồi quanh biểu tượng Route 66 kỷ niệm 100 năm trước ga Amtrak Flagstaff', 1440, 810, 'Route 66, Flagstaff, Arizona'),
  heroXepHang: p('hero-doan-xep-hang-xe', 'Đoàn caravan Phượt Mỹ giơ tay chào bên hàng xe đỗ dọc phố', 1440, 810, 'Ngày lăn bánh của đoàn'),
  // Ảnh minh hoạ (vẽ) cho chỗ chưa có ảnh thật — thay bằng ảnh thật khi có
  illusGraduation: i('graduation', 'Ảnh minh hoạ: lễ tốt nghiệp tại Mỹ'),
  illusRiver: i('river', 'Ảnh minh hoạ: sông Mississippi'),
  illusAutumn: i('autumn', 'Ảnh minh hoạ: mùa thu lá đỏ'),
  illusOcean: i('ocean', 'Ảnh minh hoạ: biển Hawaii'),
  illusCanyon: i('canyon', 'Ảnh minh hoạ: hẻm núi miền Tây'),
  illusGeyser: i('geyser', 'Ảnh minh hoạ: suối nước nóng Yellowstone'),
  illusDesert: i('desert', 'Ảnh minh hoạ: đường xuyên sa mạc Death Valley'),
  illusForest: i('forest', 'Ảnh minh hoạ: rừng cây khổng lồ Sequoia'),
  illusLake: i('lake', 'Ảnh minh hoạ: hồ núi Lake Tahoe'),
  illusCoast: i('coast', 'Ảnh minh hoạ: cầu Bixby trên cung đường biển Big Sur'),
  illusCity: i('city', 'Ảnh minh hoạ: đường phố New York'),
  illusGlacier: i('lake', 'Ảnh minh hoạ: hồ núi Glacier National Park'),
} satisfies Record<string, Media>;

export type MediaKey = keyof typeof MEDIA;

// Ảnh dùng cho Album trên Góc chia sẻ
export const ALBUMS: { title: string; note: string; cover: MediaKey; photos: MediaKey[] }[] = [
  { title: 'Caravan Noel – miền Tây nước Mỹ', note: 'California · Nevada · Utah · Arizona — mùa đông 2023', cover: 'heroUtah',
    photos: ['heroUtah', 'heroNapa', 'doanUtahBang', 'heroRedCanyon', 'heroGlenCanyon', 'doanNapaBang', 'doanMeta', 'doanBaoTangXe', 'doanSantaBarbara', 'doanSolvang', 'doanKhachSan'] },
  { title: 'Caravan Mỹ – Canada mùa thu', note: 'Seattle · Vancouver · Victoria · Kelowna · Rockies · Yellowstone', cover: 'doanSeattle',
    photos: ['doanSeattle', 'doanBoeing', 'doanPhaCanada', 'doanVictoria', 'doanKelowna', 'doanAlberta', 'capDoiAlberta', 'doanColumbia', 'doanOldFaithful', 'doanVancouver', 'buaPho'] },
  { title: 'Caravan Alaska mùa hè', note: 'Anchorage · Turnagain Arm · sông băng · Seward', cover: 'doanAlaskaTurnagain',
    photos: ['doanAlaskaTurnagain', 'doanAlaskaSongBang', 'doanAlaskaTuyet', 'doanAlaskaSealife', 'buaCuaSeattle'] },
  { title: 'Utah – Arizona tự lái', note: 'Arches · Monument Valley · những cung đường đá đỏ', cover: 'monumentValley',
    photos: ['monumentValley', 'monumentXe', 'archesVom', 'archesDelicate', 'duongArizona'] },
  { title: 'Bờ Tây di sản & Route 66', note: 'Las Vegas · Route 66 · Antelope Canyon · Zion', cover: 'doanAntelope',
    photos: ['doanAntelope', 'doanRoute66', 'xeZion', 'lasVegas', 'route66'] },
  { title: 'Caravan California', note: 'Yosemite · rừng tuyết · bữa tối của đoàn', cover: 'doanYosemite', photos: ['doanYosemite', 'caravanTuyet', 'buaToiDoan'] },
  { title: 'Fam Caravan 2026', note: 'Đoàn đại lý trải nghiệm', cover: 'doanArizona', photos: ['doanArizona', 'vachDaDo'] },
  { title: 'Đông Tây Hoa Kỳ', note: 'Washington DC mùa hoa anh đào', cover: 'hoaAnhDaoDC', photos: ['hoaAnhDaoDC'] },
];

// Video: danh sách phát "tải lên" của kênh YouTube tự cập nhật khi đăng video mới.
export const YOUTUBE_UPLOADS_PLAYLIST = 'UU1swlbrZ--gJxWQYFlVSCaw';

// Video trên kênh YouTube PHƯỢT MỸ TV (chỉ nhúng YouTube: nhẹ, không tải file video lên web).
// Thêm video: dán mã 11 ký tự sau "watch?v=" và tiêu đề.
export type VideoTopic = 'cam-nang' | 'hanh-trinh' | 'diem-den';
export const VIDEO_TOPICS: Record<VideoTopic, string> = { 'cam-nang': 'Cẩm nang', 'hanh-trinh': 'Hành trình', 'diem-den': 'Điểm đến' };
export const YOUTUBE_VIDEOS: { id: string; title: string; topic: VideoTopic }[] = [
  { id: '4oYdhutoCQA', title: 'Đi road trip Mỹ mùa nào đẹp nhất?', topic: 'cam-nang' },
  { id: 'vpAFqk-ixcw', title: 'Du lịch Alaska: vùng đất hoang sơ của nước Mỹ', topic: 'diem-den' },
  { id: '67jYmz-r5BA', title: 'Lịch sử road trip Mỹ: câu chuyện trên những cung đường', topic: 'cam-nang' },
  { id: 'SsQF5TZgVxs', title: 'Lái xe ở Mỹ: luật giao thông cho người Việt lần đầu cầm lái', topic: 'cam-nang' },
  { id: '1IN7i-nUrdY', title: 'Du lịch Mỹ mùa nào đẹp nhất? Cẩm nang 4 mùa', topic: 'cam-nang' },
  { id: 'penIQxoH1dk', title: 'Lái xe qua Thung lũng Chết (Death Valley)', topic: 'hanh-trinh' },
  { id: 'Ftvwa260fbA', title: 'Giao thông bang California trước tour lái xe', topic: 'cam-nang' },
  { id: 'kJDrBH9i8AE', title: 'Góc quay Grand Canyon – di sản thiên nhiên', topic: 'diem-den' },
  { id: '3tTBhmYYmH4', title: 'Hawaii: làng văn hoá dân tộc Hawaii', topic: 'diem-den' },
  { id: 'dNQ6NM-zNFQ', title: 'Downtown Las Vegas về đêm', topic: 'diem-den' },
  { id: 'wBmeYYtAga8', title: 'Màn trình diễn ánh sáng phố Fremont, Las Vegas', topic: 'diem-den' },
  { id: '1DliZW5xxyg', title: 'Visa du lịch Mỹ – những điều cần biết (phần 1)', topic: 'cam-nang' },
  { id: 'Uvm4lboQGEs', title: 'Du lịch Mỹ: visa Mỹ', topic: 'cam-nang' },
];
export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
