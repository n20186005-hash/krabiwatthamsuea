import raw from './nearby-details.txt?raw';
import { nearbyVisit } from './nearby-visit';
import type { TopicContent } from './topics';

const details = new Map(raw.trim().split('\n').map((line) => {
  const [slug, management, ...fields] = line.split('|');
  return [slug, { management, fields }] as const;
}));

const management: Record<string, [string, string, string]> = {
  river: ['Arrange access with the Chao Fah Pier boat operator, who handles landing and return arrangements.', '从昭法码头前往时，由船家负责登岸与接回安排。', 'ผู้ให้บริการเรือที่ท่าเจ้าฟ้าดูแลการขึ้นฝั่งและนัดรับกลับ'],
  community: ['Local hosts arrange village and craft visits, while boat operators handle the crossings.', '村落参观和手作体验由社区接待方安排，渡船由当地船家运营。', 'เจ้าบ้านในชุมชนดูแลการเยี่ยมหมู่บ้านและงานฝีมือ ส่วนผู้ให้บริการเรือดูแลการข้ามฟาก'],
  khaokhram: ['The Khao Khram Subdistrict Administrative Organization provides visitor information for the boardwalk, admission and site facilities.', '考克拉姆乡行政机构负责提供栈道、门票和现场设施的游客资讯。', 'องค์การบริหารส่วนตำบลเขาครามให้ข้อมูลผู้เข้าชมเรื่องสะพานไม้ ค่าเข้า และสิ่งอำนวยความสะดวก'],
  walking: ['Krabi Town Municipality helped establish the market with the province, provincial commerce office and chamber of commerce.', '夜市由甲米市政府与甲米府、府商业办公室及商会共同创办。', 'เทศบาลเมืองกระบี่ร่วมกับจังหวัด สำนักงานพาณิชย์จังหวัด และหอการค้าจัดตั้งตลาด'],
  city: ['The site is on the public waterfront in Krabi Town. Contact Krabi Town Municipality about public-space services.', '景点位于甲米镇公共河滨，公共空间相关服务可向甲米市政府咨询。', 'สถานที่อยู่ในพื้นที่สาธารณะริมน้ำในตัวเมืองกระบี่ สอบถามบริการพื้นที่สาธารณะได้ที่เทศบาลเมืองกระบี่'],
  market: ['Stallholders handle orders and prices at their own counters. Follow the site’s posted directions for shared aisles and facilities.', '各摊位自行负责点餐及定价，公共通道和设施按市场现场标识使用。', 'ผู้ค้าดูแลการสั่งซื้อและราคาที่แผงของตน ใช้ทางเดินและสิ่งอำนวยความสะดวกตามป้ายของตลาด'],
  temple: ['Follow the temple’s on-site instructions for visiting worship and exhibition spaces.', '礼佛与展陈空间按寺院现场指引参观。', 'ปฏิบัติตามคำแนะนำของวัดสำหรับพื้นที่สักการะและพื้นที่จัดแสดง'],
  culture: ['The Andaman Cultural Center Committee operates the centre in coordination with Krabi Town Municipality’s tourism and sports division.', '安达曼文化中心由中心委员会运营，甲米市政府旅游与体育部门负责协调。', 'คณะกรรมการศูนย์วัฒนธรรมอันดามันดูแลการดำเนินงานร่วมกับฝ่ายส่งเสริมการท่องเที่ยวและกีฬาของเทศบาลเมืองกระบี่'],
  phanom: ['Khao Phanom Bencha National Park staff oversee park access and waterfall trails under Thailand’s Department of National Parks, Wildlife and Plant Conservation.', '考帕侬班乍国家公园管理人员负责园区和瀑布步道通行，隶属泰国国家公园、野生动植物保护局。', 'เจ้าหน้าที่อุทยานแห่งชาติเขาพนมเบญจาดูแลทางเข้าและเส้นทางน้ำตก ภายใต้กรมอุทยานแห่งชาติ สัตว์ป่า และพันธุ์พืช'],
  coastpark: ['Follow Hat Noppharat Thara–Mu Ko Phi Phi National Park instructions for protected areas. Boat operators handle departures and pickups.', '保护区内依诺帕拉特塔拉海滩—皮皮群岛国家公园的现场安排通行，船家负责出发和返程接送。', 'ปฏิบัติตามคำแนะนำของอุทยานแห่งชาติหาดนพรัตน์ธารา–หมู่เกาะพีพีในพื้นที่คุ้มครอง ผู้ให้บริการเรือดูแลเที่ยวไปและเที่ยวกลับ'],
  bok: ['Than Bok Khorani National Park oversees visitor access under Thailand’s Department of National Parks, Wildlife and Plant Conservation.', '塔博克霍拉尼国家公园负责现场参观管理，隶属泰国国家公园、野生动植物保护局。', 'อุทยานแห่งชาติธารโบกขรณีดูแลการเข้าชมภายใต้กรมอุทยานแห่งชาติ สัตว์ป่า และพันธุ์พืช'],
  wildlife: ['The pool lies in Khao Phra–Bang Khram Wildlife Sanctuary, where sanctuary staff oversee forest access and designated visitor areas.', '翡翠池位于考帕邦克兰野生动物保护区，由保护区人员管理林地通行和指定参观区域。', 'สระอยู่ในเขตรักษาพันธุ์สัตว์ป่าเขาประ–บางคราม เจ้าหน้าที่เขตรักษาพันธุ์ดูแลการเข้าป่าและพื้นที่สำหรับผู้เข้าชม'],
  guide: ['Arrange the visit with a local guide or boat operator. They select the visitor route and departure conditions.', '由当地向导或船家提供导览，负责选择游览路线与出发条件。', 'ติดต่อคนนำทางหรือผู้ให้บริการเรือในพื้นที่เพื่อจัดการเข้าชมและเลือกเส้นทางกับสภาพเดินทางที่เหมาะสม'],
  entry: ['Use the entrance desk for admission and follow the posted bathing-area instructions.', '入场和使用泡浴区按现场入口及池区指引办理。', 'ติดต่อจุดเข้าชมเรื่องค่าเข้าและปฏิบัติตามป้ายบริเวณบ่อแช่'],
  shore: ['Use the signed public access paths. Local boat operators manage crossings and pickups where offered.', '从有标识的公共通道进入；有渡船服务的地点由当地船家负责往返接送。', 'ใช้ทางเข้าสาธารณะที่มีป้าย ผู้ให้บริการเรือในพื้นที่ดูแลการเดินทางไปกลับในจุดที่มีบริการ'],
};

