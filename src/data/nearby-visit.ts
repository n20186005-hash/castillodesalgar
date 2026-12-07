import type { NearbyLanguage } from './nearby';

const types = {
  coast: ['Playa caribeña', 'Caribbean beach', '加勒比海滩'],
  pier: ['Muelle histórico', 'Historic pier', '历史码头'],
  river: ['Paseo fluvial', 'Riverfront walk', '滨河步道'],
  wetland: ['Humedal y manglar', 'Wetland and mangroves', '湿地与红树林'],
  reserve: ['Reserva natural', 'Nature reserve', '自然保护区'],
  lookout: ['Mirador de ladera', 'Hillside viewpoint', '山坡观景点'],
  monument: ['Monumento al aire libre', 'Outdoor monument', '户外纪念建筑'],
  ride: ['Atracción con entrada', 'Ticketed ride', '购票游乐设施'],
  heritage: ['Arquitectura patrimonial', 'Historic architecture', '历史建筑'],
  rail: ['Patrimonio ferroviario', 'Railway heritage', '铁路遗产'],
  square: ['Plaza pública', 'Public square', '公共广场'],
  park: ['Parque urbano', 'Urban park', '城市公园'],
  library: ['Biblioteca patrimonial', 'Heritage library', '历史图书馆'],
  museum: ['Museo', 'Museum', '博物馆'],
  church: ['Templo y patrimonio', 'Church and heritage', '宗教建筑'],
  zoo: ['Zoológico', 'Zoo', '动物园'],
  hotel: ['Hotel histórico', 'Historic hotel', '历史酒店'],
  culture: ['Espacio cultural', 'Cultural venue', '文化场馆'],
  market: ['Mercado y comercio', 'Market and shops', '市场与商铺'],
  dining: ['Centro gastronómico', 'Dining centre', '美食中心'],
  pavilion: ['Parador de carretera', 'Roadside pavilion', '公路驿站'],
  stadium: ['Estadio', 'Stadium', '体育场馆'],
  craft: ['Centro artesanal', 'Craft centre', '手工艺中心'],
} as const;

type PlaceType = keyof typeof types;

const groups: { typeList: PlaceType[]; slugs: string[] }[] = [
  { typeList: ['pier', 'rail', 'square', 'church', 'dining', 'monument'], slugs: [
    'muelle-de-puerto-colombia', 'estacion-ferrocarril-de-bolivar', 'plaza-de-puerto-colombia',
    'santuario-carmen-puerto-colombia', 'centro-gastronomico-puerto-colombia', 'faro-ventana-de-suenos',
  ] },
  { typeList: ['coast', 'coast', 'coast'], slugs: [
    'playa-pradomar', 'playa-solinilla', 'playas-de-sabanilla-sector-country',
  ] },
  { typeList: ['coast', 'coast', 'coast', 'lookout', 'square', 'culture'], slugs: [
    'playa-cano-dulce', 'playa-puerto-velero', 'playa-mendoza', 'parque-mirador-tubara',
    'plaza-san-luis-beltran-tubara', 'casa-cultura-mokana',
  ] },
  { typeList: ['coast', 'coast', 'pavilion', 'reserve'], slugs: [
    'playa-de-santa-veronica', 'playa-de-salinas-del-rey', 'sombrero-vueltiao', 'reserva-los-charcones',
  ] },
  { typeList: ['wetland', 'coast', 'monument'], slugs: [
    'ecoparque-cienaga-de-mallorquin', 'playa-puerto-mocho', 'la-ventana-al-mundo',
  ] },
  { typeList: ['ride', 'ride', 'river'], slugs: ['luna-del-rio', 'carrusel-del-rio', 'muelle-gran-malecon'] },
  { typeList: ['heritage', 'rail', 'square', 'library', 'museum', 'stadium'], slugs: [
    'edificio-antigua-intendencia-fluvial', 'estacion-montoya', 'plaza-de-la-aduana',
    'biblioteca-piloto-del-caribe', 'centro-interactivo-de-memoria-urbana-cimu', 'estadio-edgar-renteria',
  ] },
  { typeList: ['church', 'museum', 'square', 'church', 'park'], slugs: [
    'iglesia-san-nicolas', 'museo-del-atlantico', 'plaza-de-la-paz',
    'catedral-metropolitana-maria-reina', 'parque-almendra',
  ] },
  { typeList: ['museum', 'culture', 'culture', 'park'], slugs: [
    'museo-del-carnaval', 'fabrica-de-cultura', 'la-cueva', 'parque-calancala',
  ] },
  { typeList: ['museum', 'hotel', 'heritage', 'park', 'park'], slugs: [
    'museo-romantico', 'hotel-el-prado', 'quinta-jose-blanco-2', 'parque-los-fundadores', 'parque-santander',
  ] },
  { typeList: ['market', 'stadium', 'park', 'park'], slugs: [
    'galeria-artesanal-calle-72', 'estadio-romelio-martinez', 'parque-suri-salcedo', 'parque-sagrado-corazon',
  ] },
  { typeList: ['park', 'park', 'zoo', 'museum'], slugs: [
    'parque-electrificadora', 'parque-realismo-magico', 'zoologico-de-barranquilla',
    'museo-arqueologico-de-pueblos-karib',
  ] },
  { typeList: ['museum', 'park'], slugs: ['casa-museo-bolivariano-soledad', 'parque-pablo-neruda'] },
  { typeList: ['lookout', 'monument', 'church', 'craft', 'museum', 'reserve'], slugs: [
    'parque-mirador-usiacuri', 'gran-nido-de-luriza', 'iglesia-santo-domingo-usiacuri',
    'centro-artesanal-usiacuri', 'casa-museo-julio-flores', 'reserva-luriza',
  ] },
];

export const nearbyVisitDetails = new Map(groups.flatMap(({ slugs, typeList }) => slugs.map((slug, i) => {
  const start = Math.max(0, Math.min(i - 1, slugs.length - 3));
  return [slug, {
    type: types[typeList[i]],
    relatedSlugs: slugs.slice(start, start + 3).filter(other => other !== slug),
  }] as const;
})));

export const nearbyLanguageIndex: Record<NearbyLanguage, 0 | 1 | 2> = { es: 0, en: 1, zh: 2 };
