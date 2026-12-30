export function forecast(lang: string) {
  const url = 'https://www.tmd.go.th/en/weather/province/krabi';
  if (lang === 'zh') return {
    url, name: '泰国气象局', desc: '甲米天气预报',
    note: '出发前查看当地降雨预报和预警。遇雷雨请暂停登山，遵守现场指引。',
    action: '甲米陆地预报（英文）', marine: '安达曼海预报（英文）',
  };
  if (lang === 'th') return {
    url, name: 'กรมอุตุนิยมวิทยา', desc: 'พยากรณ์อากาศจังหวัดกระบี่',
    note: 'ตรวจสอบฝนและคำเตือนก่อนเดินทาง หากมีฝนฟ้าคะนองให้งดขึ้นเขาและปฏิบัติตามคำแนะนำในพื้นที่',
    action: 'พยากรณ์อากาศกระบี่ (ภาษาอังกฤษ)', marine: 'พยากรณ์อากาศทะเลอันดามัน (ภาษาอังกฤษ)',
  };
  return {
    url, name: 'Thai Meteorological Department', desc: 'Krabi weather forecast',
    note: 'Check rainfall and warnings before leaving. Avoid the climb during thunderstorms and follow local instructions.',
    action: 'Krabi forecast', marine: 'Andaman Sea forecast',
  };
}
