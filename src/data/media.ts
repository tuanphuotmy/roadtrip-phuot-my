// Thư viện ảnh & video. Ảnh thật lấy từ Google Drive "ALL MEDIA" của Phượt Mỹ,
// đã nén sang WebP (bản lớn 1600px + bản nhỏ 800px) trong public/media.
// Thêm ảnh mới: chép file vào public/media (tên-anh.webp và tên-anh-sm.webp) rồi khai báo 1 dòng ở đây.

export type IllusTheme = 'graduation' | 'river' | 'autumn' | 'ocean' | 'canyon' | 'geyser' | 'desert' | 'forest' | 'lake' | 'coast' | 'city';

export interface Photo {
  kind: 'photo';
  file: string; // tên file không đuôi trong public/media
  alt: string;
  caption?: string; // ảnh đoàn: tên địa điểm → mẫu 'Đoàn Roadtrip Caravan…'
  label?: string; // ảnh thiên nhiên (không phải ảnh đoàn): chú thích đầy đủ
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
export const photoLabel = (m: Photo) => m.label ?? (m.caption ? `Đoàn Roadtrip Caravan Phượt Mỹ_ ${m.caption}_Năm ${CAPTION_YEAR}` : '');
// Ảnh thiên nhiên / tour trải nghiệm (không phải ảnh đoàn mình chụp)
const n = (file: string, alt: string, w: number, h: number, what: string, where = 'Nước Mỹ'): Photo => ({ kind: 'photo', file, alt, w, h, label: `Khám Phá Thiên Nhiên ${where}_ ${what}` });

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
  // Bổ sung 12/2026 — ảnh đoàn từ Drive "ẢNH ĐOÀN 2026", "CARAVAN 2026", "TOUR100"
  btdsSevenMagic: p('btds-seven-magic', 'Khách Phượt Mỹ bên các cột đá màu Seven Magic Mountains gần Las Vegas', 1200, 1600, 'Seven Magic Mountains, Nevada'),
  btdsDoanTuyet: p('btds-doan-tuyet', 'Đoàn khách áo màu sặc sỡ đứng thành hàng trên cao nguyên tuyết, rừng thông phía sau', 1600, 1200, 'Hành trình Bờ Tây di sản'),
  btdsBuaToi: p('btds-bua-toi', 'Đoàn khách quây quần bên bàn tròn trong bữa tối', 1600, 1200, 'Bữa tối của đoàn'),
  btdsRedCanyon: p('btds-red-canyon', 'Đoàn khách đứng dưới cổng đá đỏ Red Canyon', 1200, 1600, 'Red Canyon, Utah'),
  btdsRedCanyon2: p('btds-red-canyon-2', 'Đoàn khách tạo dáng trên đường xuyên cổng đá đỏ Red Canyon', 1600, 1200, 'Red Canyon, Utah'),
  btdsBryce: p('btds-bryce', 'Đoàn khách chụp ảnh trên vành vực Bryce Canyon với rừng cột đá hoodoo', 1600, 1200, 'Bryce Canyon, Utah'),
  btdsBryce2: p('btds-bryce-2', 'Nhóm khách bên lan can ngắm cảnh Bryce Canyon', 1600, 1200, 'Bryce Canyon, Utah'),
  btdsMomDa: p('btds-mom-da', 'Khách ngồi trên mỏm đá đỏ nhìn ra hẻm vực', 1200, 1600, 'Hành trình Bờ Tây di sản'),
  btdsHorseshoe: p('btds-horseshoe', 'Khách ngồi trên mép vực Horseshoe Bend, khúc sông Colorado uốn hình móng ngựa', 1600, 1200, 'Horseshoe Bend, Arizona'),
  btdsDoanDu: p('btds-doan-du', 'Nhóm khách nữ áo màu dưới ô che nắng', 1200, 1600, 'Hành trình Bờ Tây di sản'),
  btdsCarlHayden: p('btds-carl-hayden', 'Khách bên biển Carl Hayden Visitor Center ở đập Glen Canyon', 1200, 1600, 'Đập Glen Canyon, Arizona'),
  dtPier39: p('dt-pier39', 'Đoàn khách trước Hard Rock Cafe ở bến Pier 39, San Francisco', 1200, 1600, 'Pier 39, San Francisco'),
  calSolvang: p('cal-solvang', 'Đoàn khách trên phố làng Đan Mạch Solvang, cối xay gió phía sau', 1200, 1600, 'Làng Solvang, California'),
  calMidway: p('cal-midway', 'Nhóm khách trên cầu gỗ trước tàu sân bay USS Midway', 1600, 1200, 'Tàu sân bay USS Midway, San Diego'),
  dtCapitol: p('dt-capitol', 'Đoàn khách trước Điện Capitol Hoa Kỳ ở Washington DC', 1200, 1600, 'Điện Capitol, Washington DC'),
  dtGoldenGate: p('dt-golden-gate', 'Nhóm khách trên đài ngắm cầu Cổng Vàng Golden Gate', 1200, 1600, 'Cầu Golden Gate, San Francisco'),
  dtTimesSquare: p('dt-times-square', 'Khách Phượt Mỹ giữa Quảng trường Thời Đại Times Square, New York', 960, 1280, 'Quảng trường Thời Đại, New York'),
  calOldTown: p('cal-old-town', 'Đoàn khách bên biển Old Town San Diego State Historic Park', 1600, 1200, 'Old Town, San Diego'),
  dtLasVegas: p('dt-las-vegas', 'Đoàn khách trước biển Welcome to Fabulous Las Vegas', 1600, 1200, 'Las Vegas, Nevada'),
  dtAnhDao: p('dt-anh-dao', 'Hai khách dưới tán hoa anh đào bên hồ Tidal Basin', 1200, 1600, 'Mùa hoa anh đào, Washington DC'),
  dtWashingtonMonument: p('dt-washington-monument', 'Đoàn khách trên National Mall, đài tưởng niệm Washington phía sau', 1600, 1200, 'National Mall, Washington DC'),
  dtTuDo: p('dt-tu-do', 'Đoàn khách trước tượng Nữ thần Tự do, New York', 1200, 1600, 'Tượng Nữ thần Tự do, New York'),
  dtHollywood: p('dt-hollywood', 'Đoàn khách đông người trước nhà hát TCL Chinese ở Hollywood', 1600, 1200, 'Nhà hát TCL Chinese, Hollywood'),
  calGoogle: p('cal-google', 'Nhóm khách cùng chiếc xe đạp Google trước trụ sở Google', 1200, 1600, 'Trụ sở Google, Thung lũng Silicon'),
  utazDoanSaMac: p('utaz-doan-sa-mac', 'Đoàn khách hơn hai mươi người đứng thành hàng dài giữa sa mạc', 1600, 900, 'Hành trình caravan miền Tây'),
  utazBryce: p('utaz-bryce', 'Nhóm khách giơ tay giữa rừng cột đá hoodoo Bryce Canyon', 1600, 1200, 'Bryce Canyon, Utah'),
  utazHorseshoe: p('utaz-horseshoe', 'Đoàn khách tạo dáng trên mép vực Horseshoe Bend', 1600, 1200, 'Horseshoe Bend, Arizona'),
  utazTrenXe: p('utaz-tren-xe', 'Khách cười vui trong xe SUV của đoàn trên đường đi', 1600, 1200, 'Trên xe caravan tự lái'),
  utazValleyFire: p('utaz-valley-fire', 'Nhóm khách trong hốc đá sa thạch đỏ ở Valley of Fire', 1600, 1200, 'Valley of Fire, Nevada'),
  utazValleyFireBien: p('utaz-valley-fire-bien', 'Khách bên biển Valley of Fire State Park', 1600, 1200, 'Valley of Fire, Nevada'),
  utazDoanHang: p('utaz-doan-hang', 'Đoàn khách đứng thành hàng ngang chụp ảnh lưu niệm', 1600, 900, 'Hành trình caravan miền Tây'),
  famXePhuotMy: p('fam-xe-phuot-my', 'Khách đứng tựa xe bán tải dán logo Phượt Mỹ giữa vùng đá đỏ Arizona', 1600, 1067, 'Xe caravan Phượt Mỹ, Arizona'),
  famAntelope: p('fam-antelope', 'Đoàn khách chụp ảnh trong lòng hẻm núi Antelope Canyon', 1600, 1067, 'Antelope Canyon, Arizona'),
  famDanXe: p('fam-dan-xe', 'Đoàn khách ngồi trên nắp capo dàn xe xếp hàng ngang dưới biển chào mừng bang Utah', 1600, 900, 'Cửa ngõ Utah'),
  famDoanXeSaMac: p('fam-doan-xe-sa-mac', 'Đoàn khách đeo huy chương hành trình, dàn xe xếp hàng phía sau giữa vùng đá đỏ', 1600, 1200, 'Page, Arizona'),
  famBienUtah: p('fam-bien-utah', 'Hai khách đứng giữa dàn xe trước biển chào mừng bang Utah', 1200, 1600, 'Cửa ngõ Utah'),
  famHorseshoeDoan: p('fam-horseshoe-doan', 'Đoàn khách giơ tay trên mép vực Horseshoe Bend', 1600, 1085, 'Horseshoe Bend, Arizona'),
  famCauGlen: p('fam-cau-glen', 'Nhóm khách bên lan can, đập và cầu thép Glen Canyon phía sau', 1600, 900, 'Đập Glen Canyon, Arizona'),
  famZion: p('fam-zion', 'Đoàn khách trên đường xuyên vùng núi đá Zion', 1200, 1600, 'Zion National Park, Utah'),
  famNhanXe: p('fam-nhan-xe', 'Nhóm khách vui vẻ bên dàn xe bán tải GMC trong bãi xe', 1600, 1067, 'Ngày nhận xe của đoàn'),
  famXeDurango: p('fam-xe-durango', 'Khách giơ tay bên xe SUV trắng dán logo Phượt Mỹ giữa núi đá', 1600, 1200, 'Xe caravan Phượt Mỹ'),
  famSongLungDa: p('fam-song-lung-da', 'Đoàn khách nắm tay nhau trên sống lưng đá đỏ dưới trời xanh', 1600, 1200, 'Hành trình caravan miền Tây'),
  famXeDoan: p('fam-xe-doan', 'Nhóm khách đứng trước xe SUV có logo Phượt Mỹ', 1600, 1200, 'Xe caravan Phượt Mỹ'),
  famHorseshoe: p('fam-horseshoe', 'Đoàn khách đứng dọc mép vực Horseshoe Bend', 1600, 1200, 'Horseshoe Bend, Arizona'),
  famPhuocLocTho: p('fam-phuoc-loc-tho', 'Đoàn khách trước khu thương mại Phước Lộc Thọ ở Little Saigon', 1600, 1200, 'Phước Lộc Thọ, Little Saigon'),
  famValleyFire: p('fam-valley-fire', 'Đoàn khách giơ tay sau biển Valley of Fire State Park', 1600, 1200, 'Valley of Fire, Nevada'),
  famAntelope2: p('fam-antelope-2', 'Đoàn khách đông người trong hẻm núi Antelope Canyon', 1200, 1600, 'Antelope Canyon, Arizona'),
  dtLincoln: p('dt-lincoln', 'Đoàn khách đông người trên bậc thềm Đài tưởng niệm Lincoln', 1600, 1200, 'Đài tưởng niệm Lincoln, Washington DC'),
  dtTimesSquareDem: p('dt-times-square-dem', 'Đoàn khách giữa biển đèn quảng cáo Times Square ban đêm', 1200, 1600, 'Quảng trường Thời Đại về đêm, New York'),
  dtWtc: p('dt-wtc', 'Đoàn khách đông người dưới tòa tháp One World Trade Center', 1200, 1600, 'One World Trade Center, New York'),
  dtIndependence: p('dt-independence', 'Đoàn khách trên bãi cỏ trước tòa Independence Hall, Philadelphia', 1600, 1200, 'Independence Hall, Philadelphia'),
  dtAoDai: p('dt-ao-dai', 'Nhóm khách nữ mặc áo dài nhiều màu đứng thành hàng', 1200, 1600, 'Hành trình Đông Tây Hoa Kỳ'),
  dtManhattan: p('dt-manhattan', 'Bốn khách nữ bên lan can bờ cảng, đường chân trời Manhattan phía sau', 1600, 1066, 'Toàn cảnh Manhattan, New York'),
  btdsRoute66Kingman: p('btds-route66-kingman', 'Nhóm khách dưới cột biển lịch sử Route 66 ở Kingman', 1600, 901, 'Route 66, Kingman, Arizona'),
  calBeverlyHills: p('cal-beverly-hills', 'Đoàn khách ngồi trước biển Beverly Hills giữa công viên', 1200, 1600, 'Beverly Hills, Los Angeles'),
  dtPhoWall: p('dt-pho-wall', 'Ba khách nữ bên tượng bò đồng Charging Bull ở Phố Wall', 1200, 1600, 'Tượng bò Phố Wall, New York'),
  btdsHoover: p('btds-hoover', 'Đoàn khách bên biển xanh Hoover Dam giữa núi đá', 1600, 1200, 'Đập Hoover, Nevada'),
  calNapa: p('cal-napa', 'Đoàn khách đông người trước biển chào mừng thung lũng rượu vang Napa Valley', 1600, 900, 'Napa Valley, California'),
  utazBienArizona: p('utaz-bien-arizona', 'Đoàn khách ngồi trên thùng xe bán tải đỏ, dàn xe dừng dưới biển chào mừng bang Arizona', 1600, 900, 'Cửa ngõ Arizona'),
  utazZionDanXe: p('utaz-zion-dan-xe', 'Đoàn khách và dàn xe dán logo Phượt Mỹ xếp hàng dưới vách đá Zion', 1600, 675, 'Zion National Park, Utah'),
  utazZionDoan: p('utaz-zion-doan', 'Nhóm khách bên xe dán logo Phượt Mỹ giữa vách đá Zion', 900, 1600, 'Zion National Park, Utah'),
  mycaCoMyCanada: p('myca-co-my-canada', 'Đoàn khách bên xe dưới cờ Mỹ, cờ Canada và cờ bang Montana', 1200, 1600, 'Biên giới Montana – Canada'),
  hopDoanTour100: p('hop-doan-tour100', 'Đoàn khách và đội ngũ trong buổi họp đoàn trước chuyến Đông Tây Hoa Kỳ', 1600, 1066, 'Họp đoàn Tour 100'),
  mycaGlacier: p('myca-glacier', 'Đoàn khách bên biển gỗ Glacier National Park, núi đá và rừng thu phía sau', 1600, 1298, 'Glacier National Park, Montana'),
  mycaIcefield: p('myca-icefield', 'Khách bên xe bánh khổng lồ Ice Explorer trên sông băng Columbia Icefield', 1280, 960, 'Columbia Icefield, Alberta'),
  mycaGastown: p('myca-gastown', 'Nhóm khách chụp ảnh tự sướng bên đồng hồ hơi nước Gastown, Vancouver', 1276, 956, 'Gastown, Vancouver'),
  mycaBuaCom: p('myca-bua-com', 'Đoàn khách nâng bát bên mâm cơm nhà trong hành trình Mỹ – Canada', 1600, 1200, 'Bữa cơm nhà của đoàn'),
  doanCaravanMienTay: p('doan-caravan-mien-tay', 'Đoàn caravan Phượt Mỹ giơ tay bên dàn xe xếp hàng ngang giữa vùng đá đỏ miền Tây', 1520, 464, 'Hành trình caravan miền Tây'),
  calSequoiaSherman: p('cal-sequoia-sherman', 'Đoàn khách giữa tuyết dưới gốc cây cổ thụ General Sherman, Vườn quốc gia Sequoia', 1600, 900, 'Cây General Sherman, Sequoia National Park'),
  calLakeTahoe: p('cal-lake-tahoe', 'Ba khách nữ ngồi trên tảng đá granite bên mặt hồ xanh trong Lake Tahoe', 1600, 900, 'Lake Tahoe'),
  calBienNevada: p('cal-bien-nevada', 'Đoàn khách trên xe bán tải và Jeep đỏ dưới biển Welcome to Nevada, núi tuyết Sierra phía sau', 1600, 900, 'Cửa ngõ Nevada'),
  calDanXeTuyet: p('cal-dan-xe-tuyet', 'Đoàn khách bên dàn xe SUV xếp hàng ngang giữa rừng thông phủ tuyết', 1600, 900, 'Hành trình Caravan California'),
  calYosemiteTunnel: p('cal-yosemite-tunnel', 'Đoàn khách tại Tunnel View, phía sau là vách El Capitan, Half Dome và thác Bridalveil', 1600, 900, 'Tunnel View, Yosemite'),
  sequoiaTunnelLog: p('sequoia-tunnel-log', 'Xe mui trần chạy qua đường hầm Tunnel Log xuyên thân cây sequoia đổ', 1500, 1000),
  route395AlabamaHills: p('route395-alabama-hills', 'Xe SUV chạy giữa các khối đá Alabama Hills trên cung đường 395, dãy Sierra Nevada rực đỏ lúc bình minh', 1200, 960),
  bigSurHighway1: p('big-sur-highway1', 'Cung đường Highway 1 uốn lượn trên vách đá ven biển Big Sur', 1500, 1000),
  tjChuTijuana: p('tj-chu-tijuana', 'Đoàn khách mặc áo poncho, đội mũ sombrero bên chữ TIJUANA nhiều màu cạnh bờ biển', 1280, 960, 'Playas de Tijuana, Mexico'),
  tjPoncho: p('tj-poncho', 'Đoàn khách áo poncho sặc sỡ, mũ cói bên hàng cọ ở Playas de Tijuana', 1600, 1200, 'Tijuana, Mexico'),
  tjBienGioiBien: p('tj-bien-gioi-bien', 'Đoàn khách áo poncho trên bãi biển, hàng rào biên giới Mỹ – Mexico chạy ra biển phía sau', 1280, 960, 'Biên giới Mỹ – Mexico, Tijuana'),
  tjCuaKhau: p('tj-cua-khau', 'Đoàn khách trước cửa khẩu bộ hành MEXICO ở San Ysidro', 1280, 1034, 'Cửa khẩu San Ysidro – Mexico'),
  tjBanNhac: p('tj-ban-nhac', 'Ban nhạc mariachi biểu diễn bên bàn ăn của đoàn trên phố Avenida Revolución', 1066, 1127, 'Avenida Revolución, Tijuana'),
  tjTaco: p('tj-taco', 'Bàn taco bò, nachos, sốt salsa và chanh của bữa trưa Mexico', 1600, 1573, 'Ẩm thực Tijuana, Mexico'),
  yellowstoneGrandPrismatic: p('yellowstone-grand-prismatic', 'Hồ nước nóng Grand Prismatic nhiều màu bốc hơi giữa rừng thông Yellowstone', 1600, 1067),
  glacierGoingToTheSun: p('glacier-going-to-the-sun', 'Dòng xe trên cung đường Going-to-the-Sun men vách núi ở Glacier National Park', 480, 640),
  akTrucThangSongBang: p('ak-truc-thang-song-bang', 'Đoàn khách trên sông băng Alaska, trực thăng đậu phía sau giữa núi tuyết', 1600, 900, 'Sông băng Alaska'),
  akDoanTuyet: p('ak-doan-tuyet', 'Đoàn khách nhảy cao giữa rừng thông phủ tuyết Alaska', 1600, 900, 'Alaska'),
  akThuyPhiCo: p('ak-thuy-phi-co', 'Khách đứng trên phao thuỷ phi cơ đỏ bên hồ ở Anchorage', 1600, 900, 'Anchorage, Alaska'),
  akTurnagainArm: p('ak-turnagain-arm', 'Đoàn khách vẫy tay bên vịnh Turnagain Arm, núi tuyết Chugach phía sau', 1600, 900, 'Turnagain Arm, Alaska'),
  akTauSongBang: p('ak-tau-song-bang', 'Trưởng đoàn trên tàu ngắm mặt sông băng đổ xuống vịnh', 1600, 900, 'Tàu ngắm sông băng, Alaska'),
  akDuongMuaThu: p('ak-duong-mua-thu', 'Cung đường Seward Highway giữa rừng bạch dương vàng mùa thu', 1600, 792),
  akMatSongBang: p('ak-mat-song-bang', 'Mặt sông băng đổ xuống vịnh biển, núi tuyết phía sau, nhìn từ tàu', 1152, 865, 'Tàu ngắm sông băng, Alaska'),
  akTrucThangMatBang: p('ak-truc-thang-mat-bang', 'Trực thăng đậu trên mặt sông băng Knik giữa núi tuyết Alaska', 1152, 865, 'Trực thăng lên sông băng, Alaska'),
  akThungLungMuaThu: p('ak-thung-lung-mua-thu', 'Thung lũng rừng bạch dương vàng mùa thu Alaska nhìn từ trực thăng', 1152, 865),
  akChoKeo: n('ak-cho-keo', 'Xe chó kéo husky chở khách trên đồi tuyết Alaska', 1200, 625, 'Tour Cưỡi Tuyết Bằng Xe Chó Kéo, Alaska'),
  akCucQuang: n('ak-cuc-quang', 'Bắc cực quang xanh tím trên rừng thông Fairbanks', 962, 542, 'Tour Săn Bắc Cực Quang, Fairbanks, Alaska'),
  akCucQuangChoKeo: n('ak-cuc-quang-cho-keo', 'Bắc cực quang phủ kín bầu trời trên đàn chó kéo và xe trượt tuyết ở Fairbanks', 1415, 943, 'Tour Săn Bắc Cực Quang & Xe Chó Kéo, Fairbanks, Alaska'),
  akTauNgamSongBang: n('ak-tau-ngam-song-bang', 'Du thuyền ngắm sông băng chở đầy khách áp sát mặt băng xanh', 480, 320, 'Tour Đi Tàu Sông Băng, Alaska'),
  akHoXanhSongBang: n('ak-ho-xanh-song-bang', 'Người đi bộ trên sông băng bên hồ nước xanh ngọc giữa núi tuyết Alaska', 1600, 1067, 'Tour Đi Bộ Trên Sông Băng, Alaska'),
  akAnchorage: n('ak-anchorage', 'Thành phố Anchorage lên đèn bên vịnh biển, dãy núi tuyết Chugach phía sau', 678, 452, 'Thành Phố Anchorage & Dãy Núi Chugach, Alaska'),
  sdMonumentDuong: p('sd-monument-duong', 'Đường 163 dẫn vào Monument Valley lúc bình minh, biển báo Monument Valley 4 dặm phía trước', 1600, 901),
  sdDuongAgathla: p('sd-duong-agathla', 'Đường thẳng tắp giữa đồng cỏ vàng hướng về đỉnh núi đá Agathla gần Kayenta, Arizona', 1600, 900),
  sdMonumentBinhMinh: p('sd-monument-binh-minh', 'Toàn cảnh các khối đá Monument Valley trong ánh sáng sớm', 1600, 900),
  sdBanTaiBienUtah: p('sd-ban-tai-bien-utah', 'Tuấn Phùng dang tay trên xe bán tải trước biển Welcome to Utah, Monument Valley phía sau', 1600, 901),
  sdGoldfield: p('sd-goldfield', 'Phố gỗ miền Tây ở thị trấn ma Goldfield dưới chân dãy núi Superstition, Arizona', 1600, 1067),
  // Ảnh bìa tour từ Unsplash (giấy phép Unsplash, dùng thương mại miễn phí)
  coverManhattan: p('cover-manhattan', 'Toà Empire State và đường chân trời Manhattan lúc hoàng hôn, New York', 1600, 1066),
  coverDcHoaAnhDao: n('cover-dc-hoa-anh-dao', 'Hoa anh đào nở bên hồ Tidal Basin, Đài tưởng niệm Washington phía sau', 1600, 1065, 'Mùa Hoa Anh Đào, Washington DC'),
  coverTotNghiep: p('cover-tot-nghiep', 'Tân cử nhân trong áo tốt nghiệp đi dưới hành lang vòm của trường đại học Mỹ', 1600, 1067),
  coverLasVegas: p('cover-las-vegas', 'Đài phun nước Bellagio và dải đèn Las Vegas Strip về đêm', 1600, 1060),
  coverMississippi: p('cover-mississippi', 'Tàu hơi nước bánh guồng Natchez trên sông Mississippi ở New Orleans', 1600, 1200),
  coverRv: n('cover-rv', 'Xe RV chạy trên cung đường núi giữa rừng thông và núi đá', 1600, 1066, 'Roadtrip Bằng Xe RV'),
  coverHawaii: n('cover-hawaii', 'Bờ biển đá núi lửa và sóng xanh ở Maui, Hawaii', 1600, 1066, 'Bờ Biển Maui, Hawaii'),
  coverVermont: n('cover-vermont', 'Làng ven hồ giữa rừng lá đỏ mùa thu ở Vermont', 1600, 1280, 'Mùa Thu Lá Đỏ, Vermont'),
  coverGrandCanyon: n('cover-grand-canyon', 'Hẻm vực Grand Canyon rực màu lúc hoàng hôn', 1600, 1200, 'Grand Canyon, Arizona'),
  coverRedwood: n('cover-redwood', 'Con đường xuyên rừng cây gỗ đỏ Redwood khổng lồ, nắng xuyên tán', 1600, 1066, 'Rừng Redwood, California'),
  moraineLake: n('moraine-lake', 'Hồ Moraine xanh ngọc dưới Thung lũng Mười Đỉnh, Vườn quốc gia Banff', 800, 481, 'Hồ Moraine, Vườn Quốc Gia Banff', 'Canada'),
  tuanPhung: p('tuan-phung', 'Tuấn Phùng – người sáng lập Phượt Mỹ, đeo micro dẫn đoàn, phía sau là dàn xe caravan và Monument Valley', 720, 720),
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

// Album ảnh theo chuyến: dùng chung cho Góc chia sẻ và phần "Ảnh các đoàn" trên trang tour (tour.album).
export type AlbumId = 'noel' | 'my-canada' | 'alaska' | 'utah-arizona' | 'bo-tay' | 'california' | 'fam-2026' | 'dong-tay';
export interface Album { id: AlbumId; title: string; note: string; cover: MediaKey; photos: MediaKey[] }
export const ALBUMS: Album[] = [
  { id: 'fam-2026', title: 'Fam Caravan 2026', note: 'Hai đoàn caravan tháng 1/2026: Little Saigon · Nevada · Arizona · Utah', cover: 'famDoanXeSaMac',
    photos: ['famDoanXeSaMac', 'famXePhuotMy', 'famAntelope', 'famDanXe', 'famBienUtah', 'famHorseshoeDoan', 'famCauGlen', 'famZion', 'famNhanXe', 'famXeDurango', 'famSongLungDa', 'famXeDoan', 'famHorseshoe', 'famPhuocLocTho', 'famValleyFire', 'famAntelope2', 'doanArizona', 'vachDaDo'] },
  { id: 'my-canada', title: 'Caravan Mỹ – Canada mùa thu', note: 'Seattle · Vancouver · Victoria · Kelowna · Rockies · Glacier · Yellowstone', cover: 'doanSeattle',
    photos: ['doanSeattle', 'moraineLake', 'doanBoeing', 'doanPhaCanada', 'doanVictoria', 'doanKelowna', 'doanAlberta', 'capDoiAlberta', 'doanColumbia', 'doanOldFaithful', 'doanVancouver', 'buaPho', 'mycaCoMyCanada', 'mycaGlacier', 'mycaIcefield', 'mycaGastown', 'mycaBuaCom'] },
  { id: 'bo-tay', title: 'Bờ Tây di sản & Route 66', note: 'Las Vegas · Hoover Dam · Route 66 · Antelope · Horseshoe Bend · Bryce · Zion', cover: 'doanAntelope',
    photos: ['doanAntelope', 'doanRoute66', 'xeZion', 'lasVegas', 'route66', 'btdsSevenMagic', 'btdsDoanTuyet', 'btdsBuaToi', 'btdsRedCanyon', 'btdsRedCanyon2', 'btdsBryce', 'btdsBryce2', 'btdsMomDa', 'btdsHorseshoe', 'btdsDoanDu', 'btdsCarlHayden', 'btdsRoute66Kingman', 'btdsHoover'] },
  { id: 'california', title: 'Caravan California', note: 'San Francisco · Napa · Thung lũng Silicon · Yosemite · Los Angeles · San Diego', cover: 'doanYosemite',
    photos: ['doanYosemite', 'calYosemiteTunnel', 'calSequoiaSherman', 'calLakeTahoe', 'calBienNevada', 'calDanXeTuyet', 'calNapa', 'calGoogle', 'dtGoldenGate', 'dtPier39', 'calSolvang', 'calBeverlyHills', 'dtHollywood', 'calMidway', 'calOldTown', 'caravanTuyet', 'buaToiDoan', 'heroNapa', 'doanNapaBang', 'doanMeta', 'doanSantaBarbara', 'doanSolvang'] },
  { id: 'dong-tay', title: 'Đông Tây Hoa Kỳ', note: 'New York · Philadelphia · Washington DC · Las Vegas · Los Angeles · San Francisco', cover: 'dtLincoln',
    photos: ['dtLincoln', 'dtTuDo', 'dtTimesSquare', 'dtTimesSquareDem', 'dtWtc', 'dtPhoWall', 'dtManhattan', 'dtIndependence', 'dtCapitol', 'dtWashingtonMonument', 'dtAnhDao', 'hoaAnhDaoDC', 'dtAoDai', 'tjChuTijuana', 'tjPoncho', 'tjBienGioiBien', 'tjCuaKhau', 'tjBanNhac', 'tjTaco', 'dtLasVegas', 'dtHollywood', 'dtGoldenGate', 'dtPier39'] },
  { id: 'noel', title: 'Caravan Noel – miền Tây nước Mỹ', note: 'California · Nevada · Utah · Arizona — mùa đông', cover: 'heroUtah',
    photos: ['heroUtah', 'heroNapa', 'doanUtahBang', 'heroRedCanyon', 'heroGlenCanyon', 'doanNapaBang', 'doanMeta', 'doanBaoTangXe', 'doanSantaBarbara', 'doanSolvang', 'doanKhachSan'] },
  { id: 'utah-arizona', title: 'Utah – Arizona tự lái', note: 'Zion · Bryce · Horseshoe Bend · Valley of Fire · Monument Valley', cover: 'monumentValley',
    photos: ['monumentValley', 'sdBanTaiBienUtah', 'sdMonumentDuong', 'monumentXe', 'sdDuongAgathla', 'sdMonumentBinhMinh', 'sdGoldfield', 'archesVom', 'archesDelicate', 'duongArizona', 'utazDoanHang', 'utazDoanSaMac', 'utazBryce', 'utazHorseshoe', 'utazTrenXe', 'utazValleyFire', 'utazValleyFireBien', 'utazBienArizona', 'utazZionDanXe', 'utazZionDoan'] },
  { id: 'alaska', title: 'Caravan Alaska', note: 'Anchorage · Turnagain Arm · sông băng · Seward · Seattle', cover: 'akTurnagainArm',
    photos: ['akTurnagainArm', 'akTrucThangSongBang', 'akCucQuangChoKeo', 'akTrucThangMatBang', 'akChoKeo', 'akAnchorage', 'doanAlaskaTurnagain', 'akTauNgamSongBang', 'akMatSongBang', 'akHoXanhSongBang', 'akCucQuang', 'doanAlaskaSongBang', 'akDoanTuyet', 'doanAlaskaTuyet', 'doanAlaskaSealife', 'akThungLungMuaThu', 'akDuongMuaThu', 'doanSeattle', 'doanBoeing', 'buaCuaSeattle'] },
];
export const albumById = (id: AlbumId) => ALBUMS.find((a) => a.id === id)!;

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
// YouTube Shorts (video dọc) của kênh — chỉ chọn video về du lịch Mỹ.
export const YOUTUBE_SHORTS: { id: string; title: string }[] = [
  { id: 'uV0ugPPl5Tk', title: 'Khoảnh khắc đẹp sau mỗi hành trình Caravan USA' },
  { id: 'SGczrF0r4p4', title: 'Nước Mỹ rộng đến đâu? Từ núi Whitney đến Death Valley' },
  { id: 'alK7sZav-Kc', title: 'Thuê xe ở Mỹ lần đầu: nên kiểm tra gì trước khi đặt?' },
  { id: 'O_iUwEr56xM', title: 'Ngồi xe lâu khi road trip Mỹ: chuẩn bị thế nào?' },
  { id: '_yISlpCEtC0', title: 'Uống thử nước sông băng: có như lời đồn?' },
  { id: 'X-MoIwIyyPE', title: 'Lần đầu đến Mỹ: điều gì khiến bạn bất ngờ nhất?' },
  { id: '7Q4Q19EsDLU', title: 'Vì sao New York và California chênh nhau 3 tiếng?' },
  { id: 'AVEDNdx7Fjo', title: 'Ẩm thực Mỹ có gì? Từ BBQ đến món Việt ở Little Saigon' },
  { id: 'FYaLnmBlHrw', title: 'Du lịch Mỹ và châu Âu khác nhau thế nào?' },
  { id: 'op2zzpJIMo0', title: 'Lịch sử và văn hoá Mỹ: bắt đầu tìm hiểu từ đâu?' },
  { id: 'eydYETnkEhg', title: 'Lần đầu đưa "nóc nhà" sang Mỹ du lịch cùng Phượt Mỹ' },
  { id: 'iW3o0HRSHEk', title: 'Cái kết của việc ham đi du lịch Mỹ "bờ bụi"' },
];
// Tra tiêu đề video (thường hoặc Shorts) theo mã — dùng cho mục "Video liên quan" trong bài viết.
export const videoById = (id: string) =>
  YOUTUBE_VIDEOS.find((v) => v.id === id) ?? YOUTUBE_SHORTS.find((v) => v.id === id);
export const isShort = (id: string) => YOUTUBE_SHORTS.some((v) => v.id === id);
export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
