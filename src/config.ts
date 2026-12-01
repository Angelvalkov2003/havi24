// Каноничен адрес за canonical, sitemap, OG и JSON-LD.
// Докато няма собствен домейн, това е адресът във Vercel.
// След като купите домейн, сменете го тук и добавете новата собственост в Google Search Console.
export const SITE_URL = 'https://havi24.vercel.app';

// Стойността от HTML тага в Google Search Console (само кодът, без meta). Празно = тагът не се печата.
export const GOOGLE_SITE_VERIFICATION = 'M2Qwv770sBMEQJ6mdNg_88e2KtIS3Q_t-9laCopGZcQ';

export const COMPANY = {
  name: 'ХАВИ 24 ООД',
  short: 'ХАВИ 24',
  phone: '+359 89 913 0633',
  phoneHref: 'tel:+359899130633',
  phone2: '+359 89 503 3777',
  phone2Href: 'tel:+359895033777',
  tiktok: 'https://www.tiktok.com/@havi24ltd',
  nameLatin: 'HAVI 24 LTD',
  hours: 'Понеделник – петък, 08:00 – 18:00',
  viber: 'viber://chat?number=%2B359899130633',
  email: 'havi24ltd@gmail.com',
  facebook: 'https://www.facebook.com/profile.php?id=61596785396367',
  street: 'ул. „Васил Левски“ 242',
  city: 'Пловдив',
  postalCode: '4000',
  lat: 42.18659,
  lng: 24.73845,
};

export const NAV = [
  { href: '/#za-nas', label: 'За нас' },
  { href: '/#uslugi', label: 'Услуги' },
  { href: '/#diagnostika', label: 'Диагностика' },
  { href: '/#softuer', label: 'Софтуер' },
  { href: '/#chasti', label: 'Части' },
  { href: '/#remonti', label: 'Ремонти' },
  { href: '/#kontakti', label: 'Контакти' },
];
