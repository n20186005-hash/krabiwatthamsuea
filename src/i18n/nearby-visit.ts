import type { TopicContent } from './topics';

const locations: Record<string, string[]> = {
  boat: ['khao-khanap-nam', 'ko-klang', 'laem-kham', 'ko-poda', 'chicken-island', 'hong-island', 'railay-west', 'phra-nang-beach', 'tonsai-beach', 'ao-thalane', 'tham-lot', 'tham-phi-hua-to'],
  trail: ['tha-pom-klong-song-nam', 'huai-to-waterfall', 'khlang-cave', 'dragon-crest', 'emerald-pool', 'than-bok-khorani'],
  baths: ['khlong-thom-hot-waterfall', 'saline-hot-spring'],
  market: ['krabi-walking-street', 'chao-fah-night-market', 'maharaj-market', 'ao-nang-landmark-market'],
  culture: ['wat-sai-thai', 'andaman-cultural-centre', 'khlong-thom-museum'],
};
type Localized = [string, string, string];
const copy = {
  boat: [
    ['Boat or kayak outing', '乘船或皮划艇游览', 'เที่ยวเรือหรือคายัค'],
    ['Depart during the operating window agreed with your boat operator. Set a return time before leaving the pier.', '按与船家约定的运营时段出发，离岸前确定返程时间。', 'ออกตามช่วงเวลาที่ตกลงกับผู้ให้บริการ และนัดเวลากลับก่อนออกจากท่า'],
    ['Ask for the round-trip price and whether admission, guide service or equipment are included. Carry small-denomination Thai baht.', '预订时问清往返船费是否含门票、向导和器材，带小额泰铢。', 'ถามราคาไปกลับและดูว่ารวมค่าเข้า ค่านำทาง หรืออุปกรณ์หรือไม่ เตรียมเงินสดย่อย'],
    ['Keep shoes handy for wet landings and put your phone and valuables in a dry bag before boarding.', '提前把手机和随身贵重物品放进防水袋，备一双适合湿滑登岸点的鞋。', 'ใส่มือถือกับของสำคัญในถุงกันน้ำก่อนลงเรือ และเตรียมรองเท้าสำหรับจุดขึ้นฝั่งที่เปียก'],
    ['Go back to the landing at the time agreed with your skipper, with enough time to cross the beach or boardwalk.', '给穿过沙滩或栈道留出时间，按约定准时回到登船点。', 'เผื่อเวลาเดินข้ามหาดหรือสะพานไม้ แล้วกลับไปจุดขึ้นเรือตามเวลานัด'],
  ],
  trail: [
    ['Forest, cave or nature trail', '森林、洞穴或自然步道', 'ป่า ถ้ำ หรือทางเดินธรรมชาติ'],
    ['Start in daylight and use the entrance board for the day’s access and last entry time.', '白天从入口出发，按入口公告安排当天可走的路线和最晚入场时间。', 'เริ่มเดินในช่วงมีแสง และดูป้ายทางเข้าสำหรับเส้นทางที่เปิดและเวลารับเข้ารอบสุดท้าย'],
    ['Pay any entry charge at the official entrance. Ask separately about guide fees if your route goes into a cave.', '如需购票，在入口窗口办理；进洞行程另问向导费用。', 'ชำระค่าเข้าที่จุดจำหน่ายทางเข้า และถามค่านำทางแยกหากมีเส้นทางเข้าถ้ำ'],
    ['Wear shoes with grip, carry water and turn back at barriers. Give yourself extra time on wet steps.', '穿防滑鞋、带饮水，遇围挡折返，湿台阶预留更多行走时间。', 'ใส่รองเท้าพื้นเกาะดี พกน้ำ กลับตัวเมื่อถึงแนวกั้น และเผื่อเวลาบนบันไดเปียก'],
    ['Turn back along the signed visitor path and meet your driver at the same entrance.', '从标识明确的游客步道折返，回原入口与司机会合。', 'เดินกลับตามทางที่มีป้าย และพบคนขับที่ทางเข้าเดิม'],
  ],
  baths: [
    ['Thermal bathing area', '温泉泡浴区', 'พื้นที่แช่น้ำพุร้อน'],
    ['Use the bathing area during the hours posted at reception. Arrive early enough to change and rinse.', '按入口公布的浴区开放时间前往，给更衣和冲洗预留时间。', 'ใช้บ่อตามเวลาที่ป้ายทางเข้า และเผื่อเวลาเปลี่ยนเสื้อผ้ากับล้างตัว'],
    ['Check the entry price at the gate and ask whether changing facilities or rentals are charged separately.', '在入口查看票价，并询问更衣设施和租用品是否单独收费。', 'ดูค่าเข้าที่ประตู และถามว่าห้องเปลี่ยนเสื้อผ้าหรือค่าเช่าคิดแยกหรือไม่'],
    ['Take a towel, drinking water and sandals with grip. Rest out of the water between short soaks.', '带毛巾、饮水和防滑凉鞋，每次短泡后上岸休息。', 'พกผ้าขนหนู น้ำดื่ม และรองเท้ากันลื่น พักนอกบ่อระหว่างการแช่แต่ละครั้ง'],
    ['Return to the changing area before meeting your driver at the entrance.', '先回更衣区整理用品，再到入口与司机会合。', 'กลับไปเก็บของที่ห้องเปลี่ยนเสื้อผ้าก่อนพบคนขับที่ทางเข้า'],
  ],
  market: [
    ['Food and market stalls', '餐饮与市集摊位', 'ตลาดอาหารและแผงค้า'],
    ['Time your visit for the trading period in the route below. Individual stalls set their own service times.', '按下方路线建议的营业时段前往，各摊位自行安排供餐时间。', 'เลือกเวลาตามเส้นทางด้านล่าง แต่ละร้านกำหนดเวลาขายของตนเอง'],
    ['Buy food and goods directly from stallholders. Bring small notes and agree on the price before ordering.', '餐饮和商品直接向摊主购买，带小额现金，下单前先看价格。', 'ซื้ออาหารและสินค้าจากผู้ค้าโดยตรง เตรียมธนบัตรย่อยและดูราคาก่อนสั่ง'],
    ['Walk one lap before choosing food. Ask about ingredients if you have dietary restrictions and step aside while waiting.', '先逛一圈再选餐，有饮食限制先问清配料，等餐时站到通道旁。', 'เดินดูหนึ่งรอบก่อนเลือกอาหาร ถามส่วนผสมหากมีข้อจำกัด และยืนรอข้างทาง'],
    ['Return to the main entrance for your pickup, using a well-lit street if leaving after dark.', '离开时回主入口接车，天黑后沿有照明的道路走。', 'กลับจุดรับรถที่ทางเข้าหลัก หากกลับหลังมืดให้ใช้ถนนที่มีไฟ'],
  ],
  culture: [
    ['Temple or cultural collection', '寺院或文化展览', 'วัดหรือพื้นที่จัดแสดงวัฒนธรรม'],
    ['Visit during the access period listed at the site. Leave extra time to see the displays before closing.', '按现场公布的参观时段到访，闭馆前留足看展时间。', 'เข้าชมตามเวลาที่สถานที่ประกาศ และเผื่อเวลาดูสิ่งจัดแสดงก่อนปิด'],
    ['Ask the entrance desk whether the visit uses a ticket, a donation box or separate activities.', '在入口确认参观安排，包括门票、功德箱或另收费的体验。', 'สอบถามทางเข้าว่าใช้บัตรเข้าชม ตู้บริจาค หรือมีกิจกรรมที่คิดแยก'],
    ['In worship rooms, follow the dress and shoe signs. In galleries, photograph displays only where permitted.', '进礼佛空间遵照衣着和脱鞋标识，展厅内只在允许的位置拍摄。', 'ในพื้นที่สักการะปฏิบัติตามป้ายแต่งกายและถอดรองเท้า ในห้องจัดแสดงถ่ายเฉพาะจุดที่อนุญาต'],
    ['Finish in the courtyard or lobby and return to the street entrance for your onward trip.', '最后回到庭院或大厅，经临街入口出发前往下一站。', 'จบที่ลานหรือโถงแล้วกลับทางเข้าริมถนนเพื่อเดินทางต่อ'],
  ],
  shore: [
    ['Public waterfront walk', '公共滨水步道', 'ทางเดินริมน้ำสาธารณะ'],
    ['Walk in daylight. On a beach, look up local tide times before walking out onto exposed sand.', '白天沿岸散步，海滩退潮露出沙面时，先查当地潮汐再向外走。', 'เดินช่วงมีแสง หากเดินบนทรายที่โผล่ช่วงน้ำลงให้ดูเวลาน้ำขึ้นลงก่อน'],
    ['Budget for your ride and any separately booked boats, rentals or activities.', '预算包括往返交通，以及单独预约的船只、租借用品或活动。', 'เผื่อค่าเดินทางและค่าเรือ อุปกรณ์เช่า หรือกิจกรรมที่จองแยก'],
    ['Bring sun protection and water. Keep to the path or firm sand and leave loading and service lanes clear.', '带防晒和水，走步道或坚实沙面，给上下客和车辆留出通道。', 'พกอุปกรณ์กันแดดและน้ำ ใช้ทางเดินหรือทรายแน่น และเว้นทางรับส่งคนกับรถ'],
    ['Return using the same public access lane, or continue along the marked promenade to your pickup.', '从原公共通道折返，或沿标识明确的滨水步道去接车点。', 'กลับทางสาธารณะเดิมหรือเดินตามทางเลียบฝั่งที่มีป้ายไปจุดรับรถ'],
  ],
} satisfies Record<string, Localized[]>;

