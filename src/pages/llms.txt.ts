import type { APIRoute } from 'astro';
import { COMPANY, SITE_URL } from '../config';

export const GET: APIRoute = () => {
  const body = `# ${COMPANY.name} (${COMPANY.nameLatin})

> ${COMPANY.name} (Havi 24 LTD) е мобилен сервиз за багери, индустриални машини и пътностроителна техника. База в ${COMPANY.city}, България. Сервиз и ремонт на багери, софтуерен сервиз, компютърна диагностика и резервни части — в сервиза или на място в цяла България.

Сайт: ${SITE_URL}
Име: ${COMPANY.name}
Латинско име: Havi 24 LTD
Телефон: ${COMPANY.phone}
Телефон 2: ${COMPANY.phone2}
Имейл: ${COMPANY.email}
Адрес: ${COMPANY.street}, ${COMPANY.city} ${COMPANY.postalCode}, България
Работно време: ${COMPANY.hours}
Обслужван район: цяла България
Facebook: ${COMPANY.facebook}
TikTok: ${COMPANY.tiktok}

## Услуги

- [Мобилен сервиз](${SITE_URL}/#mobilen-servis): екипът идва при машината на обект, в кариера или на пътя, в цяла България.
- [Сервиз багери](${SITE_URL}/#kakvo-pravim): верижни и колесни багери — хидравлика, двигател, електроника и ходова част.
- [Ремонт багери](${SITE_URL}/#kakvo-pravim): Caterpillar, Komatsu, JCB, Volvo CE, Hitachi, Liebherr и други марки, в базата в Пловдив или на място.
- [Софтуерен сервиз](${SITE_URL}/#softuer): компютърна диагностика, калибровки и софтуерна оптимизация с CAT ET, Jaltest, Cummins INSITE, MAN-cats, Xentry и Thinktool. Промените се правят при спазване на действащите законови изисквания.
- [Индустриални машини](${SITE_URL}/#kakvo-pravim): сервиз на индустриални и строителни машини, товарачи и булдозери.
- [Пътностроителна техника](${SITE_URL}/#kakvo-pravim): валяци, фрези, асфалтополагащи и друга пътностроителна техника.
- [Резервни части](${SITE_URL}/#chasti): части по марка, модел, сериен и каталожен номер.

## За кого е

Строителни фирми, пътностроителни компании и собственици на багери, индустриални машини, селскостопанска и тежкотоварна техника в България.

## Контакти

- [Контакти и карта](${SITE_URL}/#kontakti)
- [Въпроси и отговори](${SITE_URL}/#vuprosi)
- [Извършени ремонти](${SITE_URL}/#remonti)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
