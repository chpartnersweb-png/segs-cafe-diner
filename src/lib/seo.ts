import { site } from '../data/site';

export const seo = {
  title: `${site.name}（セグズ）｜成田市のハンバーガー`,
  description: `千葉県成田市並木町のハンバーガー店、${site.name}（セグズ）。ビーフ100%の粗挽きパティと、たっぷりのフレンチフライを楽しめるカフェ＆ダイナー。テイクアウト、テラス席、7名様用個室あり。手ぶらBBQ・貸切のご相談も。月曜定休。`,
  imagePath: '/ogp.jpg',
  imageWidth: 1200,
  imageHeight: 630,
  imageAlt: 'Segs Cafe&Dinerのロゴとセグズバーガー',
} as const;

interface StructuredDataImages {
  logoUrl: string;
  restaurantImages: string[];
}

export function createStructuredData(canonical: URL, images: StructuredDataImages) {
  const root = new URL('/', canonical).href;
  const restaurantId = `${root}#restaurant`;
  const websiteId = `${root}#website`;
  const pageId = new URL('#webpage', canonical).href;
  const primaryImageId = `${root}#primaryimage`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Restaurant',
        '@id': restaurantId,
        name: site.name,
        alternateName: [site.japaneseName, 'セグズカフェアンドダイナー'],
        url: root,
        description: seo.description,
        telephone: site.telephone.replace(/^0/, '+81-'),
        image: images.restaurantImages,
        logo: { '@type': 'ImageObject', url: images.logoUrl, contentUrl: images.logoUrl },
        servesCuisine: ['ハンバーガー', 'アメリカ料理'],
        paymentAccepted: '現金',
        currenciesAccepted: 'JPY',
        address: {
          '@type': 'PostalAddress',
          postalCode: site.postalCode,
          addressRegion: '千葉県',
          addressLocality: '成田市',
          streetAddress: '並木町143-24',
          addressCountry: 'JP',
        },
        openingHoursSpecification: site.hours.map(({ time }) => {
          const [opens, closes] = time.split('–');
          return {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens,
            closes,
          };
        }),
        hasMap: site.map,
        menu: site.foodMenu,
        hasMenu: [site.foodMenu, site.drinkMenu],
        sameAs: [site.instagram, site.existingWebsite],
        mainEntityOfPage: { '@id': pageId },
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: root,
        name: site.name,
        alternateName: site.japaneseName,
        inLanguage: 'ja-JP',
        publisher: { '@id': restaurantId },
      },
      {
        '@type': 'WebPage',
        '@id': pageId,
        url: canonical.href,
        name: seo.title,
        description: seo.description,
        inLanguage: 'ja-JP',
        isPartOf: { '@id': websiteId },
        about: { '@id': restaurantId },
        mainEntity: { '@id': restaurantId },
        primaryImageOfPage: { '@id': primaryImageId },
      },
      {
        '@type': 'ImageObject',
        '@id': primaryImageId,
        url: new URL(seo.imagePath, root).href,
        contentUrl: new URL(seo.imagePath, root).href,
        width: seo.imageWidth,
        height: seo.imageHeight,
        caption: seo.imageAlt,
      },
    ],
  };
}
