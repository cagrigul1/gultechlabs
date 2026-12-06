export type ProductCategory = 'game' | 'saas' | 'agritech' | 'ai';

export type ProductStatus = 'appstore_ready' | 'active_beta';

export interface ProductLink {
  labelTr: string;
  labelEn: string;
  url: string;
  primary?: boolean;
}

export interface ProductItem {
  id: string;
  name: string;
  version: string;
  category: ProductCategory;
  status: ProductStatus;
  statusLabelTr: string;
  statusLabelEn: string;
  platforms: string[];
  icon: string;
  accentColor: string;
  taglineTr: string;
  taglineEn: string;
  shortDescTr: string;
  shortDescEn: string;
  fullDescTr: string;
  fullDescEn: string;
  highlightsTr: string[];
  highlightsEn: string[];
  screenshots?: { src: string; captionTr: string; captionEn: string }[];
  links?: ProductLink[];
}

export const NGFISHING_APPSTORE_URL =
  'https://apps.apple.com/tr/app/ngfishing/id6838911083?l=tr';

/**
 * GULTECHLABS UYGULAMA VİTRİNİ
 * Yeni bir iOS oyunu, SaaS ürünü veya yazılım eklemek için
 * bu diziye yeni bir obje eklemeniz yeterlidir.
 */
