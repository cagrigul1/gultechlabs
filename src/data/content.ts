export type Lang = 'tr' | 'en';

export type IdeaCategoryId = 'saas' | 'game' | 'software' | 'agritech' | 'ai' | 'other';

export interface IdeaCategoryOption {
  id: IdeaCategoryId;
  labelTr: string;
  labelEn: string;
  hintTr: string;
  hintEn: string;
  placeholderTr: string;
  placeholderEn: string;
}

export const CONTACT_EMAIL = 'gultechlabs@gmail.com';
export const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

export const IDEA_CATEGORIES: IdeaCategoryOption[] = [
  {
    id: 'saas',
    labelTr: 'SaaS',
    labelEn: 'SaaS',
    hintTr: 'Günlük hayatında ya da işinde "keşke bunu kolaylaştıran sade bir araç olsa" dediğin ne var?',
    hintEn: 'What part of your daily work makes you wish there were a simpler tool for it?',
    placeholderTr: 'Aklındaki problemi veya ürün fikrini kendi kelimelerinle anlat...',
    placeholderEn: 'Describe the everyday friction or tool you wish existed...',
  },
  {
    id: 'game',
    labelTr: 'Oyun',
    labelEn: 'Game',
    hintTr: 'Telefonu eline aldığında seni içine çeken, keyifle vakit geçireceğin nasıl bir oyun hayal ediyorsun?',
    hintEn: 'What kind of game would genuinely make you smile whenever you pick up your phone?',
    placeholderTr: 'Aklındaki oyun fikrini, temasını veya mekaniğini paylaş...',
    placeholderEn: 'Share the theme, vibe, or gameplay loop on your mind...',
  },
  {
    id: 'agritech',
    labelTr: 'Dijital Tarım',
    labelEn: 'Digital AgriTech',
    hintTr: 'Tarlada, serada ya da üretimde çiftçinin yükünü hafifletecek hangi dokunuş fark yaratır?',
    hintEn: 'What practical touch in the field or greenhouse would truly help growers?',
    placeholderTr: 'Sahada gördüğün bir ihtiyacı veya tarım teknolojisi fikrini yaz...',
    placeholderEn: 'Tell us about a real field challenge or smart farming idea...',
  },
  {
    id: 'ai',
    labelTr: 'Yapay Zekâ',
    labelEn: 'AI',
    hintTr: 'Gösterişli değil ama gerçekten işine yarayacak, sana zaman kazandıracak nasıl bir asistan istersin?',
    hintEn: 'What quiet, genuinely helpful AI assistant would save you real time?',
    placeholderTr: 'Hayatını kolaylaştıracak yapay zekâ fikrini anlat...',
    placeholderEn: 'Describe a practical AI idea that would actually help...',
  },
  {
    id: 'software',
    labelTr: 'Yazılım',
    labelEn: 'Software',
    hintTr: 'Çözülmesini istediğin bir teknik dert, otomasyon ya da yazılım ihtiyacı mı var?',
    hintEn: 'Got a workflow headache, automation wish, or software idea in mind?',
    placeholderTr: 'Fikrini ya da ihtiyacını kısaca paylaş...',
    placeholderEn: 'Briefly share the idea or problem worth solving...',
  },
  {
    id: 'other',
    labelTr: 'Diğer',
    labelEn: 'Other',
    hintTr: 'NGFishing, İŞRADAR ya da bambaşka bir konuda içinden geçen her düşünce bizim için kıymetli.',
    hintEn: 'Thoughts on NGFishing, İŞRADAR, or a completely unexpected spark — we’d love to hear it.',
    placeholderTr: 'İçinden geçenleri, önerini veya selamını buraya bırakabilirsin...',
    placeholderEn: 'Leave your thought, suggestion, or note here...',
  },
];

