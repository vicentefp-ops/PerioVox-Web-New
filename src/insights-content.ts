import type { Language } from './translations';

export const insightsPath = (lang:Language) => lang==='es'?'/es/insights/':'/insights/';
export const insightsMeta = {
 es:{title:'PerioVox Insights | Salud periodontal en grupos dentales',description:'Compara la actividad periodontal de las clínicas de tu grupo con datos agregados y anonimizados, sin acceso a las historias clínicas de los pacientes.'},
 en:{title:'PerioVox Insights | Periodontal care across dental groups',description:'Compare periodontal care across your clinics using aggregated, anonymised data without access to individual patient records.'}
};
export const insightsCopy = {
 es:{
  product:'Dirección de grupos dentales',
  faq:[
   ['¿Puede la central acceder a los datos de un paciente?', 'No. La central solo recibe estadísticas agrupadas por clínica y periodo. A esto nos referimos cuando hablamos de «big data anonimizado». Puede comparar, por ejemplo, la proporción de tratamientos iniciados. No recibe nombres, datos de contacto ni identificadores de pacientes, y no puede abrir historias clínicas ni periodontogramas individuales.'],
   ['¿Qué puedo probar en la demo?', 'Explora 200 clínicas ficticias de cuatro zonas y compara 2025 y 2026. Sin registrarte, puedes escribir preguntas abiertas, dictarlas o hablar con Obi. El navegador te pedirá permiso para usar el micrófono. Tras 30 segundos sin actividad, el dictado y la conversación se cierran automáticamente. Usa solo datos ficticios.'],
   ['¿Qué puedo preguntarle a Obi?', 'Puedes comparar centros y zonas, detectar diferencias entre periodos y pedir un informe en PDF o Excel. Obi utiliza los indicadores disponibles en el ámbito seleccionado. Para saber por qué se produce una diferencia, conviene contrastarla con los equipos.'],
   ['¿En qué idiomas está disponible Insights?', 'La interfaz está disponible en español, inglés, francés, alemán, italiano y portugués de Brasil. El dictado clínico de PerioVox admite 99 idiomas.'],
   ['¿Cómo se organiza el acceso de la dirección?', 'PerioVox asigna al grupo las licencias acordadas e invita a su primer responsable. Este puede incorporar a otros miembros de la dirección con los mismos permisos. Todos pueden dar de alta o de baja clínicas dentro del cupo contratado y comparar los indicadores de toda la red.'],
   ['¿Qué gestiona cada clínica?', 'La persona responsable de cada centro consulta únicamente los datos de su clínica y da acceso a sus profesionales. Cada periodontograma conserva la identidad de quien lo registró, ya sea odontólogo general, periodoncista o higienista.'],
   ['¿Qué puede comparar el gerente de una clínica?', 'Cada gerente o director puede comparar los indicadores de su centro con la media del grupo y el mejor resultado del mismo periodo. Las referencias se mostrarán sin identificar a los demás centros. La clínica con mejor resultado puede ser distinta en cada indicador.'],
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
   ['Can head office access individual patient data?', 'No. Head office receives only anonymised statistics grouped by clinic and period. It can compare the proportion of recommended treatments that patients start, for example. It receives no names, contact details or patient identifiers and cannot open individual records or periodontal charts.'],
   ['What can I try in the demo?', 'Explore 200 fictional clinics across four regions and compare 2025 with 2026. Type open-ended questions, dictate them or talk to Obi without signing in. Your browser will ask for microphone access. Dictation and voice conversations end automatically after 30 seconds of inactivity. Only use fictional data.'],
   ['What can I ask Obi?', 'Compare clinics and regions, examine changes over time and request a PDF or Excel report. Obi uses the indicators available in your selected scope. Discuss differences with your teams to understand the reasons behind them.'],
   ['Which languages does Insights support?', 'The interface is available in Spanish, English, French, German, Italian and Brazilian Portuguese. PerioVox supports clinical dictation in 99 languages.'],
   ['How is group access managed?', 'PerioVox allocates the agreed number of licences and invites the first group manager. They can invite colleagues with equal permissions. Each manager can add or deactivate clinics within the group’s allowance and compare indicators across the entire network.'],
   ['What does each clinic manage?', 'Clinic managers only see data from their own clinic and grant access to their clinical team. Each chart retains the identity of the general dentist, periodontist or hygienist who recorded it.'],
   ['What can clinic managers compare?', 'Clinic managers can compare their clinic’s indicators with the group average and the best result for the same period. The comparison does not identify other clinics. Different clinics may lead on different indicators.'],
   ['How does the group know which treatments have started?', 'The demo uses fictional plans that distinguish recommended, started and completed treatments. Each clinic would need to supply treatment status for a real comparison. A periodontal chart alone cannot establish that status.'],
   ['How are maintenance visits compared?', 'The comparison counts completed visits specifically recorded as maintenance. This measures clinic activity. To judge adherence we would also need each patient’s individual plan.'],
   ['What does the comparison show?', 'It suggests which teams could benefit from a joint case review. Before sharing a protocol, compare baseline severity, risk profiles and recording methods at both clinics.'],
   ['Can clinics of different sizes be compared?', 'The group rate divides the combined case count by the corresponding total across clinics. You can check the underlying counts in the indicator details. Patient mix and clinic volume also matter when interpreting differences.'],
   ['Can we request custom indicators?', 'Yes. If the current indicators leave an important question unanswered, we’ll work with your team to define what you want to measure and check whether the available data support a reliable calculation. If it’s feasible, we’ll design and implement the indicator in PerioVox Insights for your group.']
  ]
 }
};

