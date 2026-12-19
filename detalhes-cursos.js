/* =====================================================================
   DETALHES DOS CURSOS – Raphael Morales Simões
   Lido por curso.html (uma página para todos os cursos: curso.html?c=ddm).
   Datas, valores e locais vêm do cursos.js (campo "agenda"); aqui ficam só os textos.
   Idiomas sempre na ordem [português, español, English].
   Regras: nunca divulgar o mínimo de vagas; sem números sem fonte; empresa de segurança do exterior sem nome.
   Para mudar texto de um curso: edite só o bloco dele. Para um curso novo: copie um bloco e dê um novo id.
   ===================================================================== */
var DETALHES = {

/* ---------------------------------------------------------------- FUNDAMENTOS */
fund:{
 civil:true, ordem:1, img:"alvo.jpg", pos:"50% 30%",
 nome:["Fundamentos","Fundamentos","Fundamentals"],
 k:["Curso civil · Para todos","Curso civil · Para todos","Civilian course · For everyone"],
 frase:["A base para qualquer caminho no tiro.","La base para cualquier camino en el tiro.","The foundation for any path in shooting."],
 intro:["O Fundamentos constrói uma base sólida para você evoluir em qualquer vertente: defesa pessoal ou tiro esportivo. Você sai entendendo o que faz e por que faz.","Fundamentos construye una base sólida para que evoluciones en cualquier vertiente: defensa personal o tiro deportivo. Sales entendiendo qué haces y por qué lo haces.","Fundamentals builds a solid base so you can progress in any direction: self-defense or sport shooting. You leave understanding what you do and why."],
 agenda:["Combat Handgun Fundaments","Fundamentos"],
 fatos:[
  [["Carga horária","Carga horaria","Course length"],["10 horas na Ironside · 6 horas no Clube Atitude","10 horas en Ironside · 6 horas en el Club Atitude","10 hours at Ironside · 6 hours at Clube Atitude"]],
  [["Formato","Formato","Format"],["Teoria e prática no estande","Teoría y práctica en el polígono","Theory and range practice"]],
  [["Tiros","Disparos","Rounds"],["100 na Ironside · 75 no Clube Atitude","100 en Ironside · 75 en el Club Atitude","100 at Ironside · 75 at Clube Atitude"]],
  [["Pré-requisito","Requisito previo","Prerequisite"],["Nenhum","Ninguno","None"]]],
 para:["Para todos: de quem nunca atirou a quem já atira e quer acertar a base. Se você nunca teve uma arma na mão, este é o lugar certo para começar do jeito correto.","Para todos: desde quien nunca disparó hasta quien ya dispara y quiere corregir la base. Si nunca tuviste un arma en la mano, este es el lugar correcto para empezar de la forma correcta.","For everyone: from people who have never shot to people who already do and want to get the basics right. If you have never held a gun, this is the right place to start the right way."],
 pre:["Nenhum. Você não precisa de CR, porte, registro nem de experiência com armas. A arma é fornecida.","Ninguno. No necesitas licencia, permiso de portación, registro ni experiencia con armas. El arma se proporciona.","None. You do not need a license, carry permit, registration or any experience with firearms. The firearm is provided."],
 aprende:[
  ["As regras de segurança no manuseio de armas","Como a sua arma funciona, peça por peça","Postura, empunhadura e visada corretas","Acionamento do gatilho de forma simples e eficaz","Os tipos de recarga: quando e por que usar cada um","Como resolver panes","Mentalidade de prevenção e mentalidade de combate"],
  ["Las reglas de seguridad en el manejo de armas","Cómo funciona tu arma, pieza por pieza","Postura, empuñadura y mira correctas","Accionamiento del gatillo de forma simple y eficaz","Los tipos de recarga: cuándo y por qué usar cada uno","Cómo resolver fallas","Mentalidad de prevención y mentalidad de combate"],
  ["The safety rules for handling firearms","How your firearm works, part by part","Correct stance, grip and sight picture","Simple, effective trigger control","Reload types: when and why to use each","How to clear malfunctions","Prevention mindset and combat mindset"]],
 inclui:[
  ["Arma, munição e equipamento de proteção","Na Ironside: 100 tiros, almoço, camiseta, boné e certificado Ironside","No Clube do Tiro Atitude: 75 tiros, boné e certificado"],
  ["Arma, munición y equipo de protección","En Ironside: 100 disparos, almuerzo, camiseta, gorra y certificado Ironside","En el Clube do Tiro Atitude: 75 disparos, gorra y certificado"],
  ["Firearm, ammunition and protective gear","At Ironside: 100 rounds, lunch, T-shirt, cap and Ironside certificate","At Clube do Tiro Atitude: 75 rounds, cap and certificate"]],
 levar:[
  ["Nada é obrigatório","Roupa confortável e calçado fechado","Se você já tem protetor auricular e óculos de proteção, pode levar: é bom treinar com o equipamento que usa sempre"],
  ["Nada es obligatorio","Ropa cómoda y calzado cerrado","Si ya tienes protectores auditivos y gafas de protección, puedes llevarlos: es bueno entrenar con el equipo que usas siempre"],
  ["Nothing is required","Comfortable clothes and closed shoes","If you already have ear and eye protection you may bring it: it is good to train with the gear you always use"]],
 faq:[
  {q:["Ironside ou Clube do Tiro Atitude: qual escolher?","¿Ironside o Clube do Tiro Atitude: cuál elegir?","Ironside or Clube do Tiro Atitude: which one?"],
   a:["Os dois têm o mesmo objetivo. Na Ironside o curso dura 10 horas, com 100 tiros e almoço, e as turmas têm até 14 alunos. No Clube do Tiro Atitude são 6 horas, com 75 tiros, e as turmas têm até 8 alunos. Escolha pelo local e pela data que ficarem melhores para você.","Los dos tienen el mismo objetivo. En Ironside el curso dura 10 horas, con 100 disparos y almuerzo, y los grupos son de hasta 14 alumnos. En el Clube do Tiro Atitude son 6 horas, con 75 disparos, y los grupos son de hasta 8 alumnos. Elige según el lugar y la fecha que te convengan más.","Both share the same goal. At Ironside the course lasts 10 hours, with 100 rounds and lunch, and classes have up to 14 students. At Clube do Tiro Atitude it lasts 6 hours, with 75 rounds, and classes have up to 8 students. Choose based on the location and date that suit you best."]},
  {q:["E depois do Fundamentos?","¿Y después de Fundamentos?","What comes after Fundamentals?"],
   a:["O próximo passo é o Porte Velado, em que todo exercício parte da arma velada. Você também pode fazer aulas particulares de aprimoramento técnico.","El siguiente paso es Portación Oculta, donde cada ejercicio parte del arma oculta. También puedes tomar clases particulares de perfeccionamiento técnico.","The next step is Concealed Carry, where every drill starts from a concealed firearm. You can also take private skill-development lessons."]}],
 rel:["pv"]
},

/* ---------------------------------------------------------------- PORTE VELADO */
pv:{
 civil:true, ordem:2, img:"pv.jpg", pos:"50% 25%",
 nome:["Porte Velado","Portación Oculta","Concealed Carry"],
 k:["Curso civil · O próximo passo","Curso civil · El siguiente paso","Civilian course · The next step"],
 frase:["O próximo passo depois do Fundamentos.","El siguiente paso después de Fundamentos.","The next step after Fundamentals."],
 intro:["No Porte Velado, todo exercício começa como na vida real: com a arma velada. Você treina o saque, o tiro e a movimentação do jeito que vai precisar usar.","En Portación Oculta, cada ejercicio empieza como en la vida real: con el arma oculta. Entrenas el desenfunde, el disparo y el movimiento tal como los vas a necesitar.","In Concealed Carry, every drill starts like real life: with the gun concealed. You train the draw, the shot and movement exactly as you will need them."],
 agenda:["Combat Handgun Concealed Carry (porte velado)","Porte Velado"],
 fatos:[
  [["Carga horária","Carga horaria","Course length"],["10 horas na Ironside · 6 horas no Clube Atitude","10 horas en Ironside · 6 horas en el Club Atitude","10 hours at Ironside · 6 hours at Clube Atitude"]],
  [["Formato","Formato","Format"],["Prática no estande, sempre a partir do porte velado","Práctica en el polígono, siempre desde la portación oculta","Range practice, always starting from concealed carry"]],
  [["Tiros","Disparos","Rounds"],["100 na Ironside · 75 no Clube Atitude","100 en Ironside · 75 en el Club Atitude","100 at Ironside · 75 at Clube Atitude"]],
  [["Pré-requisito","Requisito previo","Prerequisite"],["Regras de segurança e domínio do equipamento","Reglas de seguridad y dominio del equipo","Safety rules and command of your equipment"]]],
 para:["Para quem já tem a base e quer treinar do jeito que vai usar: com a arma velada, em movimento e em posições reais de tiro. Se você já fez o Fundamentos, é o caminho natural.","Para quien ya tiene la base y quiere entrenar como la va a usar: con el arma oculta, en movimiento y en posiciones reales de tiro. Si ya hiciste Fundamentos, es el camino natural.","For people who already have the basics and want to train the way they will use it: concealed, on the move and in real shooting positions. If you have taken Fundamentals, this is the natural path."],
 pre:["Conhecimento das regras de segurança e domínio do equipamento e de suas funções. Se você ainda não tem essa base, comece pelo Fundamentos. Na dúvida, chame no WhatsApp e conversamos.","Conocimiento de las reglas de seguridad y dominio del equipo y de sus funciones. Si todavía no tienes esa base, empieza por Fundamentos. Si tienes dudas, escribe por WhatsApp y conversamos.","Knowledge of the safety rules and command of your equipment and its functions. If you do not have that base yet, start with Fundamentals. If in doubt, message me on WhatsApp and we will talk it through."],
 aprende:[
  ["Saque e tiro partindo da condição de porte velado","Tiro em movimento","Posições de tiro ortodoxas e não ortodoxas","Escolha de equipamentos","Mentalidade de prevenção e de evasão"],
  ["Desenfunde y disparo desde la portación oculta","Tiro en movimiento","Posiciones de tiro ortodoxas y no ortodoxas","Elección de equipo","Mentalidad de prevención y de evasión"],
  ["Drawing and shooting from concealment","Shooting on the move","Conventional and unconventional shooting positions","Choosing your gear","Prevention and evasion mindset"]],
 inclui:[
  ["Arma, munição e equipamento de proteção","Na Ironside: 100 tiros, almoço, camiseta, boné e certificado Ironside","No Clube do Tiro Atitude: 75 tiros, boné e certificado"],
  ["Arma, munición y equipo de protección","En Ironside: 100 disparos, almuerzo, camiseta, gorra y certificado Ironside","En el Clube do Tiro Atitude: 75 disparos, gorra y certificado"],
  ["Firearm, ammunition and protective gear","At Ironside: 100 rounds, lunch, T-shirt, cap and Ironside certificate","At Clube do Tiro Atitude: 75 rounds, cap and certificate"]],
 levar:[
  ["Roupa que permita vestir o coldre sob a camisa ou jaqueta","Calçado fechado","Seu coldre e porta-carregador, se já tiver: é bom treinar com o que você usa"],
  ["Ropa que permita llevar la funda bajo la camisa o chaqueta","Calzado cerrado","Tu funda y portacargador, si ya los tienes: es bueno entrenar con lo que usas"],
  ["Clothing that lets you wear a holster under a shirt or jacket","Closed shoes","Your holster and magazine pouch, if you have them: it is good to train with what you use"]],
 faq:[
  {q:["Preciso ter feito o Fundamentos?","¿Necesito haber hecho Fundamentos?","Do I need to have taken Fundamentals?"],
   a:["O que importa é ter a base: regras de segurança e domínio do equipamento. Quem não tem essa base deve começar pelo Fundamentos. Se você não tem certeza, chame no WhatsApp.","Lo que importa es tener la base: reglas de seguridad y dominio del equipo. Quien no la tiene debe empezar por Fundamentos. Si no estás seguro, escribe por WhatsApp.","What matters is having the base: safety rules and command of your equipment. If you do not have it, start with Fundamentals. If you are not sure, message me on WhatsApp."]},
  {q:["Preciso ter porte de arma?","¿Necesito tener permiso de portación?","Do I need a carry permit?"],
   a:["Não. O curso treina a técnica do porte velado e não exige porte, CR nem registro. A arma é fornecida.","No. El curso entrena la técnica de la portación oculta y no exige permiso de portación, licencia ni registro. El arma se proporciona.","No. The course trains concealed-carry technique and does not require a permit, license or registration. The firearm is provided."]}],
 rel:["fund"]
},

/* ---------------------------------------------------------------- PMC */
pmc:{
 civil:false, ordem:3, img:"longas.jpg", pos:"40% 40%",
 nome:["PMC – Proteção de Dignitários em Áreas de Alto Risco","PMC – Protección de Dignatarios en Zonas de Alto Riesgo","PMC – High-Risk Dignitary Protection"],
 curto:["PMC","PMC","PMC"],
 k:["Curso profissional · Ironside","Curso profesional · Ironside","Professional course · Ironside"],
 frase:["Prepare-se para proteger em ambientes hostis.","Prepárate para proteger en entornos hostiles.","Get ready to protect in hostile environments."],
 intro:["O Private Military Contractor prepara militares, policiais e profissionais de segurança privada para operações de proteção em ambiente hostil (África, América Central e do Sul, Cáucaso e Oriente Médio), com cenários realistas e muito treino prático.","El Private Military Contractor prepara a militares, policías y profesionales de seguridad privada para operaciones de protección en entornos hostiles (África, América Central y del Sur, el Cáucaso y Oriente Medio), con escenarios realistas y mucha práctica.","The Private Military Contractor course prepares military, police and private-security professionals for protection operations in hostile environments (Africa, Central and South America, the Caucasus and the Middle East), with realistic scenarios and plenty of hands-on training."],
 agenda:["PMC Course – Proteção de Dignitários em Áreas de Alto Risco"],
 fatos:[
  [["Carga horária","Carga horaria","Course length"],["70 horas","70 horas","70 hours"]],
  [["Formato","Formato","Format"],["Presencial, teoria e muito exercício prático","Presencial, teoría y mucho ejercicio práctico","In person, theory and lots of hands-on drills"]],
  [["Local","Lugar","Location"],["CT Ironside · Macaíba/RN","CT Ironside · Macaíba/RN","Ironside Training Center · Macaíba/RN"]],
  [["Pré-requisito","Requisito previo","Prerequisite"],["Experiência comprovada","Experiencia comprobada","Proven experience"]]],
 para:["Para militares e policiais, da ativa ou da reserva, e para profissionais de segurança privada que querem atuar em operações de proteção de alto risco.","Para militares y policías, en servicio activo o en reserva, y para profesionales de seguridad privada que quieren actuar en operaciones de protección de alto riesgo.","For active and reserve military and police, and private-security professionals who want to work in high-risk protection operations."],
 pre:["Experiência comprovada na área (militar, policial, segurança privada ou tiro). O curso exige formação prévia, e o candidato é avaliado antes da matrícula. Se você tem dúvida se se encaixa, chame no WhatsApp.","Experiencia comprobada en el área (militar, policial, seguridad privada o tiro). El curso exige formación previa y el candidato es evaluado antes de la inscripción. Si dudas de si encajas, escribe por WhatsApp.","Proven experience in the field (military, police, private security or shooting). The course requires prior training, and candidates are assessed before enrollment. If you are unsure you qualify, message me on WhatsApp."],
 aprende:[
  ["Avaliação de ameaças e análise de risco","Papéis e responsabilidades da equipe","Estudos de caso","Formações a pé em zonas de alto risco","Movimento urbano de alto risco","Comboio: chegadas, partidas, escolta e procedimentos","Escolha de rotas e reconhecimento","Procedimentos de comunicação","Atendimento pré-hospitalar em alto risco (TC3)","Tiro individual e em equipe, com pistola e carabina/fuzil","Armas: montagem, desmontagem e manutenção","Exercícios de reação a ataque, em força contra força","Exame final, teoria e prática"],
  ["Evaluación de amenazas y análisis de riesgo","Roles y responsabilidades del equipo","Estudios de caso","Formaciones a pie en zonas de alto riesgo","Movimiento urbano de alto riesgo","Convoy: llegadas, salidas, escolta y procedimientos","Elección de rutas y reconocimiento","Procedimientos de comunicación","Atención prehospitalaria en alto riesgo (TC3)","Tiro individual y en equipo, con pistola y carabina/fusil","Armas: montaje, desmontaje y mantenimiento","Ejercicios de reacción a un ataque, en fuerza contra fuerza","Examen final, teoría y práctica"],
  ["Threat assessment and risk analysis","Team roles and responsibilities","Case studies","Foot formations in high-risk zones","High-risk urban movement","Convoys: arrivals, departures, escort and procedures","Route selection and reconnaissance","Communication procedures","Pre-hospital care in high-risk settings (TC3)","Individual and team shooting with pistol and carbine/rifle","Weapons: assembly, disassembly and maintenance","Reaction-to-attack drills, force on force","Final exam, theory and practice"]],
 eu:["Eu concluí o PMC em 2021, com 70 horas de formação. Conheço o curso por dentro, do lado do aluno.","Concluí el PMC en 2021, con 70 horas de formación. Conozco el curso por dentro, desde el lado del alumno.","I completed the PMC in 2021, 70 hours of training. I know the course from the inside, as a student."],
 inclui:[
  ["Dormitório, café da manhã, almoço e transfer","Certificado de conclusão","Treinamento no Centro de Treinamento da Ironside (Macaíba/RN)"],
  ["Dormitorio, desayuno, almuerzo y traslado","Certificado de finalización","Entrenamiento en el Centro de Entrenamiento de Ironside (Macaíba/RN)"],
  ["Dorm lodging, breakfast, lunch and transfer","Completion certificate","Training at the Ironside Training Center (Macaíba/RN)"]],
 levar:[
  ["Cinto tático ou bandoleira","Protetores de joelho e cotovelo","Camisas longas","Calça tática","Lanterna","Óculos de sol"],
  ["Cinturón táctico o bandolera","Rodilleras y coderas","Camisas de manga larga","Pantalón táctico","Linterna","Gafas de sol"],
  ["Tactical belt or sling","Knee and elbow pads","Long-sleeve shirts","Tactical pants","Flashlight","Sunglasses"]],
 faq:[
  {q:["Que documentos preciso enviar?","¿Qué documentos debo enviar?","Which documents do I need?"],
   a:["Documento de identificação, antecedentes criminais (ou identidade militar/policial válida) e comprovante de experiência anterior, até 3 dias antes do curso.","Documento de identidad, antecedentes penales (o credencial militar/policial vigente) y comprobante de experiencia previa, hasta 3 días antes del curso.","Photo ID, a criminal record certificate (or a valid military/police ID) and proof of previous experience, up to 3 days before the course."]},
  {q:["Como funciona a hospedagem?","¿Cómo funciona el alojamiento?","How does lodging work?"],
   a:["O curso inclui dormitório, café da manhã, almoço e transfer. O jantar não está incluso. Você chega no dia anterior e o transfer busca no aeroporto de Natal.","El curso incluye dormitorio, desayuno, almuerzo y traslado. La cena no está incluida. Llegas el día anterior y el traslado te recoge en el aeropuerto de Natal.","The course includes dorm lodging, breakfast, lunch and transfer. Dinner is not included. You arrive the day before and the transfer picks you up at Natal airport."]}],
 rel:["cpo","forge","cqb"]
},

/* ---------------------------------------------------------------- DDM */
ddm:{
 civil:false, ordem:4, img:"ddm.jpg", pos:"62% 40%",
 nome:["DDM – Atirador Defensivo Designado","DDM – Tirador Defensivo Designado","DDM – Designated Defensive Marksman"],
 curto:["DDM","DDM","DDM"],
 k:["Curso profissional · Ironside","Curso profesional · Ironside","Professional course · Ironside"],
 frase:["Precisão a serviço da equipe.","Precisión al servicio del equipo.","Precision in service of the team."],
 intro:["O DDM mostra todos os aspectos do trabalho e das responsabilidades do atirador designado dentro de uma equipe de proteção em risco elevado. Vai do ABC do tiro de precisão aos exercícios defensivos avançados da missão de campo.","El DDM muestra todos los aspectos del trabajo y las responsabilidades del tirador designado dentro de un equipo de protección de riesgo elevado. Va desde el ABC del tiro de precisión hasta los ejercicios defensivos avanzados de la misión de campo.","DDM covers every aspect of the designated marksman's job and responsibilities within a high-risk protection team. It goes from the ABCs of precision shooting to advanced defensive drills in the field mission."],
 agenda:["DDM – Atirador Defensivo Designado"],
 fatos:[
 [["Carga horária","Carga horaria","Course length"],["50 horas","50 horas","50 hours"]],
 [["Formato","Formato","Format"],["Aulas, exercícios práticos e missão de campo","Clases, ejercicios prácticos y misión de campo","Classes, hands-on drills and a field mission"]],
 [["Local","Lugar","Location"],["CT Ironside · Macaíba/RN","CT Ironside · Macaíba/RN","Ironside Training Center · Macaíba/RN"]],
 [["Armamento","Armamento","Firearms"],["Disponível para quem precisar","Disponible para quien lo necesite","Available for anyone who needs it"]]],
 para:["Para militares, policiais e profissionais de segurança que atuam, ou vão atuar, como atirador de precisão em equipes de proteção. O treinamento é intenso e pede disciplina e bom entendimento do trabalho em equipe.","Para militares, policías y profesionales de seguridad que actúan, o van a actuar, como tirador de precisión en equipos de protección. El entrenamiento es intenso y exige disciplina y buen entendimiento del trabajo en equipo.","For military, police and security professionals who work, or will work, as precision shooters on protection teams. The training is intense and demands discipline and a good grasp of teamwork."],
 pre:["Experiência prévia comprovada com armas de fogo. Chame no WhatsApp para saber se o curso é o certo para você.","Experiencia previa comprobada con armas de fuego. Escribe por WhatsApp para saber si el curso es el adecuado para ti.","Proven previous experience with firearms. Message me on WhatsApp to find out whether this course is right for you."],
 aprende:[
 ["Familiarização com o rifle e com o escopo","Fundamentos do DDM e preparação do tiro de precisão","Agrupamento e zeragem","Posições de tiro apoiadas e não apoiadas, com equipamento de combate","Manipulação eficaz do rifle","Engajamento de alvo único e de múltiplos alvos","Estimativa de distância e detecção de alvos","Efeito e estimativa de vento","Camuflagem e aproximação","Balística externa","Missão final de campo"],
 ["Familiarización con el rifle y con la mira telescópica","Fundamentos del DDM y preparación del tiro de precisión","Agrupamiento y puesta a cero","Posiciones de tiro apoyadas y sin apoyo, con equipo de combate","Manipulación eficaz del rifle","Enfrentamiento de blanco único y de varios blancos","Estimación de distancia y detección de blancos","Efecto y estimación del viento","Camuflaje y aproximación","Balística externa","Misión final de campo"],
 ["Rifle and scope familiarization","DDM fundamentals and precision-shot preparation","Grouping and zeroing","Supported and unsupported shooting positions with combat gear","Effective rifle handling","Single and multiple target engagement","Range estimation and target detection","Wind effect and estimation","Camouflage and stalking","External ballistics","Final field mission"]],
 eu:["Eu concluí o DDM, com 50 horas de formação, e levo para a sala de aula o que aprendi no campo.","Concluí el DDM, con 50 horas de formación, y llevo al aula lo que aprendí en el campo.","I completed the DDM, 50 hours of training, and I bring to the classroom what I learned in the field."],
 inclui:[
 ["Dormitório, café da manhã, almoço e transfer","Armamento disponível para quem precisar","Certificado de conclusão"],
 ["Dormitorio, desayuno, almuerzo y traslado","Armamento disponible para quien lo necesite","Certificado de finalización"],
 ["Dorm lodging, breakfast, lunch and transfer","Firearms available for anyone who needs them","Completion certificate"]],
 levar:[
 ["Calça e cinto táticos","Botas militares","Protetores de joelho","Mochila com camelback","Lenço militar de cabeça"],
 ["Pantalón y cinturón tácticos","Botas militares","Rodilleras","Mochila con camelback","Pañuelo militar para la cabeza"],
 ["Tactical pants and belt","Military boots","Knee pads","Backpack with hydration bladder","Military head scarf"]],
 faq:[
 {q:["Preciso levar a minha arma e a luneta?","¿Debo llevar mi arma y mi mira?","Do I need to bring my own rifle and scope?"],
  a:["Não é obrigatório. Há armas e lunetas disponíveis para quem precisar. Se você já tem o seu equipamento, pode levar.","No es obligatorio. Hay armas y miras disponibles para quien las necesite. Si ya tienes tu equipo, puedes llevarlo.","It is not required. Rifles and scopes are available for anyone who needs them. If you already have your own gear, you may bring it."]},
 {q:["Que documentos preciso enviar?","¿Qué documentos debo enviar?","Which documents do I need?"],
  a:["Documento de identificação, antecedentes criminais (ou identidade militar/policial válida) e comprovante de experiência anterior, até 3 dias antes do curso.","Documento de identidad, antecedentes penales (o credencial militar/policial vigente) y comprobante de experiencia previa, hasta 3 días antes del curso.","Photo ID, a criminal record certificate (or a valid military/police ID) and proof of previous experience, up to 3 days before the course."]}],
 rel:["cqb","pmc"]
},

/* ---------------------------------------------------------------- CQB */
cqb:{
 civil:false, ordem:5, img:"cqb1.jpg", pos:"60% 40%",
 nome:["CQB – Close Quarters Battle","CQB – Combate en Espacios Cerrados","CQB – Close Quarters Battle"],
 curto:["CQB","CQB","CQB"],
 k:["Curso profissional · Ironside","Curso profesional · Ironside","Professional course · Ironside"],
 frase:["Entrar, limpar e sair com segurança.","Entrar, despejar y salir con seguridad.","Enter, clear and exit safely."],
 intro:["O CQB é para operadores e unidades que querem aprender técnicas comprovadas de entrada tática, para limpar uma casa ou uma estrutura de forma agressiva e segura. Os exercícios avançados de tiro incluem tiro sob estresse.","El CQB es para operadores y unidades que quieren aprender técnicas comprobadas de entrada táctica, para despejar una casa o una estructura de forma agresiva y segura. Los ejercicios avanzados de tiro incluyen tiro bajo estrés.","CQB is for operators and units who want to learn proven tactical entry techniques to clear a house or structure aggressively and safely. Advanced shooting drills include shooting under stress."],
 agenda:["CQB – Close Quarters Battle"],
 fatos:[
 [["Carga horária","Carga horaria","Course length"],["50 horas","50 horas","50 hours"]],
 [["Formato","Formato","Format"],["Tiro real e réplicas de treino","Tiro real y réplicas de entrenamiento","Live fire and training replicas"]],
 [["Local","Lugar","Location"],["CT Ironside · Macaíba/RN","CT Ironside · Macaíba/RN","Ironside Training Center · Macaíba/RN"]],
 [["Pré-requisito","Requisito previo","Prerequisite"],["Experiência comprovada com armas","Experiencia comprobada con armas","Proven firearms experience"]]],
 para:["Para operadores, equipes e unidades que atuam, ou vão atuar, em ambientes fechados: policiais, militares e profissionais de segurança, da ativa ou da reserva.","Para operadores, equipos y unidades que actúan, o van a actuar, en espacios cerrados: policías, militares y profesionales de seguridad, en activo o en reserva.","For operators, teams and units who work, or will work, in confined spaces: police, military and security professionals, active or reserve."],
 pre:["Experiência prévia com armas de fogo, como o curso de armas combinadas ou similar. Na dúvida, chame no WhatsApp.","Experiencia previa con armas de fuego, como un curso de armas combinadas o similar. Si tienes dudas, escribe por WhatsApp.","Previous firearms experience, such as a combined-firearms course or similar. If in doubt, message me on WhatsApp."],
 aprende:[
 ["Limpeza de sala com dois, três e quatro operadores","Posicionamento do corpo e da arma durante a busca","Tomada de ambientes pelo lado de fora","Entradas de canto e de centro; em gancho e cruzada","Tipos de sala e de porta: abertas e fechadas","Áreas de responsabilidade, pontos de dominação e setores de fogo","Comando e controle","Tiro em movimento e discriminação de alvos","Corredores e escadas","Assaltos deliberados e contínuos","Simulações de cenário"],
 ["Despeje de sala con dos, tres y cuatro operadores","Posicionamiento del cuerpo y del arma durante la búsqueda","Toma de ambientes desde el exterior","Entradas de esquina y de centro; en gancho y cruzada","Tipos de sala y de puerta: abiertas y cerradas","Áreas de responsabilidad, puntos de dominio y sectores de fuego","Comando y control","Tiro en movimiento y discriminación de blancos","Pasillos y escaleras","Asaltos deliberados y continuos","Simulaciones de escenario"],
 ["Room clearing with two, three and four operators","Body and weapon positioning during the search","Taking spaces from the outside","Corner and center entries; hook and cross entries","Room and door types: open and closed","Areas of responsibility, domination points and sectors of fire","Command and control","Shooting on the move and target discrimination","Hallways and stairs","Deliberate and continuous assaults","Scenario simulations"]],
 eu:["Eu concluí o CQB, com 50 horas de formação. Sei o que funciona quando o corredor é estreito e o tempo é curto.","Concluí el CQB, con 50 horas de formación. Sé lo que funciona cuando el pasillo es estrecho y el tiempo es corto.","I completed the CQB, 50 hours of training. I know what works when the hallway is narrow and time is short."],
 inclui:[
 ["Dormitório, café da manhã, almoço e transfer","Certificado de conclusão","Treinamento no Centro de Treinamento da Ironside, em estruturas próprias para o curso"],
 ["Dormitorio, desayuno, almuerzo y traslado","Certificado de finalización","Entrenamiento en el Centro de Entrenamiento de Ironside, en estructuras propias para el curso"],
 ["Dorm lodging, breakfast, lunch and transfer","Completion certificate","Training at the Ironside Training Center, in structures built for the course"]],
 levar:[
 ["Botas táticas","Luvas táticas","Óculos de proteção (googles)"],
 ["Botas tácticas","Guantes tácticos","Gafas de protección (goggles)"],
 ["Tactical boots","Tactical gloves","Protective goggles"]],
 faq:[
 {q:["O curso usa tiro real?","¿El curso usa tiro real?","Does the course use live fire?"],
  a:["Sim, e também réplicas de treino. Os dois formatos são usados ao longo do curso.","Sí, y también réplicas de entrenamiento. Los dos formatos se usan a lo largo del curso.","Yes, and also training replicas. Both formats are used throughout the course."]},
 {q:["Que documentos preciso enviar?","¿Qué documentos debo enviar?","Which documents do I need?"],
  a:["Documento de identificação, antecedentes criminais (ou identidade militar/policial válida) e comprovante de experiência anterior, até 3 dias antes do curso.","Documento de identidad, antecedentes penales (o credencial militar/policial vigente) y comprobante de experiencia previa, hasta 3 días antes del curso.","Photo ID, a criminal record certificate (or a valid military/police ID) and proof of previous experience, up to 3 days before the course."]}],
 rel:["ddm","pmc"]
},

/* ---------------------------------------------------------------- CURSO DE INSTRUTOR */
instrutor:{
 civil:false, ordem:6, img:"inst.jpg", pos:"60% 35%",
 nome:["Curso de Instrutor de Armamento e Tiro","Curso de Instructor de Armamento y Tiro","Firearms Instructor Course"],
 curto:["Instrutor de Armamento e Tiro","Instructor de Armamento y Tiro","Firearms Instructor"],
 k:["Curso profissional · Ironside","Curso profesional · Ironside","Professional course · Ironside"],
 frase:["Aprenda a ensinar, e abra o caminho para o credenciamento.","Aprende a enseñar y abre el camino a la acreditación.","Learn to teach, and open the path to accreditation."],
 intro:["O curso forma novos instrutores e desenvolve a sua capacidade de aplicar o que sabe de armamento e tiro em sala e no estande. Também apresenta o método de treinamento da Ironside. É um curso exigido para quem quer prestar a prova de credenciamento federal de instrutor.","El curso forma nuevos instructores y desarrolla tu capacidad de aplicar lo que sabes de armamento y tiro en el aula y en el polígono. También presenta el método de entrenamiento de Ironside. Es un curso exigido para quien quiere presentarse al examen federal de acreditación de instructor.","The course trains new instructors and builds your ability to apply what you know about firearms and shooting in the classroom and on the range. It also introduces the Ironside training method. It is required for anyone who wants to take the federal instructor accreditation exam."],
 agenda:["Curso de Instrutor de Armamento e Tiro"],
 fatos:[
  [["Duração","Duración","Duration"],["8 dias","8 días","8 days"]],
  [["Formato","Formato","Format"],["Aulas, oficina de instrução e exercícios de armas","Clases, taller de instrucción y ejercicios de armas","Classes, teaching workshop and firearms drills"]],
  [["Local","Lugar","Location"],["CT Ironside · Macaíba/RN","CT Ironside · Macaíba/RN","Ironside Training Center · Macaíba/RN"]],
  [["Credenciamento federal","Acreditación federal","Federal accreditation"],["Este curso é pré-requisito para a prova","Este curso es requisito para el examen","This course is a prerequisite for the exam"]]],
 para:["Para quem trabalha ou quer trabalhar com instrução de tiro. Serve a policiais, militares, profissionais de segurança privada e ex-alunos da Ironside. Também é uma boa oportunidade para quem já instrui e quer subir de nível.","Para quien trabaja o quiere trabajar con instrucción de tiro. Sirve a policías, militares, profesionales de seguridad privada y exalumnos de Ironside. También es una buena oportunidad para quien ya instruye y quiere subir de nivel.","For anyone who works, or wants to work, in shooting instruction. It suits police, military, private-security professionals and Ironside alumni. It is also a good opportunity for those who already teach and want to level up."],
 pre:["Experiência mínima com armas de fogo (policiais, militares, profissionais de segurança privada ou ex-alunos da Ironside). O curso é pré-requisito para a prova de credenciamento federal. A prova é uma etapa à parte, e a aprovação depende do seu desempenho.","Experiencia mínima con armas de fuego (policías, militares, profesionales de seguridad privada o exalumnos de Ironside). El curso es requisito para el examen de acreditación federal. El examen es una etapa aparte y la aprobación depende de tu desempeño.","Minimum experience with firearms (police, military, private-security professionals or Ironside alumni). The course is a prerequisite for the federal accreditation exam. The exam is a separate step, and passing depends on your own performance."],
 aprende:[
  ["Conceitos de educação de adultos","Avaliação de competências e de melhoria individual","Escolha de ferramentas, instalações e equipamentos de ensino","Uso de apresentações no treinamento","Seleção de exercícios por nível de grupo e de aluno","Oficina de habilidades de ensino e de instrução","Exercícios avançados de armas","O método de treinamento da Ironside"],
  ["Conceptos de educación de adultos","Evaluación de competencias y de mejora individual","Elección de herramientas, instalaciones y equipos de enseñanza","Uso de presentaciones en el entrenamiento","Selección de ejercicios por nivel de grupo y de alumno","Taller de habilidades de enseñanza y de instrucción","Ejercicios avanzados de armas","El método de entrenamiento de Ironside"],
  ["Adult education concepts","Assessment of individual skills and improvement","Choosing teaching tools, facilities and equipment","Using presentations in training","Selecting drills for each group and student level","Teaching and instruction skills workshop","Advanced firearms drills","The Ironside training method"]],
 eu:["Fui o 01 da turma do curso de instrutores da Ironside, em 2020. Foi o começo do trabalho que faço hoje.","Fui el 01 del curso de instructores de Ironside, en 2020. Fue el comienzo del trabajo que hago hoy.","I finished first in the Ironside instructor course in 2020. It was the start of the work I do today."],
 inclui:[
  ["Dormitório, café da manhã, almoço e transfer","Certificado de conclusão","Treinamento no Centro de Treinamento da Ironside (Macaíba/RN)"],
  ["Dormitorio, desayuno, almuerzo y traslado","Certificado de finalización","Entrenamiento en el Centro de Entrenamiento de Ironside (Macaíba/RN)"],
  ["Dorm lodging, breakfast, lunch and transfer","Completion certificate","Training at the Ironside Training Center (Macaíba/RN)"]],
 levar:[
  ["Roupa tática e calçado resistente","Cinto resistente","Material para anotações","Itens de higiene pessoal e toalhas"],
  ["Ropa táctica y calzado resistente","Cinturón resistente","Material para notas","Artículos de higiene personal y toallas"],
  ["Tactical clothing and sturdy footwear","Sturdy belt","Note-taking materials","Toiletries and towels"]],
 faq:[
  {q:["O curso me credencia na Polícia Federal?","¿El curso me acredita ante la Policía Federal?","Does the course accredit me with the Federal Police?"],
   a:["O curso é exigido para quem quer prestar a prova de credenciamento federal de instrutor. Ele não substitui a prova: ela é uma etapa separada.","El curso es exigido para quien quiere presentarse al examen federal de acreditación de instructor. No sustituye el examen: es una etapa separada.","The course is required for anyone who wants to take the federal instructor accreditation exam. It does not replace the exam: that is a separate step."]},
  {q:["Que documentos preciso enviar?","¿Qué documentos debo enviar?","Which documents do I need?"],
   a:["Documento de identificação e antecedentes criminais (ou identidade militar/policial válida), além de comprovante de experiência com armas, até 3 dias antes do curso.","Documento de identidad y antecedentes penales (o credencial militar/policial vigente), además de comprobante de experiencia con armas, hasta 3 días antes del curso.","Photo ID and a criminal record certificate (or a valid military/police ID), plus proof of firearms experience, up to 3 days before the course."]}],
 rel:["ddm","cqb"]
},

/* ---------------------------------------------------------------- TCCC */
tccc:{
 civil:false, ordem:7, img:"", pos:"",
 nome:["TCCC – Atendimento Tático a Feridos em Combate","TCCC – Atención Táctica a Heridos en Combate","TCCC – Tactical Combat Casualty Care"],
 curto:["TCCC","TCCC","TCCC"],
 k:["Curso profissional · Ironside","Curso profesional · Ironside","Professional course · Ironside"],
 frase:["O que fazer nos primeiros minutos pode salvar uma vida.","Lo que hagas en los primeros minutos puede salvar una vida.","What you do in the first minutes can save a life."],
 intro:["O TCCC (Combat Lifesaver) ensina técnicas e estratégias baseadas em evidências para dar o melhor atendimento ao trauma no campo de batalha: do cuidado sob fogo à evacuação, com muita prática e simulação.","El TCCC (Combat Lifesaver) enseña técnicas y estrategias basadas en evidencia para dar la mejor atención al trauma en el campo de batalla: del cuidado bajo fuego a la evacuación, con mucha práctica y simulación.","TCCC (Combat Lifesaver) teaches evidence-based techniques and strategies to deliver the best trauma care on the battlefield: from care under fire to evacuation, with plenty of practice and simulation."],
 agenda:[],
 fatos:[
  [["Carga horária","Carga horaria","Course length"],["40 horas","40 horas","40 hours"]],
  [["Formato","Formato","Format"],["Aulas, exercícios práticos e simulação final","Clases, ejercicios prácticos y simulación final","Classes, hands-on drills and a final simulation"]],
  [["Local","Lugar","Location"],["CT Ironside · Macaíba/RN","CT Ironside · Macaíba/RN","Ironside Training Center · Macaíba/RN"]],
  [["Pré-requisito","Requisito previo","Prerequisite"],["Nenhum","Ninguno","None"]]],
 para:["Para policiais, militares e profissionais de segurança, e também para quem quer estar preparado para prestar os primeiros socorros em situações de trauma grave. Não é preciso ter formação na área da saúde.","Para policías, militares y profesionales de seguridad, y también para quien quiere estar preparado para prestar primeros auxilios en situaciones de trauma grave. No hace falta tener formación en el área de la salud.","For police, military and security professionals, and for anyone who wants to be ready to give first aid in severe trauma. No healthcare background is needed."],
 pre:["Nenhum.","Ninguno.","None."],
 aprende:[
  ["Princípios e aplicações do TCCC","Cuidado sob fogo","Avaliação tática de trauma","Controle de hemorragia massiva: torniquete e curativos hemostáticos","Gestão de vias aéreas e da respiração","Reconhecimento de choque e prevenção da hipotermia","Lesões de cabeça e lesões oculares","Analgesia e antibióticos, conforme o protocolo TCCC","Feridas, queimaduras e fraturas","Monitoramento de vítimas","Procedimentos de pré-evacuação e de evacuação","Exame final, com simulações em força contra força"],
  ["Principios y aplicaciones del TCCC","Atención bajo fuego","Evaluación táctica del trauma","Control de hemorragia masiva: torniquete y apósitos hemostáticos","Manejo de la vía aérea y de la respiración","Reconocimiento del shock y prevención de la hipotermia","Lesiones de cabeza y lesiones oculares","Analgesia y antibióticos, según el protocolo TCCC","Heridas, quemaduras y fracturas","Monitoreo de víctimas","Procedimientos de pre-evacuación y de evacuación","Examen final, con simulaciones en fuerza contra fuerza"],
  ["TCCC principles and applications","Care under fire","Tactical trauma assessment","Massive hemorrhage control: tourniquets and hemostatic dressings","Airway and breathing management","Recognizing shock and preventing hypothermia","Head and eye injuries","Analgesia and antibiotics, per the TCCC protocol","Wounds, burns and fractures","Casualty monitoring","Pre-evacuation and evacuation procedures","Final exam with force-on-force simulations"]],
 inclui:[
  ["Dormitório, café da manhã, almoço e transfer","Material de treinamento: torniquetes, curativos, manequins de via aérea e de pneumotórax, bolsas TCCC","Certificado de conclusão"],
  ["Dormitorio, desayuno, almuerzo y traslado","Material de entrenamiento: torniquetes, apósitos, maniquíes de vía aérea y de neumotórax, bolsas TCCC","Certificado de finalización"],
  ["Dorm lodging, breakfast, lunch and transfer","Training material: tourniquets, dressings, airway and pneumothorax manikins, TCCC medical bags","Completion certificate"]],
 levar:[
  ["Roupa tática ou uniforme","Lanterna de cabeça"],
  ["Ropa táctica o uniforme","Linterna de cabeza"],
  ["Tactical clothing or uniform","Headlamp"]],
 faq:[
  {q:["Preciso ser da área da saúde?","¿Necesito ser del área de la salud?","Do I need a healthcare background?"],
   a:["Não. O curso não tem pré-requisito e começa do básico.","No. El curso no tiene requisito previo y empieza desde lo básico.","No. The course has no prerequisite and starts from the basics."]},
  {q:["Quando é a próxima turma?","¿Cuándo es el próximo grupo?","When is the next class?"],
   a:["A data ainda será definida. Chame no WhatsApp para entrar na lista e ser avisado.","La fecha todavía se definirá. Escribe por WhatsApp para entrar en la lista y recibir el aviso.","The date has not been set yet. Message me on WhatsApp to join the list and be notified."]}],
 valores:[[["Turma","Grupo","Class"],"R$ 3.075",["Data a confirmar","Fecha por confirmar","Date to be confirmed"]]],
 rel:["pmc","cpo"]
},

/* ---------------------------------------------------------------- CPO */
cpo:{
 civil:false, ordem:8, img:"", pos:"",
 nome:["CPO – Proteção Executiva e de Dignitários","CPO – Protección Ejecutiva y de Dignatarios","CPO – Close Protection Operator"],
 curto:["CPO","CPO","CPO"],
 k:["Curso profissional · Ironside · Certificação Highfield","Curso profesional · Ironside · Certificación Highfield","Professional course · Ironside · Highfield certification"],
 frase:["Formação completa para atuar como operador de proteção próxima.","Formación completa para actuar como operador de protección cercana.","Complete training to work as a close protection operator."],
 intro:["O CPO dá o conhecimento teórico e as habilidades práticas para trabalhar como agente de proteção próxima. Tem o mínimo de teoria e o máximo de exercícios práticos e realistas, e cobre as áreas executiva e de dignitários.","El CPO da el conocimiento teórico y las habilidades prácticas para trabajar como agente de protección cercana. Tiene el mínimo de teoría y el máximo de ejercicios prácticos y realistas, y cubre las áreas ejecutiva y de dignatarios.","CPO gives you the theory and the hands-on skills to work as a close protection agent. It has minimal theory and maximum realistic, practical drills, and covers both the executive and dignitary fields."],
 agenda:[],
 fatos:[
  [["Carga horária","Carga horaria","Course length"],["140 horas","140 horas","140 hours"]],
  [["Certificação","Certificación","Certification"],["Highfield, nível 3","Highfield, nivel 3","Highfield, level 3"]],
  [["Local","Lugar","Location"],["CT Ironside · Macaíba/RN","CT Ironside · Macaíba/RN","Ironside Training Center · Macaíba/RN"]],
  [["Pré-requisito","Requisito previo","Prerequisite"],["Nenhum","Ninguno","None"]]],
 para:["Para quem quer trabalhar como agente de proteção próxima, no Brasil ou no exterior, e para profissionais de segurança que querem formalizar e ampliar a sua formação.","Para quien quiere trabajar como agente de protección cercana, en Brasil o en el exterior, y para profesionales de seguridad que quieren formalizar y ampliar su formación.","For anyone who wants to work as a close protection agent, in Brazil or abroad, and for security professionals who want to formalize and expand their training."],
 pre:["Nenhum. Você pode começar do zero.","Ninguno. Puedes empezar desde cero.","None. You can start from scratch."],
 aprende:[
  ["Planejamento, preparação e suporte a uma operação de proteção próxima","Trabalho como operador de proteção próxima","Gestão de conflitos","Avaliação de ameaças e análise de risco","Formações de proteção","Chegadas e partidas","Código de vestimenta e etiqueta","Segurança e táticas de baixo perfil","Combate desarmado","Armas de fogo táticas: pistola e carabina, com munição real","Exercícios de cobertura e evacuação sob ataque","Trabalho avançado de reconhecimento e planejamento","Líder de equipe: funções e responsabilidades","Radiocomunicação e procedimentos de comboio","Exercício final: simulação em cidade, em situações reais do dia a dia"],
  ["Planificación, preparación y apoyo a una operación de protección cercana","Trabajo como operador de protección cercana","Gestión de conflictos","Evaluación de amenazas y análisis de riesgo","Formaciones de protección","Llegadas y salidas","Código de vestimenta y etiqueta","Seguridad y tácticas de bajo perfil","Combate sin armas","Armas de fuego tácticas: pistola y carabina, con munición real","Ejercicios de cobertura y evacuación bajo ataque","Trabajo avanzado de reconocimiento y planificación","Líder de equipo: funciones y responsabilidades","Radiocomunicación y procedimientos de convoy","Ejercicio final: simulación en ciudad, en situaciones reales del día a día"],
  ["Planning, preparing and supporting a close protection operation","Working as a close protection operator","Conflict management","Threat assessment and risk analysis","Protection formations","Arrivals and departures","Dress code and etiquette","Low-profile security and tactics","Unarmed combat","Tactical firearms: pistol and carbine, live ammunition","Cover and evacuation drills under attack","Advanced reconnaissance and planning work","Team leader: roles and responsibilities","Radio communication and convoy procedures","Final exercise: city simulation in real everyday situations"]],
 inclui:[
  ["Dormitório, café da manhã, almoço e transfer","Certificação Highfield, nível 3","Treinamento no Centro de Treinamento da Ironside (Macaíba/RN)"],
  ["Dormitorio, desayuno, almuerzo y traslado","Certificación Highfield, nivel 3","Entrenamiento en el Centro de Entrenamiento de Ironside (Macaíba/RN)"],
  ["Dorm lodging, breakfast, lunch and transfer","Highfield level 3 certification","Training at the Ironside Training Center (Macaíba/RN)"]],
 levar:[
  ["Foto de rosto, tipo passaporte","Roupas casuais (sem jeans), de chuva e de negócios: calça, blazer, gravata e sapatos apropriados","Calça cargo tática e cinto tático resistente","Tênis esportivo e uniforme esportivo"],
  ["Foto de rostro, tipo pasaporte","Ropa casual (sin jeans), de lluvia y de negocios: pantalón, blazer, corbata y zapatos apropiados","Pantalón cargo táctico y cinturón táctico resistente","Zapatillas deportivas y uniforme deportivo"],
  ["Passport-style face photo","Casual clothes (no jeans), rain gear and business attire: trousers, blazer, tie and proper shoes","Tactical cargo pants and a sturdy tactical belt","Sports shoes and sportswear"]],
 faq:[
  {q:["Quando é a próxima turma?","¿Cuándo es el próximo grupo?","When is the next class?"],
   a:["A data ainda será definida. Chame no WhatsApp para entrar na lista e ser avisado. Se você quer o programa completo, veja também o FORGE.","La fecha todavía se definirá. Escribe por WhatsApp para entrar en la lista y recibir el aviso. Si quieres el programa completo, mira también FORGE.","The date has not been set yet. Message me on WhatsApp to join the list and be notified. If you want the full program, see FORGE too."]},
  {q:["Por que levar roupa de negócios?","¿Por qué llevar ropa de negocios?","Why bring business clothes?"],
   a:["Porque parte dos exercícios práticos é de proteção em situações reais do dia a dia, em que o operador precisa se vestir e se comportar como o ambiente exige.","Porque parte de los ejercicios prácticos es de protección en situaciones reales del día a día, en las que el operador debe vestirse y comportarse como exige el entorno.","Because part of the practical exercises is protection in real everyday situations, where the operator has to dress and behave the way the setting requires."]}],
 valores:[[["Turma","Grupo","Class"],"R$ 13.750",["Data a confirmar","Fecha por confirmar","Date to be confirmed"]]],
 rel:["forge","pmc"]
},

/* ---------------------------------------------------------------- FORGE */
forge:{
 civil:false, ordem:9, img:"", pos:"",
 nome:["FORGE 2027 – CPO + PMC + PSD","FORGE 2027 – CPO + PMC + PSD","FORGE 2027 – CPO + PMC + PSD"],
 curto:["FORGE 2027","FORGE 2027","FORGE 2027"],
 k:["Programa completo · Ironside","Programa completo · Ironside","Complete program · Ironside"],
 frase:["Três formações em um único programa.","Tres formaciones en un solo programa.","Three certifications in one program."],
 intro:["O FORGE reúne CPO, PMC e PSD em um programa só: proteção próxima, proteção em ambiente hostil e segurança pessoal. Você começa estudando online, no seu ritmo, e depois faz a parte presencial no Centro de Treinamento da Ironside.","FORGE reúne CPO, PMC y PSD en un solo programa: protección cercana, protección en entornos hostiles y seguridad personal. Empiezas estudiando en línea, a tu ritmo, y después haces la parte presencial en el Centro de Entrenamiento de Ironside.","FORGE brings CPO, PMC and PSD together in one program: close protection, protection in hostile environments and personal security. You start by studying online, at your own pace, and then complete the in-person part at the Ironside Training Center."],
 agenda:[],
 fatos:[
  [["Carga horária","Carga horaria","Course length"],["230 horas no total","230 horas en total","230 hours in total"]],
  [["Formato","Formato","Format"],["180 horas online e 50 horas presenciais","180 horas en línea y 50 horas presenciales","180 hours online and 50 hours in person"]],
  [["Matrículas","Inscripciones","Enrollment"],["A partir de 26/12/2026","Desde el 26/12/2026","From 26/12/2026"]],
  [["Local da parte presencial","Lugar de la parte presencial","In-person location"],["CT Ironside · Macaíba/RN","CT Ironside · Macaíba/RN","Ironside Training Center · Macaíba/RN"]]],
 para:["Para quem quer uma formação completa em proteção, de uma vez só: profissionais de segurança, militares, policiais e quem pretende atuar como operador de proteção.","Para quien quiere una formación completa en protección, de una sola vez: profesionales de seguridad, militares, policías y quien pretende actuar como operador de protección.","For anyone who wants complete protection training in one go: security professionals, military, police and those who intend to work as protection operators."],
 pre:["Fale comigo no WhatsApp para saber como o programa se aplica ao seu perfil e à sua experiência.","Habla conmigo por WhatsApp para saber cómo se aplica el programa a tu perfil y a tu experiencia.","Message me on WhatsApp to find out how the program fits your profile and experience."],
 aprende:[
  ["CPO: planejamento e execução de operações de proteção próxima, formações, chegadas e partidas, baixo perfil, combate desarmado e tiro tático","PMC: proteção em ambientes hostis, formações a pé, comboio e escolta, reconhecimento de rotas e atendimento pré-hospitalar em alto risco","PSD: análise de ameaça, avaliação de vulnerabilidade, plano operacional de proteção, embarque e desembarque de comboios e proteção direta, móvel e estática","Tiro tático com pistola e carabina","Comunicação e trabalho em equipe","Exercícios em força contra força e simulações realistas"],
  ["CPO: planificación y ejecución de operaciones de protección cercana, formaciones, llegadas y salidas, bajo perfil, combate sin armas y tiro táctico","PMC: protección en entornos hostiles, formaciones a pie, convoy y escolta, reconocimiento de rutas y atención prehospitalaria en alto riesgo","PSD: análisis de amenazas, evaluación de vulnerabilidad, plan operativo de protección, abordaje y descenso de convoyes y protección directa, móvil y estática","Tiro táctico con pistola y carabina","Comunicación y trabajo en equipo","Ejercicios en fuerza contra fuerza y simulaciones realistas"],
  ["CPO: planning and running close protection operations, formations, arrivals and departures, low profile, unarmed combat and tactical shooting","PMC: protection in hostile environments, foot formations, convoys and escort, route reconnaissance and pre-hospital care in high-risk settings","PSD: threat analysis, vulnerability assessment, protection operational plan, convoy boarding and dismounting, and direct, mobile and static protection","Tactical shooting with pistol and carbine","Communication and teamwork","Force-on-force drills and realistic simulations"]],
 inclui:[
  ["Parte online, com 180 horas, para estudar no seu ritmo","Parte presencial, com 50 horas, no Centro de Treinamento da Ironside","Dormitório, café da manhã, almoço e transfer durante a parte presencial"],
  ["Parte en línea, con 180 horas, para estudiar a tu ritmo","Parte presencial, con 50 horas, en el Centro de Entrenamiento de Ironside","Dormitorio, desayuno, almuerzo y traslado durante la parte presencial"],
  ["Online part, 180 hours, to study at your own pace","In-person part, 50 hours, at the Ironside Training Center","Dorm lodging, breakfast, lunch and transfer during the in-person part"]],
 levar:[
  ["Para a parte presencial, o mesmo material do CPO e do PMC: roupas táticas e de negócios, cinto tático, protetores de joelho e cotovelo, lanterna e óculos de sol","A lista completa é enviada na matrícula"],
  ["Para la parte presencial, el mismo material del CPO y del PMC: ropa táctica y de negocios, cinturón táctico, rodilleras y coderas, linterna y gafas de sol","La lista completa se envía al inscribirte"],
  ["For the in-person part, the same gear as CPO and PMC: tactical and business clothing, tactical belt, knee and elbow pads, flashlight and sunglasses","The full list is sent when you enroll"]],
 faq:[
  {q:["Como funciona a parte online?","¿Cómo funciona la parte en línea?","How does the online part work?"],
   a:["Você estuda no seu ritmo, antes da parte presencial. Os detalhes da plataforma e do calendário são passados na matrícula.","Estudias a tu ritmo, antes de la parte presencial. Los detalles de la plataforma y del calendario se entregan al inscribirte.","You study at your own pace, before the in-person part. Platform and calendar details are given when you enroll."]},
  {q:["Quando começa?","¿Cuándo empieza?","When does it start?"],
   a:["As matrículas abrem em 26/12/2026. Chame no WhatsApp para garantir o seu lugar e receber as datas da parte presencial.","Las inscripciones abren el 26/12/2026. Escribe por WhatsApp para asegurar tu lugar y recibir las fechas de la parte presencial.","Enrollment opens on 26/12/2026. Message me on WhatsApp to secure your spot and get the in-person dates."]}],
 valores:[[["Programa completo","Programa completo","Complete program"],"R$ 16.702",["Matrículas a partir de 26/12/2026","Inscripciones desde el 26/12/2026","Enrollment opens 26/12/2026"]]],
 rel:["cpo","pmc"]
}
};