export const FOCUS_AREAS = [
  {
    id: 'saas',
    iconColor: 'text-sky-500 dark:text-sky-400',
    titleTr: 'SaaS Uygulamaları',
    titleEn: 'SaaS Applications',
    descTr:
      'İnsanların işini sessizce kolaylaştıran, gereksiz karmaşıklıktan arındırılmış web ve bulut ürünleri geliştiriyoruz.',
    descEn:
      'Calm, focused web and cloud tools that quietly remove friction from everyday work.',
  },
  {
    id: 'games',
    iconColor: 'text-blue-500 dark:text-blue-400',
    titleTr: 'Oyunlar',
    titleEn: 'Games',
    descTr:
      'Kısa molalarda bile keyif veren, oyuncusuna saygı duyan, reklama boğmayan özgün mobil oyunlar üretiyoruz.',
    descEn:
      'Playful, original mobile games that respect the player’s time — smooth, tactile, and ad-free.',
  },
  {
    id: 'agritech',
    iconColor: 'text-emerald-500 dark:text-emerald-400',
    titleTr: 'Dijital Tarım Teknolojileri',
    titleEn: 'Digital AgriTech',
    descTr:
      'Toprağı ve üreticiyi merkeze alan; sulamadan saha takibine kadar tarımı veriyle daha sürdürülebilir kılan çözümler hayal edip araştırıyoruz.',
    descEn:
      'Exploring grounded, data-informed tools that stand beside growers and make farming more resilient.',
  },
  {
    id: 'ai',
    iconColor: 'text-violet-500 dark:text-violet-400',
    titleTr: 'Yapay Zekâ',
    titleEn: 'Artificial Intelligence',
    descTr:
      'Sırf moda olduğu için değil; gerçekten karar almayı kolaylaştıran, anlaşılır ve insana alan açan akıllı sistemler kuruyoruz.',
    descEn:
      'Practical, explainable intelligence built to save human energy rather than add noise.',
  },
  {
    id: 'software',
    iconColor: 'text-amber-500 dark:text-amber-400',
    titleTr: 'Yazılım Çözümleri',
    titleEn: 'Software Solutions',
    descTr:
      'İyi düşünülmüş, hızlı çalışan ve uzun süre ayakta kalan modern web ve mobil yazılımlar inşa ediyoruz.',
    descEn:
      'Thoughtfully engineered web and mobile software designed to stay fast, reliable, and clean.',
  },
];

export const VISION_STEPS = [
  {
    phaseTr: 'Bugün',
    phaseEn: 'Today',
    titleTr: 'İlk ürünlerimizle yoldayız',
    titleEn: 'Shipping our first creations',
    descTr:
      'NGFishing ile mobil oyun dünyasına, İŞRADAR ile akıllı kariyer teknolojilerine ilk somut adımlarımızı attık. Her gün dinleyerek ve geliştirerek ilerliyoruz.',
    descEn:
      'We’ve taken our first real steps with NGFishing in mobile gaming and İŞRADAR in career tech — listening, learning, and refining every day.',
    active: true,
  },
  {
    phaseTr: 'Yarın',
    phaseEn: 'Next',
    titleTr: 'Dijital tarım ve yeni ürünler',
    titleEn: 'AgriTech & new ideas taking shape',
    descTr:
      'Dijital tarım teknolojilerinde üreticiye doğrudan dokunan ilk projemizi hayata geçirmek, yapay zekâ destekli yeni sade araçlar çıkarmak istiyoruz.',
    descEn:
      'Bringing our first digital agriculture project to life alongside producers, while crafting new lightweight AI-powered tools.',
    active: false,
  },
  {
    phaseTr: 'Hayalimiz',
    phaseEn: 'Our Horizon',
    titleTr: 'İnsan odaklı, kalıcı bir laboratuvar',
    titleEn: 'A lasting, human-first studio',
    descTr:
      'Büyük laflar yerine işe yarayan ürünler üreten; fikirlerin özgürce filizlendiği, dünyaya değer katan bağımsız bir teknoloji mutfağı olmak.',
    descEn:
      'Growing into an independent craft lab known not for loud hype, but for genuinely useful products shaped by curiosity and real people.',
    active: false,
  },
];

