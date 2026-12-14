import segsBurger from '../assets/segs-burger.png';
import cheeseBurger from '../assets/six-cheese-burger.png';
import basicBurger from '../assets/basic-burger.png';
import avocadoBurger from '../assets/avocado-burger.png';
import teriyakiBurger from '../assets/teriyaki-burger.png';

export const site = {
  name: 'Segs Cafe&Diner',
  japaneseName: 'セグズ カフェ＆ダイナー',
  existingWebsite: 'https://www.segs-diner.com/',
  foodMenu: 'https://www.segs-diner.com/contents/category/food/',
  drinkMenu: 'https://www.segs-diner.com/contents/category/drink/',
  telephone: '0476-77-7181',
  telephoneHref: 'tel:0476777181',
  postalCode: '286-0045',
  address: '千葉県成田市並木町143-24',
  instagram: 'https://www.instagram.com/segs_cafe_diner/',
  instagramHandle: '@segs_cafe_diner',
  map: 'https://maps.app.goo.gl/jEJWLS1sYds6wxpeA?g_st=ic',
  closed: '月曜日',
  payment: '現金のみ',
  hours: [
    { label: 'LUNCH', time: '11:00–15:00', lastOrder: '14:30' },
    { label: 'DINNER', time: '18:00–22:00', lastOrder: '21:30' },
  ],
} as const;

export const navigation = [
  { href: '#about', en: 'ABOUT', label: 'こだわり' },
  { href: '#menu', en: 'MENU', label: 'メニュー' },
  { href: '#space', en: 'SPACE', label: '店内・お席' },
  { href: '#enjoy', en: 'ENJOY', label: '楽しみ方' },
  { href: '#access', en: 'ACCESS', label: 'アクセス' },
] as const;

export const signatureBurger = {
  name: 'セグズバーガー',
  en: 'THE SEGS BURGER',
  image: segsBurger,
};

// Prices and detailed ingredients can be added here once confirmed by the store.
export const burgers = [
  { number: '02', name: 'チーズバーガー', en: 'CHEESE BURGER', image: cheeseBurger },
  { number: '03', name: 'ベーシックバーガー', en: 'BASIC BURGER', image: basicBurger },
  { number: '04', name: 'アボカドバーガー', en: 'AVOCADO BURGER', image: avocadoBurger },
  { number: '05', name: 'テリヤキバーガー', en: 'TERIYAKI BURGER', image: teriyakiBurger },
] as const;

export const experiences = [
  {
    number: '01', icon: 'takeout', en: 'TAKE OUT', title: 'おうちでも、Segs。',
    badge: '電話注文OK',
    cta: '電話でテイクアウトを注文',
    description: 'お店のバーガーをテイクアウト。ご注文はお電話でも承ります。食べきれなかったお料理のお持ち帰りもできます。',
  },
  {
    number: '02', icon: 'grill', en: 'BBQ', title: '手ぶらで、集まろう。',
    badge: '要予約',
    cta: '電話でBBQの予約・相談',
    description: '気の合う仲間やご家族と、手ぶらでBBQを楽しみませんか。ご利用の人数や内容など、お気軽にご相談ください。',
  },
  {
    number: '03', icon: 'cheers', en: 'PARTY', title: 'みんなの特別な日に。',
    badge: '要予約',
    cta: '電話で貸切の予約・相談',
    description: 'お仲間との集まりや宴会に、貸切パーティーも。過ごしたい時間に合わせて、まずはお電話でご相談ください。',
  },
] as const;

export const otherServices = [
  'デリバリーサービス',
  'レンタルスペース',
  '投げ銭ライブの場所提供（要予約）',
  '揚げ物の代行',
  '花火の場所提供',
  '起業支援・事業計画作成支援',
  'お客様の告知コーナー',
  '小物雑貨の委託販売',
] as const;

export const accessRoutes = [
  { from: 'JR成田駅', minutes: '10', label: '駅からドライブ' },
  { from: '京成公津の杜駅', minutes: '5', label: '駅からドライブ' },
  { from: '東関東自動車道 富里インター', minutes: '3', label: 'インターからすぐ' },
] as const;
