import rows from './nearby-expansion.txt?raw';
import photos from './nearby-photo-sources.json';
import type { TopicContent } from './topics';

const source = 'https://www.tourismthailand.org/Destinations/Provinces/krabi/344';
const locales = ['en', 'zh', 'th'] as const;
const entries = rows.trim().split('\n').map((line) => line.split('|'));
const photoSources: Record<string, string> = photos;

const translations = {
  en: {
    title: 'Krabi visitor guide', eyebrow: 'Places near Tiger Cave Temple', district: 'Krabi, Thailand',
    area: 'Area', access: 'Getting there', rules: 'Planning your visit', stay: 'Where to stay',
    faq: ['Where is it?', 'How do I reach it from the temple?', 'What should I see on arrival?', 'What should I arrange before leaving?', 'Where can I base myself?'],
    town: ['From Tiger Cave Temple, take a car to Krabi Town and walk from the location indicated on the map. Group this stop with another town sight.', 'Go during the part of the day suited to the activity described above. Carry small notes for food stalls and local purchases.', 'Stay in Krabi Town for access to the waterfront and markets.'],
    road: ['From Tiger Cave Temple, arrange a car directly to the entrance shown on the map. Save the location for the return pickup.', 'Check the entrance signs for any activity fees and last access. Leave a daytime margin for the drive back.', 'Krabi Town works for a temple-first itinerary. Ao Nang is the practical base when coastal stops fill most of your trip.'],
    forest: ['Arrange a return road transfer from Tiger Cave Temple to the signed entrance. If you hire a driver, set a meeting point before starting the trail.', 'Go before the afternoon heat, take water and grippy shoes, and ask at the entrance about site access or admission. Keep to open routes after rain.', 'Stay in Krabi Town for an early inland departure. Plan the forest visit separately from a long island outing.'],
    boat: ['Head to the departure point named above and agree on the destination, landing and return time with the operator before boarding.', 'Ask for the total price, including any park charge, and whether the day’s tide and sea conditions suit your route. Use the operator’s life jacket.', 'Stay close to your departure pier for an early start. Ao Nang suits coastal boats and Krabi Town suits estuary trips.'],
  },
  zh: {
    title: '甲米游览指南', eyebrow: '虎穴寺周边景点', district: '泰国甲米府',
    area: '所在区域', access: '交通方式', rules: '行前准备', stay: '住宿建议',
    faq: ['景点在哪里？', '从虎穴寺怎么前往？', '到了先看什么？', '出发前要安排什么？', '住在哪里方便？'],
    town: ['从虎穴寺乘车到甲米镇，按本站地图步行前往。可与同在镇上的景点连游。', '依照上文建议的时段到访。逛摊位时可带小额泰铢，方便买小吃和日用品。', '住甲米镇方便去河滨和市场，适合步行游览。'],
    road: ['从虎穴寺约车直达本站地图标示的入口，保存位置方便返程接车。', '在入口看活动收费及最晚入场时间，给白天返程留出余量。', '先去虎穴寺可住甲米镇。海滨行程占大半时，住奥南方便。'],
    forest: ['从虎穴寺预约车辆往返，导航至有标识的入口。请司机接回时，进步道前先约好会合点。', '趁午后热起来之前出发，带饮水和防滑鞋，在入口询问通行与门票安排。雨后只走已开放的路线。', '住甲米镇便于一早去内陆，林区游览可与耗时较长的跳岛行程分日安排。'],
    boat: ['到上文提到的出发点后，先与船家说清目的地、登岸点和返程时间，再上船。', '问清全程价格是否包含公园费用，并请船家按当天潮汐和海况安排路线。上船后穿好救生衣。', '住在出发码头附近更方便赶早班船。海岸线路适合住奥南，河口线路适合住甲米镇。'],
  },
  th: {
    title: 'คู่มือเที่ยวกระบี่', eyebrow: 'ที่เที่ยวใกล้วัดถ้ำเสือ', district: 'จังหวัดกระบี่ ประเทศไทย',
    area: 'พื้นที่', access: 'การเดินทาง', rules: 'เตรียมตัวก่อนเที่ยว', stay: 'แนะนำที่พัก',
    faq: ['สถานที่อยู่ที่ไหน?', 'จากวัดถ้ำเสือเดินทางอย่างไร?', 'เมื่อไปถึงควรชมอะไร?', 'ต้องเตรียมอะไรล่วงหน้า?', 'พักที่ไหนสะดวก?'],
    town: ['นั่งรถจากวัดถ้ำเสือเข้าตัวเมืองกระบี่ แล้วเดินตามจุดในแผนที่ วางแผนแวะพร้อมที่เที่ยวอื่นในเมืองได้', 'เลือกช่วงเวลาให้เหมาะกับกิจกรรมด้านบน พกธนบัตรย่อยไว้ซื้ออาหารและของตามแผง', 'พักในตัวเมืองกระบี่เพื่อเดินไปริมน้ำและตลาดได้สะดวก'],
    road: ['เรียกรถจากวัดถ้ำเสือไปยังทางเข้าที่แสดงในแผนที่ บันทึกพิกัดไว้สำหรับนัดรับกลับ', 'ดูป้ายทางเข้าสำหรับค่ากิจกรรมและเวลารับเข้ารอบสุดท้าย เผื่อเวลานั่งรถกลับช่วงที่ยังสว่าง', 'พักในเมืองถ้าจะเริ่มจากวัดถ้ำเสือ หรือพักอ่าวนางหากวางแผนเที่ยวชายฝั่งเป็นหลัก'],
    forest: ['จองรถไปกลับจากวัดถ้ำเสือไปยังทางเข้าที่มีป้าย หากจ้างคนขับให้นัดจุดรับก่อนเริ่มเดิน', 'ออกก่อนอากาศร้อนช่วงบ่าย พกน้ำและรองเท้าพื้นเกาะดี สอบถามเรื่องค่าเข้าและเส้นทางที่เปิดบริเวณทางเข้า หลังฝนให้เดินเฉพาะทางที่เปิด', 'พักในตัวเมืองกระบี่เพื่อออกเที่ยวป่าแต่เช้า และจัดวันเที่ยวเกาะที่ใช้เวลานานแยกกัน'],
    boat: ['ไปยังจุดออกเดินทางที่ระบุด้านบน ตกลงจุดหมาย จุดขึ้นฝั่ง และเวลารับกลับกับผู้ให้บริการก่อนขึ้นเรือ', 'ถามราคารวมและค่าเข้าอุทยาน รวมถึงสภาพทะเลและระดับน้ำในวันเดินทาง สวมเสื้อชูชีพที่ผู้ให้บริการจัดให้', 'พักใกล้ท่าเรือต้นทางหากจะออกแต่เช้า อ่าวนางเหมาะกับเรือเที่ยวชายฝั่ง ส่วนตัวเมืองเหมาะกับเที่ยวปากแม่น้ำ'],
  },
};