export const COPY = {
  tr: {
    nav: {
      apps: 'Uygulamalar',
      focus: 'Neler Yapıyoruz',
      vision: 'Yolculuğumuz',
      ideaBox: 'Fikirlerinizi Paylaşın',
    },
    hero: {
      pill: 'Bağımsız Teknoloji Laboratuvarı',
      titleLine1: 'Merakla üretiyor,',
      titleLine2: 'hayata dokunan işler yapıyoruz.',
      subtitle:
        'GULTECHLABS; SaaS uygulamaları, oyunlar, yazılım çözümleri, dijital tarım teknolojileri ve yapay zekâ alanlarında sade ama iz bırakan ürünler geliştirmek için kuruldu.',
      primaryCta: 'Geliştirdiklerimize Bak',
      secondaryCta: 'Fikirlerinizi Paylaşın',
      dockLabel: 'VİTRİNDEKİLER',
      newIdeaSlot: 'Fikrin',
    },
    apps: {
      eyebrow: 'VİTRİN',
      title: 'Geliştirdiğimiz Uygulamalar',
      subtitle:
        'Şu ana kadar ortaya koyduğumuz ve büyütmeye devam ettiğimiz işler. Yakından görmek için herhangi bir ikona dokunabilirsin.',
      openDetails: 'İncele',
      suggestTitle: 'Sıradaki Fikir Senden',
      suggestSub: 'Fikirlerinizi paylaşın',
      suggestDesc:
        'Aklında keşke yapılsa dediğin bir oyun, uygulama ya da tarım fikri mi var? İstersen adını bile vermeden bizimle paylaşabilirsin.',
      suggestCta: 'Fikrini paylaş',
      modalHighlights: 'Öne Çıkanlar',
      modalScreenshots: 'Ekran Görüntüleri',
      modalFeedbackBtn: 'Bu ürünle ilgili fikrimi paylaş',
      modalClose: 'Kapat',
    },
    focus: {
      eyebrow: 'NELER YAPIYORUZ?',
      title: 'Beş alanda sade ve gerçekçi üretimler',
      subtitle:
        'Teknolojiyi insanları yormak için değil, hayatı biraz daha kolay ve keyifli kılmak için kullanıyoruz.',
    },
    vision: {
      eyebrow: 'YOLCULUĞUMUZ',
      title: 'Neredeyiz, nereye yürüyoruz?',
      subtitle:
        'Küçük ama tutkulu adımlarla başlıyor, gerçek ihtiyaçlardan beslenerek büyüyoruz.',
    },
    idea: {
      eyebrow: 'FİKİRLERİNİZİ PAYLAŞIN',
      title: 'Fikirlerinizi paylaşın.',
      subtitle:
        'Bazen tek bir cümle bambaşka bir ürünün başlangıcı olur. Aklına gelen bir fikri, yaşadığın bir zorluğu ya da "keşke şöyle bir şey olsa" dediğin bir hayali doğrudan bize yazabilirsin.',
      anonHint:
        'İstersen adını ve e-postanı tamamen gizleyip anonim olarak da bırakabilirsin — kapımız her zaman açık.',
      categoryLabel: 'Fikrin hangi dünyaya yakın?',
      anonTitle: 'E-postamı ve ismimi gizle (Anonim gönder)',
      anonDescOn:
        'Anonim mod açık — isim ve e-posta istenmez, mailde hiç görünmez.',
      anonDescOff:
        'İstersen e-postanı bırak, fikrini okuduktan sonra sana dönüş yapalım.',
      nameLabel: 'Adın (İsteğe bağlı)',
      namePlaceholder: 'Nasıl hitap edelim?',
      emailLabel: 'E-posta adresin',
      emailPlaceholder: 'ornek@mail.com',
      titleLabel: 'Fikrine kısa bir başlık',
      titlePlaceholder: 'Örn: Çiftçiler için sade bir don uyarısı uygulaması...',
      detailsLabel: 'Bize biraz anlat',
      submitBtn: 'Fikrimi Paylaş',
      submittingBtn: 'Gönderiliyor...',
      anonTag: 'Anonim',
      identifiedTag: 'İletişimli',
      successTitle: 'Fikrini paylaştığın için teşekkürler!',
      successDescAnon:
        'Fikrin tamamen anonim olarak gultechlabs@gmail.com adresine ulaştı. Paylaştığın her düşünce bizim için çok değerli.',
      successDescNamed:
        'Mesajın gultechlabs@gmail.com adresine ulaştı. Dikkatle okuyup en kısa sürede dönüş yapacağız.',
      sendAnother: 'Başka bir fikir daha paylaş',
      errorNote:
        'Ufak bir bağlantı aksaklığı oldu. Tekrar deneyebilir ya da doğrudan gultechlabs@gmail.com adresine yazabilirsin.',
      validationEmail: 'Anonim mod kapalıyken geçerli bir e-posta adresi girmeni rica ederiz.',
      validationBody: 'Lütfen kısa bir başlık ve birkaç cümlelik açıklama ekle.',
    },
    footer: {
      tagline:
        'SaaS, oyunlar, yazılım çözümleri, dijital tarım teknolojileri ve yapay zekâ.',
      copyEmail: 'Kopyala',
      copied: 'Kopyalandı',
      createdBy: 'created by Çağrı GÜL',
      rights: 'Tüm hakları saklıdır.',
    },
  },
  en: {
    nav: {
      apps: 'Apps',
      focus: 'What We Do',
      vision: 'Journey',
      ideaBox: 'Share Your Ideas',
    },
    hero: {
      pill: 'Independent Technology Studio',
      titleLine1: 'Built with curiosity,',
      titleLine2: 'crafted for real life.',
      subtitle:
        'GULTECHLABS is an independent lab creating calm, meaningful products across SaaS, mobile games, software solutions, digital agriculture, and AI.',
      primaryCta: 'See What We Built',
      secondaryCta: 'Share Your Ideas',
      dockLabel: 'ON SHOWCASE',
      newIdeaSlot: 'Your Idea',
    },
    apps: {
      eyebrow: 'SHOWCASE',
      title: 'Apps We Are Building',
      subtitle:
        'Products we’ve crafted and keep growing. Tap any app icon to take a closer look.',
      openDetails: 'Explore',
      suggestTitle: 'Next Story From You',
      suggestSub: 'Share your ideas',
      suggestDesc:
        'Have a game, app, or agri-tech spark you wish existed? Share it with us — even completely anonymously.',
      suggestCta: 'Share a thought',
      modalHighlights: 'Highlights',
      modalScreenshots: 'Screenshots',
      modalFeedbackBtn: 'Share an idea for this app',
      modalClose: 'Close',
    },
    focus: {
      eyebrow: 'WHAT WE DO',
      title: 'Five domains, one calm craft',
      subtitle:
        'We build technology to lighten everyday life, not overwhelm it.',
    },
    vision: {
      eyebrow: 'OUR JOURNEY',
      title: 'Where we are & where we’re walking',
      subtitle:
        'Starting with honest steps, shaped by real needs and curious conversations.',
    },
    idea: {
      eyebrow: 'SHARE YOUR IDEAS',
      title: 'Share your ideas with us.',
      subtitle:
        'Sometimes a single sentence becomes the seed of something wonderful. Tell us about an idea, a daily frustration, or something you simply wish existed.',
      anonHint:
        'Prefer to stay invisible? Hide your name and email anytime — we still read every word.',
      categoryLabel: 'Which world does your idea belong to?',
      anonTitle: 'Hide my email & name (Send anonymously)',
      anonDescOn:
        'Anonymous mode is on — your name and email are never asked or sent.',
      anonDescOff:
        'Leave your email if you’d like us to write back after reading your note.',
      nameLabel: 'Your name (Optional)',
      namePlaceholder: 'What should we call you?',
      emailLabel: 'Your email',
      emailPlaceholder: 'you@example.com',
      titleLabel: 'Give your idea a short title',
      titlePlaceholder: 'e.g., A simple frost-alert companion for local growers...',
      detailsLabel: 'Tell us a little more',
      submitBtn: 'Share My Idea',
      submittingBtn: 'Sending...',
      anonTag: 'Anonymous',
      identifiedTag: 'With Reply',
      successTitle: 'Thank you for sharing your idea!',
      successDescAnon:
        'Your note arrived completely anonymously at gultechlabs@gmail.com. Every spark means a lot to us.',
      successDescNamed:
        'Your message reached gultechlabs@gmail.com. We’ll read it carefully and get back to you soon.',
      sendAnother: 'Share another idea',
      errorNote:
        'A brief connection hiccup happened. Please try again or email gultechlabs@gmail.com directly.',
      validationEmail: 'Please enter a valid email address when anonymous mode is off.',
      validationBody: 'Please add a short title and a few words about your idea.',
    },
    footer: {
      tagline:
        'SaaS, games, software solutions, digital agriculture technologies & AI.',
      copyEmail: 'Copy',
      copied: 'Copied',
      createdBy: 'created by Çağrı GÜL',
      rights: 'All rights reserved.',
    },
  },
} as const;