const publishedHours: Record<string, Localized> = {
  'krabi-walking-street': ['Friday–Sunday, 17:00–22:00. Browse the food lanes before the evening crowds build.', '周五至周日 17:00–22:00。想从容逛小吃摊，可在夜市刚开场时到。', 'วันศุกร์ถึงวันอาทิตย์ 17:00–22:00 น. มาเมื่อเริ่มเปิดเพื่อเดินดูร้านอาหารก่อนคนแน่น'],
  'chao-fah-night-market': ['The Tourism Authority of Thailand lists the pier night market daily from 17:00 to 00:30.', '泰国旅游局列出的昭法码头夜市营业时间为每日 17:00 至次日 00:30。', 'การท่องเที่ยวแห่งประเทศไทยระบุว่าตลาดโต้รุ่งท่าเจ้าฟ้าเปิดทุกวัน 17:00–00:30 น.'],
  'maharaj-market': ['Go in the morning for breakfast and fresh produce. Food counters wind down independently.', '早餐和买鲜货都安排在早上，各熟食摊按自己的节奏收摊。', 'ไปช่วงเช้าสำหรับอาหารเช้าและของสด ร้านอาหารทยอยปิดตามเวลาของแต่ละร้าน'],
  'ao-nang-landmark-market': ['Plan an evening visit and arrive around dusk to see the entrance lights come on.', '安排傍晚或晚间到访，黄昏进场可看到入口灯牌亮起。', 'วางแผนมาเวลาเย็นหรือค่ำ มาถึงช่วงพลบค่ำเพื่อชมไฟป้ายทางเข้า'],
  'tha-pom-klong-song-nam': ['Daily 08:00–17:30, according to the Tourism Authority of Thailand.', '泰国旅游局公布每日 08:00–17:30 开放。', 'การท่องเที่ยวแห่งประเทศไทยระบุว่าเปิดทุกวัน 08:00–17:30 น.'],
  'khlong-thom-museum': ['Daily 08:30–16:30, according to the Tourism Authority of Thailand.', '泰国旅游局公布每日 08:30–16:30 开放。', 'การท่องเที่ยวแห่งประเทศไทยระบุว่าเปิดทุกวัน 08:30–16:30 น.'],
};
const publishedFees: Record<string, Localized> = {
  'thara-park': ['Free public-park entry. Buy a separate ticket if taking a boat across to Ko Klang.', '公共公园免费入内，乘船去甲米中岛另付船费。', 'เข้าชมสวนสาธารณะฟรี หากนั่งเรือข้ามไปเกาะกลางให้จ่ายค่าเรือแยก'],
  'tha-pom-klong-song-nam': ['Thai visitors: ฿20 adult, ฿10 child. International visitors: ฿100 adult, ฿50 child.', '泰国游客成人20泰铢、儿童10泰铢；外国游客成人100泰铢、儿童50泰铢。', 'คนไทย ผู้ใหญ่ 20 บาท เด็ก 10 บาท ชาวต่างชาติ ผู้ใหญ่ 100 บาท เด็ก 50 บาท'],
};
const headings = [
  ['Explore', '探索景点', 'สำรวจสถานที่'],
  ['Visit tips', '游览建议', 'คำแนะนำก่อนเที่ยว'],
  ['Highlights', '景区特色', 'จุดเด่น'],
  ['Basic information', '基础信息', 'ข้อมูลพื้นฐาน'],
  ['Opening hours', '开放时间', 'เวลาเปิด'],
  ['Admission and costs', '门票与费用', 'ค่าเข้าและค่าใช้จ่าย'],
  ['Transport', '交通方式', 'การเดินทาง'],
  ['History, landscape and local life', '历史、建筑与核心体验', 'ประวัติ ภูมิทัศน์ และวิถีท้องถิ่น'],
  ['Suggested route', '建议游览顺序', 'ลำดับการเที่ยวแนะนำ'],
  ['Visitor notes', '游览须知', 'ข้อควรทราบ'],
  ['Photo spots', '拍照机位', 'จุดถ่ายภาพ'],
  ['Where to stay', '住宿建议', 'แนะนำที่พัก'],
  ['Attraction', '景点名称', 'ชื่อสถานที่'],
  ['Type', '景点类型', 'ประเภท'],
  ['Getting back', '如何返程？', 'เดินทางกลับอย่างไร?'],
  ['What costs should I plan for?', '出发前要准备哪些费用？', 'ควรเตรียมค่าใช้จ่ายอะไร?'],
  ['When should I arrive?', '什么时段抵达合适？', 'ควรไปถึงช่วงไหน?'],
] satisfies Localized[];

