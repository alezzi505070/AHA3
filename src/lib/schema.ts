import { CONTACT, SERVICES } from '@/data/content';
import { SITE_NAME, SITE_URL, type Route } from '@/lib/routes';

const OFFICE_ID = `${SITE_URL}/#office`;

/** Facts about the office in the form search engines read (schema.org). */
export const schemaFor = (route: Route) => {
  const graph: object[] = [
    {
      '@type': 'AccountingService',
      '@id': OFFICE_ID,
      name: SITE_NAME,
      alternateName: 'AHA Office',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icon-512.png`,
      image: `${SITE_URL}/og.png`,
      foundingDate: '1996',
      telephone: CONTACT.phones.map((phone) => '+' + phone.replace(/\D/g, '').replace(/^00/, '')),
      email: CONTACT.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'شارع الزبيري، عمارة إسحاق',
        postOfficeBoxNumber: '2116',
        addressLocality: 'صنعاء',
        addressCountry: 'YE',
      },
      areaServed: { '@type': 'Country', name: 'اليمن' },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        opens: '08:00',
        closes: '14:00',
      },
    },
  ];

  if (route.path === '/services/') {
    for (const service of SERVICES) {
      graph.push({
        '@type': 'Service',
        name: service.title,
        description: service.preview,
        areaServed: { '@type': 'Country', name: 'اليمن' },
        provider: { '@id': OFFICE_ID },
      });
    }
  }

  if (route.trail.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: route.trail.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: SITE_URL + item.path,
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
};
