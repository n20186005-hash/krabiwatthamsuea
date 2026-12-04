import { enrichNearby } from './nearby-details';
import { expansionSlugs, getExpansionPlace } from './nearby-expansion';
import type { TopicContent } from './topics';

type Language = 'en' | 'zh' | 'th';
type Facts = [string, string, string, string, string, string, string, string, string];

const copy = {
  en: {
    label: 'Places near Tiger Cave Temple', title: 'Krabi visitor guide',
    headings: ['About & highlights', 'Getting there', 'Opening hours & costs', 'Suggested visit', 'Photo stops', 'Where to stay'],
    questions: ['What will I see?', 'How do I get there?', 'What should I plan for?', 'Where should I take photos?', 'Where can I stay?'],
    location: 'Area', access: 'Access',
  },
  zh: {
    label: '虎穴寺周边景点', title: '甲米游览指南',
    headings: ['景点特色与看点', '交通方式', '开放时间与费用', '游览路线与须知', '拍照机位', '住宿建议'],
    questions: ['这里有什么看点？', '怎么前往？', '出发前要准备什么？', '在哪里拍照？', '住在哪里方便？'],
    location: '所在区域', access: '抵达方式',
  },
  th: {
    label: 'ที่เที่ยวใกล้วัดถ้ำเสือ', title: 'คู่มือเที่ยวกระบี่',
    headings: ['รู้จักสถานที่และจุดเด่น', 'การเดินทาง', 'เวลาเปิดและค่าใช้จ่าย', 'เส้นทางเที่ยวและข้อควรทราบ', 'จุดถ่ายภาพ', 'แนะนำที่พัก'],
    questions: ['มีอะไรให้ชม?', 'เดินทางอย่างไร?', 'ต้องเตรียมตัวอย่างไร?', 'ถ่ายรูปตรงไหนดี?', 'พักที่ไหนสะดวก?'],
    location: 'พื้นที่', access: 'การเข้าถึง',
  },
};

