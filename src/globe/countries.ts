// Approximate country centres for the illustration, never a user's coordinates.
// PerioVox user export dated 18 Dec 2026, including unverified accounts.
// Only the 36 declared country codes and approximate country centres are included.
export type Region = {
  es: string
  en: string
  view: [longitude:number, latitude:number]
  countries: [iso:string,longitude:number,latitude:number][]
}
export const regions:Region[]=[
  {es:'América',en:'Americas',view:[-84,12],countries:[
    ['AR',-64,-36],['BR',-51,-11],['CA',-108,56],['CL',-71,-31],
    ['CO',-74,4],['HN',-86.5,14.8],['US',-100,39],['MX',-102,23],['PE',-75,-10],['DO',-70,19]
  ]},
  {es:'Europa',en:'Europe',view:[12,47],countries:[
    ['BY',28,54],['BG',25,42.7],['SK',19.5,48.8],['SI',14.8,46.2],
    ['ES',-3.5,40],['FR',2,46.5],['GR',22,39],['HU',19.4,47.1],
    ['IT',12.6,42.8],['NL',5.5,52.2],['PL',19,52],['PT',-8,39.6],
    ['SE',15,62],['GB',-2.8,54]
  ]},
  {es:'África',en:'Africa',view:[21,1],countries:[
    ['EG',29,26],['ZA',25,-29]
  ]},
  {es:'Asia',en:'Asia',view:[82,29],countries:[
    ['SA',45,24],['CN',104,35],['IQ',43,33],['IL',34.9,31.5],
    ['MY',102,4],['TH',101,15],['TR',35,39],['YE',47,15.5]
  ]},
  {es:'Oceanía',en:'Oceania',view:[147,-25],countries:[
    ['AU',134,-25],['NZ',172,-42]
  ]}
]
export const totalCountries=new Set(regions.flatMap(r=>r.countries.map(c=>c[0]))).size
