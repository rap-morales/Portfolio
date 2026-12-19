/* =====================================================================
   CURSOS E AGENDA – Raphael Morales Simões
   Este arquivo guarda só os dados: o catálogo de cursos e valores e a agenda de turmas.
   O index.html lê este arquivo. Para mudar datas, valores ou cursos, edite só aqui.
   Datas no formato dd/mm/aaaa. Curso de vários dias: use "data" (início) e "fim".
   Vagas: mostrar só o máximo, nunca o mínimo.
   ===================================================================== */
/* Usado pelo site novo (index.html) e pelo portfólio (portfolio.html). */
var CURSOS_EXEMPLO = false;  /* turmas reais jan–mar/2027 (Raphael, 13/12/2026). Mostrar só o máximo de vagas. */
var IRONSIDE_INCLUI = {pt:"10 horas · 100 tiros · Arma · Almoço · Camiseta · Boné · Certificado Ironside",es:"10 horas · 100 disparos · Arma · Almuerzo · Camiseta · Gorra · Certificado Ironside",en:"10 hours · 100 rounds · Firearm provided · Lunch · T-shirt · Cap · Ironside certificate"};
var PRO_INCLUI = {pt:"Curso de vários dias · Dormitório, café da manhã, almoço e transfer inclusos",es:"Curso de varios días · Dormitorio, desayuno, almuerzo y traslado incluidos",en:"Multi-day course · Dorm lodging, breakfast, lunch and transfer included"};
var ATITUDE_INCLUI = {pt:"6 horas · 75 tiros inclusos · Arma · Boné · Certificado",es:"6 horas · 75 disparos incluidos · Arma · Gorra · Certificado",en:"6 hours · 75 rounds included · Firearm provided · Cap · Certificate"};
var CURSOS = [
  {nome:"Combat Handgun Fundaments", data:"16/01/2027", local:"CT Ironside – Natal/Macaíba-RN", valor:"R$ 950,00", vagas:"14", det:IRONSIDE_INCLUI, logo:"logo-ironside.jpg"},
  {nome:"Fundamentos", data:"17/01/2027", local:"Clube do Tiro Atitude – Pirangi do Norte, Parnamirim/RN", valor:"R$ 770,00", vagas:"8", det:ATITUDE_INCLUI, logo:"logo-clube-atitude.jpg"},
  {nome:"Combat Handgun Concealed Carry (porte velado)", data:"23/01/2027", local:"CT Ironside – Natal/Macaíba-RN", valor:"R$ 1.200,00", vagas:"14", det:IRONSIDE_INCLUI, logo:"logo-ironside.jpg"},
  {nome:"Porte Velado", data:"30/01/2027", local:"Clube do Tiro Atitude – Pirangi do Norte, Parnamirim/RN", valor:"R$ 770,00", vagas:"8", det:ATITUDE_INCLUI, logo:"logo-clube-atitude.jpg"},
  {nome:"Combat Handgun Fundaments", data:"31/01/2027", local:"CT Ironside – Natal/Macaíba-RN", valor:"R$ 950,00", vagas:"14", det:IRONSIDE_INCLUI, logo:"logo-ironside.jpg"},
  {nome:"Porte Velado", data:"20/02/2027", local:"Clube do Tiro Atitude – Pirangi do Norte, Parnamirim/RN", valor:"R$ 770,00", vagas:"8", det:ATITUDE_INCLUI, logo:"logo-clube-atitude.jpg"},
  {nome:"PMC Course – Proteção de Dignitários em Áreas de Alto Risco", data:"21/02/2027", fim:"27/02/2027", local:"CT Ironside – Natal/Macaíba-RN", valor:"R$ 9.015,00", det:PRO_INCLUI, logo:"logo-ironside.jpg", pro:true},
  {nome:"Combat Handgun Concealed Carry (porte velado)", data:"06/03/2027", local:"CT Ironside – Natal/Macaíba-RN", valor:"R$ 1.200,00", vagas:"14", det:IRONSIDE_INCLUI, logo:"logo-ironside.jpg"},
  {nome:"Porte Velado", data:"07/03/2027", local:"Clube do Tiro Atitude – Pirangi do Norte, Parnamirim/RN", valor:"R$ 770,00", vagas:"8", det:ATITUDE_INCLUI, logo:"logo-clube-atitude.jpg"},
  {nome:"DDM – Atirador Defensivo Designado", data:"08/03/2027", fim:"12/03/2027", local:"CT Ironside – Natal/Macaíba-RN", valor:"R$ 6.600,00", det:PRO_INCLUI, logo:"logo-ironside.jpg", pro:true},
  {nome:"Fundamentos", data:"13/03/2027", local:"Clube do Tiro Atitude – Pirangi do Norte, Parnamirim/RN", valor:"R$ 770,00", vagas:"8", det:ATITUDE_INCLUI, logo:"logo-clube-atitude.jpg"},
  {nome:"Curso de Instrutor de Armamento e Tiro", data:"14/03/2027", fim:"21/03/2027", local:"CT Ironside – Natal/Macaíba-RN", valor:"R$ 6.900,00", det:PRO_INCLUI, logo:"logo-ironside.jpg", pro:true},
  {nome:"CQB – Close Quarters Battle", data:"15/03/2027", fim:"19/03/2027", local:"CT Ironside – Natal/Macaíba-RN", valor:"R$ 6.000,00", det:PRO_INCLUI, logo:"logo-ironside.jpg", pro:true},
  {nome:"Combat Handgun Fundaments", data:"21/03/2027", local:"CT Ironside – Natal/Macaíba-RN", valor:"R$ 950,00", vagas:"14", det:IRONSIDE_INCLUI, logo:"logo-ironside.jpg"},
  {nome:"Sobrevivência Urbana", data:"30/03/2027", fim:"03/04/2027", local:"CT Ironside – Natal/Macaíba-RN", valor:"R$ 4.950,00", det:PRO_INCLUI, logo:"logo-ironside.jpg", pro:true}
];

