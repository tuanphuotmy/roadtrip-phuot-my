// Các trang thông tin: giới thiệu, đại lý, liên hệ, pháp lý, 404.
import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { Media } from '../components/Media';
import { Icon } from '../components/Icon';
import { PageHero, Section, LeadForm, CtaBand } from '../components/ui';
import { CONTACT, SITE, SOCIAL } from '../data/site';
import { GROUPS } from '../data/taxonomy';

const btn = 'flex min-h-[48px] items-center justify-center text-center py-2 rounded-lg px-5 font-bold';

function ContactList() {
  const rows = [
    { icon: 'phone', label: 'Hotline Việt Nam', c: CONTACT.hotlineVN },
    { icon: 'phone', label: 'Văn phòng Mỹ', c: CONTACT.office },
    { icon: 'phone', label: 'Khẩn cấp khi đang đi tour', c: CONTACT.emergency },
    { icon: 'chat', label: 'Zalo', c: CONTACT.zalo },
    { icon: 'mail', label: 'Email', c: CONTACT.email },
  ] as const;
  return (
    <ul className="divide-y divide-line rounded-lg border-[1.5px] border-line bg-white">
      {rows.map((r) => (
        <li key={r.label}>
          <a href={r.c.href} className="flex min-h-[56px] items-center gap-3 px-4" {...(r.c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            <Icon name={r.icon} size={20} />
            <span className="flex-1 text-sm text-mountain">{r.label}</span>
            <strong>{r.c.label}</strong>
          </a>
        </li>
      ))}
      <li className="flex min-h-[56px] items-center gap-3 px-4 py-3">
        <Icon name="pin" size={20} />
        <span className="flex-1 text-sm">{CONTACT.address}<br /><span className="text-mountain">{CONTACT.offices}</span></span>
      </li>
    </ul>
  );
}

// Điểm khác biệt của tour Phượt Mỹ (trang Về Phượt Mỹ)
const DIFFS: { icon: 'car' | 'users' | 'leaf' | 'pin' | 'route' | 'chat'; title: string; text: string }[] = [
  { icon: 'car', title: 'Caravan tự lái, xe riêng', text: 'Đoàn tự cầm lái dàn xe hoặc đi xe riêng có tài xế, dừng ở nơi mình thích thay vì ngồi xe buýt lớn.' },
  { icon: 'leaf', title: 'Đi để sống, không để xem', text: 'Nấu bữa tối giữa rừng, ngắm hoàng hôn trên sa mạc, sống nhịp của người bản địa.' },
  { icon: 'users', title: 'Người Việt đi cùng đoàn', text: 'Đội ngũ người Việt tại Mỹ đồng hành suốt hành trình, khách không lo rào cản ngôn ngữ.' },
  { icon: 'pin', title: 'Đơn vị tại Mỹ', text: 'Trụ sở ở Santa Ana, California: tự điều hành tại chỗ, có văn phòng Hà Nội hỗ trợ hồ sơ.' },
  { icon: 'route', title: 'Cung đường độc đáo', text: 'Từ Route 66, Utah – Arizona đến liên tuyến Mỹ – Canada và Alaska.' },
  { icon: 'chat', title: 'Thiết kế theo nhóm', text: 'Gia đình, nhóm bạn, doanh nghiệp đều có lịch trình riêng theo nhu cầu và ngân sách.' },
];
// Thông tin người sáng lập (chỉ ghi điều đã được xác nhận)
const FOUNDER = [
  '20 năm làm du lịch trải nghiệm tại Mỹ',
  'Kết nối giao thương Việt – Mỹ, xúc tiến và hội chợ cho doanh nghiệp Việt vào thị trường Mỹ',
  'Sống và điều hành Phượt Mỹ tại California',
  'Triết lý thương hiệu: “Đi để sống, không để xem” · Vui khỏi nghĩ',
];

export function About() {
  return (
    <>
      <Seo title="Về Phượt Mỹ" description={`${SITE.legalName} – đơn vị tour Mỹ cho khách Việt, trụ sở tại California. ${SITE.motto}.`} image="heroUtah" />
      <PageHero title="Về Phượt Mỹ" intro={`${SITE.motto}. ${SITE.tagline}.`} crumbs={[{ name: 'Trang chủ', to: '/' }, { name: 'Về Phượt Mỹ' }]} />
      <Section className="!pt-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
          <Media k="heroUtah" priority className="h-60 w-full rounded-lg lg:h-96" sizes="(max-width: 1024px) 100vw, 600px" showCaption />
          <div className="space-y-4 text-[17px] leading-[28px]">
            <p>{SITE.legalName} là công ty du lịch có trụ sở tại Santa Ana, California, chuyên tour road trip và caravan khắp nước Mỹ, Canada cho khách Việt.</p>
            <p>Người sáng lập – <a href="#tuan-phung" className="font-bold underline">anh Tuấn Phùng</a> – có 20 năm làm du lịch trải nghiệm và kết nối giao thương Việt – Mỹ. Đội ngũ người Việt tại Mỹ đi cùng đoàn, cùng một văn phòng đại diện tại Hà Nội hỗ trợ hồ sơ và tư vấn trước chuyến đi.</p>
            <p>Triết lý của chúng tôi gói trong một câu: <strong>“{SITE.motto}”</strong>. Mỗi hành trình được thiết kế để khách sống cùng nước Mỹ — nấu bữa tối giữa rừng, lái xe trên những cung đường đẹp — thay vì chỉ đi qua và chụp ảnh.</p>
          </div>
        </div>
      </Section>
      <Section>
        <h2 className="mb-1 font-display text-2xl font-bold">Tour Phượt Mỹ khác biệt ở đâu</h2>
        <p className="mb-4 text-mountain">Sáu điều khách nhắc nhiều nhất sau mỗi chuyến đi.</p>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {DIFFS.map((d) => (
            <li key={d.title} className="flex gap-3 rounded-lg border-[1.5px] border-line bg-white p-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sky/20 text-navy"><Icon name={d.icon} size={22} /></span>
              <span><strong className="font-display text-lg leading-6">{d.title}</strong><br /><span className="text-[15px] leading-[23px] text-mountain">{d.text}</span></span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="tuan-phung" className="scroll-mt-20">
        <div className="grid items-center gap-6 rounded-2xl bg-navy p-6 text-cream lg:grid-cols-[300px_1fr] lg:gap-10 lg:p-10">
          <Media k="tuanPhung" className="mx-auto h-56 w-56 rounded-full ring-4 ring-sky lg:h-72 lg:w-72" sizes="(max-width: 1024px) 224px, 288px" />
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-sky">Người sáng lập</p>
            <h2 className="mt-1 font-display text-3xl font-extrabold">Tuấn Phùng <span className="text-sky">· Tuấn Mỹ</span></h2>
            <p className="mt-1 opacity-90">Giám đốc {SITE.legalName} · Santa Ana, California</p>
            <blockquote className="mt-4 border-l-4 border-sky pl-4 font-display text-xl italic leading-8">“Không đi Mỹ để xem. Đi Mỹ để sống.”</blockquote>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {FOUNDER.map((f) => (
                <li key={f} className="flex items-start gap-2 leading-6"><Icon name="check" size={18} className="mt-1 shrink-0 text-sky" />{f}</li>
              ))}
            </ul>
            <a href={SOCIAL.find((x) => x.key === 'tuan')!.href} target="_blank" rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-cream px-5 font-bold text-navy">
              <Icon name="users" size={20} /> Kết nối với Tuấn Phùng trên Facebook
            </a>
          </div>
        </div>
      </Section>

      <Section>
        <h2 className="mb-4 font-display text-2xl font-bold">Chúng tôi làm gì</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GROUPS['loai-hinh'].terms.map((t) => (
            <Link key={t.slug} to={`/loai-hinh/${t.slug}`} className="rounded-lg border-[1.5px] border-line bg-white p-4 hover:border-navy">
              <strong className="font-display text-lg">{t.name}</strong>
              <p className="mt-1 text-[15px] leading-[23px] text-mountain">{t.short}</p>
            </Link>
          ))}
          <Link to="/dai-ly" className="rounded-lg border-[1.5px] border-line bg-white p-4 hover:border-navy">
            <strong className="font-display text-lg">Land tour cho đại lý</strong>
            <p className="mt-1 text-[15px] leading-[23px] text-mountain">Cung cấp dịch vụ mặt đất tại Mỹ cho công ty du lịch Việt Nam.</p>
          </Link>
        </div>
      </Section>
      <Section>
        <h2 className="mb-4 font-display text-2xl font-bold">Liên hệ & mạng xã hội</h2>
        <div className="grid gap-5 lg:grid-cols-2">
          <ContactList />
          <ul className="grid content-start gap-2">
            {SOCIAL.map((s) => <li key={s.key}><a href={s.href} target="_blank" rel="noopener noreferrer" className={`${btn} border-[1.5px] border-navy`}>{s.label}</a></li>)}
          </ul>
        </div>
      </Section>
      <div className="h-10" />
    </>
  );
}

export function Agents() {
  return (
    <>
      <Seo title="Hợp tác đại lý – Land tour Mỹ" description="Phượt Mỹ cung cấp land tour tại Mỹ cho công ty du lịch Việt Nam: báo giá theo đoàn, hợp đồng nguyên tắc song ngữ, đội ngũ người Việt tại California." image="hopDoanTour100" />
      <PageHero title="Hợp tác đại lý" intro="Dịch vụ land tour tại Mỹ cho công ty du lịch Việt Nam — anh chị bán tour, Phượt Mỹ lo phần mặt đất." crumbs={[{ name: 'Trang chủ', to: '/' }, { name: 'Đại lý' }]} />
      <Section className="!pt-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <Media k="hopDoanTour100" priority className="h-60 w-full rounded-lg lg:h-full" sizes="(max-width: 1024px) 100vw, 600px" showCaption />
          <div>
            <h2 className="mb-2 font-display text-2xl font-bold">Đối tác nhận được gì</h2>
            <ul className="list-disc space-y-2 pl-5 text-[17px] leading-[26px]">
              <li>Báo giá land tour theo lịch trình và số khách của đoàn, kèm bảng chi tiết để đối chiếu.</li>
              <li>Hợp đồng nguyên tắc song ngữ Anh – Việt giữa Phượt Mỹ và đối tác.</li>
              <li>Đội ngũ người Việt tại California điều hành và đi cùng đoàn.</li>
              <li>Các tuyến đang vận hành: Đông Tây Hoa Kỳ, xuyên biên giới Mỹ – Canada, caravan tự lái California.</li>
            </ul>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <a href={CONTACT.zalo.href} target="_blank" rel="noopener noreferrer" className={`${btn} bg-navy text-cream`}>Nhắn Zalo yêu cầu báo giá</a>
              <a href={CONTACT.email.href} className={`${btn} border-[1.5px] border-navy`}>Gửi email</a>
            </div>
          </div>
        </div>
      </Section>
      <Section>
        <div className="mx-auto max-w-xl"><LeadForm title="Gửi yêu cầu hợp tác" tourName="Hợp tác đại lý" /></div>
      </Section>
      <div className="h-10" />
    </>
  );
}

export function Contact() {
  return (
    <>
      <Seo title="Liên hệ" description={`Hotline Việt Nam ${CONTACT.hotlineVN.label}, Zalo ${CONTACT.zalo.label}, văn phòng ${CONTACT.address}.`} />
      <PageHero title="Liên hệ" intro="Gọi, nhắn Zalo hoặc để lại thông tin — Phượt Mỹ phản hồi sớm nhất có thể." crumbs={[{ name: 'Trang chủ', to: '/' }, { name: 'Liên hệ' }]} />
      <Section className="!pt-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <ContactList />
          <LeadForm />
        </div>
      </Section>
      <div className="h-10" />
    </>
  );
}

const LEGAL = {
  terms: {
    title: 'Điều khoản dịch vụ',
    blocks: [
      ['Phạm vi', `Điều khoản này áp dụng cho các dịch vụ du lịch do ${SITE.legalName} cung cấp và cho việc sử dụng website ${SITE.url.replace('https://', '')}.`],
      ['Thông tin tour', 'Lịch trình, giá và điều kiện trên website mang tính tham khảo và có thể thay đổi. Thông tin chính thức của từng chuyến là xác nhận đặt tour hoặc hợp đồng gửi riêng cho khách.'],
      ['Đặt tour, thanh toán, huỷ đổi', 'Điều kiện đặt cọc, thanh toán, huỷ và đổi được ghi cụ thể trong xác nhận đặt tour hoặc hợp đồng của từng chuyến.'],
      ['Giấy tờ', 'Khách tự chịu trách nhiệm về hộ chiếu, thị thực và giấy tờ nhập cảnh. Phượt Mỹ hỗ trợ tư vấn hồ sơ nhưng không quyết định kết quả cấp thị thực.'],
      ['Thay đổi do bất khả kháng', 'Khi thời tiết, đóng cửa công viên hoặc sự kiện ngoài tầm kiểm soát ảnh hưởng tới lịch trình, Phượt Mỹ sẽ điều chỉnh để bảo đảm an toàn và trải nghiệm tương đương nhất có thể.'],
      ['Liên hệ', `${CONTACT.email.label} · ${CONTACT.hotlineVN.label} · ${CONTACT.address}`],
    ],
  },
  privacy: {
    title: 'Chính sách bảo mật',
    blocks: [
      ['Thông tin thu thập', 'Họ tên, email, số điện thoại, số người và ngày dự kiến đi mà anh chị gửi qua form đăng ký.'],
      ['Mục đích', 'Chỉ dùng để tư vấn, báo giá và phục vụ chuyến đi của anh chị.'],
      ['Chia sẻ', 'Không bán hay cho thuê thông tin. Chỉ chia sẻ với nhà cung cấp dịch vụ (khách sạn, xe, vé) khi cần cho chuyến đi đã đặt.'],
      ['Đo lường', 'Website dùng Google Analytics để thống kê lượt truy cập ẩn danh.'],
      ['Quyền của anh chị', `Anh chị có thể yêu cầu xem, sửa hoặc xoá thông tin bằng cách email ${CONTACT.email.label}.`],
    ],
  },
} as const;

export function Legal({ kind }: { kind: keyof typeof LEGAL }) {
  const doc = LEGAL[kind];
  return (
    <>
      <Seo title={doc.title} />
      <PageHero title={doc.title} crumbs={[{ name: 'Trang chủ', to: '/' }, { name: doc.title }]} />
      <Section className="!pt-6">
        <div className="max-w-3xl space-y-5 text-[17px] leading-[27px]">
          {doc.blocks.map(([h, p]) => <div key={h}><h2 className="font-display text-xl font-bold">{h}</h2><p className="mt-1">{p}</p></div>)}
        </div>
      </Section>
      <div className="h-10" />
    </>
  );
}

export function NotFound() {
  return (
    <>
      <Seo title="Không tìm thấy trang" noindex />
      <PageHero title="Không tìm thấy trang" intro="Đường này chưa có trên bản đồ. Mời anh chị quay lại trang chủ hoặc xem các tour đang mở." crumbs={[{ name: 'Trang chủ', to: '/' }]}>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <Link to="/" className={`${btn} bg-navy text-cream`}>Về trang chủ</Link>
          <Link to="/tour" className={`${btn} border-[1.5px] border-navy`}>Xem tour</Link>
        </div>
      </PageHero>
      <CtaBand />
      <div className="h-10" />
    </>
  );
}
