import { CONTACT } from '@/data/content';

// Search engines are always pointed at the office's own domain, even when the
// site is also published somewhere else (for example on GitHub Pages).
export const SITE_URL = 'https://ahaveri.com';
export const SITE_NAME = 'مكتب عبد الرؤوف حسان';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** "/about/" -> the address to put in a link on this copy of the site. */
export const href = (path: string) => BASE + path;

/** Browser address -> "/about/". */
export const toPath = (pathname: string) => {
  const path = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  return `/${path}/`.replace(/index\.html\/$/, '').replace(/\/+/g, '/');
};

export interface Route {
  path: string;
  title: string;
  description: string;
  /** Names of the pages above this one, for the breadcrumb Google shows. */
  trail: { name: string; path: string }[];
}

const home = { name: 'الرئيسية', path: '/' };

export const ROUTES: Route[] = [
  {
    path: '/',
    title: 'مكتب عبد الرؤوف حسان | محاسبون قانونيون وتدقيق حسابات في اليمن',
    description:
      'مكتب محاسبة وتدقيق حسابات في صنعاء منذ عام 1996. تدقيق خارجي وداخلي، زكاة وضرائب، حوكمة، ودراسات جدوى للشركات والمنظمات في اليمن.',
    trail: [],
  },
  {
    path: '/about/',
    title: 'من نحن | مكتب عبد الرؤوف حسان للمحاسبة والتدقيق',
    description:
      'تأسس مكتب عبد الرؤوف حسان لتدقيق الحسابات في صنعاء عام 1996. تعرّف على رسالتنا ورؤيتنا وقيمنا المهنية ومنهجية عملنا.',
    trail: [home, { name: 'من نحن', path: '/about/' }],
  },
  {
    path: '/services/',
    title: 'خدمات التدقيق والمحاسبة والضرائب في اليمن | مكتب عبد الرؤوف حسان',
    description:
      'التدقيق الخارجي والداخلي، الزكاة والضرائب، مسك الدفاتر، الحوكمة، والاستشارات المالية ودراسات الجدوى من مكتب محاسبة قانوني في صنعاء.',
    trail: [home, { name: 'خدماتنا', path: '/services/' }],
  },
  {
    path: '/contact/',
    title: 'اتصل بنا | مكتب عبد الرؤوف حسان، شارع الزبيري، صنعاء',
    description: `تواصل مع مكتب عبد الرؤوف حسان للمحاسبة والتدقيق في صنعاء، شارع الزبيري، عمارة إسحاق. واتساب وهاتف وبريد إلكتروني: ${CONTACT.email}`,
    trail: [home, { name: 'اتصل بنا', path: '/contact/' }],
  },
];

export const NOT_FOUND: Route = {
  path: '/404/',
  title: 'الصفحة غير موجودة | مكتب عبد الرؤوف حسان',
  description: 'الصفحة التي تبحث عنها غير موجودة.',
  trail: [],
};

export const findRoute = (path: string) => ROUTES.find((route) => route.path === path) ?? NOT_FOUND;