export function nearbyVisit(topic: TopicContent, lang: string, focus: string) {
  const index = lang === 'zh' ? 1 : lang === 'th' ? 2 : 0;
  const category = Object.keys(locations).find((key) => locations[key].includes(topic.slug)) as keyof typeof copy | undefined;
  const [type, hoursDefault, feesDefault, notes, returnTrip] = copy[category ?? 'shore'].map((entry) => entry[index]);
  const h = headings.map((entry) => entry[index]);
  const hours = publishedHours[topic.slug]?.[index] ?? hoursDefault;
  const fees = publishedFees[topic.slug]?.[index] ?? feesDefault;
  const section = (...ids: string[]) => topic.sections.find(({ id }) => ids.includes(id));
  const access = section('access', 'transport');
  const plan = section('plan');
  const route = section('route');
  const photo = section('photo');
  const stay = section('stay');
  const sentences = focus.split(/(?<=[。.!?])\s*/u).filter(Boolean);
  const thaiPhotoStart = index === 2 ? focus.lastIndexOf(' ถ่าย') : -1;
  const photoText = photo?.body ?? (thaiPhotoStart >= 0 ? focus.slice(thaiPhotoStart + 1) : sentences.at(-1)) ?? focus;
  const routeSteps = route?.body.includes('2.')
    ? route.body.split(/\s*\d+\.\s*/).filter(Boolean)
    : [access?.body, route?.body ?? topic.intro, returnTrip].filter((step): step is string => Boolean(step));
  return {
    h, hours, fees, notes, routeSteps, access, stay, plan, photoText,
    highlights: sentences[0] ?? focus,
    facts: [{ label: h[12], value: topic.h1 }, { label: h[13], value: type }, ...(topic.quickFacts ?? [])],
    faq: [
      { q: h[14], a: returnTrip },
      { q: h[15], a: fees },
      { q: h[16], a: hours },
    ],
    supplemental: topic.sections.filter((item) => ![access, plan, route, photo, stay].includes(item)),
  };
}