const places: Record<string, {
  query: string;
  image: string;
  photoSource: string;
  source: string;
  text: Record<Language, Facts>;
}> = {
  'khao-khanap-nam': {
    query: 'เขาขนาบน้ำ Khao Khanap Nam Krabi',
    image: 'khao-khanap-nam.png',
    photoSource: 'https://www.pelago.com/en-SG/activity/p05p9madp-krabi-city-tour-including-reclining-buddha-tiger-cave-temple-khao-khanab-nam-krabi/',
    source: 'https://www.tourismthailand.org/Attraction/khao-khanap-nam-2',
    text: {
      en: ['Khao Khanap Nam', 'Khlong Prasong, Mueang Krabi', 'Long-tail boat from Chao Fa Pier', 'Two limestone hills rise on opposite banks of the Krabi River. Take the boat through the gap, then climb to the cave to see stalactites and stalagmites.', 'After Tiger Cave Temple, head to Chao Fa Pier in Krabi Town. The Tourism Authority of Thailand estimates about 15 minutes on the water to the hills.', 'Arrange a daytime round trip at the pier and ask for the total for your group, including waiting time and any cave admission.', '1. Agree on the pickup time and landing with the boat operator. 2. Look back toward town in the gap between the cliffs. 3. Wear shoes with grip for the cave stairs and return to the same landing.', 'From a seated position on the boat, frame both hills with a strip of river in the foreground. Keep camera gear away from the gunwale and spray.', 'Stay near the Krabi Town waterfront for an easy walk to the pier and dinner after the boat trip.'],
      zh: ['甲米双峰河峡', '甲米府甲米县 Khlong Prasong', '从昭法码头搭长尾船', '两座石灰岩山分立甲米河两岸。乘船穿过山间水道，再沿台阶进入洞穴，看钟乳石和石笋。', '游完虎穴寺，到甲米镇昭法码头搭船。泰国旅游局给出的水上行程约为 15 分钟。', '白天在码头安排往返船，开船前问清全组总价、等候时间和洞穴费用。', '1. 与船家约好接回时间和登岸点。2. 船驶进双峰之间时回望甲米镇。3. 穿有抓地力的鞋走洞口台阶，游完回到原登岸点。', '坐在船内，把两座山和画面前景的一段河面一起拍进去。相机避开船舷与水花。', '住甲米镇河滨，步行到码头方便，回来也能就近吃晚饭。'],
      th: ['เขาขนาบน้ำ', 'คลองประสงค์ อำเภอเมืองกระบี่', 'เรือหางยาวจากท่าเรือเจ้าฟ้า', 'เขาหินปูนสองลูกตั้งอยู่คนละฝั่งแม่น้ำกระบี่ นั่งเรือผ่านช่องเขาแล้วขึ้นบันไดไปชมหินงอกหินย้อยในถ้ำ', 'หลังเที่ยววัดถ้ำเสือ ให้ไปท่าเรือเจ้าฟ้าในตัวเมือง การท่องเที่ยวแห่งประเทศไทยระบุว่าใช้เวลานั่งเรือประมาณ 15 นาที', 'จัดเรือไปกลับช่วงกลางวัน สอบถามราคารวมของกลุ่ม เวลารอ และค่าเข้าถ้ำก่อนออกเรือ', '1. ตกลงเวลารับกลับและจุดขึ้นฝั่งกับคนเรือ 2. มองย้อนกลับไปทางตัวเมืองเมื่อเรือผ่านระหว่างภูเขา 3. ใส่รองเท้าพื้นเกาะดีสำหรับบันไดถ้ำและกลับมาที่จุดขึ้นฝั่งเดิม', 'นั่งถ่ายจากในเรือให้เห็นภูเขาทั้งสองลูกและผิวน้ำด้านหน้า ระวังกล้องโดนขอบเรือและน้ำกระเซ็น', 'พักใกล้ริมน้ำในตัวเมืองกระบี่ เพื่อเดินไปท่าเรือและหาอาหารเย็นหลังเที่ยวได้สะดวก'],
    },
  },
  'ko-klang': {
    query: 'เกาะกลาง คลองประสงค์ Ko Klang Krabi',
    image: 'ko-klang.jpg',
    photoSource: 'https://www.asiafreedomtour.com/17653538/explore-life-at-ko-klang-island',
    source: 'https://www.tourismthailand.org/Trip-Planner/Suggestion-Detail/recommended-route-for-one-day',
    text: {
      en: ['Ko Klang', 'Khlong Prasong, Mueang Krabi', 'Village boat transfer from Krabi Town', 'Ko Klang is an inhabited island in the Krabi River estuary. The village visit pairs mangrove scenery with local craft traditions such as batik and model long-tail boats.', 'Arrange a crossing from Krabi Town and tell the operator you want the Khlong Prasong village. Choose the island landing with your host if you book a workshop.', 'Arrange the return boat before crossing. Ask separately about the price and timing of the transfer and any workshop or village tour.', '1. Cross in the morning and start at the village landing. 2. Book a batik or model-boat demonstration if you want a hands-on stop. 3. Leave time to return to the agreed pier, especially if you are visiting Tiger Cave Temple the same day.', 'Use the riverside walkway to frame the stilt huts and mangrove edge. Ask before photographing residents or entering a work area.', 'Base yourself on the Krabi Town waterfront for straightforward transfers. Plan the island as a half-day visit if you also want time at the temple.'],
      zh: ['甲米中岛（Ko Klang）', '甲米府甲米县 Khlong Prasong', '从甲米镇乘船到村落', '这座有人居住的岛位于甲米河口。到村里可以看红树林与水上建筑，也可以安排体验蜡染或参观长尾船模型制作。', '从甲米镇安排渡船，告诉船家要去 Khlong Prasong 村。预约了手作体验时，先请接待方给出对应的登岸点。', '过河前约好返程船，分别询问船费、手作体验或村落导览的价格和安排。', '1. 上午过河，从村落码头开始。2. 想动手体验，可预约蜡染或船模制作。3. 预留返回约定码头的时间，同一天还要游虎穴寺时尤其如此。', '从河边步道取景，把高脚屋和红树林边缘放进同一画面。拍摄居民或进入工作区前先征求同意。', '住甲米镇河滨方便渡河。若当天也想游虎穴寺，可给岛上安排半天。'],
      th: ['เกาะกลาง', 'คลองประสงค์ อำเภอเมืองกระบี่', 'นั่งเรือจากตัวเมืองกระบี่ไปชุมชน', 'เกาะกลางเป็นชุมชนที่มีคนอาศัยอยู่บริเวณปากแม่น้ำกระบี่ เที่ยวชมป่าชายเลนและบ้านริมน้ำ แล้วเลือกชมงานผ้าบาติกหรือการทำเรือหัวโทงจำลอง', 'ติดต่อเรือจากตัวเมืองกระบี่และระบุว่าต้องการไปชุมชนคลองประสงค์ หากจองกิจกรรมไว้ ให้ถามเจ้าบ้านว่าควรขึ้นฝั่งที่ท่าใด', 'นัดเรือขากลับก่อนข้ามฟาก สอบถามเวลาและราคาเรือ รวมถึงค่ากิจกรรมหรือค่าพาชมชุมชนแยกกัน', '1. ข้ามฟากตอนเช้าและเริ่มจากท่าเรือชุมชน 2. จองชมงานบาติกหรือทำเรือจำลองหากอยากลองลงมือ 3. เผื่อเวลากลับไปท่าเรือตามนัด โดยเฉพาะถ้าจะเที่ยววัดถ้ำเสือวันเดียวกัน', 'ถ่ายบ้านยกพื้นกับแนวป่าชายเลนจากทางเดินริมน้ำ ขออนุญาตก่อนถ่ายภาพคนในชุมชนหรือเข้าไปในพื้นที่ทำงาน', 'พักแถวริมน้ำในตัวเมืองกระบี่เพื่อเดินทางไปท่าเรือง่าย จัดเวลาเที่ยวเกาะครึ่งวันหากต้องการเที่ยววัดถ้ำเสือด้วย'],
    },
  },
  'tha-pom-klong-song-nam': {
    query: 'ท่าปอม คลองสองน้ำ เขาคราม กระบี่',
    image: 'tha-pom.jpg',
    photoSource: 'https://www.traveloka.com/th-th/explore/destination/things-to-do-in-tha-pom-klong-song-nam/1006229',
    source: 'https://thai.tourismthailand.org/Attraction/ท่าปอม-คลองสองน้ำ',
    text: {
      en: ['Tha Pom Klong Song Nam', 'Moo 2, Khao Khram, Mueang Krabi', 'Road transfer to the Khao Khram boardwalk', 'A 700-metre boardwalk crosses several forest habitats beside a stream that changes with the tide. Rising seawater mixes with freshwater, while lower water reveals the clear green-blue channel. Khao Khram Subdistrict Administrative Organization provides visitor information.', 'Drive or arrange a return car from Tiger Cave Temple or Krabi Town. Set your navigation to the boardwalk entrance in Khao Khram.', 'The Tourism Authority of Thailand lists daily opening from 08:00 to 17:30. Thai admission is ฿20 adult and ฿10 child, with foreign admission ฿100 adult and ฿50 child.', '1. Start at the boardwalk entrance and take the forest loop. 2. Pause where roots are visible through the channel. 3. Use only signed swimming areas if you want to enter the water.', 'From the boardwalk, aim diagonally across the channel for both root detail and the shifting water colour. Keep the path clear for others.', 'Stay in Krabi Town to combine the forest visit with the temple, or use Ao Nang as a base if coastal outings are the focus of your trip.'],
      zh: ['塔蓬双水河', '甲米府甲米县考克拉姆乡第 2 村', '乘车到考克拉姆木栈道入口', '沿 700 米木栈道穿过多种林地。涨潮时海水和淡水混合，水位低时可看见清澈的蓝绿色河道。考克拉姆乡行政机构提供游客咨询。', '从虎穴寺或甲米镇自驾，也可预约往返车辆。导航设在考克拉姆乡的木栈道入口。', '泰国旅游局公布每日 08:00–17:30 开放。泰国游客成人 20 泰铢、儿童 10 泰铢，外国游客成人 100 泰铢、儿童 50 泰铢。', '1. 从入口沿栈道走林间环线。2. 在能透过水面看清树根的位置停留。3. 想下水时，只使用标识允许的区域。', '从木栈道斜拍河道，把水色和水下树根放在同一画面。拍照时给其他游客留出通行空间。', '想连游虎穴寺可住甲米镇。若行程以海边为主，可住奥南，再专程搭车进内陆。'],
      th: ['ท่าปอม คลองสองน้ำ', 'หมู่ 2 เขาคราม อำเภอเมืองกระบี่', 'เดินทางทางถนนไปทางเข้าสะพานไม้', 'เดินบนสะพานไม้ยาว 700 เมตรผ่านป่าหลายแบบ น้ำทะเลไหลมาผสมกับน้ำจืดเมื่อน้ำขึ้น พอน้ำลงจะเห็นคลองสีฟ้าอมเขียวใส องค์การบริหารส่วนตำบลเขาครามให้ข้อมูลแก่นักท่องเที่ยว', 'ขับรถหรือจองรถรับส่งไปกลับจากวัดถ้ำเสือหรือตัวเมืองกระบี่ ตั้งจุดหมายเป็นทางเข้าสะพานไม้ในตำบลเขาคราม', 'การท่องเที่ยวแห่งประเทศไทยระบุว่าเปิดทุกวัน 08:00–17:30 น. คนไทยผู้ใหญ่ 20 บาท เด็ก 10 บาท ชาวต่างชาติผู้ใหญ่ 100 บาท เด็ก 50 บาท', '1. เริ่มจากทางเข้าสะพานไม้และเดินตามเส้นทางวนในป่า 2. หยุดดูรากไม้ตรงที่มองเห็นผ่านผิวน้ำ 3. ลงเล่นน้ำเฉพาะบริเวณที่มีป้ายอนุญาต', 'ถ่ายเฉียงข้ามคลองจากสะพานไม้ให้เห็นทั้งสีของน้ำและรายละเอียดรากไม้ เว้นทางให้คนอื่นเดินผ่าน', 'พักในตัวเมืองกระบี่หากจะเที่ยววัดถ้ำเสือด้วย หรือพักอ่าวนางถ้าแผนหลักเป็นเที่ยวชายทะเล'],
    },
  },
};