const sources: Record<string, string> = {
  'andaman-cultural-centre': 'https://openjicareport.jica.go.jp/pdf/12362786.pdf#page=468',
  'krabi-walking-street': 'https://thailandtested.com/krabi/things-to-do/krabi-walking-street/',
  'huai-to-waterfall': 'https://www.thailandtourismdirectory.go.th/en/attraction/2215',
  'thara-park': 'https://www.thailandtourismdirectory.go.th/en/attraction/1810',
  'emerald-pool': 'https://www.tourismthailand.org/Attraction/sa-morakot-emerald-pool',
  'khlong-thom-hot-waterfall': 'https://www.tourismthailand.org/Attraction/namtok-ron-khlong-thom',
  'khlong-thom-museum': 'https://www.tourismthailand.org/Attraction/wat-khlong-thom-museum',
  'railay-west': 'https://news.dnp.go.th/news/51118',
  'ao-nang-beach': 'https://news.dnp.go.th/news/51118',
};

const labels = [
  { area: 'Location', route: 'Suggested route & highlights', who: 'Who handles visitor access?', signs: 'What should I look for?' },
  { area: '所在区域', route: '游览路线与观察重点', who: '参观由谁负责？', signs: '到现场重点看什么？' },
  { area: 'ที่ตั้ง', route: 'เส้นทางแนะนำและจุดสังเกต', who: 'ใครดูแลการเข้าชม?', signs: 'ไปถึงแล้วควรสังเกตอะไร?' },
];

export function enrichNearby<T extends { topic: TopicContent; source: string }>(place: T, lang: string) {
  const { topic } = place;
  const detail = details.get(topic.slug);
  if (!detail || !topic.destination) throw new Error(`Missing visitor details for ${topic.slug}`);
  const idx = lang === 'zh' ? 1 : lang === 'th' ? 2 : 0;
  const label = labels[idx];
  const area = detail.fields[idx];
  const focus = detail.fields[3 + idx];
  const manager = management[detail.management][idx];
  const mapUrl = new URL(topic.destination.mapUrl);
  mapUrl.searchParams.set('query', `${mapUrl.searchParams.get('query')} ${detail.fields[0]}`);
  const basic = topic.quickFacts?.slice(1) ?? [];
  const hasRoute = topic.sections.some(({ id }) => id === 'route');
  const visit = nearbyVisit({ ...topic, quickFacts: [{ label: label.area, value: area }, ...basic] }, lang, focus);
  return {
    ...place,
    visit,
    source: sources[topic.slug] ?? place.source,
    manager,
    focus,
    topic: {
      ...topic,
      quickFacts: [{ label: label.area, value: area }, ...basic],
      destination: { ...topic.destination, note: area, mapUrl: mapUrl.toString() },
      sections: [
        ...(!hasRoute ? [{ id: 'route', heading: label.route, body: topic.intro }] : []),
        ...topic.sections,
      ],
      faq: [
        ...topic.faq,
        ...visit.faq,
        { q: label.who, a: manager },
        { q: label.signs, a: focus },
      ],
    },
  };
}