var INC={pt:"100 tiros · Arma · Almoço · Camiseta · Boné · Certificado Ironside",es:"100 disparos · Arma · Almuerzo · Camiseta · Gorra · Certificado Ironside",en:"100 rounds · Firearm provided · Lunch · T-shirt · Cap · Ironside certificate"};
var MULTI={pt:"Curso de vários dias · Dormitório, café da manhã, almoço e transfer inclusos",es:"Curso de varios días · Dormitorio, desayuno, almuerzo y traslado incluidos",en:"Multi-day course · Dorm lodging, breakfast, lunch and transfer included"};
var INC10={pt:"10 horas · "+INC.pt,es:"10 horas · "+INC.es,en:"10 hours · "+INC.en};
var CATALOGO = {
 ironside:{logo:"logo-ironside.jpg", grupos:[
  {id:"civis", itens:[
   {nome:"Combat Handgun Fundaments", valor:"R$ 950,00", det:INC10},
   {nome:{pt:"Combat Handgun Concealed Carry (porte velado)",es:"Combat Handgun Concealed Carry (portación oculta)",en:"Combat Handgun Concealed Carry"}, agenda:"Combat Handgun Concealed Carry (porte velado)", valor:"R$ 1.200,00", det:INC10},
   {nome:{pt:"Combat Handgun VCQB (combate veicular)",es:"Combat Handgun VCQB (combate vehicular)",en:"Combat Handgun VCQB (vehicle combat)"}, agenda:"Combat Handgun VCQB (combate veicular)", valor:"R$ 1.300,00", det:INC10},
   {nome:"Combat Handgun Under Pressure", valor:"R$ 300,00", det:INC},
   {nome:"Combat Handgun Low Light", valor:"R$ 1.099,00", det:INC},
   {nome:"Combat Handgun Home Defense", valor:"R$ 1.200,00", det:INC}]},
  {id:"profissionais", itens:[
   {nome:"TCCC", valor:"R$ 3.075,00"},
   {nome:"DDM", agenda:"DDM – Atirador Defensivo Designado", valor:"R$ 6.600,00", det:MULTI},
   {nome:{pt:"CQB (Fundamentos)",es:"CQB (Fundamentos)",en:"CQB (Fundamentals)"}, agenda:"CQB – Close Quarters Battle", valor:"R$ 6.000,00", det:MULTI},
   {nome:{pt:"Formação de Instrutores",es:"Formación de Instructores",en:"Instructor Training"}, agenda:"Curso de Instrutor de Armamento e Tiro", valor:"R$ 6.900,00", det:MULTI},
   {nome:"PMC", agenda:"PMC Course – Proteção de Dignitários em Áreas de Alto Risco", valor:"R$ 9.015,00", det:MULTI},
   {nome:{pt:"Sobrevivência Urbana",es:"Supervivencia Urbana",en:"Urban Survival"}, agenda:"Sobrevivência Urbana", valor:"R$ 4.950,00", det:MULTI},
   {nome:"CPO", valor:"R$ 13.750,00", det:MULTI},
   {nome:{pt:"CNTO (Urbano/Rural)",es:"CNTO (Urbano/Rural)",en:"CNTO (Urban/Rural)"}, valor:{pt:"Sob consulta",es:"A consultar",en:"On request"}},
   {nome:"FORGE 2027", valor:"R$ 16.702,00", det:{pt:"Programa completo CPO + PMC + PSD · 230 h (180 h on-line + 50 h presenciais) · Matrículas a partir de 26/12/2026",es:"Programa completo CPO + PMC + PSD · 230 h (180 h en línea + 50 h presenciales) · Inscripciones desde el 26/12/2026",en:"Full program CPO + PMC + PSD · 230 h (180 h online + 50 h in person) · Enrollment opens 26/12/2026"}}]}]},
 atitude:{logo:"logo-clube-atitude.jpg", mapa:"https://maps.app.goo.gl/AiSadM6QC79AtJEdA", grupos:[
  {id:"atitude", itens:[
   {nome:{pt:"Fundamentos",es:"Fundamentos",en:"Fundamentals"}, valor:"R$ 770,00", det:{pt:"6 horas · 75 tiros inclusos · Arma · Boné · Certificado",es:"6 horas · 75 disparos incluidos · Arma · Gorra · Certificado",en:"6 hours · 75 rounds included · Firearm provided · Cap · Certificate"}},
   {nome:{pt:"Porte Velado",es:"Portación Oculta",en:"Concealed Carry"}, valor:"R$ 770,00", det:{pt:"6 horas · 75 tiros inclusos · Arma · Boné · Certificado",es:"6 horas · 75 disparos incluidos · Arma · Gorra · Certificado",en:"6 hours · 75 rounds included · Firearm provided · Cap · Certificate"}}]}]}
};


