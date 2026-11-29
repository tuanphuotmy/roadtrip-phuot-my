// Trang Hỏi đáp (gom từ phần "Hỏi nhanh" của các bài viết) và trang So sánh tour.
import { Link } from 'react-router-dom';
import { Seo, breadcrumbLd } from '../components/Seo';
import { PageHero, Section, StatusBadge, CtaBand } from '../components/ui';
import { Media } from '../components/Media';
import { POSTS } from '../data/posts';
import { TOURS, isBookable, sortTours } from '../data/tours';
import { CONTACT } from '../data/site';

// Câu hỏi chung về cách Phượt Mỹ làm việc (chỉ ghi điều đã có trên website)
const GENERAL = [
  { q: 'Phượt Mỹ có những loại tour nào?', a: 'Tour ghép đoàn từ Việt Nam, ghép đoàn tại Mỹ, tour thiết kế riêng cho gia đình và nhóm, tour sự kiện và tour theo mùa ở Mỹ, Canada và liên tuyến.' },
  { q: 'Đi tour caravan có bắt buộc tự lái không?', a: 'Tuỳ tour. Tour caravan như C2 California là tự lái theo nhóm; các tour riêng có xe 7 chỗ hoặc 12–15 chỗ kèm người lái. Xem mục "Hình thức" ở từng tour.' },
  { q: 'Khách Việt đi từ Mỹ sang Canada bằng xe cần giấy tờ gì?', a: 'Cần visa Canada; eTA chỉ dùng khi đi máy bay. Đồng thời cần visa Mỹ còn hạn để quay lại Mỹ.' },
  { q: 'Liên hệ Phượt Mỹ bằng cách nào?', a: `Hotline Việt Nam ${CONTACT.hotlineVN.label}, Zalo ${CONTACT.zalo.label}, email ${CONTACT.email.label}, hoặc để lại thông tin ở trang Liên hệ.` },
];

export function Faq() {
  const groups = POSTS.flatMap((p) => p.body.filter((b) => b.t === 'faq').map((b) => ({ post: p, items: b.t === 'faq' ? b.items : [] })));
  const all = [...GENERAL, ...groups.flatMap((g) => g.items)];
  return (
    <>
      <Seo title="Hỏi đáp du lịch Mỹ, Canada" description="Câu hỏi thường gặp: visa, phí công viên quốc gia 2026, lái xe, Antelope Canyon, Zion, Yellowstone, Banff, Monument Valley."
        jsonLd={[breadcrumbLd([{ name: 'Trang chủ', path: '/' }, { name: 'Hỏi đáp', path: '/hoi-dap' }]),
          { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: all.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }]} />
      <PageHero title="Hỏi đáp" intro="Những câu khách hỏi nhiều nhất trước chuyến đi. Mỗi câu có bài viết chi tiết kèm nguồn chính thức." crumbs={[{ name: 'Trang chủ', to: '/' }, { name: 'Hỏi đáp' }]} />
      <Section className="!pt-6">
        <div className="mx-auto max-w-3xl space-y-8">
          <FaqGroup title="Về Phượt Mỹ" items={GENERAL} />
          {groups.map((g) => (
            <FaqGroup key={g.post.slug} title={g.post.title} items={g.items} more={`/blog/${g.post.slug}`} />
          ))}
        </div>
      </Section>
      <CtaBand />
      <div className="h-10" />
    </>
  );
}

function FaqGroup({ title, items, more }: { title: string; items: { q: string; a: string }[]; more?: string }) {
  return (
    <div>
      <h2 className="mb-2 font-display text-xl font-bold leading-7">{title}</h2>
      <div className="space-y-2">
        {items.map((f) => (
          <details key={f.q} className="rounded-lg border-[1.5px] border-line bg-white px-4 py-3">
            <summary className="cursor-pointer font-bold">{f.q}</summary>
            <p className="mt-2 leading-[26px]">{f.a}</p>
          </details>
        ))}
      </div>
      {more && <Link to={more} className="mt-2 inline-flex min-h-[44px] items-center text-sm font-bold underline">Đọc bài chi tiết</Link>}
    </div>
  );
}

export function Compare() {
  const list = sortTours(TOURS).filter(isBookable);
  const rows: [string, (t: (typeof list)[number]) => React.ReactNode][] = [
    ['Thời lượng', (t) => t.duration],
    ['Lộ trình', (t) => t.route.join(' · ')],
    ['Hình thức', (t) => t.style ?? '—'],
    ['Khởi hành', (t) => t.departures?.map((d) => d.date).join('; ') ?? 'Liên hệ'],
    ['Giá', (t) => <strong>{t.price.text}</strong>],
    ['Điểm nổi bật', (t) => t.spots ? `${t.spots.length} điểm có ảnh` : t.highlights[0]?.title],
  ];
  return (
    <>
      <Seo title="So sánh tour" description="Đặt các tour Mỹ, Canada của Phượt Mỹ cạnh nhau: thời lượng, lộ trình, hình thức, lịch khởi hành và giá." />
      <PageHero title="So sánh tour" intro="Các tour đang bán đặt cạnh nhau để anh chị chọn nhanh. Vuốt ngang để xem hết." crumbs={[{ name: 'Trang chủ', to: '/' }, { name: 'Tour', to: '/tour' }, { name: 'So sánh' }]} />
      <Section className="!pt-6">
        <div className="-mx-4 overflow-x-auto px-4 lg:mx-0 lg:px-0">
          <table style={{ minWidth: 112 + list.length * 220 }} className="w-full table-fixed border-separate border-spacing-0 text-left text-[15px] leading-[22px]">
            <thead>
              <tr>
                <th className="sticky left-0 z-10 w-28 bg-cream-soft p-2" />
                {list.map((t) => (
                  <th key={t.slug} className="w-[220px] p-2 align-top font-normal">
                    <Link to={`/tour/${t.slug}`} className="block overflow-hidden rounded-lg border-[1.5px] border-line bg-white">
                      <div className="relative"><Media k={t.image} className="h-28 w-full" sizes="240px" /><StatusBadge tour={t} className="absolute left-2 top-2" /></div>
                      <span className="block p-2 font-display text-[17px] font-bold leading-6">{t.name}</span>
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, get]) => (
                <tr key={label}>
                  <th scope="row" className="sticky left-0 z-10 border-t border-line bg-cream-soft p-2 align-top text-sm text-mountain">{label}</th>
                  {list.map((t) => <td key={t.slug} className="border-t border-line p-2 align-top">{get(t)}</td>)}
                </tr>
              ))}
              <tr>
                <th className="sticky left-0 bg-cream-soft p-2" />
                {list.map((t) => (
                  <td key={t.slug} className="p-2"><Link to={`/tour/${t.slug}`} className="flex min-h-[44px] items-center justify-center rounded-lg bg-navy px-3 font-bold text-cream">Xem tour</Link></td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </Section>
      <div className="h-10" />
    </>
  );
}
