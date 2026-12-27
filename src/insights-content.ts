import type { Language } from './translations';

export const insightsPath = (lang:Language) => lang==='es'?'/es/insights/':'/insights/';
export const insightsMeta = {
 es:{title:'PerioVox Insights | Big data para grupos dentales',description:'Indicadores periodontales y big data anonimizado para grupos de clínicas. Solución desarrollada, disponible bajo solicitud o presentación.'},
 en:{title:'DSO Periodontal Analytics | PerioVox Insights',description:'Periodontal analytics for dental groups and DSOs. Compare anonymised indicators across clinics. Available on request or by presentation.'}
};
export const insightsCopy = {
 es:{
  product:'Dirección de grupos dentales',
  faq:[
   ['¿Qué es PerioVox Insights y para quién sirve?','PerioVox Insights es una solución desarrollada para la dirección de grupos de clínicas dentales. Permite comparar indicadores periodontales agregados y anonimizados entre centros, sin acceder a las historias clínicas. Está disponible bajo solicitud o presentación. La demo usa datos ficticios. Esta web no publica precios.'],
   ['¿Puede la central acceder a los datos de un paciente?', 'No. La central solo recibe estadísticas agrupadas por clínica y periodo. A esto nos referimos cuando hablamos de «big data anonimizado». Puede comparar, por ejemplo, la proporción de tratamientos iniciados. No recibe nombres, datos de contacto ni identificadores de pacientes, y no puede abrir historias clínicas ni periodontogramas individuales.'],
   ['¿Qué puedo probar en la demo?', 'Puedes explorar 200 clínicas ficticias de cuatro zonas entre julio y diciembre de 2026. El catálogo describe 26 indicadores. La ficha de cada indicador distingue los datos del periodontograma, las integraciones simuladas y los parámetros sin medición.'],
   ['¿Cómo se organiza el acceso de la dirección?', 'PerioVox asigna al grupo las licencias acordadas e invita a su primer responsable. Este puede incorporar a otros miembros de la dirección con los mismos permisos. Todos pueden dar de alta o de baja clínicas dentro del cupo contratado y comparar los indicadores de toda la red.'],
   ['¿Qué gestiona cada clínica?', 'La persona responsable de cada centro consulta únicamente los datos de su clínica y da acceso a sus profesionales. Cada periodontograma conserva la identidad de quien lo registró, ya sea odontólogo general, periodoncista o higienista.'],
   ['¿Qué podrá comparar el gerente de una clínica?', 'En la próxima vista de dirección de clínica, cada gerente o director podrá comparar los indicadores de su centro con la media del grupo y el mejor resultado del mismo periodo. Las referencias se mostrarán sin identificar a los demás centros. La clínica con mejor resultado puede ser distinta en cada indicador.'],
   ['¿Cómo sabe el grupo qué tratamientos se han iniciado?', 'La demo utiliza planes ficticios que distinguen entre tratamientos indicados, iniciados y completados. Para hacerlo con datos reales, cada clínica tendría que aportar el estado de sus planes. Un periodontograma por sí solo no permite conocerlo.'],
   ['¿Cómo se comparan los mantenimientos?', 'Se cuentan los mantenimientos realizados que cada centro ha registrado como tales. Esta cifra describe la actividad del centro. Para saber si un paciente siguió su pauta haría falta conocer su plan individual.'],
   ['¿Qué permite concluir la comparación?', 'La diferencia señala qué equipos conviene reunir para revisar casos. Antes de compartir un protocolo hay que contrastar la gravedad inicial, el perfil de riesgo y los criterios de registro de ambas clínicas.'],
   ['¿Se pueden comparar centros de distinto tamaño?', 'La tasa del grupo se calcula sumando los casos de todos los centros y dividiéndolos por el total correspondiente. Las fichas permiten consultar las cifras de origen. El perfil de los pacientes y el volumen de cada centro también influyen en la interpretación.'],
   ['¿Podemos solicitar indicadores a medida?', 'Sí. Si hay una cuestión clave para vuestro grupo que los indicadores actuales no cubren, la estudiamos con vosotros. Definimos qué queréis medir y comprobamos si los datos disponibles permiten calcularlo de forma fiable. Si es viable, diseñamos e implementamos el indicador en PerioVox Insights para vuestro grupo.']
  ]
 },
 en:{
  product:'Dental group management',
  faq:[
   ['What is PerioVox Insights and who is it for?','PerioVox Insights is a developed solution for dental group management. It lets groups compare aggregated, anonymised periodontal indicators across clinics without access to individual patient records. It is available on request or by presentation. The demo uses fictitious data. This website does not publish prices.'],
   ['Can head office access individual patient data?', 'No. Head office receives only anonymised statistics grouped by clinic and period. It can compare the proportion of recommended treatments that patients start, for example. It receives no names, contact details or patient identifiers and cannot open individual records or periodontal charts.'],
   ['What can I try in the demo?', 'Explore 200 fictional clinics across four regions from July to December 2026. The catalogue describes 26 indicators. Each entry distinguishes chart data, simulated integrations and indicators without a measurement.'],
   ['How is group access managed?', 'PerioVox allocates the agreed number of licences and invites the first group manager. They can invite colleagues with equal permissions. Each manager can add or deactivate clinics within the group’s allowance and compare indicators across the entire network.'],
   ['What does each clinic manage?', 'Clinic managers only see data from their own clinic and grant access to their clinical team. Each chart retains the identity of the general dentist, periodontist or hygienist who recorded it.'],
   ['What will a clinic manager be able to compare?', 'In the upcoming clinic management view, each director or manager will be able to compare their clinic’s indicators with the group average and the best result for the same period. The comparison will not identify other clinics. Different clinics may lead on different indicators.'],
   ['How does the group know which treatments have started?', 'The demo uses fictional plans that distinguish recommended, started and completed treatments. Each clinic would need to supply treatment status for a real comparison. A periodontal chart alone cannot establish that status.'],
   ['How are maintenance visits compared?', 'The comparison counts completed visits specifically recorded as maintenance. This measures clinic activity. To judge adherence we would also need each patient’s individual plan.'],
   ['What does the comparison show?', 'It suggests which teams could benefit from a joint case review. Before sharing a protocol, compare baseline severity, risk profiles and recording methods at both clinics.'],
   ['Can clinics of different sizes be compared?', 'The group rate divides the combined case count by the corresponding total across clinics. You can check the underlying counts in the indicator details. Patient mix and clinic volume also matter when interpreting differences.'],
   ['Can we request custom indicators?', 'Yes. If the current indicators leave an important question unanswered, we’ll work with your team to define what you want to measure and check whether the available data support a reliable calculation. If it’s feasible, we’ll design and implement the indicator in PerioVox Insights for your group.']
  ]
 }
};