/* =====================================================================
   LIGAÇÃO COM AS PÁGINAS DE CURSO (curso.html)
   Faz o botão "Ver o curso" e os cartões dos cursos profissionais do index.html
   abrirem a página de detalhes de cada curso. Não mexe em mais nada.
   Ordem dos cartões profissionais no index: PMC, DDM, Instrutor, CQB, Sobrevivência Urbana,
   TCCC, CPO, CNTO, FORGE (Sobrevivência Urbana e CNTO seguem pelo WhatsApp).
   ===================================================================== */
(function(){
  var ORDEM=['pmc','ddm','instrutor','cqb',null,'tccc','cpo',null,'forge'];
  function href(id){var l='';try{l=localStorage.getItem('lang')||''}catch(e){}return 'curso.html?c='+id+(l&&l!=='pt'?'&lang='+l:'')}
  document.addEventListener('click',function(e){
    if(!document.getElementById('pros'))return;
    var b=e.target.closest&&e.target.closest('[data-open]');if(!b)return;
    e.stopPropagation();e.preventDefault();
    try{gtag('event','interesse_curso',{curso:b.dataset.open})}catch(x){}
    location.href=href(b.dataset.open);
  },true);
  function ajusta(){
    var el=document.getElementById('pros');if(!el)return;
    [].forEach.call(el.children,function(a,i){
      var id=ORDEM[i];if(!id||a.tagName!=='A')return;
      var h=href(id);if(a.getAttribute('href')!==h){a.setAttribute('href',h);a.removeAttribute('target');a.removeAttribute('rel');}
    });
  }
  document.addEventListener('DOMContentLoaded',function(){
    ajusta();var el=document.getElementById('pros');
    if(el)new MutationObserver(ajusta).observe(el,{childList:true});
  });
})();