type Kind = 'town' | 'road' | 'forest' | 'boat';
export const expansionSlugs = entries.filter(([slug]) => photoSources[slug]).map(([slug]) => slug);

export function getExpansionPlace(slug: string, lang: string) {
  if (!photoSources[slug]) return;
  const row = entries.find(([key]) => key === slug);
  if (!row) return;
  const locale = locales.find((key) => key === lang) ?? 'en';
  const index = locales.indexOf(locale);
  const labels = translations[locale];
  const name = row[2 + index];
  const intro = row[5 + index];
  const [travel, prepare, lodging] = labels[row[1] as Kind];
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(row[4] + ' ' + row[2] + ' Krabi')}`;
  const related = entries.filter(([key, kind]) => key !== slug && kind === row[1] && photoSources[key])
    .slice(0, 4).map(([key, ...fields]) => ({ slug: key, label: fields[1 + index] }));
  const answers = [labels.district, travel, intro, prepare, lodging];
  const topic: TopicContent = {
    slug, title: `${name} | ${labels.title}`, description: intro, eyebrow: labels.eyebrow, h1: name, intro,
    updated: '2026-12-04', cardLabel: name, cardDesc: intro,
    quickFacts: [{ label: labels.area, value: labels.district }],
    images: [{ src: `/nearby/${slug}.webp`, alt: name, caption: name }],
    destination: { name, mapUrl, note: labels.district },
    sections: [
      { id: 'access', heading: labels.access, body: travel },
      { id: 'plan', heading: labels.rules, body: prepare },
      { id: 'stay', heading: labels.stay, body: lodging },
    ],
    faq: labels.faq.map((q, i) => ({ q, a: answers[i] })),
    related,
  };
  return { topic, source, photoSource: photoSources[slug] };
}