export const nearbySlugs = [...Object.keys(places), ...expansionSlugs];
export const nearbyLabel = (lang: string) => (copy[lang as Language] ?? copy.en).label;

export function getNearbyPlace(slug: string, lang: string) {
  const place = places[slug];
  if (!place) {
    const expansion = getExpansionPlace(slug, lang);
    return expansion && enrichNearby(expansion, lang);
  }
  const locale = (lang in copy ? lang : 'en') as Language;
  const labels = copy[locale];
  const [name, area, access, intro, transport, admission, route, photo, stay] = place.text[locale];
  const bodies = [intro, transport, admission, route, photo, stay];
  const answers = [intro, transport, admission, photo, stay];
  const topic: TopicContent = {
    slug, title: `${name} | ${labels.title}`, description: intro,
    h1: name, eyebrow: labels.label, intro, updated: '2026-12-04',
    cardLabel: name, cardDesc: intro,
    quickFacts: [{ label: labels.location, value: area }, { label: labels.access, value: access }],
    images: [{ src: `/nearby/${place.image}`, alt: name, caption: name }],
    destination: {
      name, note: area,
      mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.query)}`,
    },
    sections: labels.headings.map((heading, index) => ({ id: ['about', 'transport', 'admission', 'route', 'photo', 'stay'][index], heading, body: bodies[index] })),
    faq: labels.questions.map((q, index) => ({ q, a: answers[index] })),
    related: Object.keys(places).filter((key) => key !== slug).map((key) => ({ slug: key, label: places[key].text[locale][0] })),
  };
  return enrichNearby({ topic, source: place.source, photoSource: place.photoSource }, lang);
}
