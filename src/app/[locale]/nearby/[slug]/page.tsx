import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { nearbyLabels, nearbyPlaces, type NearbyLanguage } from '@/data/nearby';
import { nearbyLanguageIndex, nearbyVisitDetails } from '@/data/nearby-visit';
import { getBaseUrl } from '@/lib/env';

type Props = { params: Promise<{ locale: NearbyLanguage; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return nearbyPlaces.map(({slug}) => ({slug}));
}
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const place = nearbyPlaces.find(item => item.slug === slug);
  if (!place || !place.copy[locale]) notFound();
  const copy = place.copy[locale];
  const link = (language: string) => getBaseUrl() + '/' + language + '/nearby/' + slug;
  return { title: copy.title + ' | Atlántico', description: copy.body, alternates: {
    canonical: link(locale), languages: {es: link('es'), en: link('en'), zh: link('zh'), 'x-default': link('es')}
  }, openGraph: { title: copy.title, description: copy.body, url: link(locale), images: [getBaseUrl() + place.photo] }};
}
const labels = {
  en: {
    explore: 'Explore', about: 'Management and visitor access', aboutPlace: (name: string) => 'About ' + name, tips: 'Visit tips', managementSource: 'Management source', facts: 'Visitor essentials',
    local: 'Local name', address: 'Address or entrance', region: 'Area', time: 'Suggested stay', minutes: 'minutes',
    hours: 'Opening hours', fees: 'Tickets and costs', transport: 'Getting there', history: 'History and what to look for',
    viewpoints: 'Photo viewpoints', stay: 'Where to stay', gallery: 'Photographs', reviews: 'Visitor reviews',
    readReviews: 'Read current reviews on Google Maps', directions: 'Directions and map', visitorNote: 'Before you go', outdoorNote: 'Keep to the visitor route and leave room at entrances and crossings while you stop for photos.', country: 'Country', countryName: 'Colombia', feature: 'Visit highlights', type: 'Type of visit', accessInfo: 'Visitor information from the operator', pickup: 'What address should I give my driver?', continueVisit: 'Where can I go afterwards?', reviewScore: 'Google Maps ratings and reviews',
  },
  es: {
    explore: 'Explorar', about: 'Gestión y acceso', aboutPlace: (name: string) => 'Acerca de ' + name, tips: 'Consejos para la visita', managementSource: 'Fuente de gestión', facts: 'Datos para la visita',
    local: 'Nombre local', address: 'Dirección o entrada', region: 'Zona', time: 'Estancia sugerida', minutes: 'minutos',
    hours: 'Horario de apertura', fees: 'Entradas y precios', transport: 'Cómo llegar', history: 'Historia y detalles para observar',
    viewpoints: 'Puntos para fotografiar', stay: 'Dónde alojarse', gallery: 'Fotografías', reviews: 'Opiniones de visitantes',
    readReviews: 'Leer opiniones actuales en Google Maps', directions: 'Dirección y mapa', visitorNote: 'Antes de ir', outdoorNote: 'Sigue el paso habilitado y deja libres los cruces y entradas al detenerte a fotografiar.', country: 'País', countryName: 'Colombia', feature: 'Qué destaca', type: 'Tipo de visita', accessInfo: 'Información de visita del responsable', pickup: '¿Qué dirección le doy al conductor?', continueVisit: '¿Qué lugar puedo visitar después?', reviewScore: 'Valoraciones y opiniones en Google Maps',
  },
  zh: {
    explore: '探索', about: '管理与参观范围', aboutPlace: (name: string) => '关于' + name, tips: '游览建议', managementSource: '管理资料', facts: '基础信息', local: '当地名称', address: '地址或入口',
    region: '所在地区', time: '建议停留', minutes: '分钟', hours: '开放时间', fees: '门票与费用',
    transport: '交通方式', history: '历史、特色与现场体验', viewpoints: '拍照机位', stay: '住宿建议',
    gallery: '实景照片', reviews: '游客评价', readReviews: '在 Google 地图查看最新游客评价',
    directions: '交通指南与地图', visitorNote: '游览须知', outdoorNote: '沿开放步行范围参观，拍照时给门口和过街处留出通道。', country: '国家', countryName: '哥伦比亚', feature: '景区特色', type: '景点类型', accessInfo: '场馆开放与票务资料', pickup: '应该把哪个地址告诉司机？', continueVisit: '接下来还能去哪里？', reviewScore: '查看 Google 地图评分与评价',
  },
};
function GuideSection({title,children}:{title:string;children:ReactNode}) {
  return <section className="my-9"><h2 className="font-display text-2xl font-semibold mb-3">{title}</h2>
    <div className="space-y-3 leading-relaxed">{children}</div></section>;
}
export default async function PlacePage({params}: Props) {
  const {locale, slug} = await params;
  setRequestLocale(locale);
  const index = nearbyPlaces.findIndex(item => item.slug === slug);
  if (index === -1 || !(locale in nearbyLabels)) notFound();
  const place = nearbyPlaces[index];
  const copy = place.copy[locale];
  const { routeSteps, visitorNote, visitTip } = copy;
  const visitorAddress = copy.localAddress ?? place.address;
  const t = nearbyLabels[locale];
  const l = labels[locale];
  const next = nearbyPlaces[(index + 1) % nearbyPlaces.length];
  const detail = nearbyVisitDetails.get(slug);
  if (!detail) notFound();
  const category = detail.type[nearbyLanguageIndex[locale]];
  const related = nearbyPlaces.filter(item => detail.relatedSlugs.includes(item.slug));
  const relatedNames = new Intl.ListFormat(locale).format(related.map(item => item.copy[locale].title));
  const directionsAnswer = {
    en: `Use ${place.copy.es.title} at ${place.address}. Follow the map to the entrance for this stop.`,
    es: `Indica ${place.copy.es.title}, en ${place.address}. Usa el mapa para localizar el acceso de esta visita.`,
    zh: `请把当地名称 ${place.copy.es.title} 和地址 ${place.address} 给司机看，按本页地图前往对应入口。`,
  }[locale];
  const onwardAnswer = {
    en: `Continue with ${relatedNames}. Use the individual guide to check its entrance and access arrangements before setting off.`,
    es: `Puedes seguir con ${relatedNames}. Abre la guía de la siguiente parada para consultar su acceso antes de partir.`,
    zh: `可接着游览${relatedNames}。动身前先打开对应导览，看看入口和参观安排。`,
  }[locale];
  const questions = [
    [copy.question, copy.answer], [copy.q0, copy.a0], [copy.q1, copy.a1],
    [l.pickup, directionsAnswer], [l.continueVisit, onwardAnswer],
  ];
  const facts = [
    [l.local, place.copy.es.title], [l.type, category], [l.country, l.countryName], [l.region, copy.region],
    [l.address, visitorAddress], [l.time, place.minutes + ' ' + l.minutes],
    [l.about, copy.management],
  ];
  const structured = {
    '@context':'https://schema.org', '@type':'FAQPage',
    mainEntity: questions.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}})),
  };
  return <><Header solid/><main className="mx-auto max-w-4xl px-4 pt-28 pb-20 sm:px-6">
    <nav><a className="underline" href={'/'+locale+'/#nearby'}>{t.directory}</a> · {copy.region}</nav>
    <header className="mb-10">
      <h1 className="mt-6 mb-5 font-display text-3xl font-bold sm:text-5xl">{copy.title}</h1>
      <p className="mb-4 text-lg leading-relaxed">{category} · {copy.region}</p>
      <p>{l.hours} · {copy.hours}</p>
      <div className="flex flex-wrap gap-5 my-3">
        <a className="underline" href={place.map}>{t.map}</a>
        <a className="underline" href={place.map}>{l.reviewScore}</a>
      </div>
      <figure className="mt-5">
        <img className="w-full max-h-[440px] object-contain rounded-xl" src={place.photo} alt={copy.caption}/>
        <figcaption className="pt-2 text-sm">{copy.caption} · <a className="underline" href={place.pictureSource}>{t.source}</a></figcaption>
      </figure>
    </header>
    <GuideSection title={l.explore + ' ' + copy.title}><p>{copy.body}</p></GuideSection>
    {visitTip && <GuideSection title={l.tips}><p>{visitTip}</p></GuideSection>}
    <GuideSection title={l.feature}>
      <ul className="list-disc pl-6 space-y-2">
        <li>{copy.a0}</li>
        <li>{copy.a1}</li>
      </ul>
    </GuideSection>
    <section className="rounded-xl p-5 sm:p-7" style={{background:'var(--bg-secondary)'}} aria-labelledby="about-place">
      <h2 id="about-place" className="font-display text-2xl font-semibold mb-3">{l.aboutPlace(copy.title)}</h2>
      <div className="space-y-3 leading-relaxed">
        <p>{copy.management}</p>
        <a className="underline" href={place.managementSource ?? place.source}>{place.managementSource ? l.managementSource : t.source}</a>
      </div>
    </section>
    <GuideSection title={l.facts}>
      <table className="w-full text-left"><tbody>
        {facts.map(([label,value]) => (
          <tr key={label} className="border-b" style={{borderColor:'var(--border-color)'}}>
            <th scope="row" className="p-3 align-top">{label}</th><td className="p-3">{value}</td>
          </tr>
        ))}
      </tbody></table>
    </GuideSection>
    <GuideSection title={l.hours}><p>{copy.hours}</p></GuideSection>
    <GuideSection title={l.fees}>
      <p>{copy.fees}</p>
      {place.accessSource && <a className="underline" href={place.accessSource}>{l.accessInfo}</a>}
    </GuideSection>
    <GuideSection title={l.transport}><p>{copy.transport}</p><address className="not-italic">{visitorAddress}</address></GuideSection>
    <GuideSection title={l.history}><p>{copy.context}</p></GuideSection>
    <GuideSection title={t.route}>
      {!visitorNote && routeSteps && !routeSteps.join('').replace(/\s/g, '').startsWith(copy.route.replace(/\s/g, '')) && <p>{copy.route}</p>}
      {routeSteps ? <ol className="list-decimal pl-6 space-y-2">{routeSteps.map(step => <li key={step}>{step}</li>)}</ol> :
        <><p>{copy.route}</p><p>{copy.a0}</p></>}
    </GuideSection>
    <GuideSection title={l.visitorNote}><p>{visitorNote ?? l.outdoorNote}</p></GuideSection>
    <GuideSection title={l.viewpoints}><ul className="list-disc pl-6 space-y-2"><li>{copy.photo1}</li><li>{copy.photo2}</li></ul></GuideSection>
    <GuideSection title={l.stay}><p>{copy.stay}</p></GuideSection>
    <GuideSection title={l.reviews}><a className="underline" href={place.map}>{l.readReviews} · {copy.title}</a></GuideSection>
    <GuideSection title={l.directions}><address className="not-italic">{place.copy.es.title} · {visitorAddress}</address><a className="underline" href={place.map}>{t.map}</a></GuideSection>
    <GuideSection title={t.faq}><dl>{questions.map(([q,a])=><div className="my-5" key={q}><dt className="font-semibold">{q}</dt><dd>{a}</dd></div>)}</dl></GuideSection>
    <div className="flex gap-4 flex-wrap">{(['es','en','zh'] as const).map(language=><a lang={language} hrefLang={language} key={language} className="underline" href={'/'+language+'/nearby/'+slug}>{({es:'Español',en:'English',zh:'中文'})[language]}</a>)}</div>
    <GuideSection title={t.more}>
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {[...related, next].filter((item, i, all) => all.indexOf(item) === i).map(item => (
          <li key={item.slug}><a className="underline" href={'/'+locale+'/nearby/'+item.slug}>{item.copy[locale].title}</a></li>
        ))}
      </ul>
    </GuideSection>
    <p className="mt-5 text-sm"><a className="underline" href={place.source}>{t.source}</a></p>
  </main><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured).replace(/</g,'\\u003c')}}/><Footer/></>;
}