export const PRODUCTS: ProductItem[] = [
  {
    id: 'ngfishing',
    name: 'NGFishing',
    version: 'v4.1',
    category: 'game',
    status: 'appstore_ready',
    statusLabelTr: "App Store'da Yayında",
    statusLabelEn: 'Live on App Store',
    platforms: ['iOS', 'iPhone & iPad', 'Çevrimdışı'],
    icon: '/assets/ngfishing/icon.png',
    accentColor: '#38BDF8',
    taglineTr: 'Buzul Balıkçı Kalesi Oyunu',
    taglineEn: 'Arctic Fishing Fortress Tycoon',
    shortDescTr:
      'Karlı bir iskelede tek başına zıpkınla başlayıp kendi balıkçı kaleni kurduğun, reklamsız ve akıcı bir iOS oyunu.',
    shortDescEn:
      'Start solo on a snowy pier with a harpoon and grow your own arctic fishing fortress — ad-free and built for smooth iOS play.',
    fullDescTr:
      'NGFishing, tek elle rahatça oynanan, %100 çevrimdışı ve reklamsız bir buzul balıkçılık oyunu. Başlangıçta balığını kendin avlayıp kesiyor, kazandıkça kasabını, okçu ordunu, trol tekneni ve taş savunma surlarını kurarak küçük bir iskeleden koca bir kaleye uzanıyorsun.',
    fullDescEn:
      'NGFishing is a 100% offline, ad-free arctic fishing tycoon crafted for one-handed iOS play. Catch and fillet fish yourself at first, then expand with butchers, pier archers, trawler boats, and fortified stone walls.',
    highlightsTr: [
      'Manuel avlanmadan 8 kademeli okçu ordusu ve Usta Kasap’a uzanan keyifli ilerleme',
      '5 buzul bölgesi, 12 balık türü ve kalıcı bonus veren Balık Ansiklopedisi',
      'Hırsız baskınlarına karşı taş surlar ve duvar okçuları ile kale savunması',
      'Trol teknesi ve 10 seviyeye kadar büyüyen canlı pazar meydanı',
      '%100 çevrimdışı, reklamsız ve veri toplamayan sade yapı',
    ],
    highlightsEn: [
      'Rewarding solo-to-fortress progression with Master Butchers and 8-tier archers',
      '5 arctic zones, 12 fish species, and a Fishpedia granting permanent bonuses',
      'Defend your catch from bandit raids with stone walls and guard archers',
      'Sailing trawler boat and a bustling market crowd growing across 10 tiers',
      '100% offline, zero ads, and zero personal data tracking',
    ],
    screenshots: [
      {
        src: '/assets/ngfishing/01_boss_fishing.png',
        captionTr: 'Buzul Kıyısı & Boss Balık Avı',
        captionEn: 'Glacial Pier & Boss Fishing',
      },
      {
        src: '/assets/ngfishing/02_expand_market.png',
        captionTr: 'Büyüyen Pazar & Tezgah Geliştirme',
        captionEn: 'Expanding Market & Stall Upgrades',
      },
      {
        src: '/assets/ngfishing/03_arctic_frenzy.png',
        captionTr: '2x Buzul Çılgınlığı & Trol Teknesi',
        captionEn: '2x Arctic Frenzy & Trawler Boat',
      },
      {
        src: '/assets/ngfishing/04_fishing_castle.png',
        captionTr: 'Dev Balıkçı Kalesi & Savunma Surları',
        captionEn: 'Grand Fishing Fortress & Walls',
      },
    ],
    links: [
      {
        labelTr: "App Store'dan İndir",
        labelEn: 'Download on App Store',
        url: NGFISHING_APPSTORE_URL,
        primary: true,
      },
      {
        labelTr: 'Destek',
        labelEn: 'Support',
        url: 'https://cagrigul1.github.io/ngfishing-legal/',
      },
      {
        labelTr: 'Gizlilik',
        labelEn: 'Privacy',
        url: 'https://cagrigul1.github.io/ngfishing-legal/privacy.html',
      },
    ],
  },
  {
    id: 'isradar',
    name: 'İŞRADAR',
    version: 'Beta',
    category: 'saas',
    status: 'active_beta',
    statusLabelTr: 'Geliştiriliyor · Beta',
    statusLabelEn: 'In Progress · Beta',
    platforms: ['iOS', 'Android', 'Web', 'AI'],
    icon: '/assets/isradar-icon.svg',
    accentColor: '#2563EB',
    taglineTr: 'Bütün işler, tek radar.',
    taglineEn: 'All jobs, one radar.',
    shortDescTr:
      'Kamu ve özel sektördeki gerçek iş ilanlarını tek yerde toplayan, sana ne kadar uyduğunu anlaşılır biçimde anlatan akıllı iş radarı.',
    shortDescEn:
      'Brings real public and private job openings into one calm place, with transparent AI matching that explains why a role fits you.',
    fullDescTr:
      'İŞRADAR, iş ararken onlarca site arasında kaybolma derdini bitirmek için doğdu. Kamu kurumları, şirket kariyer sayfaları ve izinli kaynaklardaki gerçek ilanları tek standartta toplar; yapay zekâ destekli açıklanabilir uygunluk analizi ve yaklaşan başvuru hatırlatmalarıyla doğru fırsatı yakalamanı kolaylaştırır.',
    fullDescEn:
      'İŞRADAR was born to end the exhaustion of chasing listings across dozens of portals. It brings verified public institutions and company career pages into one clean feed with explainable AI fit analysis, deadline reminders, and full KVKK privacy care.',
    highlightsTr: [
      'Kamu kurumları ve şirket kariyer sayfalarından yalnızca gerçek, doğrulanmış ilanlar',
      'Neden uygun olduğunu şeffaf biçimde gösteren açıklanabilir yapay zekâ analizi',
      'Kriterlerine uyan yeni ilanlar ve son başvuru tarihleri için akıllı bildirimler',
      'Her ilanda doğrudan resmi kaynak ve orijinal başvuru bağlantısı',
      'KVKK ilkelerine saygılı, kullanıcı kontrollü veri güvenliği',
    ],
    highlightsEn: [
      'Verified real job listings from public institutions and official company portals',
      'Explainable AI match analysis showing clear reasons behind every fit score',
      'Smart alerts for fresh matching roles and approaching application deadlines',
      'Direct attribution and original official application links on every listing',
      'Privacy-first KVKK-compliant design with full user control',
    ],
  },
];
