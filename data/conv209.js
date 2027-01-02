/* Stage 209 lazy: writing correction + conversation training.
   Loaded on lesson/conversation routes only (app.min budget). */
(()=>{const H=window.MF209H;const{esc,icon,speakBtn,toast,addXP,shuffle,$}=H;const main=H.getMain();
/* ===== Stage 209: writing correction (rule-based, honest) =====
   A transparent on-device checker for the most common learner errors
   (accents, elision, punctuation, a few agreement patterns). It is a
   training aid, NOT a teacher and NOT an official grade — the UI says
   so. Never wired into exam writing boxes (that would be cheating). */
const FR_SAFE_FIXES=[
 [/\bparceque\b/gi,'parce que','parce que كلمتين'],
 /* c'est ce que is correct French; only the question form needs hyphens */
 [/(?<!\bc['’])\best ce que\b/gi,'est-ce que','est-ce que بشرطات'],
 [/\baujourd hui\b/gi,"aujourd'hui","aujourd'hui بفاصلة علوية"],
 [/\bd accord\b/gi,"d'accord","d'accord بفاصلة علوية"],
 [/\bs il vous pla[iî]t\b/gi,"s'il vous plaît","s'il vous plaît"],
 /* Unicode boundaries, not \b: JS \b fires after ê, so fenêtres
    used to become fenêtrès. */
 [/(?<![\p{L}])tres bien(?![\p{L}])/giu,'très bien','très bien عليها accent grave',4],
 [/(?<![\p{L}])tres(?![\p{L}])/giu,'très','très عليها accent grave',4],
 [/\bdeja\b/gi,'déjà','déjà عليها accents',4],
 [/\bfrancais\b/gi,'français','français فيها ç',4],
 [/\bfrancaise\b/gi,'française','française فيها ç',4],
 [/\bapres\b/gi,'après','après عليها accent grave',4],
 [/\betudiante\b/gi,'étudiante','étudiante عليها accent',4],
 [/\betudiant\b/gi,'étudiant','étudiant عليها accent',4],
 [/\beleve\b/gi,'élève','élève عليها accents',4],
 [/\becole\b/gi,'école','école عليها accent',4],
 [/\buniversite\b/gi,'université','université عليها accent',4],
 [/\bbibliotheque\b/gi,'bibliothèque','bibliothèque عليها accent',4],
 [/\bhopital\b/gi,'hôpital','hôpital عليها accent',4],
 [/\binteressant\b/gi,'intéressant','intéressant عليها accent',4],
 [/\binteressante\b/gi,'intéressante','intéressante عليها accent',4],
 [/\bje suis aller\b/gi,'je suis allé','مع être بنستخدم اسم المفعول allé'],
 [/\btu es aller\b/gi,'tu es allé','مع être بنستخدم اسم المفعول allé'],
 [/\bil est aller\b/gi,'il est allé','مع être بنستخدم اسم المفعول allé'],
 [/\belle est aller\b/gi,'elle est allée','مع être والمؤنث: allée'],
 [/\bje vais a\b/gi,'je vais à','à عليها accent لما تكون حرف جر'],
 [/\bje habite\b/gi,"j'habite","j'habite — حذف e قبل حرف متحرك"],
 [/\bje aime\b/gi,"j'aime","j'aime — حذف e قبل حرف متحرك"],
 [/\bje ai\b/gi,"j'ai","j'ai — حذف e قبل حرف متحرك"],
 [/\bje etudie\b/gi,"j'étudie","j'étudie — حذف e وaccent"],
 [/\ble ecole\b/gi,"l'école","l'école — حذف e قبل حرف متحرك"],
 [/\bla ecole\b/gi,"l'école","l'école — حذف e قبل حرف متحرك"],
 [/\bcest\b/gi,"c'est","c'est بفاصلة علوية"],
 [/(?<![\p{L}])(à|À|en|En|de|De|pour|Pour|vers|Vers) paris(?![\p{L}])/gu,'$1 Paris','Paris اسم مدينة بحرف كبير',2],
 [/\bfrance\b/g,'France','France اسم بلد بحرف كبير',2],
 [/\begypte\b/gi,'Égypte','Égypte اسم بلد بحرف كبير وaccent',2],
 [/\bje suis (\d+) ans\b/gi,"j'ai $1 ans",'العمر بـavoir مش être: j\'ai … ans'],
 [/\bil a allé(?![\p{L}])/giu,'il est allé','فعل aller بيتصرف مع être في الماضي: il est allé'],
 [/\belle a allée(?![\p{L}])/giu,'elle est allée','فعل aller بيتصرف مع être في الماضي: elle est allée'],
 [/(?<![\p{L}])[aà] le école(?![\p{L}])/giu,"à l'école",'قبل حرف متحرك le بتبقى l\' : à l\'école'],
 [/(?<![\p{L}])[aà] le marché(?![\p{L}])/giu,'au marché','à + le بتندمج وتبقى au: au marché'],
 [/(?<![\p{L}])[aà] les amis(?![\p{L}])/giu,'aux amis','à + les بتندمج وتبقى aux: aux amis'],
 [/\btu es (\d+) ans\b/gi,'tu as $1 ans','العمر بـavoir مش être: tu as … ans'],
 [/(?<![\p{L}])[aà] la université(?![\p{L}])/giu,"à l'université",'قبل حرف متحرك la بتبقى l\' : à l\'université'],
 [/\bles enfant joue\b/gi,'les enfants jouent','بعد les الاسم والفعل جمع: les enfants jouent']];

/* ===== Stage 213-214: model-sentence bank (A1-C2) =====
   Compact bundled generator: correct templates x lexicon expand on-device
   to >100,000 model sentences, so the site adds no thousands of files and
   stays under the Cloudflare file cap. The bank is a reference for the
   nearest correct model; rules below decide errors. An unseen correct
   sentence is never declared wrong merely because it is absent. */
const WB_SUBJ=[['je',0],['tu',1],['il',2],['elle',2],['nous',3],['vous',4],['ils',5],['elles',5]];
const WB_VERBS=[ // infinitive, present forms je/tu/il/nous/vous/ils, participle
 ['parler',['parle','parles','parle','parlons','parlez','parlent'],'parlé'],
 ['regarder',['regarde','regardes','regarde','regardons','regardez','regardent'],'regardé'],
 ['écouter',['écoute','écoutes','écoute','écoutons','écoutez','écoutent'],'écouté'],
 ['étudier',['étudie','étudies','étudie','étudions','étudiez','étudient'],'étudié'],
 ['préparer',['prépare','prépares','prépare','préparons','préparez','préparent'],'préparé'],
 ['visiter',['visite','visites','visite','visitons','visitez','visitent'],'visité'],
 ['acheter',['achète','achètes','achète','achetons','achetez','achètent'],'acheté'],
 ['chercher',['cherche','cherches','cherche','cherchons','cherchez','cherchent'],'cherché'],
 ['aimer',['aime','aimes','aime','aimons','aimez','aiment'],'aimé'],
 ['préférer',['préfère','préfères','préfère','préférons','préférez','préfèrent'],'préféré'],
 ['lire',['lis','lis','lit','lisons','lisez','lisent'],'lu'],
 ['écrire',['écris','écris','écrit','écrivons','écrivez','écrivent'],'écrit'],
 ['apprendre',['apprends','apprends','apprend','apprenons','apprenez','apprennent'],'appris'],
 ['comprendre',['comprends','comprends','comprend','comprenons','comprenez','comprennent'],'compris'],
 ['faire',['fais','fais','fait','faisons','faites','font'],'fait'],
 ['prendre',['prends','prends','prend','prenons','prenez','prennent'],'pris'],
 ['voir',['vois','vois','voit','voyons','voyez','voient'],'vu'],
 ['connaître',['connais','connais','connaît','connaissons','connaissez','connaissent'],'connu'],
 ['suivre',['suis','suis','suit','suivons','suivez','suivent'],'suivi'],
 ['choisir',['choisis','choisis','choisit','choisissons','choisissez','choisissent'],'choisi'],
 ['découvrir',['découvre','découvres','découvre','découvrons','découvrez','découvrent'],'découvert'],
 ['explorer',['explore','explores','explore','explorons','explorez','explorent'],'exploré'],
 ['analyser',['analyse','analyses','analyse','analysons','analysez','analysent'],'analysé'],
 ['mémoriser',['mémorise','mémorises','mémorise','mémorisons','mémorisez','mémorisent'],'mémorisé'],
 ['réviser',['révise','révises','révise','révisons','révisez','révisent'],'révisé'],
 ['consulter',['consulte','consultes','consulte','consultons','consultez','consultent'],'consulté']];
const WB_OBJ=['le français','la grammaire','un livre intéressant','une histoire courte','le journal','la leçon','un film français','une chanson douce','le vocabulaire nouveau','la prononciation','un exercice difficile','une question importante','le texte complet','la culture française','un projet utile','une lettre claire','le dialogue','la littérature','un article récent','une méthode efficace','un résumé clair','une règle simple','un texte court','une vidéo éducative','le programme du cours','une fiche pratique','un exemple concret','la structure de la phrase'];
const WB_PLACE=['à la maison','à l’école','au bureau','à la bibliothèque','dans la classe','au marché','dans le parc','à Paris','en France','chez un ami','dans un café','à l’université','à la campagne','dans un village','au centre-ville','dans une librairie'];
const WB_TIME=['chaque jour','le matin','le soir','cette semaine','avec attention','avec plaisir','sans stress','régulièrement','souvent','depuis un mois','chaque semaine','pendant les vacances','après le cours','avant l’examen'];
const WB_AVOIR=['ai','as','a','avons','avez','ont'];
const WB_ETRE=['suis','es','est','sommes','êtes','sont'];
const WB_ALLER=['vais','vas','va','allons','allez','vont'];
const WB_SUBJONCTIF={parler:['parle','parles','parle','parlions','parliez','parlent'],étudier:['étudie','étudies','étudie','étudiions','étudiiez','étudient'],lire:['lise','lises','lise','lisions','lisiez','lisent'],écrire:['écrive','écrives','écrive','écrivions','écriviez','écrivent'],apprendre:['apprenne','apprennes','apprenne','apprenions','appreniez','apprennent'],faire:['fasse','fasses','fasse','fassions','fassiez','fassent'],prendre:['prenne','prennes','prenne','prenions','preniez','prennent'],voir:['voie','voies','voie','voyions','voyiez','voient']};
const wbCap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const wbJe=(subj,verb)=>subj==='je'&&/^[aeiouyàâéèêëîïôùûh]/i.test(verb)?"j’"+verb:subj+' '+verb;
/* Stage 214: virtual bank, up to ~1M generated model sentences.
   Sentences are NOT stored as a million texts (that would hang phones);
   they are generated on-device from correct templates x lexicon, bundled
   in this one file. Count below is the exact combinatorial total of the
   templates nearestModel() can construct. Rules still decide errors; an
   unseen correct sentence is never wrong merely because it is absent. */
const WB_S=WB_SUBJ.length,WB_V=WB_VERBS.length,WB_O=WB_OBJ.length,WB_P=WB_PLACE.length,WB_T=WB_TIME.length;
const WB_BASE=WB_S*WB_V*WB_O; // subject x verb x object
const WB_COUNT=
 WB_BASE                 // present
 +WB_BASE*WB_P           // present + place
 +WB_BASE*WB_T           // present + time
 +WB_BASE                // past + hier
 +WB_BASE                // future + demain
 +WB_BASE                // parce que c'est utile
 +WB_BASE                // quand ... je comprends mieux
 +WB_S*WB_O*WB_P*WB_T    // aller + place + time + pour étudier + object
 +5*WB_S*8*WB_O          // subjunctive triggers x 8 subjunctive verbs
 +8*WB_S*WB_V*20         // C1/C2 connectors (first 20 objects)
 +5*WB_S*WB_V*20         // C1 opinions (first 20 objects)
 +WB_BASE*WB_P           // negation + place
 +WB_BASE*WB_T           // question + time
 +WB_BASE*WB_P           // past + place + hier
 +WB_BASE*WB_P           // future + place + demain
 +3*WB_BASE              // pouvoir/vouloir/devoir + infinitive
 +WB_V*WB_O*WB_P         // imperative (vous) + object + place
 +WB_BASE*WB_P           // si + present + place, je progresse
 +WB_BASE*WB_P           // present + place + parce que
 +WB_BASE*WB_T;          // quand + time
const WB_MODALS={pouvoir:['peux','peux','peut','pouvons','pouvez','peuvent'],vouloir:['veux','veux','veut','voulons','voulez','veulent'],devoir:['dois','dois','doit','devons','devez','doivent']};
function wbNorm(s){return String(s||'').toLowerCase().replace(/[àâä]/g,'a').replace(/[éèêë]/g,'e').replace(/[îï]/g,'i').replace(/[ôö]/g,'o').replace(/[ùûü]/g,'u').replace(/ç/g,'c').replace(/’/g,"'").replace(/[^a-z0-9']+/g,' ').trim()}
const WB_OBJ_N=WB_OBJ.map(wbNorm),WB_PLACE_N=WB_PLACE.map(wbNorm),WB_TIME_N=WB_TIME.map(wbNorm);
const WB_VERB_N=new Map();
WB_VERBS.forEach(([inf,forms,part],vi)=>{[inf,part,...forms].forEach(f=>{const n=wbNorm(f);if(!WB_VERB_N.has(n))WB_VERB_N.set(n,vi)})});
function wbFindPhrase(norm,list){let best=-1,bestLen=0;list.forEach((ph,i)=>{if(ph.length>bestLen&&(' '+norm+' ').includes(' '+ph+' ')){best=i;bestLen=ph.length}});return best}
function nearestModel(text){
 const first=String(text||'').split(/[.!?…\n]+/).map(x=>x.trim()).filter(Boolean)[0]||'';
 const norm=wbNorm(first),toks=norm.split(' ').filter(Boolean);
 if(toks.length<3)return null;
 const oi=wbFindPhrase(norm,WB_OBJ_N);if(oi<0)return null;
 let vi=-1;for(const t of toks){if(WB_VERB_N.has(t)){vi=WB_VERB_N.get(t);break}}
 if(vi<0)return null;
 let si=WB_SUBJ.findIndex(([s])=>toks.includes(s));if(si<0)si=0;
 const[subj,pi]=WB_SUBJ[si],[inf,forms,part]=WB_VERBS[vi],obj=WB_OBJ[oi];
 const pli=wbFindPhrase(norm,WB_PLACE_N),tmi=wbFindPhrase(norm,WB_TIME_N);
 const place=pli>=0?WB_PLACE[pli]:WB_PLACE[0],time=tmi>=0?WB_TIME[tmi]:WB_TIME[0];
 const pres=wbJe(subj,forms[pi]);
 let sentence,level='A1';
 const trig=['il faut que','je veux que','bien que','avant que','pour que'].find(t=>norm.includes(wbNorm(t)));
 const conn=['cependant','en revanche','par conséquent','en outre','néanmoins','de plus','en effet','autrement dit'].find(c=>norm.startsWith(wbNorm(c)));
 const opin=['à mon avis','selon moi','il me semble que','je suis convaincu que','on peut affirmer que'].find(o=>norm.startsWith(wbNorm(o)));
 const modal=Object.keys(WB_MODALS).find(m=>WB_MODALS[m].some(f=>toks.includes(wbNorm(f))));
 if(norm.includes('pour etudier')&&WB_ALLER.some(f=>toks.includes(f))){level='A2';sentence=wbJe(subj,WB_ALLER[pi])+' '+place+' '+time+' pour étudier '+obj}
 else if(!WB_SUBJ.some(([x])=>toks.includes(x))&&toks[0]===wbNorm(forms[4])){level='A2';sentence=forms[4]+' '+obj+' '+place+' !'}
 else if(trig&&WB_SUBJONCTIF[inf]){level='B2';sentence=(trig==='pour que'&&subj==='je')?'pour '+inf+' '+obj+' avec attention':(trig==='je veux que'&&subj==='je')?'je veux '+inf+' '+obj:trig+' '+wbJe(subj,WB_SUBJONCTIF[inf][pi])+' '+obj+' avec attention'}
 else if(conn&&oi<20){level=pi<3?'C1':'C2';sentence=conn+', '+pres+' '+obj+' afin de développer une expression plus précise et nuancée'}
 else if(opin&&oi<20){level='C1';sentence=opin+' '+obj+' constitue un moyen efficace de progresser durablement'}
 else if(norm.startsWith('est ce que')){level='A1';sentence='est-ce que '+(subj==='je'&&/^[aeiouyàâéèêëîïôùûh]/i.test(forms[pi])?"j'"+forms[pi]:pres)+' '+obj+' '+time+' ?'}
 else if(/\bne\b|\bn'/.test(first.toLowerCase())||toks.includes('pas')){level='A2';const neg=/^[aeiouyàâéèêëîïôùûh]/i.test(forms[pi])?"n'"+forms[pi]+' pas':'ne '+forms[pi]+' pas';sentence=subj+' '+neg+' '+obj+' '+place}
 else if(modal){level='A2';sentence=wbJe(subj,WB_MODALS[modal][pi])+' '+inf+' '+obj}
 else if(norm.startsWith('si ')){level='B1';sentence='si '+pres+' '+obj+' '+place+', je progresse'}
 else if(norm.startsWith('quand ')){level='B1';sentence='quand '+pres+' '+obj+' '+time+', je comprends mieux la langue'}
 else if(norm.includes('parce que')){level='B1';sentence=pres+' '+obj+(pli>=0?' '+place+' parce que c’est utile pour progresser':' parce que c’est utile pour progresser')}
 else if(toks.includes('hier')||(WB_AVOIR.some(f=>toks.includes(f))&&first.toLowerCase().includes(part))){level='A2';sentence=wbJe(subj,WB_AVOIR[pi])+' '+part+' '+obj+(pli>=0?' '+place:'')+' hier'}
 else if(toks.includes('demain')||toks.includes(wbNorm(inf))&&WB_ALLER.some(f=>toks.includes(f))){level='A2';sentence=wbJe(subj,WB_ALLER[pi])+' '+inf+' '+obj+(pli>=0?' '+place:'')+' demain'}
 else if(pli>=0){sentence=pres+' '+obj+' '+place}
 else if(tmi>=0){level='A2';sentence=pres+' '+obj+' '+time}
 else sentence=pres+' '+obj;
 sentence=wbCap(sentence.replace(/’/g,"'"));if(!/[?!]$/.test(sentence))sentence+='.';
 const exact=wbNorm(sentence)===norm;
 let score=exact?100:55+(si>=0?10:0)+(pli>=0||tmi>=0?15:0)+(trig||conn||opin||modal?10:0);
 return{level,sentence,score:exact?100:Math.min(97,score)}}
/* Extra high-frequency learner-error rules (stage 213). */
/* livre is deliberately absent: la livre (a pound) is correct French,
   so gender rules must not "correct" it to le livre. */
const WB_NOUNS_M='marché bureau parc café journal texte dialogue projet article exercice vocabulaire film matin soir travail cours examen problème voyage pays monde temps jour mois an chat chien bus train cinéma restaurant magasin théâtre musée jardin village centre lycée collège cahier papier métier dîner déjeuner sourire pouvoir savoir devoir ami enfant étudiant professeur voisin collègue résultat mot frère père fils mari garçon homme arbre oiseau avion argent ordinateur appartement escalier ascenseur hiver été automne âge oncle soleil vent ciel pain fromage lait sucre sel riz poulet poisson fruit légume sac manteau pantalon chapeau vélo téléphone portable stylo crayon dictionnaire sandwich gâteau chocolat thé boulanger panier nombre cadre cheval'.split(' ');
const WB_NOUNS_F='école maison classe bibliothèque université leçon question histoire chanson lettre méthode culture littérature prononciation grammaire ville gare pharmacie boulangerie voiture table chaise porte fenêtre chambre cuisine salle rue place montagne mer plage musique langue réponse phrase idée chose personne famille semaine année journée nuit vie santé liberté sœur mère fille femme amie photo eau île orange oreille église étoile épaule entrée arrivée lune robe jupe chemise clé fleur pomme banane fraise soupe salade viande confiture neige pluie forêt tête main jambe bouche dent'.split(' ');
const WB_PLURALS='amis livres questions exercices textes enfants étudiants professeurs parents voisins collègues résultats problèmes idées phrases mots maisons voitures tables chaises portes fenêtres chambres rues places langues réponses familles semaines années journées nuits vies écoles classes leçons histoires chansons lettres méthodes villes gares marchés bureaux parcs cafés journaux dialogues projets articles films matins soirs examens voyages jours chats chiens trains cinémas restaurants magasins théâtres musées jardins villages lycées collèges cahiers papiers métiers'.split(' ');
/* One fix rule, applied per occurrence: case is preserved occurrence by
   occurrence (a sentence-initial "Elle est grand" must not capitalise a
   later mid-sentence "elle est grand"), identity replacements are not
   errors (à Paris -> à Paris), and repeats are counted (n) so ten copies
   of the same error do not score like one. w = severity weight. */
function applyFix(fixed,issues,re,to,why,w){
 let count=0,first=null;
 const out=fixed.replace(re,(...args)=>{
  const m=args[0];let shown;
  if(typeof to==='function')shown=to(...args);
  else shown=to.replace(/\$(\$|&|\d+)/g,(s,g)=>g==='$'?'$':g==='&'?m:(args[+g]||''));
  shown=String(shown);
  const cap=/^[A-ZÀ-Ö]/.test(m)&&/^[a-zà-ö]/.test(shown)?shown.charAt(0).toUpperCase()+shown.slice(1):shown;
  if(cap===m)return m;
  count++;if(!first)first={m,cap};return cap});
 if(count&&first)issues.push({type:'fix',w:w||6,n:count,
  msg:`«${first.m}» ← «${first.cap}»${count>1?' ×'+count:''} — ${typeof why==='function'?why(first.m,first.cap):why}`});
 return out}
/* Training score, shared by the local and LanguageTool paths so the two
   cannot disagree about the same text. Penalty is density-aware (one
   accent in a long text is not one accent in a six-word sentence),
   bonuses can never mask an error back to 100, a short correct sentence
   is capped for lack of evidence instead of halved, and empty is 0. */
function writingScore(issues,wordCount,connectors,uniqRatio){
 if(!wordCount)return 0;
 const weightOf=i=>(i.w!=null?i.w:i.type==='fix'?6:i.type==='warn'?4:0)*(i.n||1);
 const weight=issues.reduce((a,i)=>a+weightOf(i),0);
 /* Tips (style suggestions, model sentences) are not errors: they may
    nudge the score but never trigger the error caps below. */
 const errorWeight=issues.filter(i=>i.type!=='tip').reduce((a,i)=>a+weightOf(i),0);
 const scale=wordCount<=15?1:Math.sqrt(15/wordCount);
 let score=100-weight*scale;
 if(wordCount>=20){if(connectors>=2)score+=2;if(uniqRatio>.55)score+=2}
 /* An error can never bonus its way back to 100, but the ceiling is
    proportional: one typography slip caps at 98, not 96. */
 if(errorWeight>0)score=Math.min(score,100-Math.min(4,errorWeight*scale));
 /* The short-text cap is a ceiling for correct text; errors still
    subtract below it, so a short wrong sentence never ties a short
    correct one. */
 const cap=wordCount===1?70:wordCount===2?78:wordCount<5?86:100;
 score=Math.min(score,cap-errorWeight*scale);
 return Math.max(10,Math.min(100,Math.round(score)))}
function extraWritingIssues(fixed,issues){
 const apply=(re,to,why,w)=>{fixed=applyFix(fixed,issues,re,to,why,w)};
 /* je suis chaud (= je suis partant) is correct French with a different
    meaning from j'ai chaud, so chaud is not in this list. */
 apply(/\bje suis (faim|soif|peur|raison|tort)\b/gi,"j'ai $1",'الحالات دي بـavoir: j’ai faim/soif/peur…');
 apply(/\btu es (faim|soif|peur|raison|tort)\b/gi,'tu as $1','الحالات دي بـavoir مش être');
 apply(/\bil est (faim|soif|peur|raison|tort)\b/gi,'il a $1','الحالات دي بـavoir مش être');
 apply(/\belle est (faim|soif|peur|raison|tort)\b/gi,'elle a $1','الحالات دي بـavoir مش être');
 apply(/\bje suis (besoin|envie) (de|d['’])/gi,"j'ai $1 $2",'avoir besoin/envie de = محتاج/نفسي في');
 apply(/\bnous sommes (faim|soif|peur|raison|tort)\b/gi,'nous avons $1','الحالات دي بـavoir مش être');
 apply(/\bvous êtes (faim|soif|peur|raison|tort)\b/gi,'vous avez $1','الحالات دي بـavoir مش être');
 apply(/\bils sont (faim|soif|peur|raison|tort)\b/gi,'ils ont $1','الحالات دي بـavoir مش être');
 apply(/\belles sont (faim|soif|peur|raison|tort)\b/gi,'elles ont $1','الحالات دي بـavoir مش être');
 apply(/\bon est (faim|soif|peur|raison|tort)\b/gi,'on a $1','الحالات دي بـavoir مش être');
 apply(/\b(tu es|il est|elle est|nous sommes|vous êtes|ils sont|elles sont) (besoin|envie) (de|d['’])/gi,
  (m,s,n,d)=>({ 'tu es':'tu as','il est':'il a','elle est':'elle a','nous sommes':'nous avons','vous êtes':'vous avez','ils sont':'ils ont','elles sont':'elles ont'}[s.toLowerCase()]||s)+' '+n+' '+d,
  'avoir besoin/envie de بـavoir مش être');
 /* Alternations, not one regex per noun: the per-noun loops compiled
    thousands of patterns and made the first press take ~0.8s. */
 const alt=list=>list.slice().sort((a,b)=>b.length-a.length).join('|');
 /* Elision before the à le/de le rules below, or de le étudiant
    contracts to du étudiant before l' can apply. Unaccented vowel
    nouns too (la ecole), since the accent fix runs later. */
 apply(new RegExp('(?<![\\p{L}])(le|la) ('+alt([...WB_NOUNS_M,...WB_NOUNS_F].filter(n=>/^[aeiouyàâéèêëîïôùûh]/i.test(n)))+')(?![\\p{L}])','giu'),"l'$2",
  (m,cap)=>'قبل حرف متحرك le/la بتبقى l’ : '+cap);
 apply(/\b(le|la) (ecole|universite|eleve|etudiant|etudiante|hopital)\b/gi,
  (m,a,n)=>"l'"+({ecole:'école',universite:'université',eleve:'élève',etudiant:'étudiant',etudiante:'étudiante',hopital:'hôpital'}[n.toLowerCase()]),
  'قبل حرف متحرك le/la بتبقى l’');
 apply(new RegExp('(?<![\\p{L}])à le ('+alt(WB_NOUNS_M)+')(?![\\p{L}])','giu'),'au $1','à + le = au');
 apply(new RegExp('(?<![\\p{L}])de le ('+alt(WB_NOUNS_M)+')(?![\\p{L}])','giu'),'du $1','de + le = du');
 apply(new RegExp('(?<![\\p{L}])la ('+alt(WB_NOUNS_M)+')(?![\\p{L}])','giu'),'le $1',
  (m,cap)=>cap.slice(3)+' مذكر: '+cap);
 const femArt=n=>/^[aeiouyàâéèêëîïôùûh]/i.test(n)?"l'":'la ';
 apply(new RegExp('(?<![\\p{L}])à le ('+alt(WB_NOUNS_F)+')(?![\\p{L}])','giu'),
  (m,n)=>'à '+femArt(n)+n,(m,cap)=>'راجع أداة التعريف: '+cap);
 apply(new RegExp('(?<![\\p{L}])le ('+alt(WB_NOUNS_F)+')(?![\\p{L}])','giu'),
  (m,n)=>femArt(n)+n,(m,cap)=>cap.replace(/^(la |l')/,'')+' مؤنث: '+cap);
 apply(new RegExp('(?<![\\p{L}])à les ('+alt(WB_PLURALS)+')(?![\\p{L}])','giu'),'aux $1','à + les = aux');
 apply(new RegExp('(?<![\\p{L}])de les ('+alt(WB_PLURALS)+')(?![\\p{L}])','giu'),'des $1','de + les = des');
 apply(/\bje vais à (parler|étudier|lire|écrire|apprendre|faire|prendre|voir|manger|travailler|venir)\b/gi,'je vais $1','بعد aller + مصدر من غير à لما المعنى مستقبل قريب');
 apply(/\bje peux (parle|étudie|lis|écris|apprends|fais|prends|vois|mange|travaille)\b/gi,(m,v)=>'je peux '+({parle:'parler','étudie':'étudier',lis:'lire','écris':'écrire',apprends:'apprendre',fais:'faire',prends:'prendre',vois:'voir',mange:'manger',travaille:'travailler'}[v.toLowerCase()]||v),'بعد pouvoir بنستخدم المصدر');
 apply(/\bil faut (parle|étudie|lis|écris|apprends|fais|prends|vois)\b/gi,(m,v)=>'il faut '+({parle:'parler','étudie':'étudier',lis:'lire','écris':'écrire',apprends:'apprendre',fais:'faire',prends:'prendre',vois:'voir'}[v.toLowerCase()]||v),'il faut + مصدر');
 /* (?![-\p{L}]) keeps grand-mère / grand-mères correct: grand is
    invariable in those compounds and must not become grande(s)-mère(s). */
 const ADJ={grand:['grande','grands'],petit:['petite','petits'],content:['contente','contents'],
  'fatigué':['fatiguée','fatigués'],'prêt':['prête','prêts'],intelligent:['intelligente','intelligents'],
  'français':['française','français'],heureux:['heureuse','heureux'],nouveau:['nouvelle','nouveaux'],
  beau:['belle','beaux'],bon:['bonne','bons'],premier:['première','premiers'],dernier:['dernière','derniers'],
  'intéressant':['intéressante','intéressants'],'différent':['différente','différents'],
  important:['importante','importants'],patient:['patiente','patients'],prudent:['prudente','prudents'],
  'sérieux':['sérieuse','sérieux'],sportif:['sportive','sportifs'],actif:['active','actifs'],
  'créatif':['créative','créatifs'],doux:['douce','doux'],faux:['fausse','faux'],jaloux:['jalouse','jaloux'],
  curieux:['curieuse','curieux'],'délicieux':['délicieuse','délicieux'],silencieux:['silencieuse','silencieux'],
  courageux:['courageuse','courageux'],merveilleux:['merveilleuse','merveilleux'],dangereux:['dangereuse','dangereux'],
  'généreux':['généreuse','généreux'],travailleur:['travailleuse','travailleurs'],seul:['seule','seuls'],gentil:['gentille','gentils'],
  'sûr':['sûre','sûrs'],cher:['chère','chers'],fier:['fière','fiers'],'léger':['légère','légers'],
  complet:['complète','complets'],concret:['concrète','concrets'],secret:['secrète','secrets'],
  discret:['discrète','discrets'],inquiet:['inquiète','inquiets']};
 const adjAlt=Object.keys(ADJ).sort((a,b)=>b.length-a.length).join('|');
 apply(new RegExp('\\belle est ('+adjAlt+')(?![-\\p{L}])','giu'),
  (m,a)=>'elle est '+ADJ[a.toLowerCase()][0],(m,cap)=>'المؤنث '+cap.split(' ').pop());
 apply(new RegExp('\\b(ils sont|nous sommes) ('+adjAlt+')(?![-\\p{L}])','giu'),
  (m,s,a)=>s+' '+ADJ[a.toLowerCase()][1],(m,cap)=>'الجمع '+cap.split(' ').pop());
 apply(new RegExp('\\belle est (?:très )?('+adjAlt+')(?![-\\p{L}])','giu'),
  (m,a)=>'elle est '+(/très/i.test(m)?'très ':'')+ADJ[a.toLowerCase()][0],(m,cap)=>'المؤنث '+cap.split(' ').pop());
 apply(new RegExp('\\b(?:elle est (?:très )?[\\p{L}]+|(?:la|ma|ta|sa|cette) (?:'+alt(WB_NOUNS_F)+') est [\\p{L}]+) et (très )?('+adjAlt+')(?![-\\p{L}])','giu'),
  (m,t,a)=>m.replace(new RegExp(a+'$','i'),ADJ[a.toLowerCase()][0]),(m,cap)=>'المؤنث '+cap.split(' ').pop());
 apply(new RegExp('\\belles sont ('+adjAlt+')(?![-\\p{L}])','giu'),
  (m,a)=>'elles sont '+ADJ[a.toLowerCase()][0]+'s',(m,cap)=>'جمع المؤنث '+cap.split(' ').pop());
 /* Reverse directions: ils sont contente / elles sont grande /
    elle est grands. Identity forms (heureux/sérieux) are excluded
    from the plural alt so a correct form is never "fixed". */
 const adjFemAlt=alt([...new Set(Object.values(ADJ).map(v=>v[0]))]);
 const adjMascPlAlt=alt([...new Set(Object.entries(ADJ).map(([k,v])=>v[1]).filter(p=>!ADJ[p]))]);
 const FEM2MASCPL={},FEM2FEM={},MASCPL2FEM={};
 Object.entries(ADJ).forEach(([k,v])=>{FEM2MASCPL[v[0]]=v[1];FEM2FEM[v[0]]=v[0];MASCPL2FEM[v[1]]=v[0]});
 apply(new RegExp('\\b(ils sont|nous sommes) ('+adjFemAlt+')(?![-\\p{L}])','giu'),
  (m,s,a)=>s+' '+FEM2MASCPL[a.toLowerCase()],(m,cap)=>'جمع المذكر '+cap.split(' ').pop());
 apply(new RegExp('\\belles sont ('+adjFemAlt+')(?![-\\p{L}])','giu'),
  (m,a)=>'elles sont '+a.toLowerCase()+'s',(m,cap)=>'جمع المؤنث '+cap.split(' ').pop());
 apply(new RegExp('\\belle est ('+adjMascPlAlt+')(?![-\\p{L}])','giu'),
  (m,a)=>'elle est '+MASCPL2FEM[a.toLowerCase()],(m,cap)=>'المؤنث المفرد '+cap.split(' ').pop());
 apply(/\bje ne sais pas rien\b/gi,'je ne sais rien','نفي واحد: ne…rien');
 apply(/\bplus meilleur\b/gi,'meilleur','meilleur لوحدها من غير plus');
 apply(/\btrès beaucoup\b/gi,'beaucoup','beaucoup لوحدها من غير très');
 apply(/(?<![\p{L}])dépendre à(?![\p{L}])/giu,'dépendre de','dépendre de = يعتمد على');
 /* penser de + person (tu penses de moi = your opinion of me) is
    correct French, so there is deliberately no penser de -> à rule. */
 apply(/\b(habiter|habite|habites|habitons|habitez|habitent|aller|vais|vas|va|allons|allez|vont|vivre|vis|vit|vivons|vivez|vivent|partir|pars|part|partons|partez|partent|suis|es|est|sommes|êtes|sont) en (Paris|Lyon|Marseille|Lille|Nantes|Bordeaux|Toulouse|Nice)\b/gi,'$1 à $2','المدينة بـà مش en');
 apply(/\b(habiter|habite|habites|habitons|habitez|habitent|aller|vais|vas|va|allons|allez|vont|vivre|vis|vit|vivons|vivez|vivent|partir|pars|part|partons|partez|partent) à (France|Égypte|Italie|Espagne|Allemagne|Belgique|Suisse)\b/gi,'$1 en $2','البلد المؤنث بـen');
 apply(/(?<![\p{L}])à (France|Égypte|Italie|Espagne|Allemagne|Belgique|Suisse|Chine|Russie|Turquie|Grèce|Pologne|Autriche|Hongrie|Irlande|Finlande|Norvège|Suède|Algérie|Tunisie)(?![\p{L}])/giu,'en $1','البلد المؤنث بـen');
 apply(/(?<![\p{L}])à (Maroc|Canada|Japon|Portugal|Mexique|Brésil|Sénégal|Cameroun)(?![\p{L}])/giu,'au $1','البلد المذكر بـau');
 apply(/(?<![\p{L}])en le (Canada|Maroc|Japon|Portugal|Mexique|Brésil|Sénégal|Cameroun)(?![\p{L}])/giu,'au $1','البلد المذكر بـau');
 apply(/(?<![\p{L}])au (Égypte|Italie|Espagne|France|Allemagne|Belgique|Suisse|Chine|Russie|Algérie|Tunisie|Grèce|Pologne|Autriche|Hongrie|Irlande|Finlande|Norvège|Suède|Turquie)(?![\p{L}])/giu,'en $1','البلد المؤنث بـen');
 apply(/(?<![\p{L}])de (Égypte|Egypte|Italie|Espagne|Allemagne)(?![\p{L}])/giu,(m,c)=>"d'"+(c==='Egypte'?'Égypte':c),'de قبل حرف متحرك بتبقى d’');
 /* --- high-frequency learner errors the first audit missed --- */
 const pluralOf=n=>({journal:'journaux',travail:'travaux',cheval:'chevaux'}[n]||
  (/[sxz]$/.test(n)?n:/eau$/.test(n)?n+'x':n+'s'));
 const vowelStart=n=>/^[aeiouyàâéèêëîïôùûh]/i.test(n);
 const mVow=WB_NOUNS_M.filter(vowelStart),mCon=WB_NOUNS_M.filter(n=>!vowelStart(n));
 const fVow=WB_NOUNS_F.filter(vowelStart),fCon=WB_NOUNS_F.filter(n=>!vowelStart(n));
 /* Expanded-accuracy audit: un/une gender, le/la elision before a
    vowel noun (must precede contraction: de le étudiant -> de
    l'étudiant, not du étudiant), chaque/possessive + plural,
    beaucoup des, au/du + feminine, de + vowel, besoin + article. */
 const vowAlt=alt([...mVow,...fVow]);
 apply(new RegExp('(?<![\\p{L}])(le|la) ('+vowAlt+')(?![\\p{L}])','giu'),"l'$2",
  (m,cap)=>'قبل حرف متحرك le/la بتبقى l’ : '+cap);
 apply(new RegExp('(?<![\\p{L}])un ('+alt(WB_NOUNS_F)+')(?![\\p{L}])','giu'),'une $1',
  (m,cap)=>cap.slice(4)+' مؤنث: '+cap);
 apply(new RegExp('(?<![\\p{L}])une ('+alt(WB_NOUNS_M)+')(?![\\p{L}])','giu'),'un $1',
  (m,cap)=>cap.slice(3)+' مذكر: '+cap);
 const PL2SING={};[...WB_NOUNS_M,...WB_NOUNS_F,'livre'].forEach(n=>{const pl=pluralOf(n);if(pl!==n)PL2SING[pl]=n});
 const plAlt=alt(Object.keys(PL2SING));
 const plFemAlt=alt(WB_NOUNS_F.map(pluralOf).filter((p,i)=>p!==WB_NOUNS_F[i]));
 const plMascAlt=alt([...WB_NOUNS_M,'livre'].map(pluralOf).filter((p,i)=>p!==[...WB_NOUNS_M,'livre'][i]));
 apply(new RegExp('(?<![\\p{L}])chaque ('+plAlt+')(?![\\p{L}])','giu'),
  (m,n)=>'chaque '+PL2SING[n.toLowerCase()],'chaque + اسم مفرد');
 apply(new RegExp('(?<![\\p{L}])(mon|ton|son|ma|ta|sa) ('+plAlt+')(?![\\p{L}])','giu'),
  (m,p,n)=>({mon:'mes',ma:'mes',ton:'tes',ta:'tes',son:'ses',sa:'ses'}[p.toLowerCase()])+' '+n,
  (m,cap)=>'قبل الجمع بنستخدم mes/tes/ses: '+cap);
 apply(new RegExp('(?<![\\p{L}])(ce|cet|cette) ('+plAlt+')(?![\\p{L}])','giu'),'ces $2',
  'قبل الجمع بنستخدم ces');
 apply(/\b(beaucoup|trop|assez|peu|plus|moins|combien) des ([\p{L}]+)/giu,
  (m,q,n)=>q+' '+(vowelStart(n)?"d'":'de ')+n,'بعد beaucoup/trop/assez بنستخدم de مش des');
 apply(new RegExp('(?<![\\p{L}])au ('+alt(fVow)+')(?![\\p{L}])','giu'),"à l'$1",
  (m,cap)=>'راجع أداة التعريف: '+cap);
 apply(new RegExp('(?<![\\p{L}])au ('+alt(fCon)+')(?![\\p{L}])','giu'),'à la $1',
  (m,cap)=>cap.slice(5)+' مؤنث: '+cap);
 apply(new RegExp('(?<![\\p{L}])du ('+alt(fVow)+')(?![\\p{L}])','giu'),"de l'$1",
  (m,cap)=>'راجع أداة التعريف: '+cap);
 apply(new RegExp('(?<![\\p{L}])du ('+alt(fCon)+')(?![\\p{L}])','giu'),'de la $1',
  (m,cap)=>cap.slice(6)+' مؤنث: '+cap);
 apply(/\b(bois|boit|buvons|buvez|boivent) de eau\b/gi,'$1 de l\'eau','هنا بنستخدم de l’eau: je bois de l’eau');
 apply(/\b(verre|bouteille|litre|beaucoup|peu|trop|assez|plus|moins) de eau\b/gi,"$1 d'eau",'بعد الكمية بنستخدم d’eau');
 apply(new RegExp('(?<![\\p{L}])de ('+vowAlt+'|air|argent)(?![\\p{L}])','giu'),"d'$1",
  'de قبل حرف متحرك بتبقى d’');
 apply(/\b(besoin|envie) (le|la|les|l['’]|un|une|des) ([\p{L}]+)/giu,
  (m,n,art,w)=>n+' '+({le:'du',la:'de la',les:'des',"l'":"de l'",'l’':'de l’',un:"d'un",une:"d'une",des:'des'}[art.toLowerCase()]||'de')+' '+w,
  'avoir besoin/envie de + اسم');
 apply(new RegExp('(?<![\\p{L}])(ma|ta|sa) ('+alt(WB_NOUNS_M)+')(?![\\p{L}])','giu'),
  (m,p,n)=>({ma:'mon',ta:'ton',sa:'son'}[p.toLowerCase()])+' '+n,(m,cap)=>'المذكر: '+cap);
 apply(new RegExp('(?<![\\p{L}])cette ('+alt(WB_NOUNS_M)+')(?![\\p{L}])','giu'),
  (m,n)=>(vowelStart(n)?'cet ':'ce ')+n,(m,cap)=>'المذكر: '+cap);
 apply(new RegExp('(?<![\\p{L}])ce ('+alt(mVow)+')(?![\\p{L}])','giu'),'cet $1',
  (m,cap)=>'قبل حرف متحرك ce بتبقى cet: '+cap);
 apply(new RegExp('(?<![\\p{L}])cet ('+alt([...mCon,'livre'])+')(?![\\p{L}])','giu'),'ce $1',
  (m,cap)=>'المذكر بيبدأ بساكن: '+cap);
 apply(new RegExp('(?<![\\p{L}])(ma|ta|sa) ('+alt(fVow)+')(?![\\p{L}])','giu'),
  (m,p,n)=>({ma:'mon',ta:'ton',sa:'son'}[p.toLowerCase()])+' '+n,
  (m,cap)=>'قبل حرف متحرك ma بتبقى mon: '+cap);
 apply(new RegExp('(?<![\\p{L}])(ce|cet) ('+alt(WB_NOUNS_F)+')(?![\\p{L}])','giu'),'cette $2',
  (m,cap)=>'المؤنث: '+cap);
 apply(new RegExp('(?<![\\p{L}])(mon|ton|son) ('+alt(fCon)+')(?![\\p{L}])','giu'),
  (m,p,n)=>({mon:'ma',ton:'ta',son:'sa'}[p.toLowerCase()])+' '+n,(m,cap)=>'المؤنث: '+cap);
 /* livre joins only here: mes/ces/deux livre is wrong whatever its
    gender, while la/ma/cette livre (a pound) is correct. */
 const SING_PL=[...WB_NOUNS_M,...WB_NOUNS_F,'livre','pièce'].filter(n=>pluralOf(n)!==n);
 apply(new RegExp('(?<![\\p{L}])(mes|tes|ses|ces|les|des|aux) ('+alt(SING_PL)+')(?![\\p{L}])','giu'),
  (m,p,n)=>p+' '+pluralOf(n.toLowerCase()),(m,cap)=>'بعد أداة الجمع الاسم جمع: '+cap);
 /* leur/leurs, mes/mais and tout/tous are decided by what follows:
    leur + plural noun, mais + plural noun (= mes), mes + pronoun
    (= mais), tout + plural article, tous + singular article. The
    correct twins (leur travail, mais les livres, mes collègues,
    tous les jours, tout le monde) never match. */
 apply(new RegExp('(?<![\\p{L}])leur ('+plAlt+')(?![\\p{L}])','giu'),'leurs $1','قبل الجمع بنستخدم leurs');
 apply(new RegExp('(?<![\\p{L}])leurs ('+alt(SING_PL)+')(?![\\p{L}])','giu'),'leur $1','قبل المفرد بنستخدم leur');
 apply(new RegExp('(?<![\\p{L}])mais ('+plAlt+')(?![\\p{L}])','giu'),'mes $1','هنا mes مش mais');
 apply(/\bmes (je|tu|il|elle|nous|vous|ils|elles|on)(?![\p{L}])/giu,'mais $1','هنا mais مش mes');
 apply(/\btout (les|mes|tes|ses|ces|nos|vos|leurs)(?![\p{L}])/giu,'tous $1','قبل الجمع بنستخدم tous');
 apply(/\btous (le|mon|ton|son|ce)(?![\p{L}])/giu,'tout $1','قبل المفرد المذكر بنستخدم tout');
 apply(/\btous (la|ma|ta|sa|cette)(?![\p{L}])/giu,'toute $1','قبل المفرد المؤنث بنستخدم toute');
 /* Adjective agreement after the noun: une maison grand, un livre
    intéressante, les maisons grande, les livres intéressante. */
 const adjSingAlt=alt([...new Set([...Object.keys(ADJ),...Object.values(ADJ).map(v=>v[0])])]);
 const SING2FEMPL={},SING2MASCPL={};
 Object.entries(ADJ).forEach(([k,v])=>{SING2FEMPL[k]=v[0]+'s';SING2FEMPL[v[0]]=v[0]+'s';
  SING2MASCPL[k]=v[1];SING2MASCPL[v[0]]=v[1]});
 apply(new RegExp('(?<![\\p{L}])(une|la|cette|ma|ta|sa|notre|votre|leur) ('+alt(WB_NOUNS_F)+') ('+adjAlt+')(?![-\\p{L}])','giu'),
  (m,art,n,a)=>art+' '+n+' '+ADJ[a.toLowerCase()][0],(m,cap)=>'الصفة مؤنث: '+cap);
 apply(new RegExp('(?<![\\p{L}])(un|le|ce|cet|mon|ton|son|notre|votre|leur) ('+alt([...WB_NOUNS_M,'livre'])+') ('+adjFemAlt+')(?![-\\p{L}])','giu'),
  (m,art,n,a)=>art+' '+n+' '+Object.keys(ADJ).find(k=>ADJ[k][0]===a.toLowerCase()),
  (m,cap)=>'الصفة مذكر: '+cap);
 apply(new RegExp('(?<![\\p{L}])(les|des|ces|mes|tes|ses|nos|vos|leurs) ('+plFemAlt+') ('+adjSingAlt+')(?![-\\p{L}])','giu'),
  (m,art,n,a)=>art+' '+n+' '+SING2FEMPL[a.toLowerCase()],(m,cap)=>'الصفة جمع مؤنث: '+cap);
 apply(new RegExp('(?<![\\p{L}])(les|des|ces|mes|tes|ses|nos|vos|leurs) ('+plMascAlt+') ('+adjSingAlt+')(?![-\\p{L}])','giu'),
  (m,art,n,a)=>art+' '+n+' '+SING2MASCPL[a.toLowerCase()],(m,cap)=>'الصفة جمع مذكر: '+cap);
 apply(new RegExp('\\b(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize|vingt|trente|quarante|cinquante|soixante|cent|mille) ('+alt(SING_PL)+')(?![\\p{L}])','giu'),
  (m,p,n)=>p+' '+pluralOf(n.toLowerCase()),(m,cap)=>'بعد العدد الاسم جمع: '+cap);
 /* Stage 295 accuracy audit — errors the checker missed entirely:
    la maison est petit / les livres sont intéressant (adjective after
    être with a named noun), elle est grande et intelligent (second
    adjective), je travail (noun as verb), à école (missing article),
    je sais pas (missing ne in writing), hier + present tense. */
 apply(new RegExp('(?<![\\p{L}])(la|une|cette|ma|ta|sa) ('+alt(WB_NOUNS_F)+') est ('+adjAlt+')(?![-\\p{L}])','giu'),
  (m,art,n,a)=>art+' '+n+' est '+ADJ[a.toLowerCase()][0],(m,cap)=>'الصفة مؤنث: '+cap);
 apply(new RegExp('(?<![\\p{L}])(les|des|ces|mes|tes|ses|nos|vos|leurs) ('+plFemAlt+') sont ('+adjSingAlt+')(?![-\\p{L}])','giu'),
  (m,art,n,a)=>art+' '+n+' sont '+SING2FEMPL[a.toLowerCase()],(m,cap)=>'الصفة جمع مؤنث: '+cap);
 apply(new RegExp('(?<![\\p{L}])(les|des|ces|mes|tes|ses|nos|vos|leurs) ('+plMascAlt+') sont ('+adjSingAlt+')(?![-\\p{L}])','giu'),
  (m,art,n,a)=>art+' '+n+' sont '+SING2MASCPL[a.toLowerCase()],(m,cap)=>'الصفة جمع مذكر: '+cap);
 apply(new RegExp('\\belle est ('+adjFemAlt+') et ('+adjAlt+')(?![-\\p{L}])(?!\\s+à\\s+petit\\b)','giu'), /* stage296: petit à petit is adverbial */
  (m,a,b)=>'elle est '+a+' et '+ADJ[b.toLowerCase()][0],(m,cap)=>'الصفة التانية مؤنث: '+cap);
 apply(new RegExp('\\b(ils sont|nous sommes) ('+adjMascPlAlt+') et ('+adjAlt+')(?![-\\p{L}])(?!\\s+à\\s+petit\\b)','giu'),
  (m,s,a,b)=>s+' '+a+' et '+ADJ[b.toLowerCase()][1],(m,cap)=>'الصفة التانية جمع: '+cap);
 apply(/\b(je|il|elle|on) travail\b/gi,'$1 travaille','الفعل travaille مش الاسم travail');
 apply(/\btu travail\b/gi,'tu travailles','مع tu الفعل travailles');
 apply(/(?<![\p{L}])à (école|université|église|île|entrée|arrivée)(?![\p{L}])/giu,"à l'$1",'هنا بنستخدم à l’ + الاسم');
 apply(/\b(je|tu|il|elle|on|nous|vous|ils|elles) (sais|sait|peux|peut|veux|veut|vais|va|suis|est|sont|ai|a|connais|comprends|parle|mange|travaille) pas\b(?!\s+(?:mal|à\s+pas)\b)/gi, /* stage296: pas mal / pas à pas are not negation */
  (m,s,v)=>s+' '+(/^[aeiouyàâéèêîôùûh]/i.test(v)?"n'":'ne ')+v+' pas','النفي المكتوب ne…pas حوالين الفعل');
 if(/\bhier\b[^.!?]*\b(je vais|tu vas|il va|elle va|nous allons|vous allez|ils vont|elles vont|je suis|je parle|je mange|je travaille)\b/i.test(fixed)
  &&!/(suis|es|est|sommes|êtes|sont) (allé|allée|allés|allées)/i.test(fixed))
  issues.push({type:'warn',w:4,msg:'راجع الزمن: hier (امبارح) بييجي مع الماضي، مش المضارع (hier, je suis allé…).'});
 /* Generic contractions, but never à/de le + infinitive (prêt à le
    faire, avant de le voir are correct: le is a pronoun there). */
 const INF_SET=new Set([...WB_VERBS.map(v=>v[0]),'manger','travailler','venir','partir','arriver','rester','tomber','rentrer','retourner','monter','descendre','devenir','revenir','naître','mourir','dire','mettre','savoir','dormir','courir','ouvrir','offrir','recevoir']);
 const NOUN_ER=new Set(['cahier','papier','métier','dîner','déjeuner','goûter','sourire','rire','pouvoir','savoir','devoir','premier','dernier']);
 const contraction=(prep,art)=>apply(new RegExp('(?<![\\p{L}])'+prep+' le ([\\p{L}][\\p{L}\'-]*)(?![\\p{L}])','giu'),
  (m,n)=>{const low=n.toLowerCase();
   if(!NOUN_ER.has(low)&&(INF_SET.has(low)||/(er|ir|re|oir)$/.test(low)))return m;
   return art+' '+n},prep+' + le = '+art);
 contraction('à','au');contraction('de','du');
 apply(/(?<![\p{L}])à les ([\p{L}]+[sxz])(?![\p{L}])/giu,'aux $1','à + les = aux');
 apply(/(?<![\p{L}])de les ([\p{L}]+[sxz])(?![\p{L}])/giu,'des $1','de + les = des');
 /* Age is avoir at every person, digits or spelled out. */
 apply(/\b(je suis|tu es|il est|elle est|nous sommes|vous êtes|ils sont|elles sont) (\d+|dix|onze|douze|treize|quatorze|quinze|seize|vingt|trente|quarante|cinquante|soixante|quatre-vingt)(-(un|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize))?s? ans\b/gi,
  (m,s,n,h)=>({'je suis':"j'ai",'tu es':'tu as','il est':'il a','elle est':'elle a','nous sommes':'nous avons','vous êtes':'vous avez','ils sont':'ils ont','elles sont':'elles ont'}[s.toLowerCase()])+' '+n+(h||'')+' ans',
  'العمر بـavoir مش être');
 /* aller in the passé composé takes être, not avoir. */
 /* (?![\p{L}]), not \b: JS \b does not fire after é, so allé\b never
    matched before a space and j'ai allé slipped through. */
 apply(/\b(j['’]ai|tu as|il a|elle a|nous avons|vous avez|ils ont|elles ont) (allé|allée|allés|allées)(?![\p{L}])/giu,
  (m,s,p)=>{const map={"j'ai":'je suis','tu as':'tu es','il a':'il est','elle a':'elle est','nous avons':'nous sommes','vous avez':'vous êtes','ils ont':'ils sont','elles ont':'elles sont'};
   const part=s.toLowerCase()==='elle a'?'allée':s.toLowerCase()==='ils ont'?'allés':s.toLowerCase()==='elles ont'?'allées':p;
   return map[s.toLowerCase().replace('’',"'")]+' '+part},
  'فعل aller بيتصرف مع être في الماضي');
 /* être + infinitive of an être-verb is a passé composé with the
    infinitive instead of the participle; other infinitives only warn. */
 const ETRE_PART={aller:'allé',venir:'venu',partir:'parti',arriver:'arrivé',rester:'resté',tomber:'tombé',rentrer:'rentré',retourner:'retourné',monter:'monté',descendre:'descendu',devenir:'devenu',revenir:'revenu','naître':'né',mourir:'mort'};
 apply(/\b(je suis|tu es|il est|elle est|nous sommes|vous êtes|ils sont|elles sont) (aller|venir|partir|arriver|rester|tomber|rentrer|retourner|monter|descendre|devenir|revenir|naître|mourir)\b/gi,
  (m,s,inf)=>{let part=ETRE_PART[inf.toLowerCase()];
   if(/^(elle|elles)\b/i.test(s))part+='e';
   if(/^(ils|elles|nous)\b/i.test(s))part+='s';
   return s+' '+part},'في الماضي بنستخدم اسم المفعول مش المصدر');
 if(/(?<![\p{L}'’])(suis|es|est|sommes|êtes|sont) (manger|parler|étudier|lire|écrire|apprendre|faire|prendre|voir|travailler|regarder|écouter|acheter|chercher|aimer|préparer|visiter|dormir)\b/i.test(fixed))
  issues.push({type:'warn',w:4,msg:'راجع être + مصدر: غالبًا قصدك الماضي (j’ai mangé) أو المستقبل القريب (je vais manger).'});
 /* Modal + conjugated verb, and aller à + infinitive, at every person. */
 const CONJ2INF={};WB_VERBS.forEach(([inf,forms])=>forms.forEach(f=>{if(f!==inf)CONJ2INF[f]=inf}));
 Object.assign(CONJ2INF,{mange:'manger',manges:'manger',mangeons:'manger',mangez:'manger',mangent:'manger',
  travaille:'travailler',travailles:'travailler',travaillons:'travailler',travaillez:'travailler',travaillent:'travailler',
  viens:'venir',vient:'venir',venons:'venir',venez:'venir',viennent:'venir',
  pars:'partir',part:'partir',partons:'partir',partez:'partir',partent:'partir',
  dis:'dire',dit:'dire',disons:'dire',dites:'dire',disent:'dire',
  mets:'mettre',met:'mettre',mettons:'mettre',mettez:'mettre',mettent:'mettre',
  sais:'savoir',sait:'savoir',savons:'savoir',savez:'savoir',savent:'savoir',
  /* être/aller override suivre's suis: je veux suis = je veux être */
  suis:'être',es:'être',est:'être',sommes:'être','êtes':'être',sont:'être',
  vais:'aller',vas:'aller',va:'aller',allons:'aller',allez:'aller',vont:'aller'});
 apply(new RegExp('\\b(peux|peut|pouvons|pouvez|peuvent|veux|veut|voulons|voulez|veulent|dois|doit|devons|devez|doivent|faut) ('+
   Object.keys(CONJ2INF).sort((a,b)=>b.length-a.length).join('|')+')\\b','gi'),
  (m,modal,v)=>modal+' '+CONJ2INF[v.toLowerCase()],'بعد pouvoir/vouloir/devoir/il faut بنستخدم المصدر');
 apply(/\b(vais|vas|va|allons|allez|vont) à (parler|étudier|lire|écrire|apprendre|faire|prendre|voir|manger|travailler|venir|partir|regarder|écouter|acheter|chercher|aimer|préparer|visiter|dormir|nager|danser|chanter|jouer|courir|marcher|rentrer|arriver|rester|tomber|monter|descendre|sortir|revenir|devenir|ouvrir|fermer|aider|rencontrer)\b/gi,
  '$1 $2','بعد aller + مصدر من غير à لما المعنى مستقبل قريب');
 /* Subject + pas + conjugated verb: je pas parle -> je ne parle pas */
 apply(new RegExp('\\b(je|tu|il|elle|nous|vous|ils|elles) pas ('+
   Object.keys(CONJ2INF).sort((a,b)=>b.length-a.length).join('|')+')(?![\\p{L}])','giu'),
  (m,subj,v)=>subj+' '+(/^[aeiouyàâéèêëîïôùûh]/i.test(v)?"n'":"ne ")+v+' pas',
  'النفي ne + فعل + pas');
 /* Negation word order and double negation. */
 apply(/\b(ne|n['’]) pas (parle|parles|parlent|parlons|parlez|mange|manges|mangent|aime|aimes|aiment|étudie|étudies|étudient|travaille|travailles|travaillent|sais|sait|veux|veut|peux|peut|vais|vas|va|suis|es|est|regarde|regardes|regardent|écoute|écoutes|écoutent|lis|lit|comprends|comprend)\b/gi,
  (m,ne,v)=>((/^[aeiouyàâéèêëîïôùûh]/i.test(v)?"n'":'ne ')+v+' pas'),'النفي ne + فعل + pas');
 apply(/\b(ne|n['’]) ([\p{L}]+) pas (rien|personne|jamais)\b/giu,'$1 $2 $3','نفي واحد: ne…rien/personne/jamais من غير pas');
 apply(/\b(ne|n['’]) ([\p{L}]+) (rien|personne|jamais) pas\b/giu,'$1 $2 $3','نفي واحد: ne…rien/personne/jamais من غير pas');
 /* Sentence-initial si + conditionnel is the classic hypothesis error;
    mid-sentence si (dis-moi si tu serais…) is correct and untouched. */
 apply(/(^|[.!?…]\s+)([Ss]i) (je|tu|il|elle|nous|vous|ils|elles) (serais|serait|serions|seriez|seraient|aurais|aurait|aurions|auriez|auraient|irais|irait|irions|iriez|iraient|ferais|ferait|ferions|feriez|feraient|pourrais|pourrait|pourrions|pourriez|pourraient|voudrais|voudrait|voudrions|voudriez|voudraient|viendrais|viendrait|viendrions|viendriez|viendraient)\b/g,
  (m,pre,si,subj,cond)=>{const imp={serais:'étais',serait:'était',serions:'étions',seriez:'étiez',seraient:'étaient',aurais:'avais',aurait:'avait',aurions:'avions',auriez:'aviez',auraient:'avaient',irais:'allais',irait:'allait',irions:'allions',iriez:'alliez',iraient:'allaient',ferais:'faisais',ferait:'faisait',ferions:'faisions',feriez:'faisiez',feraient:'faisaient',pourrais:'pouvais',pourrait:'pouvait',pourrions:'pouvions',pourriez:'pouviez',pourraient:'pouvaient',voudrais:'voulais',voudrait:'voulait',voudrions:'voulions',voudriez:'vouliez',voudraient:'voulaient',viendrais:'venais',viendrait:'venait',viendrions:'venions',viendriez:'veniez',viendraient:'venaient'}[cond];
   return pre+si+' '+(subj==='je'?"j'"+imp:subj+' '+imp)},
  'بعد si في الفرضية بنستخدم imparfait: si j’étais…');
 /* après de + infinitive; avant de + infinitive stays correct. */
 const PART_OF={};WB_VERBS.forEach(([inf,,part])=>PART_OF[inf]=part);Object.assign(PART_OF,ETRE_PART,
  {manger:'mangé',travailler:'travaillé',dormir:'dormi',dire:'dit',mettre:'mis',savoir:'su',
   nager:'nagé',danser:'dansé',chanter:'chanté',jouer:'joué',habiter:'habité',expliquer:'expliqué',
   montrer:'montré',donner:'donné',demander:'demandé',trouver:'trouvé',passer:'passé',ouvrir:'ouvert',
   offrir:'offert',recevoir:'reçu',suivre:'suivi',connaître:'connu',choisir:'choisi',finir:'fini',
   réussir:'réussi',réfléchir:'réfléchi',grandir:'grandi',répondre:'répondu',attendre:'attendu',
   perdre:'perdu',vendre:'vendu',boire:'bu'});
 apply(new RegExp('\\baprès de ('+Object.keys(PART_OF).join('|')+')\\b','gi'),
  (m,inf)=>'après '+(ETRE_PART[inf.toLowerCase()]?'être ':'avoir ')+PART_OF[inf.toLowerCase()],
  'après + avoir/être + اسم مفعول: après avoir mangé');
 /* avoir + infinitive for passé composé: j'ai manger -> j'ai mangé;
    être-verbs also swap the auxiliary: elle a partir -> elle est
    partie. Noun infinitives (dîner, pouvoir, sourire) are absent
    from the map, so j'ai le sourire / un dîner never match. */
 const AV_INF={...PART_OF,'être':'été',avoir:'eu'};
 apply(new RegExp("\\b(j['’]ai|tu as|il a|elle a|nous avons|vous avez|ils ont|elles ont) ("+
   Object.keys(AV_INF).sort((a,b)=>b.length-a.length).join('|')+')(?![\\p{L}])','giu'),
  (m,s,inf)=>{const low=inf.toLowerCase(),part=AV_INF[low];
   if(!ETRE_PART[low])return s+' '+part;
   const map={"j'ai":'je suis','tu as':'tu es','il a':'il est','elle a':'elle est','nous avons':'nous sommes','vous avez':'vous êtes','ils ont':'ils sont','elles ont':'elles sont'};
   let pp=part;
   if(s.toLowerCase()==='elle a')pp+='e';
   if(/^(ils|nous)/i.test(s))pp+='s';
   if(s.toLowerCase()==='elles ont')pp+='es';
   return map[s.toLowerCase().replace('’',"'")]+' '+pp},
  'في الماضي بنستخدم اسم المفعول مش المصدر: j’ai mangé');
 apply(/\b(veux|veut|voulons|voulez|veulent|ai|as|a|avons|avez|ont|cherche|cherches|cherchons|cherchez|cherchent) (beaucoup|trop|assez|un peu) des ([\p{L}]+)/giu,
  (m,v,q,n)=>v+' '+q+' '+(vowelStart(n)?"d'":'de ')+n,'بعد beaucoup/trop/assez بنستخدم de مش des');
 apply(/\b(mange|manges|mangeons|mangez|mangent|veux|veut|voulons|voulez|veulent) de (pain|fromage|riz|poulet|gâteau|sucre|sel)\b/gi,
  '$1 du $2','هنا بنستخدم du: je mange du pain');
 apply(/\b(mange|manges|mangeons|mangez|mangent|veux|veut|voulons|voulez|veulent) de (viande|salade|soupe|confiture)\b/gi,
  '$1 de la $2','هنا بنستخدم de la: je mange de la viande');
 apply(/\bje m['’]appelle est\b/gi,"je m'appelle",'je m’appelle لوحدها من غير est');
 apply(/\btu t['’]appelles est\b/gi,"tu t'appelles",'tu t’appelles لوحدها من غير est');
 apply(/\b(il|elle) s['’]appelle est\b/gi,'$1 s\'appelle','il/elle s’appelle لوحدها من غير est');
 apply(/\b(un|le|au|du) cafe\b/gi,'$1 café','café عليها accent',4);
 apply(/\bje ecoute\b/gi,"j'écoute",'j’écoute — حذف e وaccent',4);
 apply(/\bje (aime|habite|arrive|adore|écoute|étudie|espère|invite|utilise|apprends|écris|ouvre|offre|entre|aide|appelle|oublie|entends|attends|achète)\b/gi,"j'$1",'je قبل حرف متحرك بتبقى j’');
 apply(/\betudi(e|es|ons|ez|ent)\b/gi,'étudi$1','étudier عليها accent',4);
 apply(/\becout(e|es|ons|ez|ent)\b/gi,'écout$1','écouter عليها accent',4);
 apply(/\bprepar(e|es|ons|ez|ent)\b/gi,'prépar$1','préparer عليها accent',4);
 apply(/\bprefere(s|nt)?\b/gi,(m,e)=>'préfère'+(e||''),'préférer عليها accents',4);
 apply(/\bpreferons\b/gi,'préférons','préférer عليها accents',4);
 apply(/\bpreferez\b/gi,'préférez','préférer عليها accents',4);
 apply(/\brepetez\b/gi,'répétez','répéter عليها accents',4);
 /* a for à after aller/être/habiter/travailler…; il a la maison
    (avoir) is untouched because a itself is not in the verb list. */
 apply(/\b(vais|vas|va|allons|allez|vont|suis|es|est|sommes|êtes|sont|rentre|rentres|rentrons|rentrez|rentrent|habite|habites|habitons|habitez|habitent|travaille|travailles|travaillons|travaillez|travaillent|étudie|étudies|étudions|étudiez|étudient|pars|part|partons|partez|partent|arrive|arrives|arrivons|arrivez|arrivent|viens|vient|venons|venez|viennent|dors|dort) a ((?:la|le|les|Paris|France|Lyon|Marseille|Lille|Nantes|Bordeaux|Toulouse|Nice)(?![\p{L}])|l['’])/giu,
  '$1 à $2','à عليها accent لما تكون حرف جر',4);
 apply(/\bmal a (la|le|les|l['’])/giu,(m,art)=>'mal à '+art,'à عليها accent: mal à la tête',4);
 apply(/\b(parle|parles|parlent|parlons|parlez|apprends|apprend|étudie|étudies|étudient) (Français|Anglais|Arabe|Espagnol|Allemand|Italien)\b/g,
  (m,v,l)=>v+' '+l.toLowerCase(),'اسم اللغة بحرف صغير: je parle français',2);
 apply(/\b(en|En|le|Le|chaque|Chaque) (Janvier|Février|Mars|Avril|Mai|Juin|Juillet|Août|Septembre|Octobre|Novembre|Décembre|Lundi|Mardi|Mercredi|Jeudi|Vendredi|Samedi|Dimanche)\b/g,
  (m,p,n)=>p+' '+n.toLowerCase(),'الشهور وأيام الأسبوع بحرف صغير',2);
 /* tu/il/elle suis + predicate is être; tu suis le professeur (suivre)
    has an object, not a predicate, and stays correct. */
 apply(/\b(tu|il|elle) suis (étudiant|étudiante|professeur|élève|grand|grande|petit|petite|content|contente|fatigué|fatiguée|prêt|prête|malade|français|française|heureux|heureuse|jeune|vieux|vieille|nouveau|nouvelle|premier|première|dernier|dernière)(?![\p{L}])/giu,
  (m,s,p)=>({tu:'tu es',il:'il est',elle:'elle est'}[s.toLowerCase()])+' '+p,'هنا être: tu es / il est / elle est');
 /* Plural subject + singular bank-verb form; singular subject + sont/ont. */
 const PL_VERB={};
 [...WB_VERBS.map(v=>[v[0],v[1]]),
  ['jouer',['joue','joues','joue','jouons','jouez','jouent']],
  ['manger',['mange','manges','mange','mangeons','mangez','mangent']],
  ['travailler',['travaille','travailles','travaille','travaillons','travaillez','travaillent']],
  ['habiter',['habite','habites','habite','habitons','habitez','habitent']],
  ['danser',['danse','danses','danse','dansons','dansez','dansent']],
  ['chanter',['chante','chantes','chante','chantons','chantez','chantent']],
  ['rester',['reste','restes','reste','restons','restez','restent']],
  ['arriver',['arrive','arrives','arrive','arrivons','arrivez','arrivent']]
 ].forEach(([inf,forms])=>{if(forms[2]!==forms[5])PL_VERB[forms[2]]=forms[5]});
 apply(new RegExp('(^|[.!?…]\\s+|[,;:]\\s+|\\b(?:que|et|mais|quand|alors|car)\\s+)(les|des|ces|mes|tes|ses) ([\\p{L}]+[sxz]) ('+alt(Object.keys(PL_VERB))+')\\b','giu'),
  (m,pre,p,n,v)=>pre+p+' '+n+' '+PL_VERB[v.toLowerCase()],(m,cap)=>'بعد الجمع الفعل جمع: '+cap.split(' ').pop());
 apply(new RegExp('(?<!\\b(?:de|du|des|et|à|au|aux|chez|pour|avec|dans|sur) )(?<![\\p{L}])(le|la|l[\'’]) ?('+alt([...WB_NOUNS_M,...WB_NOUNS_F])+') (sont|ont)\\b','giu'),
  (m,art,n,v)=>art+(/l['’]$/.test(art.toLowerCase())?'':' ')+n+' '+(v.toLowerCase()==='sont'?'est':'a'),
  'المفرد بياخد est/a مش sont/ont');
 apply(/\b(ils|elles) est\b/gi,'$1 sont','الجمع بياخد sont');
 apply(/(?<!\bet )(il|elle) sont\b/gi,'$1 est','المفرد بياخد est');
 apply(/(?<!\bet )(il|elle) ont\b/gi,'$1 a','المفرد بياخد a');
 /* ===== Expanded-accuracy audit: homophones, auxiliary swaps,
    subjunctive triggers, word order, meaning-changing accents.
    Every rule is context-guarded so the correct twin (il et elle,
    son livre, ce livre, où est, à demain !, passive elle est
    regardée par…) is never touched. ===== */
 const PRED='content|contente|contents|contentes|grand|grande|grands|grandes|petit|petite|petits|petites|fatigué|fatiguée|fatigués|fatiguées|prêt|prête|prêts|prêtes|malade|malades|heureux|heureuse|heureuses|jeune|jeunes|vieux|vieille|nouveau|nouvelle|nouveaux|nouvelles|français|française|françaises|étudiant|étudiante|étudiants|étudiantes|professeur|professeurs|très|déjà|toujours|ici|là|dans|en|sur|chez|parti|partie|partis|parties|arrivé|arrivée|arrivés|arrivées|noir|noire|noirs|noires|rouge|rouges|bleu|bleue|bleus|bleues|vert|verte|verts|vertes|jaune|jaunes|blanc|blanche|blancs|blanches|gris|grise|rose|roses|orange|marron|violet|violette|beau|belle|beaux|belles|joli|jolie|propre|sale|ouvert|ouverte|fermé|fermée|libre|occupé|occupée|absent|absente|présent|présente|seul|seule';
 /* et for est: pronoun/noun + et + predicate (il et elle stays) */
 apply(new RegExp('\\b(il|elle) et ('+PRED+')(?![\\p{L}])','giu'),'$1 est $2','هنا être: il/elle est، وet معناها «و»');
 apply(new RegExp('\\bje et ('+PRED+')(?![\\p{L}])','giu'),'je suis $1','هنا être: je suis، وet معناها «و»');
 apply(new RegExp('\\bnous et ('+PRED+')(?![\\p{L}])','giu'),'nous sommes $1','هنا être: nous sommes، وet معناها «و»');
 apply(new RegExp('\\bvous et ('+PRED+')(?![\\p{L}])','giu'),'vous êtes $1','هنا être: vous êtes، وet معناها «و»');
 apply(new RegExp('\\b(frère|sœur|ami|amie|professeur|étudiant|étudiante|enfant|père|mère|fils|fille|chat|chien|livre|maison|ville|école|prof) et ('+PRED+')(?![\\p{L}])','giu'),'$1 est $2','هنا être: est، وet معناها «و»');
 apply(/\bc['’]et\b/gi,"c'est","c'est بـest مش et");
 /* son for sont / sont for est */
 apply(new RegExp('\\b(ils|elles) son ('+PRED+')(?![\\p{L}])','giu'),'$1 sont $2','الجمع بياخد sont، وson معناها «بتاعه»');
 apply(new RegExp('\\b(mes|tes|ses|ces|les|des|nos|vos|leurs) ([\\p{L}]+[sxz]) son ('+PRED+')(?![\\p{L}])','giu'),'$1 $2 sont $3','الجمع بياخد sont');
 apply(new RegExp('(?<!\\b(?:de|du|des|et|à|au|aux|chez|pour|avec|dans|sur) )(?<![\\p{L}])(mon|ton|son|ma|ta|sa|notre|votre|leur|ce|cet|cette) ('+alt([...WB_NOUNS_M,...WB_NOUNS_F,'livre'])+') sont(?![\\p{L}])','giu'),'$1 $2 est','المفرد بياخد est مش sont');
 /* Stage297 audit: professeur des élèves parle — des after a noun is
    a complement, not a subject; the lookbehind above covers de/et
    complements (fenêtres de la maison sont, frère et la sœur sont). */
 apply(/\b(je|tu|il|elle|nous|vous|ils|elles) (lève|lèves|levons|levez|lèvent|couche|couches|couchons|couchez|couchent|réveille|réveilles|réveillons|réveillez|réveillent) (tôt|tard|à \w+ heures?)/giu,
  (m,s,v,t)=>s+' '+({je:'me',tu:'te',il:'se',elle:'se',nous:'nous',vous:'vous',ils:'se',elles:'se'}[s.toLowerCase()])+' '+v+' '+t,'الفعل الانعكاسي محتاج me/te/se: je me lève');
 apply(/\b(je|tu|il|elle|nous|vous|ils|elles) (vais|vas|va|allons|allez|vont) (coucher|lever|reposer)(?![\p{L}])/giu,
  (m,s,v,inf)=>s+' '+v+' '+({je:'me',tu:'te',il:'se',elle:'se',nous:'nous',vous:'vous',ils:'se',elles:'se'}[s.toLowerCase()])+' '+inf,'الفعل الانعكاسي: je vais me coucher');
 apply(/\b(je|tu|il|elle) (sais|sait) (Paris|Lyon|Marseille|la France|la ville|le quartier)(?![\p{L}])/giu,'$1 connais $3','connaître للمكان/الشخص، وsavoir للمعلومة');
 apply(/\b(je|tu|il|elle) (connais|connaît) que(?![\p{L}])/giu,'$1 sais que','savoir que + جملة');
 apply(/\b(je suis|tu es|il est|elle est|nous sommes|vous êtes|ils sont|elles sont) accord(?![\p{L}])/giu,"$1 d'accord","d'accord بـd'");
 apply(/\b(je suis|tu es|il est|elle est) tard(?![\p{L}])/giu,'$1 en retard','en retard = متأخر');
 apply(/\b(je|tu|il|elle|nous|vous|ils|elles) (fais|fait|faisons|faites|font|demande|demandes|demandons|demandez|demandent) une question(?![\p{L}])/giu,
  (m,s,v)=>s+' '+({je:'pose',tu:'poses',il:'pose',elle:'pose',nous:'posons',vous:'posez',ils:'posent',elles:'posent'}[s.toLowerCase()])+' une question','poser une question');
 apply(/\b(je suis|tu es|il est|elle est) sommeil(?![\p{L}])/giu,
  (m,s)=>({'je suis':"j'ai",'tu es':'tu as','il est':'il a','elle est':'elle a'}[s.toLowerCase()])+' sommeil','avoir sommeil');
 apply(/\bbeaucoup de ([aeiouyàâéèêëîïôùû][\p{L}]*)/giu,"beaucoup d'$1","beaucoup d' قبل حرف متحرك");
 apply(/\b(nous sommes|vous êtes|ils sont|elles sont) (étudiant|étudiante|professeur|élève|enfant)(?![\p{L}])/giu,'$1 $2s','الخبر جمع بعد nous/vous/ils/elles');
 /* ce for se before reflexive verbs (ce livre / ce qui stay) */
 const REFL='lève|lèves|lèvent|levons|levez|couche|couches|couchent|couchons|couchez|trouve|trouvent|prépare|prépares|préparent|préparons|préparez|lave|laves|lavent|habille|habilles|habillent|repose|reposes|reposent|promène|promènes|promènent|souvient|souviennent|rappelle|rappelles|rappellent|demande|demandes|demandent|sent|sentent|marie|maries|marient|réveille|réveilles|réveillent|dépêche|dépêches|dépêchent|appelle|appelles|appellent|nomme|nommes|nomment|passe|passent|met|mettent|fait|font|dit|disent|voit|voient|regarde|regardes|regardent|parle|parles|parlent|rencontre|rencontres|rencontrent|assied|asseyent|tient|tiennent|rend|rendent|sert|servent|plaît|plaisent|termine|terminent|déroule|déroulent|douche|douches|douchent|maquille|maquilles|maquillent|brosse|brosses|brossent|déshabille|déshabilles|déshabillent|peigne|peignes|peignent|rase|rases|rasent|baigne|baignes|baignent|aperçoit|aperçoivent|ennuie|ennuient|inquiète|inquiètent|occupe|occupent|intéresse|intéressent|amuse|amusent|trompe|trompent|arrête|arrêtent';
 apply(new RegExp('\\b(il|elle|ils|elles|on) ce ('+REFL+')(?![\\p{L}])','giu'),'$1 se $2','الفعل الانعكاسي بـse، وce معناها «ده»');
 apply(new RegExp('\\bje ce ('+REFL+')(?![\\p{L}])','giu'),'je me $1','الفعل الانعكاسي: je me');
 apply(new RegExp('\\btu ce ('+REFL+')(?![\\p{L}])','giu'),'tu te $1','الفعل الانعكاسي: tu te');
 apply(new RegExp('\\bnous ce ('+REFL+')(?![\\p{L}])','giu'),'nous nous $1','الفعل الانعكاسي: nous nous');
 apply(new RegExp('\\bvous ce ('+REFL+')(?![\\p{L}])','giu'),'vous vous $1','الفعل الانعكاسي: vous vous');
 apply(/(?<![\p{L}'’-])ce (trouve|trouvent|passe|passent|termine|terminent|déroule|déroulent)(?![\p{L}])/giu,'se $1','هنا se مش ce');
 /* ou for où (question/relative) and où for ou (choice) */
 apply(/(^|[.!?…]\s+)Ou (est|sont|habites|habite|habitez|habitent|vas|va|allez|vont|peut|peux|pouvez|faut|se trouve)(?![\p{L}])/g,'$1Où $2','où للمكان/السؤال، وou معناها «أو»');
 apply(/\bou (il|elle|ils|elles|tu|vous|nous|on) (habite|habites|habitez|habitent|est|sont|va|vas|allez|vont|se trouve|se trouvent)(?![\p{L}])/giu,'où $1 $2','où للمكان، وou معناها «أو»');
 apply(/\b(ville|maison|école|pays|jour|moment|endroit|rue|classe|bureau|magasin|restaurant|hôtel|jardin|parc|village|quartier|université|bibliothèque) ou (je|tu|il|elle|nous|vous|ils|elles|on|j['’])/giu,'$1 où $2','où بعد المكان/الزمان، وou معناها «أو»');
 apply(/\boù (du|des|de la)(?![\p{L}])/giu,'ou $1','ou للاختيار بين حاجتين، وoù للمكان');
 /* à for a after a subject pronoun (va-t-il à Paris is guarded by
    the hyphen lookbehind and the following-word list) */
 apply(/(?<![-\p{L}])(je|tu|il|elle|on|nous|vous|ils|elles) à (faim|soif|peur|raison|tort|besoin|envie|un|une|des|le|la|les|\d+|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize|vingt|trente|quarante|cinquante|soixante)(?![\p{L}])/giu,'$1 a $2','هنا avoir: a من غير accent، وà حرف جر');
 /* que/si elision: que il -> qu'il, si il -> s'il (si elle stays) */
 apply(/\bque (il|elle|ils|elles|on)(?![\p{L}])/giu,"qu'$1",'que قبل حرف متحرك بتبقى qu’');
 apply(/\bsi (il|ils)(?![\p{L}])/giu,"s'$1",'si قبل il بتبقى s’');
 /* peu/peux, sur/sûr, près/prêt, quant/quand, est là: each guarded
    by the following word so the correct twin never matches
    (un peu, sur la table, près de, quant à moi, est la maison). */
 apply(/\b(je|tu) peu(?![\p{L}])/giu,'$1 peux','هنا peux من pouvoir، وpeu معناها «شوية»');
 apply(/\b(suis|es|est|sommes|êtes|sont) sur (que|de)(?![\p{L}])/giu,'$1 sûr $2','sûr = متأكد، وsur معناها «على»');
 apply(/\b(je suis|tu es|il est|nous sommes|vous êtes|ils sont) près à ([\p{L}]+(?:er|ir|re|oir))(?![\p{L}])/giu,'$1 prêt à $2','prêt à = جاهز لـ، وprès معناها «قريب»');
 apply(/\belle est près à ([\p{L}]+(?:er|ir|re|oir))(?![\p{L}])/giu,'elle est prête à $1','prête à = جاهزة لـ، وprès معناها «قريب»');
 apply(/\belles sont près à ([\p{L}]+(?:er|ir|re|oir))(?![\p{L}])/giu,'elles sont prêtes à $1','prêtes à = جاهزات لـ، وprès معناها «قريب»');
 apply(/\bquant (je|tu|il|elle|nous|vous|ils|elles|on)(?![\p{L}])/giu,'quand $1','quand = لما/إمتى، وquant à معناها «أما بالنسبة لـ»');
 apply(/\b(est|sont|suis|es|sommes|êtes) la(?=\s*[.!?…]|\s*$)/giu,'$1 là','là = هناك، وla أداة تعريف');
 /* auxiliary swaps: avoir + être-participle, être + avoir-participle
    + object (passive elle est regardée par… has no object article) */
 const ETRE_PARTS=Object.values(ETRE_PART).join('|');
 apply(new RegExp("\\b(j['’]ai|tu as|il a|elle a|nous avons|vous avez|ils ont|elles ont) ("+ETRE_PARTS+")(e|s|es)?(?![\\p{L}])",'giu'),
  (m,s,part,suf,off,str)=>{/* monter/descendre/rentrer/retourner are
     transitive with avoir + object (j'ai monté les escaliers,
     elle a rentré les chaises) and take être only intransitively. */
   if(/^(monté|descendu|rentré|retourné)$/.test(part.toLowerCase())){
    const nx=(str.slice(off+m.length).match(/^\s+([\p{L}][\p{L}'’-]*)/u)||[])[1];
    if(nx&&/^(le|la|les|un|une|des|du|mon|ma|mes|ton|ta|tes|son|sa|ses|ce|cette|ces|notre|votre|leur|leurs|l['’])/i.test(nx))return m}
   const map={"j'ai":'je suis','tu as':'tu es','il a':'il est','elle a':'elle est','nous avons':'nous sommes','vous avez':'vous êtes','ils ont':'ils sont','elles ont':'elles sont'};
   let pp=part.toLowerCase();
   if(s.toLowerCase()==='elle a'&&!suf)pp+='e';
   if(/^(ils|nous)/i.test(s)&&!suf)pp+='s';
   if(s.toLowerCase()==='elles ont'&&suf!=='es')pp+='es';
   return map[s.toLowerCase().replace('’',"'")]+' '+pp+(suf&&pp===part.toLowerCase()?suf:'')},
  'الفعل ده بيتصرف مع être في الماضي');
 const AVOIR_PARTS=[...WB_VERBS.map(v=>v[2]),'mangé','travaillé','dormi','dit','mis','ouvert','offert','reçu','su','pu','voulu','dû','joué','dansé','chanté','habité','expliqué','montré','donné','demandé','trouvé','passé','parlé'].filter((v,i,a)=>a.indexOf(v)===i).join('|');
 apply(new RegExp("\\b(je suis|tu es|il est|elle est|nous sommes|vous êtes|ils sont|elles sont) ("+AVOIR_PARTS+") (un|une|le|la|les|des|du|de la|mon|ma|mes|ton|ta|tes|son|sa|ses|ce|cette|ces|notre|votre|leur|leurs)(?![\\p{L}])",'giu'),
  (m,s,part,art)=>{const map={'je suis':"j'ai",'tu es':'tu as','il est':'il a','elle est':'elle a','nous sommes':'nous avons','vous êtes':'vous avez','ils sont':'ils ont','elles sont':'elles ont'};
   return map[s.toLowerCase()]+' '+part+' '+art},
  'الفعل ده بيتصرف مع avoir في الماضي');
 /* être-participle/adjective agreement: elle est allé -> allée.
    Runs after the auxiliary swap so elle est regardé un film is
    already elle a regardé and never becomes regardée. */
 /* Reflexive verbs with an indirect object never agree: ils se
    sont parlé/téléphoné/succédé/ressemblé is correct as-is. */
 const INVAR_REFL=new Set(['parlé','téléphoné','succédé','ressemblé','pardonné']);
 const agrE=suf=>(m,s,part)=>(/s['’]est|se sont|nous nous|vous vous/i.test(s)&&INVAR_REFL.has(part.toLowerCase()))
  ?m:s+' '+part+suf;
 apply(/\b(elle est|elle s['’]est) ([\p{L}]+é)(?![\p{L}])/giu,agrE('e'),'المؤنث بياخد e: allée/levée');
 apply(/\b(ils sont|ils se sont|nous sommes|nous nous sommes) ([\p{L}]+é)(?![\p{L}])/giu,agrE('s'),'جمع المذكر بياخد s: allés/couchés');
 apply(/\b(elles sont|elles se sont) ([\p{L}]+é)(?![\p{L}])/giu,agrE('es'),'جمع المؤنث بياخد es: allées');
 /* Wrong-gender participle already carrying the other agreement:
    elle est allés, elles sont allés, ils sont arrivée. */
 apply(/\b(elle est|elle s['’]est) ([\p{L}]+és)(?![\p{L}])/giu,
  (m,s,part)=>s+' '+part.slice(0,-1)+'e','المؤنث المفرد: allée');
 apply(/\b(elles sont|elles se sont) ([\p{L}]+és)(?![\p{L}])/giu,
  (m,s,part)=>s+' '+part.slice(0,-1)+'es','جمع المؤنث: allées');
 apply(/\b(ils sont|ils se sont) ([\p{L}]+ée)(?![\p{L}])/giu,
  (m,s,part)=>s+' '+part.slice(0,-1)+'s','جمع المذكر: arrivés');
 apply(/\b(elle est|elle s['’]est) (partis|venus|morts|descendus|devenus|revenus)(?![\p{L}])/giu,
  (m,s,part)=>s+' '+part.slice(0,-1)+'e','المؤنث المفرد: partie/venue');
 apply(/\b(ils sont|ils se sont) (partie|venue|morte|descendue|devenue|revenue)(?![\p{L}])/giu,
  (m,s,part)=>s+' '+({partie:'partis',venue:'venus',morte:'morts',descendue:'descendus',devenue:'devenus',revenue:'revenus'}[part.toLowerCase()]),
  'جمع المذكر: partis/venus');
 apply(/\b(elle est|elle s['’]est) (parti|venu|mort|descendu|devenu|revenu)(?![\p{L}])/giu,'$1 $2e','المؤنث بياخد e: partie/venue');
 apply(/\b(ils sont|ils se sont|nous sommes|nous nous sommes) (parti|venu|mort|descendu|devenu|revenu)(?![\p{L}])/giu,'$1 $2s','جمع المذكر بياخد s: partis/venus');
 apply(/\b(elles sont|elles se sont) (parti|venu|mort|descendu|devenu|revenu)(?![\p{L}])/giu,'$1 $2es','جمع المؤنث بياخد es: parties/venues');
 /* preceding-COD agreement: la lettre que j'ai écrit -> écrite */
 const COD_PART={écrit:'écrite',lu:'lue',fait:'faite',pris:'prise',vu:'vue',mis:'mise',dit:'dite',ouvert:'ouverte',offert:'offerte',découvert:'découverte',appris:'apprise',compris:'comprise',suivi:'suivie',connu:'connue',choisi:'choisie'};
 const codAlt=alt([...Object.keys(COD_PART),...WB_VERBS.map(v=>v[2]).filter(x=>x.endsWith('é')),'mangé','travaillé','joué','dansé','chanté','habité','donné','demandé','trouvé','passé','expliqué','montré']);
 const codFem=p=>COD_PART[p]||(p.endsWith('é')?p+'e':p);
 apply(new RegExp('(?<![\\p{L}])(la|une|cette|ma|ta|sa|notre|votre|leur) ('+alt(WB_NOUNS_F)+") que (je|tu|il|elle|nous|vous|ils|elles|j['’]) ?(ai|as|a|avons|avez|ont) ("+codAlt+')(?![\\p{L}])','giu'),
  (m,art,n,subj,aux,part)=>art+' '+n+' que '+subj+(subj.toLowerCase().startsWith('j')?'':' ')+aux+' '+codFem(part.toLowerCase()),
  'اسم المفعول بيتفق مع المفعول اللي قبله: la lettre que j’ai écrite');
 /* Plural COD agreement is gendered: les lettres que j'ai écrites
    but les livres que j'ai lus (never lues). */
 apply(new RegExp('(?<![\\p{L}])(les|des|ces|mes|tes|ses|nos|vos|leurs) ('+plFemAlt+") que (je|tu|il|elle|nous|vous|ils|elles|j['’]) ?(ai|as|a|avons|avez|ont) ("+codAlt+')(?![\\p{L}])','giu'),
  (m,art,n,subj,aux,part)=>{const f=codFem(part.toLowerCase());
   return art+' '+n+' que '+subj+(subj.toLowerCase().startsWith('j')?'':' ')+aux+' '+(f.endsWith('s')?f:f+'s')},
  'اسم المفعول بيتفق مع المفعول الجمع المؤنث اللي قبله: les lettres que j’ai écrites');
 apply(new RegExp('(?<![\\p{L}])(les|des|ces|mes|tes|ses|nos|vos|leurs) ('+plMascAlt+") que (je|tu|il|elle|nous|vous|ils|elles|j['’]) ?(ai|as|a|avons|avez|ont) ("+codAlt+')(?![\\p{L}])','giu'),
  (m,art,n,subj,aux,part)=>{const p=part.toLowerCase();
   return art+' '+n+' que '+subj+(subj.toLowerCase().startsWith('j')?'':' ')+aux+' '+(p.endsWith('s')?p:p+'s')},
  'اسم المفعول بيتفق مع المفعول الجمع المذكر اللي قبله: les livres que j’ai lus');
 /* subjunctive after triggers, common verbs, pronoun subjects only */
 const SUBJ_V=[
  [['suis','es','est','sommes','êtes','sont'],['sois','sois','soit','soyons','soyez','soient']],
  [['ai','as','a','avons','avez','ont'],['aie','aies','ait','ayons','ayez','aient']],
  [['viens','viens','vient','venons','venez','viennent'],['vienne','viennes','vienne','venions','veniez','viennent']],
  [['pars','pars','part','partons','partez','partent'],['parte','partes','parte','partions','partiez','partent']],
  [['vais','vas','va','allons','allez','vont'],['aille','ailles','aille','allions','alliez','aillent']],
  [['fais','fais','fait','faisons','faites','font'],['fasse','fasses','fasse','fassions','fassiez','fassent']],
  [['peux','peux','peut','pouvons','pouvez','peuvent'],['puisse','puisses','puisse','puissions','puissiez','puissent']],
  [['veux','veux','veut','voulons','voulez','veulent'],['veuille','veuilles','veuille','voulions','vouliez','veuillent']],
  [['sais','sais','sait','savons','savez','savent'],['sache','saches','sache','sachions','sachiez','sachent']],
  [['dis','dis','dit','disons','dites','disent'],['dise','dises','dise','disions','disiez','disent']],
  [['prends','prends','prend','prenons','prenez','prennent'],['prenne','prennes','prenne','prenions','preniez','prennent']],
  [['lis','lis','lit','lisons','lisez','lisent'],['lise','lises','lise','lisions','lisiez','lisent']],
  [['écris','écris','écrit','écrivons','écrivez','écrivent'],['écrive','écrives','écrive','écrivions','écriviez','écrivent']],
  [['finis','finis','finit','finissons','finissez','finissent'],['finisse','finisses','finisse','finissions','finissiez','finissent']],
  [['parle','parles','parle','parlons','parlez','parlent'],['parle','parles','parle','parlions','parliez','parlent']],
  [['mange','manges','mange','mangeons','mangez','mangent'],['mange','manges','mange','mangions','mangiez','mangent']],
  [['étudie','étudies','étudie','étudions','étudiez','étudient'],['étudie','étudies','étudie','étudiions','étudiiez','étudient']],
  [['travaille','travailles','travaille','travaillons','travaillez','travaillent'],['travaille','travailles','travaille','travaillions','travailliez','travaillent']],
  [['regarde','regardes','regarde','regardons','regardez','regardent'],['regarde','regardes','regarde','regardions','regardiez','regardent']],
  [['dois','dois','doit','devons','devez','doivent'],['doive','doives','doive','devions','deviez','doivent']],
  [['dors','dors','dort','dormons','dormez','dorment'],['dorme','dormes','dorme','dormions','dormiez','dorment']],
  [['sors','sors','sort','sortons','sortez','sortent'],['sorte','sortes','sorte','sortions','sortiez','sortent']],
  [['ouvre','ouvres','ouvre','ouvrons','ouvrez','ouvrent'],['ouvre','ouvres','ouvre','ouvrions','ouvriez','ouvrent']],
  [['offre','offres','offre','offrons','offrez','offrent'],['offre','offres','offre','offrions','offriez','offrent']],
  [['suis','suis','suit','suivons','suivez','suivent'],['suive','suives','suive','suivions','suiviez','suivent']],
  [['connais','connais','connaît','connaissons','connaissez','connaissent'],['connaisse','connaisses','connaisse','connaissions','connaissiez','connaissent']],
  [['reçois','reçois','reçoit','recevons','recevez','reçoivent'],['reçoive','reçoives','reçoive','recevions','receviez','reçoivent']],
  [['bois','bois','boit','buvons','buvez','boivent'],['boive','boives','boive','buvions','buviez','boivent']],
  [['vois','vois','voit','voyons','voyez','voient'],['voie','voies','voie','voyions','voyiez','voient']],
  [['apprends','apprends','apprend','apprenons','apprenez','apprennent'],['apprenne','apprennes','apprenne','apprenions','appreniez','apprennent']],
  [['comprends','comprends','comprend','comprenons','comprenez','comprennent'],['comprenne','comprennes','comprenne','comprenions','compreniez','comprennent']],
  [['mets','mets','met','mettons','mettez','mettent'],['mette','mettes','mette','mettions','mettiez','mettent']],
  [['réponds','réponds','répond','répondons','répondez','répondent'],['réponde','répondes','réponde','répondions','répondiez','répondent']],
  [['attends','attends','attend','attendons','attendez','attendent'],['attende','attendes','attende','attendions','attendiez','attendent']],
  [['perds','perds','perd','perdons','perdez','perdent'],['perde','perdes','perde','perdions','perdiez','perdent']],
  [['vends','vends','vend','vendons','vendez','vendent'],['vende','vendes','vende','vendions','vendiez','vendent']],
  [['choisis','choisis','choisit','choisissons','choisissez','choisissent'],['choisisse','choisisses','choisisse','choisissions','choisissiez','choisissent']],
  [['réussis','réussis','réussit','réussissons','réussissez','réussissent'],['réussisse','réussisses','réussisse','réussissions','réussissiez','réussissent']],
  [['réfléchis','réfléchis','réfléchit','réfléchissons','réfléchissez','réfléchissent'],['réfléchisse','réfléchisses','réfléchisse','réfléchissions','réfléchissiez','réfléchissent']],
  [['grandis','grandis','grandit','grandissons','grandissez','grandissent'],['grandisse','grandisses','grandisse','grandissions','grandissiez','grandissent']],
  [['arrive','arrives','arrive','arrivons','arrivez','arrivent'],['arrive','arrives','arrive','arrivions','arriviez','arrivent']],
  [['deviens','deviens','devient','devenons','devenez','deviennent'],['devienne','deviennes','devienne','devenions','deveniez','deviennent']],
  [['reviens','reviens','revient','revenons','revenez','reviennent'],['revienne','reviennes','revienne','revenions','reveniez','reviennent']],
  [['meurs','meurs','meurt','mourons','mourez','meurent'],['meure','meures','meure','mourions','mouriez','meurent']],
  [['nais','nais','naît','naissons','naissez','naissent'],['naisse','naisses','naisse','naissions','naissiez','naissent']],
  [['pleus','pleus','pleut','pleuvons','pleuvez','pleuvent'],['pleuve','pleuves','pleuve','pleuvions','pleuviez','pleuvent']]];
 const SUBJ_MAP={};const SUBJ_PI={je:0,tu:1,il:2,elle:2,on:2,nous:3,vous:4,ils:5,elles:5};
 /* First entry wins: je suis is être (sois), never suivre (suive). */
 SUBJ_V.forEach(([ind,sub])=>Object.keys(SUBJ_PI).forEach(pr=>{
  const pi=SUBJ_PI[pr],k=pr+' '+ind[pi];
  if(ind[pi]!==sub[pi]&&!(k in SUBJ_MAP))SUBJ_MAP[k]=sub[pi]}));
 const subjVerbAlt=alt([...new Set(SUBJ_V.flatMap(v=>v[0]))]);
 apply(new RegExp("(?<![\\p{L}])(il faut|je ne pense pas|je ne crois pas|je regrette|je veux|tu veux|il veut|elle veut|nous voulons|vous voulez|ils veulent|elles veulent|bien|quoi|avant|pour|afin|à condition|pourvu|sans|content|contente|important|possible|dommage|heureux|heureuse|triste|surpris|étonné|je doute|je crains|à moins|jusqu'à ce|de peur|en attendant|essentiel|nécessaire|préférable|étonnant|normal|désolé|désolée) (que|qu['’]) ?(je|tu|il|elle|on|nous|vous|ils|elles) ("+subjVerbAlt+')(?![\\p{L}])','giu'),
  (m,trig,q,pr,v)=>{const sub=SUBJ_MAP[pr.toLowerCase()+' '+v.toLowerCase()];
   return sub?trig+' '+q+(q.toLowerCase()==='que'?' ':'')+pr+' '+sub:m},
  'بعد التعبير ده بنستخدم subjonctif');
 apply(new RegExp("(?<![\\p{L}])(quoique|quoiqu['’]) ?(je|tu|il|elle|on|nous|vous|ils|elles) ("+subjVerbAlt+')(?![\\p{L}])','giu'),
  (m,trig,pr,v)=>{const sub=SUBJ_MAP[pr.toLowerCase()+' '+v.toLowerCase()];
   return sub?trig+(trig.toLowerCase()==='quoique'?' ':'')+pr+' '+sub:m},
  'بعد quoique بنستخدم subjonctif');
 /* livre is only corrected when context proves it is the book:
    cette livre + masculine adjective, une livre de + language. */
 apply(/\bcette livre (est|sont|était) (très |trop |assez )?(intéressant|grand|petit|nouveau|beau|bon|premier|dernier|difficile|important)(?![\p{L}])/giu,
  (m,v,adv,adj)=>'ce livre '+v+' '+(adv||'')+adj,'livre بمعنى كتاب مذكر: ce livre');
 apply(/\bune livre de (français|anglais|arabe|espagnol|allemand|italien|grammaire|lecture|poésie)(?![\p{L}])/giu,
  'un livre de $1','livre بمعنى كتاب مذكر: un livre');
 /* preposition anglicisms / calques */
 /* intéressé dans cette affaire (having a stake) is correct French;
    only the learner calque with a field/language is corrected. */
 apply(/\b(intéressé|intéressée|intéressés|intéressées) dans (le|la|l['’]) ?(français|anglais|arabe|musique|histoire|sport|cinéma|lecture|science|sciences|politique|économie|art)(?![\p{L}])/giu,
  (m,a,art,n)=>a+' par '+art+(/['’]$/.test(art)?'':' ')+n,'intéressé par = مهتم بـ');
 apply(/\bsur (le|la) (train|bus|avion|bateau|métro)(?![\p{L}])/giu,'dans $1 $2','وسيلة المواصلات بـdans: dans le train');
 apply(/\bdans le (lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) au (lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\b/gi,'du $1 au $2','du lundi au vendredi');
 apply(/\b(partons|pars|part|partez|partent|vais|vas|va|allons|allez|vont|arrive|arrives|arrivons|arrivez|arrivent|rentre|rentres|rentrons|rentrez|rentrent|viens|vient|venons|venez|viennent) à (demain|hier|aujourd['’]hui)(?![\p{L}])/giu,'$1 $2','من غير à قبل demain/hier');
 /* chercher/demander pour + person is correct (on someone's behalf:
    je cherche pour mon frère, je demande pour un ami), so only the
    article/partitive calque is corrected. */
 apply(/\b(cherche|cherches|cherchons|cherchez|cherchent) pour (le|la|les|un|une|des)(?![\p{L}])/giu,'$1 $2','chercher + مفعول على طول من غير pour');
 apply(/\b(demande|demandes|demandons|demandez|demandent) pour (de|du)(?![\p{L}])/giu,'$1 $2','demander + مفعول على طول من غير pour');
 /* word order */
 apply(/\b(parle|parles|parlons|parlez|parlent|mange|manges|mangeons|mangez|mangent|regarde|regardes|regardons|regardez|regardent|écoute|écoutes|écoutons|écoutez|écoutent|étudie|étudies|étudions|étudiez|étudient|travaille|travailles|travaillons|travaillez|travaillent|aime|aimes|aimons|aimez|aiment|suis|es|est|sommes|êtes|sont|ai|as|a|avons|avez|ont|veux|veut|voulons|voulez|veulent|peux|peut|pouvons|pouvez|peuvent|sais|sait|savons|savez|savent|vais|vas|va|allons|allez|vont|lis|lit|lisons|lisez|lisent|vois|voit|voyons|voyez|voient) ne pas(?![\p{L}])/giu,'ne $1 pas','النفي حوالين الفعل: ne + فعل + pas');
 apply(/\b(je|tu|il|elle|nous|vous|ils|elles|on) (le|la|les|lui|leur|me|te|se|nous|vous|y|en) ne ([\p{L}]+) pas(?![\p{L}])/giu,'$1 ne $2 $3 pas','النفي قبل الضمير والفعل: je ne le vois pas');
 apply(/\b(je|tu|il|elle|nous|vous|ils|elles) (veux|veut|voulons|voulez|veulent|peux|peut|pouvons|pouvez|peuvent|dois|doit|devons|devez|doivent) (le|la|les|lui|leur|me|te|se|nous|vous|y|en) pas ([\p{L}]+)/giu,'$1 ne $2 pas $3 $4','النفي حوالين الفعل المساعد: je ne veux pas le faire');
 apply(/\b(je|tu|il|elle|nous|vous|ils|elles) (vois|voit|voyons|voyez|voient|regarde|regardes|regardons|regardez|regardent|connais|connaît|connaissons|connaissez|connaissent|aime|aimes|aimons|aimez|aiment|écoute|écoutes|écoutons|écoutez|écoutent|lis|lit|lisons|lisez|lisent|prends|prend|prenons|prenez|prennent|cherche|cherches|cherchons|cherchez|cherchent) (le|la|les) (chaque|toujours|souvent|demain|hier|maintenant|ici|au|à|dans|chez|avec|pour|sans)(?![\p{L}])/giu,'$1 $3 $2 $4','الضمير قبل الفعل: je le vois');
 apply(/\b(je|tu|il|elle|nous|vous|ils|elles) (vois|voit|regarde|connais|connaît|aime|écoute|lis|lit|prends|prend|cherche) (le|la|les)(?=\s*[.!?…])/giu,'$1 $3 $2','الضمير قبل الفعل: je le vois');
 apply(new RegExp('(?<![\\p{L}])(un|une|le|la|des|ce|cette|mon|ma|ton|ta|son|sa|notre|votre|leur) (rouge|rouges|bleu|bleue|bleus|bleues|vert|verte|verts|vertes|noir|noire|noirs|noires|blanc|blanche|blancs|blanches|jaune|jaunes|gris|grise|rose|roses|orange|violet|violette|marron|français|française|françaises|anglais|anglaise|anglaises|arabe|arabes|espagnol|espagnole|allemand|allemande|italien|italienne|égyptien|égyptienne|américain|américaine|chinois|chinoise) ('+alt([...WB_NOUNS_M,...WB_NOUNS_F,'livre','robe','sac','clé','chemise','jupe','manteau','chapeau','pantalon'])+')(?![\\p{L}])','giu'),'$1 $3 $2',
  (m,cap)=>'الصفة بعد الاسم: '+cap);
 apply(/\b(je|tu|il|elle|nous|vous|ils|elles) (toujours|souvent|déjà|encore|aussi|vraiment) ([\p{L}]+)/giu,
  (m,subj,adv,v)=>CONJ2INF[v.toLowerCase()]||['suis','es','est','sommes','êtes','sont','ai','as','a','avons','avez','ont','vais','vas','va','allons','allez','vont'].includes(v.toLowerCase())?subj+' '+v+' '+adv:m,
  'الظرف بعد الفعل: je parle toujours');
 apply(/\b(très )?(fatigué|fatiguée|fatigués|fatiguées|content|contente|contents|contentes|grand|grande|grands|grandes|petit|petite|petits|petites|heureux|heureuse|heureuses|malade|malades|prêt|prête|prêts|prêtes) beaucoup(?=\s*[.!?…]|\s*$|\s+(après|avant|pendant|chaque|le|la|les|au|à|dans|chez|avec|pour|sans|sur|en|de|du|des)(?![\p{L}]))/giu,'très $2','très + صفة، من غير beaucoup');
 apply(/\b(tôt|tard) toujours(?![\p{L}])/giu,'toujours $1','toujours قبل tôt/tard');
 apply(/\b(parle|parles|parlons|parlez|parlent) (français|anglais|arabe|espagnol|allemand|italien) (bien|mal|mieux)(?![\p{L}])/giu,'$1 $3 $2','bien قبل اسم اللغة: je parle bien français');
 apply(/\b(je|tu|il|elle|nous|vous|ils|elles) (donne|donnes|donnons|donnez|donnent|dis|dit|disons|dites|disent|parle|parles|parlons|parlez|parlent|écris|écrit|écrivons|écrivez|écrivent) (le|la|les|un|une|des|ce|cette|ces|mon|ma|mes|ton|ta|tes|son|sa|ses) ([\p{L}]+) à (lui|elle|eux|moi|toi)(?![\p{L}])(?!\s*,?\s*(et )?pas à)/giu,
  (m,subj,v,art,n,pr)=>subj+' '+({lui:'lui',elle:'lui',eux:'leur',moi:'me',toi:'te'}[pr.toLowerCase()])+' '+v+' '+art+' '+n,
  'الضمير قبل الفعل: je lui donne le livre');
 apply(/\b(je|tu|il|elle|nous|vous|ils|elles) (donne|donnes|donnons|donnez|donnent|dis|dit|disons|dites|disent|parle|parles|parlons|parlez|parlent|écris|écrit|écrivons|écrivez|écrivent) à (lui|elle|eux) (le|la|les|un|une|des|ce|cette|ces|mon|ma|mes|ton|ta|tes|son|sa|ses) ([\p{L}]+)/giu,
  (m,subj,v,pr,art,n)=>subj+' '+({lui:'lui',elle:'lui',eux:'leur'}[pr.toLowerCase()])+' '+v+' '+art+' '+n,
  'الضمير قبل الفعل: je lui donne le livre');
 apply(/\b(je|tu|il|elle|nous|vous|ils|elles) (parle|parles|parlons|parlez|parlent|dis|dit|disons|dites|disent|écris|écrit|écrivons|écrivez|écrivent|donne|donnes|donnons|donnez|donnent|téléphone|téléphones|téléphonons|téléphonez|téléphonent|réponds|répond|répondons|répondez|répondent) à (lui|elle|eux|moi|toi)(?![\p{L}])(?!\s*,?\s*(et )?pas à)/giu,
  (m,subj,v,pr)=>subj+' '+({lui:'lui',elle:'lui',eux:'leur',moi:'me',toi:'te'}[pr.toLowerCase()])+' '+v,
  'الضمير قبل الفعل: je lui parle');
 if(/\bne pas(?=\s*[.!?…]|\s+(avec|à|au|aux|dans|chez|pour|sans|sur|en)(?![\p{L}]))/iu.test(fixed))
  issues.push({type:'warn',w:4,msg:'راجع مكان النفي: ne…pas حوالين الفعل (je ne parle pas)، وne pas لوحدها قبل المصدر بس (ne pas parler).'});
 /* meaning-changing accents */
 apply(/\bdesole(e|es|s)?(?![\p{L}])/giu,(m,suf)=>'désolé'+(suf||''),'désolé عليها accents',4);
 apply(/\b(hotel|foret|tete|fenetre|meme|probleme|systeme|ile|frere|mere|pere|soeur|coeur|oeuf|oeuvre|ecrire|repondre|connaitre|diner|dejeuner|gouter|age)(s)?(?![\p{L}])/giu,
  (m,w,suf)=>({hotel:'hôtel',foret:'forêt',tete:'tête',fenetre:'fenêtre',meme:'même',probleme:'problème',systeme:'système',ile:'île',frere:'frère',mere:'mère',pere:'père',soeur:'sœur',coeur:'cœur',oeuf:'œuf',oeuvre:'œuvre',ecrire:'écrire',repondre:'répondre',connaitre:'connaître',diner:'dîner',dejeuner:'déjeuner',gouter:'goûter',age:'âge'}[w.toLowerCase()])+(suf||''),
  'الكلمة دي عليها accent',4);
 apply(/\b[aà] cote de\b/gi,'à côté de','à côté de عليها accents',4);
 apply(/\bpres de\b/gi,'près de','près عليها accent',4);
 apply(/\breponse(s)?\b/gi,'réponse$1','réponse عليها accent',4);
 apply(/\b(le|un|ce|au|du) marche(?![\p{L}])/giu,'$1 marché','marché عليها accent',4);
 apply(/\b(musee|lycee|idee|journee|annee|soiree|entree|arrivee)(s)?\b/gi,
  (m,w,suf)=>({musee:'musée',lycee:'lycée',idee:'idée',journee:'journée',annee:'année',soiree:'soirée',entree:'entrée',arrivee:'arrivée'}[w.toLowerCase()])+(suf||''),'الكلمة دي عليها accent',4);
 apply(/\b(suis|es|est|sommes|êtes|sont) (alle|arrive|reste|tombe|rentre|retourne|monte|leve|couche|reveille)(e|es|s)?(?![\p{L}])/giu,
  (m,aux,stem,suf)=>aux+' '+({alle:'allé',arrive:'arrivé',reste:'resté',tombe:'tombé',rentre:'rentré',retourne:'retourné',monte:'monté',leve:'levé',couche:'couché',reveille:'réveillé'}[stem.toLowerCase()])+(suf||''),
  'اسم المفعول عليها accent: allé/arrivé',4);
 apply(/\b(ai|as|a|avons|avez|ont) (mange|parle|regarde|ecoute|écoute|etudie|étudie|prepare|prépare|visite|cherche|aime|travaille|achete|achète|prefere|préfère|explique|montre|donne|demande|trouve|passe|joue|danse|chante|habite|arrive|entre|reste|tombe|monte|retourne|rentre|leve|couche|reveille|réveille)(?![\p{L}])/giu,
  (m,aux,v)=>aux+' '+({ecoute:'écouté','écoute':'écouté',etudie:'étudié','étudie':'étudié',prepare:'préparé','prépare':'préparé',achete:'acheté','achète':'acheté',prefere:'préféré','préfère':'préféré',reveille:'réveillé','réveille':'réveillé'}[v.toLowerCase()]||v.slice(0,-1)+'é'),
  'اسم المفعول عليها accent: j’ai mangé',4);
 /* Subject-verb mismatches generated from the bank verb table plus the
    core verbs (être/avoir/aller/pouvoir/…). Every wrong present form is
    covered for je/tu/il/elle/ils/elles. nous/vous are only corrected at
    the start of a sentence: mid-sentence they are usually object
    pronouns (elle nous parle, je vous parle are correct). */
 const CORE_VERBS=[
  ['être',['suis','es','est','sommes','êtes','sont']],
  ['avoir',['ai','as','a','avons','avez','ont']],
  ['aller',['vais','vas','va','allons','allez','vont']],
  ['pouvoir',['peux','peux','peut','pouvons','pouvez','peuvent']],
  ['vouloir',['veux','veux','veut','voulons','voulez','veulent']],
  ['devoir',['dois','dois','doit','devons','devez','doivent']],
  ['savoir',['sais','sais','sait','savons','savez','savent']],
  ['venir',['viens','viens','vient','venons','venez','viennent']],
  ['partir',['pars','pars','part','partons','partez','partent']],
  ['mettre',['mets','mets','met','mettons','mettez','mettent']],
  ['dire',['dis','dis','dit','disons','dites','disent']],
  ['jouer',['joue','joues','joue','jouons','jouez','jouent']],
  ['manger',['mange','manges','mange','mangeons','mangez','mangent']],
  ['travailler',['travaille','travailles','travaille','travaillons','travaillez','travaillent']],
  ['habiter',['habite','habites','habite','habitons','habitez','habitent']],
  ['danser',['danse','danses','danse','dansons','dansez','dansent']],
  ['chanter',['chante','chantes','chante','chantons','chantez','chantent']],
  ['nager',['nage','nages','nage','nageons','nagez','nagent']],
  ['marcher',['marche','marches','marche','marchons','marchez','marchent']],
  ['rester',['reste','restes','reste','restons','restez','restent']],
  ['arriver',['arrive','arrives','arrive','arrivons','arrivez','arrivent']],
  ['rentrer',['rentre','rentres','rentre','rentrons','rentrez','rentrent']],
  ['dormir',['dors','dors','dort','dormons','dormez','dorment']],
  ['courir',['cours','cours','court','courons','courez','courent']],
  ['ouvrir',['ouvre','ouvres','ouvre','ouvrons','ouvrez','ouvrent']],
  ['recevoir',['reçois','reçois','reçoit','recevons','recevez','reçoivent']]];
 for(const[inf,forms]of[...WB_VERBS.map(v=>[v[0],v[1]]),...CORE_VERBS]){
  for(const[subj,pi]of WB_SUBJ){
   const wrongForms=[...new Set(forms)].filter(f=>f!==forms[pi]&&!(inf==='être'&&f==='suis'));
   if(!wrongForms.length)continue;
   const wrongAlt=wrongForms.sort((a,b)=>b.length-a.length).join('|');
   if(subj==='nous'||subj==='vous'){
    apply(new RegExp('(^|[.!?…]\\s+)('+subj+'|'+subj[0].toUpperCase()+subj.slice(1)+') ('+wrongAlt+')(?![\\p{L}])','gu'),
     (m,pre,s)=>pre+s+' '+forms[pi],'تصريف '+inf+' مع '+subj+': '+subj+' '+forms[pi]);
    /* After a comma/adverb nous/vous is the subject, not an object
       pronoun: Hier, nous parle… / Ensuite, vous parle… */
    apply(new RegExp('([,;:]\\s+|\\b(?:hier|demain|ensuite|alors|maintenant|enfin|parfois|souvent|toujours|dabord|d’abord) )('+subj+') ('+wrongAlt+')(?![\\p{L}])','giu'),
     (m,pre,s)=>pre+s+' '+forms[pi],'تصريف '+inf+' مع '+subj+': '+subj+' '+forms[pi])}
   else{apply(new RegExp('(?<!\\bet )'+subj+' ('+wrongAlt+')(?![\\p{L}])','giu'),
    wbJe(subj,forms[pi]),'تصريف '+inf+' مع '+subj+': '+wbJe(subj,forms[pi]));
    /* negated form too: je ne parles pas / je n'aimes pas */
    apply(new RegExp('(?<!\\bet )'+subj+" (?:ne |n['’])("+wrongAlt+')(?![\\p{L}])','giu'),
     ()=>subj+' '+(/^[aeiouyàâéèêëîïôùûh]/i.test(forms[pi])?"n'":"ne ")+forms[pi],
     'تصريف '+inf+' مع '+subj+' في النفي: '+subj+' ne '+forms[pi]+' pas')}}}
 return fixed}

function analyzeWriting(text){
 const issues=[];let fixed=String(text||'');
 const words=(fixed.match(/[\p{L}\p{N}][\p{L}\p{N}'-]*/gu)||[]);
 if(words.length<5)issues.push({type:'tip',msg:'اكتب جملة أطول شوية عشان المراجعة تبقى أدق.'});
 fixed=extraWritingIssues(fixed,issues);
 for(const[re,to,why,w]of FR_SAFE_FIXES){if(!why)continue;
  fixed=applyFix(fixed,issues,re,to,why,w)}
 /* Typography weighs less than grammar (w:2, not a full fix). */
 if(/ {2,}/.test(fixed)){issues.push({type:'fix',w:2,msg:'مسافات مزدوجة اتشالت.'});fixed=fixed.replace(/ {2,}/g,' ')}
 if(/\s+[,.]/.test(fixed)){issues.push({type:'fix',w:2,msg:'مافيش مسافة قبل النقطة أو الفاصلة في الفرنساوي.'});fixed=fixed.replace(/\s+([,.])/g,'$1')}
 const punctFix=fixed.replace(/([^\s])([?!;:])/g,(m,a,b,off,str)=>(b===':'&&((/\d/.test(a)&&/\d/.test(str[off+2]||''))||str.startsWith('//',off+2)))?m:a+' '+b);
 if(punctFix!==fixed){issues.push({type:'fix',w:2,msg:'في الفرنساوي بنسيب مسافة قبل ? ! ; : — اتضافت.'});fixed=punctFix}
 /* Abbreviations (p. ex., etc., cf.) and ellipses do not start a new
    sentence, so the word after them stays lowercase. */
 const capFix=fixed.replace(/(^\s*[a-zàâäéèêëîïôöùûüç])|([.!?]\s+[a-zàâäéèêëîïôöùûüç])/g,
  (s,head,tail,off,str)=>{
   if(tail&&/(?:^|\s)(?:p|ex|etc|cf|env|approx)\.$/i.test(str.slice(0,off+1)))return s;
   if(tail&&str[off-1]==='.')return s;
   return s.toUpperCase()});
 if(capFix!==fixed){issues.push({type:'fix',w:2,msg:'كل جملة بتبدأ بحرف كبير.'});fixed=capFix}
 if(words.length&&!/[.!?…]\s*$/.test(fixed.trim()))issues.push({type:'warn',w:2,msg:'آخر جملة مش منتهية بنقطة أو علامة استفهام.'});
 /* Emphatic repeats (si si, non non, merci merci, allez allez) and
    reflexive nous/vous are correct French, not typos. */
 const rep=fixed.match(/\b([\p{L}']{2,})\s+\1\b/iu);
 if(rep&&!['nous','vous','très','oui','non','si','merci','allez','bon','bravo','pardon'].includes(rep[1].toLowerCase()))
  issues.push({type:'warn',w:4,msg:`كلمة «${rep[1]}» متكررة ورا بعض — قصدك كده؟`});
 /* Only in subject position (sentence start or after a comma):
    la maison de mes parents est grande is correct and must not warn. */
 if(/(^|[.!?…]\s+|[,;:]\s*)(les|des|mes|tes|ses|ces)\s+[\p{L}]+\s+(est|a)\b/iu.test(fixed))
  issues.push({type:'warn',w:4,msg:'راجع الجمع: بعد les/des الاسم والفعل غالبًا جمع (sont/ont مش est/a، وراجع à لو قصدك حرف جر).'});
 /* h is excluded: je hurle / je hais (h aspiré) are correct, and the
    common h muet verbs (j'habite, j'écoute) have their own fixes. */
 if(/\bje\s+[aeiouyàâéèêëîïôùû]/i.test(fixed))
  issues.push({type:'warn',w:4,msg:'راجع je قبل حرف متحرك: غالبًا بتبقى j\' (زي j\'aime).'});
 /* Missing pas: je ne parle le français. Literary ne without pas
    (je ne sais, je ne peux) and ne…que are deliberately not flagged. */
 if(/\b(ne|n['’])\s+(parle|parles|parlent|mange|manges|mangent|regarde|regardes|regardent|écoute|écoutes|écoutent|étudie|étudies|étudient|travaille|travailles|travaillent|aime|aimes|aiment|visite|visites|visitent)\s+(le|la|les|un|une|du|des)\b/iu.test(fixed))
  issues.push({type:'warn',w:4,msg:'راجع النفي: غالبًا ناقص pas بعد الفعل (je ne parle pas…).'});
 const sentences=fixed.split(/[.!?…]+/).map(s=>s.trim()).filter(Boolean);
 const conn=(fixed.toLowerCase().match(/\b(et|mais|parce que|donc|alors|ensuite|d'abord|enfin|cependant|pourtant|par exemple|en plus)\b/g)||[]).length;
 if(sentences.length>=3&&conn===0)issues.push({type:'tip',msg:'جرّب روابط بين الجمل: et, mais, parce que, ensuite, enfin.'});
 if(words.length>=40&&sentences.length<3)issues.push({type:'tip',msg:'النص طويل في جمل قليلة — قسّمه جمل أقصر أوضح.'});
 const uniq=new Set(words.map(w=>w.toLowerCase())).size;
 let score=writingScore(issues,words.length,conn,uniq/Math.max(words.length,1));
 /* Arabic/numbers-only text is not French writing: warn and cap,
    instead of the old 100/100 for a full Arabic sentence. */
 const arLetters=(fixed.match(/[\u0600-\u06FF]/g)||[]).length,laLetters=(fixed.match(/[A-Za-zÀ-ÖØ-öø-ÿ]/g)||[]).length;
 if(words.length&&!laLetters){issues.push({type:'warn',w:4,msg:'النص مش بالفرنساوي — اكتب جمل فرنساوية عشان المصحح يراجعها.'});score=Math.min(score,20)}
 else if(arLetters>laLetters&&arLetters>3){issues.push({type:'warn',w:4,msg:'فيه عربي كتير في النص — المصحح بيراجع الفرنساوي بس.'});score=Math.min(score,60)}
 /* A nearest model is only shown when it matches exactly or when there
    is an error to compare against; showing it for a correct but
    different sentence implies the student's sentence is wrong. */
 const model=nearestModel(fixed);
 if(model&&model.score>=98)issues.push({type:'tip',msg:'جملتك مطابقة لنموذج صحيح في بنك الجمل ('+model.level+').'});
 else if(model&&issues.some(i=>i.type!=='tip'))issues.push({type:'tip',msg:'أقرب نموذج صحيح من بنك الجمل ('+model.level+'): «'+model.sentence+'» — قارن تركيبها بجملتك.'});
 return{issues,fixed,score,model,stats:{words:words.length,sentences:sentences.length,connectors:conn,bank:WB_COUNT}}}
/* Stage 216: LanguageTool online check, only when the student presses
   «صحّح كتابتي». Local bank/rules remain the fallback and are merged
   without duplicates. No text is sent while typing. */
function ltArabicWhy(m){
 const id=((m.rule&&m.rule.id)||'').toUpperCase(),cat=((m.rule&&m.rule.category&&m.rule.category.id)||'').toUpperCase(),msg=(m.message||'').toLowerCase();
 if(/AGREEMENT|ACCORD|PLURAL|NUMBER/.test(id+cat)||/accord|pluriel/.test(msg))return 'راجع الاتفاق بين الاسم والصفة أو الفاعل والفعل، خصوصًا المفرد والجمع والمذكر والمؤنث.';
 if(/VERB|CONJUG|TENSE/.test(id+cat)||/verbe|conjug/.test(msg))return 'راجع تصريف الفعل مع الفاعل والزمن المستخدم.';
 if(/ARTICLE|DETERMINER/.test(id+cat)||/article|déterminant/.test(msg))return 'راجع أداة التعريف أو التنكير، وافتكر إن le/la بيبقوا l’ قبل حرف متحرك.';
 if(/PREPOSITION|PREP/.test(id+cat)||/préposition/.test(msg))return 'راجع حرف الجر المناسب، وافتكر اندماج à/de مع le وles.';
 if(/SPELL|TYPO|ORTHO/.test(id+cat)||/orthographe|faute de frappe/.test(msg))return 'دي غلطة إملائية أو accent ناقص/غلط.';
 if(/PUNCT|SPACE|CASE/.test(id+cat)||/ponctuation|espace|majuscule/.test(msg))return 'راجع علامات الترقيم والمسافات والحروف الكبيرة.';
 if(/STYLE|REDUNDANCY|COLLOCATION/.test(id+cat))return 'الصياغة دي مش طبيعية في الفرنساوي، والصح المعروض أشيع وأوضح.';
 return 'راجع القاعدة هنا، والصح المعروض هو الصياغة السليمة في السياق ده.'}
const ltNorm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’]/g,"'").replace(/[^a-z0-9']+/g,' ').trim();
async function analyzeWritingOnline(text){
 const local=analyzeWriting(text);
 try{
  const ctl=new AbortController();const timer=setTimeout(()=>ctl.abort(),12000);
  let data;
  try{
   const res=await fetch('https://api.languagetool.org/v2/check',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({text:String(text||''),language:'fr'}),signal:ctl.signal});
   if(!res.ok)throw new Error('LanguageTool '+res.status);
   data=await res.json();
  }finally{clearTimeout(timer)}
  if(!data||!Array.isArray(data.matches))throw new Error('LanguageTool bad response');
  const src=String(text||'');
  const issues=local.issues.map(i=>({...i}));let fixed=local.fixed;
  /* How many occurrences of each wrong form the local rules already
     fixed. A LanguageTool match for one of those occurrences is a
     duplicate and must be skipped BEFORE applying anything: applying
     first rewrote a later, correct standalone "a" (avoir) into "à"
     because the local rule had already fixed the erroneous one. A
     further identical error beyond the local count still proceeds. */
  const localCover=new Map();
  for(const i of local.issues){
   if(i.type!=='fix')continue;
   const mm=i.msg.match(/«([^»]+)»/);if(!mm)continue;
   const k=ltNorm(mm[1]);if(k)localCover.set(k,Math.max(localCover.get(k)||0,i.n||1))}
  const coveredSeen=new Map(),ltSeen=new Map();
  const bump=issue=>{issue.n=(issue.n||1)+1;
   issue.msg=issue.msg.replace(/ ×\d+(?= —)/,'').replace(' —',' ×'+issue.n+' —')};
  for(const m of data.matches){
   const wrong=src.substr(+m.offset||0,+m.length||0);
   if(!wrong)continue;
   const correct=(m.replacements&&m.replacements[0]&&typeof m.replacements[0].value==='string')
    ?m.replacements[0].value:null;
   if(correct!==null&&correct===wrong)continue; /* identity is not an error */
   const ruleId=(((m.rule&&m.rule.id)||'')+' '+((m.rule&&m.rule.category&&m.rule.category.id)||'')).toUpperCase();
   const isStyle=/STYLE|REDUNDANCY|COLLOCATION|REGISTER/.test(ruleId);
   const isTypo=/PUNCT|SPACE|CASE|TYPOGRAPHY/.test(ruleId);
   const isSpell=/SPELL|TYPO|ORTHO|MORFOLOGIK/.test(ruleId);
   /* A capitalised unknown word mid-sentence is usually a proper name
      (Mahmoud, Fatima), not a spelling error to auto-apply. */
   const properName=isSpell&&/^[A-ZÀ-Ö][\p{L}'-]+$/u.test(wrong)&&
    (+m.offset||0)>0&&!/[.!?…]\s*$/.test(src.slice(0,+m.offset||0));
   const nw=ltNorm(wrong);
   let cover=0;
   for(const[lw,count]of localCover)
    if(lw===nw||(' '+lw+' ').includes(' '+nw+' '))cover=Math.max(cover,count);
   const already=coveredSeen.get(nw)||0;
   if(cover>already){coveredSeen.set(nw,already+1);continue}
   const shown=correct===''?'حذفها':correct;
   if(correct===null||isStyle||properName){
    /* No replacement, a style preference, or a possible proper name:
       advice only. Never applied to the "safe fixes" text and never
       scored like a grammar error. */
    const key=nw+'|'+ltNorm(correct||ruleId);
    if(ltSeen.has(key)){bump(ltSeen.get(key));continue}
    const issue=correct===null
     ?{type:'warn',w:3,n:1,msg:`«${wrong}» — ${ltArabicWhy(m)}`}
     :{type:'tip',w:properName?0:1,n:1,msg:properName
       ?`«${wrong}» ← «${shown}» — لو ده اسم علم سيبه زي ما هو، ولو كلمة عادية راجع إملاءها.`
       :`«${wrong}» ← «${shown}» — اقتراح أسلوبي من LanguageTool، مش غلطة قواعد.`};
    ltSeen.set(key,issue);issues.push(issue);continue}
   /* Apply the fix at the match's own occurrence, never the first
      substring hit: fixed.replace(wrong,...) rewrote the "a" inside
      "parle" when LanguageTool flagged a later standalone "a".
      Occurrences are boundary-filtered (a letter-edged wrong must not
      match inside a word) and the one nearest the match offset wins;
      local fixes may have shifted offsets. */
   const isL=c=>/[\p{L}]/u.test(c||'');
   let best=-1,bestDist=1e18;
   for(let i=fixed.indexOf(wrong);i>=0;i=fixed.indexOf(wrong,i+1)){
    if(isL(wrong[0])&&isL(fixed[i-1]))continue;
    if(isL(wrong[wrong.length-1])&&isL(fixed[i+wrong.length]))continue;
    const d=Math.abs(i-(+m.offset||0));
    if(d<bestDist){bestDist=d;best=i}}
   if(best>=0)fixed=fixed.slice(0,best)+correct+fixed.slice(best+wrong.length);
   const key=nw+'|'+ltNorm(correct);
   if(ltSeen.has(key)){bump(ltSeen.get(key));continue}
   const issue={type:'fix',w:isTypo?2:isSpell?4:6,n:1,
    msg:`«${wrong}» ← «${shown}» — ${ltArabicWhy(m)}`};
   ltSeen.set(key,issue);issues.push(issue);
  }
  /* Fixes first, then warnings, then tips (the model tip was last
     locally, so LanguageTool fixes used to land after it). */
  const rank={fix:0,warn:1,tip:2};
  issues.sort((a,b)=>rank[a.type]-rank[b.type]);
  /* Same scoring function as the local path: empty stays 0 and a short
     correct sentence keeps its cap instead of jumping to 92/100. */
  const words=(src.match(/[\p{L}\p{N}][\p{L}\p{N}'-]*/gu)||[]);
  const uniq=new Set(words.map(w=>w.toLowerCase())).size;
  const score=writingScore(issues,local.stats.words,local.stats.connectors,
   uniq/Math.max(words.length,1));
  return{...local,issues,fixed,score,online:true,limited:false};
 }catch(e){
  return{...local,online:false,limited:true,notice:'الفحص محدود دلوقتي: مفيش نت أو خدمة LanguageTool رفضت الطلب، فاشتغلنا بالقواعد المحلية بس.'};
 }}
/* ===== Stage 209: conversation training =====
   Turn-based scenarios: listen to the partner, then either pick the
   natural reply or type your own. Honest scope: guided practice, not
   a free conversation with a human/AI, and the typed reply is checked
   for its core meaning (accept/reject patterns below), not corrected
   word by word.
   Build-255 audit: the correct option used to be the uniquely longest
   in 24/24 turns and the two distractors were gibberish fragments, so
   length/grammar alone gave the answer away; the typed check accepted
   any single keyword («mais mais mais», «je suis en retard») and
   rejected natural alternatives («sans lait», «moi, c'est Karim»).
   Options are now all grammatical and length-balanced (the correct
   one is wrong in meaning/register for the distractors), every level
   A1-C2 has a scenario, typed replies must match a meaning pattern
   (accent-insensitive, synonyms allowed, negations rejected), the
   model reply is shown with its recorded audio after answering, and
   XP pays only for improving your best score.
   Build-262 audit: 263 typed-reply cases; fixed also-acceptable
   distractors (encore un café / habite près de l'école / parle au
   travail), feminine quality forms, non-Egyptian origins, dropped-ne
   negations, route-order rejects, compris≠comprends; model/partner
   audio verified present for all 28 turns (distractors unrecorded).
   Post-276 held-out audit: 132 correct + 132 seeded writing cases
   (11 false positives, 63 missed errors before fixes) and 168 fresh
   typed replies across the 7 scenarios (27 natural replies wrongly
   rejected, 0 wrongly accepted); rules/patterns above are the fixes,
   re-measured at 0/0 and 168/168 on those corpora. */
const CONV_SCENARIOS=[
 {id:'cafe',level:'A1',title:'في الكافيه',goal:'اطلب مشروب وادفع بأدب',turns:[
  {p:'Bonjour ! Vous désirez ?',ar:'أهلًا! حضرتك عايز إيه؟',
   opts:["Je voudrais une chambre pour deux nuits.","Je voudrais un café, s'il vous plaît.","Je voudrais visiter un musée demain."],ok:1,
   acc:[['voudrais|veux|prends|commande~','cafe|the|jus|eau|chocolat|croissant|expresso|espresso|cappuccino|limonade|perrier|sirop'],['cafe|the|jus|chocolat|croissant|espresso|limonade|eau','plait|merci'],['verre','eau|jus']],
   rej:[/\b(voudrais|veux|prends) pas\b/,/\bpas de (cafe|the|jus|chocolat)\b/],
   why:'Je voudrais = أنا عايز بأدب.'},
  {p:'Avec du lait ou sans lait ?',ar:'بلبن ولا من غير لبن؟',
   opts:["Avec du lait, merci.","Je voudrais payer par carte.","Le lait est dans la cuisine."],ok:0,
   acc:[['avec','lait'],['sans','lait'],['pas','lait'],['lait','plait|merci'],['deteste|allergique','lait'],['avec','merci|plait|plaisir','!sucre'],['sans','merci|plait|plaisir','!sucre'],['peu|nuage|goutte','lait'],['lait','chaud|froid|entier|ecreme']],
   why:'Avec du lait = بلبن، وsans lait = من غير لبن — الاتنين صح حسب ذوقك.'},
  {p:"Voilà votre café. Ça fera trois euros.",ar:'اتفضل القهوة، الحساب 3 يورو.',
   opts:["Je voudrais une chambre pour ce soir, merci.","Trois euros, c'est très cher pour moi.","Voici trois euros, merci beaucoup."],ok:2,
   acc:[['voici'],['voila'],['tenez'],['paie|paye|regle~','carte|especes|euros'],['carte','plait|merci'],['gardez','monnaie'],['especes']],
   rej:[/\b(ne|n) (paie|paye) pas\b/,/\bpas d argent\b/],
   why:'Voici = اتفضل، لما تدي حد حاجة.'},
  {p:'Merci, bonne journée !',ar:'شكرًا، يومك سعيد!',
   opts:["Merci, à vous aussi !","Bonne nuit, à demain matin !","Je suis en vacances demain."],ok:0,
   acc:[['aussi'],['bonne','journee|soiree'],['merci'],['revoir'],['a','demain']],
   rej:[/\bmauvaise journee\b/,/\bpas merci\b/,/\bbonne nuit\b/],
   why:'À vous aussi = وانت كمان.'}]},
 {id:'intro',level:'A1',title:'أول تعارف',goal:'عرّف بنفسك واسأل عن اللي قدامك',turns:[
  {p:"Salut ! Comment tu t'appelles ?",ar:'أهلًا! اسمك إيه؟',
   opts:["Je m'appelle Karim. Et toi ?","Je viens d'Égypte. Et toi ?","J'apprends le français ici."],ok:0,
   acc:[['appelle'],['moi','c'],['c','est'],['nom|prenom'],['suis','karim|sara|sarah|lea|omar|youssef|fatima|mariam|ahmed|mohamed|ali|nour|layla|salma|hassan|ibrahim|amina|nadia|samir|rania|tarek|dina|huda|mostafa|mahmoud|essam|yasmine|khaled|amr|mina|pierre|marie|jean|paul|lucas|emma|hugo|jade|louis']],
   rej:[/\bappelle pas\b/,/\btu t appelle\b/],
   why:"Je m'appelle = اسمي، وMoi, c'est… صح كمان."},
  {p:"Moi, c'est Léa. Tu viens d'où ?",ar:'أنا ليا. انت منين؟',
   opts:["Je viens à la bibliothèque.","Je vais à l'école en bus tous les jours.","Je viens d'Égypte."],ok:2,
   acc:[['viens|suis|habite|originaire','egypte|caire|alexandrie|maroc|algerie|tunisie|liban|syrie|jordanie|irak|yemen|soudan|libye|palestine|arabie|koweit|qatar|oman|bahrein|mauritanie|tunis|alger|rabat|beyrouth|damas|amman|bagdad|france|canada|belgique|suisse|senegal|cameroun|mali|guinee|togo|benin|niger|congo|gabon|madagascar|haiti|luxembourg|monaco|espagne|italie|allemagne|angleterre|amerique|chine|japon|inde|bresil|mexique|argentine|chili|perou|colombie|venezuela|cuba|grece|turquie|iran|pakistan|afghanistan|ethiopie|kenya|nigeria|ghana|angola|ouganda|tanzanie|rwanda|tchad|djibouti|comores|martinique|guadeloupe|guyane|reunion|paris|lyon|marseille|lille|nantes|bordeaux|toulouse|nice|montreal|quebec|bruxelles|geneve|dakar|abidjan|douala|yaounde|bamako|conakry|lome|cotonou|niamey|kinshasa|brazzaville|libreville'],['suis','egyptien|egyptienne|marocain|marocaine|algerien|algerienne|tunisien|tunisienne|libanais|libanaise|syrien|syrienne|jordanien|jordanienne|irakien|irakienne|soudanais|soudanaise|libyen|libyenne|palestinien|palestinienne|francais|francaise|canadien|canadienne|belge|suisse|senegalais|senegalaise|camerounais|camerounaise|malien|malienne|ivoirien|ivoirienne|guineen|guineenne|togolais|togolaise|beninois|beninoise|nigerien|nigerienne|congolais|congolaise|gabonais|gabonaise|malgache|haitien|haitienne|espagnol|espagnole|italien|italienne|allemand|allemande|anglais|anglaise|americain|americaine|chinois|chinoise|japonais|japonaise|indien|indienne|bresilien|bresilienne|mexicain|mexicaine|grec|grecque|turc|turque|iranien|iranienne|ethiopien|ethiopienne|kenyan|kenyane|nigerian|nigeriane']],
   rej:[/\bviens pas\b/,/\bsuis pas\b/],
   why:"Je viens de/d' = أنا من."},
  {p:'Tu apprends le français depuis longtemps ?',ar:'بتتعلم فرنساوي من زمان؟',
   opts:["J'apprends le piano avec un professeur.","Non, je commence cette année.","Je commence le travail demain."],ok:1,
   acc:[['non','commence~'],['commence~','annee|francais|apprendre'],['depuis'],['oui'],['non'],['apprends','depuis'],['fait','ans|mois|annees|longtemps'],['pas','longtemps'],['debute|debutant|debutante'],['peu','temps'],['quelques','mois|semaines|annees'],['deux|trois|quatre|cinq|six|sept|huit|neuf|dix','ans|mois|annees']],
   rej:[/\bdepuis quand\b/,/\bpiano\b/],
   why:'Je commence = أنا ببدأ. ولو بتتعلم من زمان، Oui, depuis… صح برضه.'},
  {p:'Enchantée ! À bientôt, Karim.',ar:'تشرفت بيك! أشوفك قريب يا كريم.',
   opts:["Enchanté aussi, à bientôt !","Bonjour Léa, comment vas-tu ?","Je vais bien, merci beaucoup."],ok:0,
   acc:[['enchante|enchantee'],['ravi|ravie'],['bientot'],['plaisir'],['moi','aussi'],['plus','tard'],['revoir'],['merci']],
   rej:[/\bpas (enchante|ravi)\b/,/\bvais bien\b/],
   why:'Enchanté = تشرفت (وEnchantée لو اللي بيقولها بنت).'}]},
 {id:'directions',level:'A2',title:'اسأل عن الطريق',goal:'اسأل عن المحطة وافهم الاتجاهات',turns:[
  {p:'Bonjour, vous cherchez quelque chose ?',ar:'أهلًا، بتدور على حاجة؟',
   opts:["Oui, je cherche un hôtel pas cher.","Non merci, je connais bien la ville.","Oui, excusez-moi, où est la gare ?"],ok:2,
   acc:[['gare|station|train']],
   rej:[/\bpas la gare\b/,/\b(ne|n) cherche pas\b/],
   why:'Où est… ? = فين؟'},
  {p:'Allez tout droit, puis tournez à gauche.',ar:'امشِ على طول، وبعدين لف شمال.',
   opts:["Tout droit, puis à gauche. C'est loin ?","À droite, puis tout droit. C'est loin ?","À gauche, puis tout droit, merci."],ok:0,
   acc:[['gauche'],['loin'],['accord'],['compris'],['merci']],
   rej:[/(?<!pas a )\bdroite\b(?!.*\bgauche\b)/,/\bdroite\b.*\bpuis\b.*\bgauche\b/,/\bgauche\b.*\b(avant|puis|ensuite)\b.*\bdroit\b/],
   why:'À gauche = شمال، tout droit = على طول.'},
  {p:"Non, c'est à cinq minutes à pied.",ar:'لا، خمس دقايق مشي.',
   opts:["Cinq minutes, c'est trop loin pour moi.","Parfait, merci beaucoup !","Je prends le bus tous les jours."],ok:1,
   acc:[['merci'],['parfait'],['super'],['genial'],['accord'],['aller|vais|irai','pied'],['pas','loin']],
   rej:[/\bpas a pied\b/,/\bpas d accord\b/],
   why:'À pied = مشي.'},
  {p:'De rien, bon voyage !',ar:'العفو، رحلة سعيدة!',
   opts:["Je pars en voyage demain matin.","Merci, au revoir !","Je voyage en train demain."],ok:1,
   acc:[['merci'],['revoir'],['bonne','journee|soiree']],
   why:'Bon voyage = رحلة سعيدة — بتتقال للي مسافر، مش للي دلّك على الطريق.'}]},
 {id:'doctor',level:'B1',title:'عند الدكتور',goal:'اشرح أعراضك وافهم النصيحة',turns:[
  {p:"Bonjour, qu'est-ce qui vous amène ?",ar:'أهلًا، إيه اللي جابك؟',
   opts:["Je viens pour un certificat de sport.","J'ai mal à la tête depuis deux jours.","Je cherche la pharmacie la plus proche."],ok:1,
   acc:[['mal','tete|ventre|dos|gorge|dents|oreille|partout|yeux|bras|jambe|pied|main|cou|poitrine|epaule|genou'],['fievre'],['fatigue~'],['toux|tousse'],['rhume'],['sens','mal|malade'],['suis','malade'],['douleur~'],['nausee|nausees'],['vomi~'],['vertige~'],['nez','bouche'],['enrhume~'],['frisson~'],['dors|dormir','pas|mal'],['gorge','irritee|seche'],['yeux','rouges|fatigues'],['appetit','perdu|pas'],['sens','fatigue~|faible'],['suis','epuise~|faible'],['va','pas']],
   /* pas mal de fièvre is a symptom, not a denial: only the
      je vais / je me sens pas mal readings are rejected. */
   rej:[/\bsens pas mal\b/,/\bvais pas mal\b/,/\b(ne|n) ai pas mal\b/,/\bpas malade\b/,/\bpas de (fievre|rhume|toux)\b/],
   why:"J'ai mal à = عندي ألم في."},
  {p:'Vous avez de la fièvre ?',ar:'عندك سخونية؟',
   opts:["Oui, un peu, surtout le soir.","Je prends ce médicament le soir.","Je suis fatigué surtout le soir."],ok:0,
   acc:[['oui'],['non'],['fievre'],['peu'],['sais','pas'],['peut','etre'],['degres'],['37|38|39|40']],
   why:'Avoir de la fièvre = عنده سخونية. والإجابة بـNon, pas du tout صح برضه.'},
  {p:"Reposez-vous et buvez beaucoup d'eau.",ar:'ارتاح واشرب ميه كتير.',
   opts:["D'accord. Je dois prendre un médicament ?","Je bois du café tous les matins avant le travail.","Le repos, c'est pour les vacances, pas pour moi."],ok:0,
   acc:[['accord'],['medicament|ordonnance|traitement'],['merci'],['repose~'],['boire|bois|boirai','eau'],['entendu'],['bien','sur'],['reste~','lit|maison'],['vais','reposer|dormir']],
   rej:[/\bpas d accord\b/],
   why:'Je dois = لازم.'},
  {p:"Oui, voici l'ordonnance. Revenez si ça continue.",ar:'أيوه، اتفضل الروشتة. ارجع لو استمر.',
   opts:["Je reviens demain avec mon frère.","Merci docteur, au revoir.","L'ordonnance est sur la table."],ok:1,
   acc:[['merci'],['revoir'],['accord'],['bonne','journee|soiree'],['reviendrai|revenir'],['entendu']],
   rej:[/\bpas d accord\b/],
   why:'Ordonnance = روشتة.'}]},
 {id:'work',level:'B2',title:'مقابلة شغل',goal:'اتكلم عن خبرتك وخططك',turns:[
  {p:'Parlez-moi de votre expérience.',ar:'كلمني عن خبرتك.',
   opts:["Je cherche un poste dans votre entreprise depuis longtemps.","J'ai travaillé trois ans dans le service client.","Je voudrais travailler avec votre équipe dès demain matin."],ok:1,
   acc:[['travaille|travaillons'],['experience'],['depuis','ans|annees'],['service','client'],['pendant','ans|annees'],['occupe~','poste'],['parcours'],['ans|annees','commerce|vente|service|domaine|secteur|entreprise|poste'],['vendeur|vendeuse|commercial|commerciale|technicien|technicienne|ingenieur|developpeur|developpeuse|comptable|secretaire|assistant|assistante|responsable|manager|consultant|consultante']],
   /* je ne travaille pas en ce moment, mais j'ai travaillé trois ans
      is an experience answer, not a denial. */
   rej:[/\bjamais travaille\b/,/\baucune experience\b/,/\bpas d experience\b/,/\btravaille pas\b(?!.*\b(ans|annees|experience)\b)/],
   why:"J'ai travaillé = اشتغلت."},
  {p:'Pourquoi voulez-vous ce poste ?',ar:'ليه عايز الوظيفة دي؟',
   opts:["Parce que je veux évoluer et apprendre de nouvelles compétences.","Parce que le salaire est le seul point vraiment important pour moi ici.","Parce que je connais déjà tout le travail de ce poste par cœur."],ok:0,
   acc:[['veux|voudrais','evoluer|apprendre|progresser|travailler'],['cherche','defi|opportunite|experience'],['interesse~','poste|entreprise|mission|domaine'],['aime','domaine|metier|travail|contact'],['correspond','profil|competences|parcours'],['pour','evoluer|apprendre|progresser'],['entreprise','reconnue|leader|valeurs|reputation'],['opportunite','carriere|evoluer|apprendre'],['passionne~','domaine|metier|poste'],['envie','evoluer|apprendre|rejoindre'],['rejoindre','equipe|entreprise'],['valeurs','entreprise|partage'],['projet','professionnel|carriere']],
   rej:[/\bpas interesse/],
   why:'Parce que je veux = عشان أنا عايز. في المقابلة، ركّز على تطورك وقيمتك للشغل.'},
  {p:'Quelles sont vos qualités ?',ar:'إيه مميزاتك؟',
   opts:["Je suis toujours en retard le matin, presque tous les jours.","Je préfère travailler tout seul, sans équipe.","Je suis organisé et je travaille bien en équipe."],ok:2,
   acc:[['organise~|patient~|serieux|serieuse|ponctuel~|rigoureux|rigoureuse|creatif|creative|autonome|motive~|calme|precis~|dynamique|sociable|honnete|flexible|polyvalent~|attentif|attentive|curieux|curieuse|responsable|efficace|disponible|methodique|perseverant~|travailleur|travailleuse|determine~|ecoute|fiable|loyal~|ambitieu~'],['equipe'],['qualites']],
   rej:[/\ben retard\b/,/\btout seul\b/,/\bpas (organise|patient|serieu|ponctuel|rigoureu|creati|autonome|motive|calme|precis|dynamique|sociable|flexible)/,/\bdeteste.*equipe\b/],
   why:'Je suis + صفة.'},
  {p:'Merci. Nous vous répondrons la semaine prochaine.',ar:'شكرًا. هنرد عليك الأسبوع الجاي.',
   opts:["Je vous répondrai la semaine prochaine.","Merci pour votre temps. Bonne journée !","La semaine prochaine, je suis en vacances."],ok:1,
   acc:[['merci'],['revoir'],['bonne','journee|soiree'],['attend~','reponse|nouvelles'],['disposition'],['bientot'],['nouvelles'],['attente','retour|reponse'],['espere','reponse|nouvelles|retour']],
   why:'Merci pour votre temps = شكرًا على وقتك.'}]},
 {id:'debate',level:'C1',title:'نقاش رأي',goal:'عبّر عن رأيك ورد بأدب على رأي مخالف',turns:[
  {p:'À mon avis, le télétravail rend les gens moins efficaces.',ar:'في رأيي، الشغل من البيت بيخلي الناس أقل كفاءة.',
   opts:["Non, vous avez complètement tort, c'est évident.","Je comprends, mais cela dépend surtout de l'organisation.","Le télétravail est interdit dans mon entreprise actuelle."],ok:1,
   acc:[['comprends','mais|cependant|pourtant'],['accord','pas|partie|vous|avec'],['depend'],['nuance~'],['semble','excessif|reducteur|discutable'],['complexe'],['pas','forcement'],['avis','inverse|contraire'],['partage','partie|avis|opinion|point'],['avez','raison'],['contraire'],['convaincu','pas']],
   why:'Je comprends, mais… = فاهم، بس… — اعتراف ثم اعتراض بأدب.'},
  {p:'Pourtant, la communication devient plus lente.',ar:'ومع ذلك، التواصل بيبقى أبطأ.',
   opts:["C'est vrai, même si les outils numériques aident beaucoup.","La communication lente est toujours préférable au travail.","Les outils numériques rendent tout le monde paresseux."],ok:0,
   acc:[['vrai','mais|meme|cependant'],['outils','aident|compensent|facilitent'],['convaincu','pas'],['communication','rapide|efficace|claire'],['reunions','courtes|regulieres|aident|compensent'],['pas','necessairement|forcement'],['communiquer','efficacement|rapidement|clairement|vite'],['messages','rapides|instantanes'],['ecrit','trace|clair']],
   why:'Même si = حتى لو.'},
  {p:'Donc, vous êtes entièrement pour ?',ar:'يعني انت معاه تمامًا؟',
   opts:["Oui, entièrement, sans aucune limite possible, dans tous les cas.","Non, je suis entièrement contre, sans aucune exception possible.","Pas entièrement : un modèle hybride me semble plus équilibré."],ok:2,
   acc:[['hybride'],['equilibre~'],['entierement','pas'],['plutot','pour|contre'],['limites'],['partiellement'],['nuance~'],['pas','tout'],['depend'],['oui','non'],['deux','modeles|options|solutions'],['selon','metier|metiers|poste|secteur|personne|personnes|taches']],
   rej:[/\bsans (aucune )?limites?\b/],
   why:'Modèle hybride = نموذج مختلط.'},
  {p:"C'est un point de vue intéressant.",ar:'دي وجهة نظر مثيرة للاهتمام.',
   opts:["Merci, l'important est de rester flexible.","Votre point de vue ne m'intéresse pas du tout.","C'est un sujet qui ne concerne que les managers."],ok:0,
   acc:[['merci'],['flexible|souplesse'],['important','rester|garder|ecouter'],['echange','interessant|enrichissant'],['accord','vous|point'],['reflechir'],['esprit','ouvert'],['interessant'],['exactement'],['tout','fait'],['raison']],
   rej:[/\bpas du tout\b.*\binteresse\b/,/\bne m interesse pas\b/],
   why:"L'important est de = المهم هو."}]},
 {id:'negociation',level:'C2',title:'تفاوض مهني دقيق',goal:'تفاوض على شروط عقد بدقة ولباقة',turns:[
  {p:"Vos délais nous semblent difficilement tenables en l'état.",ar:'المواعيد بتاعتكم صعب الالتزام بيها على وضعها الحالي.',
   opts:["Vos délais sont parfaits, nous signons dès aujourd'hui.","Je l'entends ; encore faut-il distinguer ce qui relève de nos marges de manœuvre.","Encore faut-il que vous acceptiez toutes nos conditions sans discussion."],ok:1,
   acc:[['entends','mais|faut|distinguer'],['marges','manoeuvre'],['distinguer'],['nuance~'],['comprends|compris','mais|cependant'],['revo~|revis~|rever~','delais|calendrier'],['legitime','mais'],['examiner|examinons','delais|calendrier'],['inquiet~'],['raison','delais|point'],['accord','vous|point|constat']],
   why:'Je l\'entends = أنا سامعك ومتفهم اعتراضك، وبعدها بتيجي المناقشة الدقيقة.'},
  {p:'Que proposez-vous pour sécuriser la livraison du premier lot ?',ar:'بتقترح إيه عشان نأمّن تسليم الدفعة الأولى؟',
   opts:["Un calendrier par étapes, assorti d'une clause de révision en cas d'aléa majeur.","Une livraison immédiate de la totalité, sans aucun contrôle qualité préalable.","Nous verrons bien le moment venu, ce n'est pas notre problème principal."],ok:0,
   acc:[['calendrier','etapes'],['clause','revision'],['etapes'],['garanti~'],['penalites'],['suivi','hebdomadaire|regulier|quotidien'],['jalons|planning'],['livraison','partielle|progressive|etapes'],['deux','lots|fois|etapes'],['acompte'],['garantie','livraison|delai|delais'],['astreinte~'],['point','hebdomadaire|quotidien|regulier']],
   rej:[/\b(aucune|pas de) garantie\b/],
   why:'Assorti de = مصحوب بـ، وaléa = ظرف طارئ غير متوقع.'},
  {p:'Le prix reste, à nos yeux, le principal point d\'achoppement.',ar:'السعر لسه، في نظرنا، نقطة الخلاف الرئيسية.',
   opts:["Le prix doublera si vous continuez à poser des questions de ce genre.","Nous refusons d'en discuter : le sujet est définitivement clos pour nous.","À condition d'un volume garanti, nous pourrions consentir un effort tarifaire."],ok:2,
   acc:[['condition','volume|garanti'],['effort','tarifaire'],['effort'],['volume','garanti'],['remise|rabais'],['prix','revoir|discuter|negocier|negociable|ajuster|baisser|reduire'],['geste','commercial'],['depend','volume'],['etal~','paiement'],['marge','negociation|manoeuvre'],['aligner','prix|budget'],['budget','respecter|adapter']],
   rej:[/\baucune (remise|rabais)\b/,/\brefus[a-z]* (de|d en) discuter\b/],
   why:'Point d\'achoppement = نقطة التعثر/الخلاف، وconsentir un effort = يقدم تنازلًا محسوبًا.'},
  {p:'Je vous propose de formaliser ces points dans un avenant.',ar:'بقترح نوثّق النقط دي في ملحق للعقد.',
   opts:["Volontiers, sous réserve d'une relecture juridique avant signature définitive.","Inutile, un accord oral suffit toujours, même pour un contrat complexe.","Formaliser, oui, mais sans jamais relire le texte avant de le signer."],ok:0,
   acc:[['volontiers'],['sous','reserve'],['relecture'],['avenant'],['accord','formaliser|ecrit'],['accord'],['parfait'],['signons|signer','avenant|accord|document']],
   rej:[/\baccord oral suffit\b/,/\bsans (relire|relecture)\b/,/\brefus[a-z]* (l )?avenant\b/,/\bpas d accord\b/],
   why:'Avenant = ملحق عقد، وsous réserve de = بشرط/رهنًا بـ.'}]},
 /* Scenario expansion: nine further original guided scenarios bring
    the set to 18 (three per level A1-C2) under the same turn logic.
    Still guided practice with meaning-pattern checking of typed
    replies — not a free conversation with a human or an AI. */
 {id:'boulangerie',level:'A1',title:'في المخبز',goal:'اشتري عيش وحاجة حلوة وادفع بأدب',turns:[
  {p:"Bonjour ! Qu'est-ce que je vous sers ?",ar:'أهلًا! أقدملك إيه؟',
   opts:["Je voudrais une baguette, s'il vous plaît.","Je voudrais une chambre, s'il vous plaît.","Je voudrais un billet de train, merci."],ok:0,
   acc:[['voudrais|veux|prends','baguette|pain|croissant|brioche|gateau'],['baguette|pain|croissant|brioche','plait|merci']],
   rej:[/\b(voudrais|veux|prends) pas\b/,/\bpas de (baguette|pain|croissant)\b/],
   why:'Je voudrais = أنا عايز بأدب، وune baguette = رغيف فرنساوي طويل.'},
  {p:'Très bien. Vous prenez aussi un croissant ?',ar:'تمام. هتاخد كرواسون كمان؟',
   opts:["Oui, je prends aussi le train demain matin.","Oui, un croissant aussi, merci.","Non, mon frère habite près d'ici."],ok:1,
   acc:[['oui','croissant|merci|plait|volontiers'],['non','merci|tout'],['pas','croissant'],['volontiers'],['avec','plaisir']],
   why:'Aussi = كمان. ولو مش عايز، Non, merci صح برضه.'},
  {p:"Ça fera deux euros dix, s'il vous plaît.",ar:'الحساب اتنين يورو وعشرة سنت.',
   opts:["Mon adresse est dans cette rue, merci beaucoup.","Je voudrais trois chambres, merci.","Voici trois euros, merci beaucoup."],ok:2,
   acc:[['voici|voila|tenez'],['paie|paye|regle~','carte|especes|euros'],['carte','plait|merci']],
   rej:[/\b(ne|n) (paie|paye) pas\b/],
   why:'Voici = اتفضل، لما تدي الفلوس.'},
  {p:'Merci de votre visite, à bientôt !',ar:'شكرًا على زيارتك، أشوفك قريب!',
   opts:["Merci, à bientôt !","Bonjour, je visite Paris demain matin.","Je voudrais visiter la ville demain."],ok:0,
   acc:[['merci'],['bientot'],['revoir'],['aussi']],
   rej:[/\bbonne nuit\b/],
   why:'À bientôt = أشوفك قريب.'}]},
 {id:'vetements',level:'A2',title:'في محل هدوم',goal:'اسأل عن مقاس، جرّب، واستفيد من التخفيض',turns:[
  {p:'Bonjour, je peux vous aider ?',ar:'أهلًا، أقدر أساعدك؟',
   opts:["Je chercherai une chemise bleue demain matin.","J'ai cherché une chemise bleue hier matin.","Oui, je cherche une chemise bleue en taille M."],ok:2,
   acc:[['cherche|voudrais|veux','chemise|pantalon|robe|veste|jupe|manteau|pull'],['taille','s|m|l|xl|petite|moyenne|grande'],['chemise','plait|merci|taille']],
   rej:[/\b(ne|n) cherche pas\b/,/\bpas de chemise\b/,/\bai cherche\b/],
   why:'Je cherche = أنا بدوّر على، وen taille M = مقاس ميديم.'},
  {p:"Nous l'avons en M. Vous voulez l'essayer ?",ar:'موجودة مقاس M. عايز تجربها؟',
   opts:["Oui, où sont les cabines d'essayage ?","Les cabines de douche sont à l'hôtel, merci.","Je prendrai le train demain matin, merci beaucoup."],ok:0,
   acc:[['oui'],['non'],['cabines','essayage'],['essayer'],['volontiers']],
   why:"Les cabines d'essayage = غرف القياس، وessayer = يجرّب."},
  {p:'Elle est en promotion : vingt euros au lieu de trente.',ar:'عليها تخفيض: عشرين يورو بدل تلاتين.',
   opts:["Parfait, je la laisse ici, elle est trop petite pour moi.","Parfait, je la prends. Je peux payer par carte ?","Trente euros, c'est le prix du billet de train ?"],ok:1,
   acc:[['prends|achete'],['parfait','prends|prix|promotion'],['carte'],['prix','interessant|correct|bien']],
   rej:[/\b(ne|n) (la )?prends pas\b/,/\btrop (cher|chere)\b/],
   why:'En promotion = عليها تخفيض، وau lieu de = بدلًا من.'},
  {p:'Bien sûr. Voici votre ticket de caisse.',ar:'أكيد. اتفضل إيصال الشراء.',
   opts:["Bonne nuit, et merci pour votre aide aujourd'hui.","Le ticket est pour le train de demain matin.","Merci beaucoup, bonne journée !"],ok:2,
   acc:[['merci','beaucoup|journee|soiree'],['bonne','journee|soiree'],['revoir']],
   rej:[/\bbonne nuit\b/],
   why:'Ticket de caisse = إيصال الشراء من الكاشير.'}]},
 {id:'logement',level:'B1',title:'معاينة شقة',goal:'اسأل عن الإيجار والمصاريف وميعاد الانتقال',turns:[
  {p:"Bonjour, bienvenue dans l'appartement. Qu'en pensez-vous ?",ar:'أهلًا، نورت الشقة. إيه رأيك فيها؟',
   opts:["Il est lumineux, mais je voudrais visiter la gare.","Il est lumineux, mais je voudrais connaître le loyer.","Il est fermé aujourd'hui, mais je voudrais le visiter demain."],ok:1,
   acc:[['loyer'],['prix'],['combien'],['tres','lumineux|agreable|spacieux|calme|clair'],['lumineux|spacieux|agreable|calme','plait|aime|beau|joli'],['aime|plait','appartement|salon|cuisine|chambre'],['trop','petit|sombre|bruyant|cher']],
   why:'Lumineux = منوّرة/مشمسة، وle loyer = الإيجار.'},
  {p:'Le loyer est de huit cents euros, charges comprises.',ar:'الإيجار تمنمية يورو، شامل المصاريف.',
   opts:["Les charges comprennent aussi le petit déjeuner ?","Le chauffage est dans la gare du quartier ?","Les charges comprennent aussi le chauffage ?"],ok:2,
   acc:[['charges','chauffage|eau|electricite'],['chauffage','compris|inclus|comprises|aussi'],['et','chauffage'],['merci|parfait']],
   why:'Charges comprises = شامل المصاريف، وle chauffage = التدفئة.'},
  {p:"Oui, sauf l'électricité. Quand voudriez-vous emménager ?",ar:'أيوه، ما عدا الكهربا. تحب تنقل إمتى؟',
   opts:["Le mois prochain, si le dossier est accepté.","Le mois dernier, si le dossier est accepté.","Chaque matin du mois, si le dossier est accepté."],ok:0,
   acc:[['mois','prochain'],['semaine','prochaine'],['emmenager'],['des','possible|demain'],['debut','mois'],['janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre']],
   rej:[/\bmois dernier\b/,/\bhier\b/],
   why:'Emménager = ينقل ويسكن في مكان جديد، وsauf = ما عدا.'},
  {p:'Parfait, envoyez-moi votre dossier dès que possible.',ar:'تمام، ابعتلي ملفك في أسرع وقت ممكن.',
   opts:["Je vais envoyer mon frère chez vous demain.","D'accord, je vous l'envoie ce soir.","Je vous l'ai envoyé demain soir, sans faute."],ok:1,
   acc:[['accord'],['envoie|enverrai','dossier|documents|soir|demain'],['envoyer','dossier|documents|soir'],['entendu|parfait'],['merci']],
   rej:[/\bpas d accord\b/],
   why:'Le dossier = ملف المستندات، وdès que possible = في أسرع وقت ممكن.'}]},
 {id:'projet',level:'B2',title:'اجتماع مشروع',goal:'اقترح خطة واتفق على المسؤوليات والمواعيد النهائية',turns:[
  {p:'Le client a avancé la date de livraison. Comment réagissons-nous ?',ar:'العميل قدّم ميعاد التسليم. هنتصرف إزاي؟',
   opts:["Je propose de reporter toutes les fonctions essentielles à demain.","Je propose d'ignorer le client jusqu'à la date de livraison.","Je propose de prioriser les fonctions essentielles dès aujourd'hui."],ok:2,
   acc:[['prioriser|priorite'],['propose|proposons','prioriser|plan|reorganiser'],['reorganiser'],['concentr~','essentiel|essentielles'],['reduire','perimetre|fonctions']],
   rej:[/\bignorer le client\b/,/\breporter toutes\b/],
   why:'Prioriser = يرتّب حسب الأولوية، وavancer une date = يقدّم الميعاد.'},
  {p:"D'accord, mais qui se charge de la maquette ?",ar:'تمام، بس مين هيتولى التصميم الأولي؟',
   opts:["Je peux m'en occuper, à condition d'avoir les textes demain.","Je peux m'en occuper, à condition de partir en vacances demain.","Personne ne doit s'en occuper avant la date de livraison."],ok:0,
   acc:[['occuper','textes|contenus|retours|maquette'],['occupe','maquette|textes'],['charge','maquette'],['moi','maquette|occuper'],['peux','faire|maquette'],['volontiers']],
   rej:[/\bpersonne ne\b/],
   why:"Se charger de = يتولى مسؤولية، وà condition de = بشرط إن."},
  {p:'Très bien. Quel délai vous semble réaliste pour une première version ?',ar:'تمام جدًا. إيه المدة الواقعية لأول نسخة؟',
   opts:["Vendredi dernier, si nous validons les choix jeudi.","Vendredi, si nous validons les choix jeudi matin.","Chaque vendredi, si nous validons les choix jeudi."],ok:1,
   acc:[['lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche'],['deux|trois|quatre|cinq','jours'],['semaine','prochaine']],
   rej:[/\b(dernier|hier)\b/,/\bchaque (lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\b/],
   why:'Un délai réaliste = مدة واقعية، وvalider = يعتمد/يوافق نهائيًا.'},
  {p:'Parfait. On fait un point jeudi à dix heures ?',ar:'تمام. نعمل اجتماع متابعة الخميس الساعة عشرة؟',
   opts:["J'ai envoyé l'ordre du jour demain matin, sans faute.","Le client part en vacances jeudi matin prochain.","Ça me convient. J'enverrai l'ordre du jour avant."],ok:2,
   acc:[['convient'],['accord|parfait|entendu'],['enverrai|preparerai','ordre']],
   rej:[/\bpas d accord\b/,/\bne me convient pas\b/],
   why:"Faire un point = اجتماع متابعة قصير، وl'ordre du jour = جدول الأعمال."}]},
 {id:'reclamation',level:'B2',title:'شكوى عن توصيل',goal:'اشرح المشكلة بأدب واطلب حل واسترداد',turns:[
  {p:'Service client, bonjour. Quel est le problème ?',ar:'خدمة العملاء، أهلًا. إيه المشكلة؟',
   opts:["Ma commande devait arriver lundi, mais elle n'est toujours pas là.","Ma commande arrivera lundi, mais elle est déjà arrivée chez moi.","Je voudrais commander un repas pour lundi prochain, merci."],ok:0,
   acc:[['commande','retard|pas|toujours'],['pas','recu|arrive|arrivee'],['retard'],['colis','retard|perdu|bloque'],['rien','recu']],
   rej:[/\bdeja (recu|arrive|arrivee)\b/],
   why:"Devait arriver = كان المفروض يوصل، وtoujours pas = لسه ما وصلش."},
  {p:'Je suis désolé. Vous avez le numéro de commande ?',ar:'أنا آسف. معاك رقم الطلب؟',
   opts:["Oui, c'est mon adresse. Pouvez-vous vérifier la météo ?","Oui, c'est le 4582. Pouvez-vous vérifier où elle est ?","Non, je n'ai jamais passé de commande dans ce magasin."],ok:1,
   acc:[['oui','numero|voici|4582'],['numero'],['voici'],['suivi'],['verifier|verifiez','commande|colis|ou']],
   rej:[/\bjamais passe\b/],
   why:'Le numéro de commande = رقم الطلب، وvérifier = يتحقق/يراجع.'},
  {p:'Elle est bloquée au centre de tri. Nous pouvons la relancer demain.',ar:'هي متعطلة في مركز الفرز. نقدر نحرّكها بكره.',
   opts:["D'accord, mais j'aimerais annuler toutes mes commandes passées.","Bloquez-la encore une semaine, ce n'est vraiment pas grave.","D'accord, mais j'aimerais un remboursement des frais de livraison."],ok:2,
   acc:[['remboursement'],['frais','livraison'],['geste','commercial'],['dedommagement|compensation'],['annuler','commande'],['livraison','gratuite']],
   rej:[/\bpas grave\b/],
   why:'Un remboursement = استرداد فلوس، وles frais de livraison = مصاريف الشحن.'},
  {p:'Bien sûr, je lance le remboursement immédiatement.',ar:'أكيد، هبدأ الاسترداد فورًا.',
   opts:["Merci. Pouvez-vous m'envoyer une confirmation par e-mail ?","Merci. Pouvez-vous m'envoyer le centre de tri par e-mail ?","Je vous enverrai un message demain matin, sans faute."],ok:0,
   acc:[['merci','beaucoup|confirmation|parfait'],['confirmation'],['envoyez|envoyer','confirmation'],['parfait']],
   why:'Une confirmation = تأكيد مكتوب، وimmédiatement = فورًا.'}]},
 {id:'mediation',level:'C1',title:'وساطة بين زمايل',goal:'هدّي خلاف واقترح اتفاق عملي من غير انحياز',turns:[
  {p:'Léa dit que Karim ne respecte jamais les délais convenus.',ar:'ليا بتقول إن كريم عمره ما بيحترم المواعيد المتفق عليها.',
   opts:["Avant de conclure, donnons raison à Léa sans écouter Karim.","Avant de conclure, écoutons ce que chacun a observé concrètement.","Karim a toujours tort, ce n'est même pas discutable ici."],ok:1,
   acc:[['ecoutons|entendre'],['chacun'],['concretement|faits'],['versions'],['point','vue']],
   rej:[/\btoujours tort\b/,/\bsans ecouter\b/],
   why:'Conclure = يستنتج، وconcrètement = بالوقائع الملموسة مش بالانطباعات.'},
  {p:"Karim répond qu'il reçoit les informations trop tard.",ar:'كريم بيرد إنه بيستلم المعلومات متأخر جدًا.',
   opts:["C'est un point important : supprimons toutes les informations.","Les informations arrivent trop tôt, donc tout va très bien.","C'est un point important : clarifions qui transmet quoi, et quand."],ok:2,
   acc:[['clarifions|clarifier'],['transmet|transmission'],['informations','tard|delai'],['responsabilites'],['roles'],['processus'],['qui','quoi']],
   rej:[/\bsupprimons\b/],
   why:'Clarifier qui transmet quoi = نوضّح مين بيبعت إيه لمين.'},
  {p:"Léa veut un engagement écrit dès aujourd'hui.",ar:'ليا عايزة التزام مكتوب من النهاردة.',
   opts:["Proposons un essai d'une semaine, puis réévaluons ensemble.","Proposons de ne plus jamais travailler ensemble après cela.","Un engagement écrit interdit de réévaluer la situation ensuite."],ok:0,
   acc:[['essai|test'],['semaine'],['reevaluons'],['bilan'],['accord','temporaire|provisoire'],['periode','essai|test']],
   why:'Un essai = فترة تجربة، وréévaluer = يعيد التقييم بعد التجربة.'},
  {p:'Les deux acceptent, mais restent méfiants.',ar:'الاتنين موافقين، بس لسه مش واثقين في بعض.',
   opts:["C'est compréhensible ; la méfiance doit durer pour toujours, sans exception.","C'est compréhensible ; un premier résultat concret aidera à rétablir la confiance.","Ils doivent se faire confiance immédiatement, sans aucune preuve concrète."],ok:1,
   acc:[['comprehensible','confiance|resultat|temps'],['confiance','retablir|reconstruire|resultat|temps|progressivement'],['resultat','concret'],['faudra|faut','temps'],['premier','pas|resultat']],
   why:'Rétablir la confiance = يستعيد الثقة، وméfiant = حذر ومش واثق.'}]},
 {id:'conference',level:'C1',title:'نقاش في مؤتمر',goal:'ناقش أثر الشاشات في التعليم بحجج متوازنة',turns:[
  {p:"Faut-il interdire les écrans à l'école, selon vous ?",ar:'في رأيك، لازم نمنع الشاشات في المدرسة؟',
   opts:["Oui, tous les écrans sont inutiles, même pour apprendre en classe.","Non, mais leur usage doit être encadré par des objectifs pédagogiques clairs.","Les écrans doivent remplacer entièrement les enseignants dès la rentrée."],ok:1,
   acc:[['encadre~'],['objectifs','pedagogiques'],['depend'],['usage','regule|encadre|limite'],['nuance~'],['interdire','distraction|concentration'],['oui','concentration']],
   rej:[/\bremplacer\b.*\benseignants\b/,/\btous les ecrans sont inutiles\b/],
   why:'Encadrer = يضع إطار وضوابط، وpédagogique = تربوي/تعليمي.'},
  {p:"Pourtant, plusieurs études associent les écrans à une baisse d'attention.",ar:'ومع ذلك، دراسات كتير بتربط الشاشات بقلة الانتباه.',
   opts:["C'est vrai, mais l'effet varie selon l'âge et le type d'activité.","C'est vrai, donc il faut supprimer tous les livres de l'école aussi.","Les études ne servent jamais à éclairer une décision publique."],ok:0,
   acc:[['vrai','mais'],['varie|depend'],['selon','age|activite|contexte'],['effet','selon'],['attention','activite|age|contexte']],
   rej:[/\betudes ne servent jamais\b/],
   why:"Varier selon = يختلف حسب، وune baisse d'attention = انخفاض الانتباه."},
  {p:'Comment évalueriez-vous une politique plus équilibrée ?',ar:'إزاي هتقيّم سياسة أكثر توازنًا؟',
   opts:["En demandant uniquement leur avis aux fabricants d'écrans concernés.","En changeant de politique chaque semaine sans rien mesurer du tout.","En comparant les résultats scolaires et le bien-être des élèves."],ok:2,
   acc:[['comparant|comparer'],['resultats'],['bien','etre'],['eleves'],['indicateurs'],['mesurer','resultats|effets|impact'],['avant','apres']],
   why:'Le bien-être = الرفاهية/الحالة النفسية، وcomparer = يقارن.'},
  {p:'Votre conclusion, en une phrase ?',ar:'خلاصتك في جملة واحدة؟',
   opts:["La question est réglée : plus aucun écran, nulle part, jamais.","Je n'ai aucune conclusion sérieuse à proposer sur ce sujet.","La question n'est pas l'écran lui-même, mais la qualité de son usage."],ok:2,
   acc:[['usage'],['qualite'],['encadrement'],['equilibre~'],['outil','contexte|usage'],['depend','usage|contexte']],
   why:"La qualité de l'usage = جودة الاستخدام، مش الأداة نفسها."}]},
 {id:'soutenance',level:'C2',title:'مناقشة رسالة',goal:'دافع عن منهجيتك واعترف بحدود الدراسة بدقة',turns:[
  {p:'Votre échantillon est relativement restreint. En quoi vos résultats restent-ils probants ?',ar:'عينتك محدودة نسبيًا. إزاي نتائجك لسه دالة ومقنعة؟',
   opts:["Ils le sont partout, car un petit échantillon suffit toujours, en toutes circonstances.","Ils le sont dans un périmètre précis, que je distingue d'une généralisation abusive.","Mon échantillon est restreint, donc mes résultats sont entièrement inutiles."],ok:1,
   acc:[['perimetre'],['generalisation'],['limite~'],['portee'],['prudence'],['probants','perimetre|limite|precis']],
   rej:[/\bsuffit toujours\b/,/\bresultats sont entierement inutiles\b/],
   why:'Probant = دال/مقنع، وle périmètre = النطاق، وgénéralisation abusive = تعميم مبالغ فيه.'},
  {p:'Pourquoi avoir écarté les entretiens menés en ligne ?',ar:'ليه استبعدت المقابلات اللي اتعملت أونلاين؟',
   opts:["Parce que les conditions de recueil n'étaient pas comparables, ce qui aurait biaisé l'analyse.","Parce que les entretiens en ligne sont toujours sans valeur scientifique ni intérêt méthodologique.","Parce que je n'avais pas envie de les relire ni de les analyser avant la soutenance de demain."],ok:0,
   acc:[['comparables'],['biaise~'],['recueil'],['conditions','comparables|recueil'],['methodologie|methode'],['coherence'],['protocole']],
   rej:[/\btoujours sans valeur\b/,/\bpas envie\b/],
   why:'Le recueil = جمع البيانات، وbiaiser = يحرّف/يُدخل انحياز في النتائج.'},
  {p:'Quelle serait, selon vous, la principale limite de votre travail ?',ar:'في رأيك، إيه أهم قيد/حدّ في شغلك؟',
   opts:["Il n'en a aucune, puisque toutes les questions sont déjà résolues définitivement.","Sa principale limite est qu'il aurait fallu ne pas le mener du tout.","La dépendance à un seul terrain, qui invite à répliquer l'étude ailleurs."],ok:2,
   acc:[['dependance'],['terrain'],['repliquer|replication'],['limite','terrain|echantillon|generalisation|contexte|seul'],['echantillon','restreint|petit|limite']],
   rej:[/\baucune\b.*\bresolues\b/],
   why:'Un terrain = ميدان/موقع الدراسة، وrépliquer une étude = يعيد تطبيقها للتحقق.'},
  {p:'Et quelle piste ouvririez-vous pour la suite ?',ar:'وإيه الاتجاه اللي تقترحه للمرحلة الجاية؟',
   opts:["Rien, car la recherche doit s'arrêter dès qu'un résultat apparaît clairement dans une étude.","Je changerais entièrement de sujet sans lien avec ces résultats observés.","Une comparaison longitudinale permettrait de vérifier la stabilité des effets observés."],ok:2,
   acc:[['longitudinale'],['comparaison','stabilite|effets'],['verifier','stabilite'],['stabilite'],['piste'],['approfondir|prolonger','etude|recherche|analyse']],
   why:'Longitudinale = طولية عبر الزمن، وla stabilité des effets = ثبات التأثيرات.'}]},
 {id:'editorial',level:'C2',title:'قرار تحريري دقيق',goal:'ناقش صياغة عنوان ومسؤولية النشر بدقة ولباقة',turns:[
  {p:"Le titre proposé est percutant, mais il force un peu les conclusions de l'étude.",ar:'العنوان المقترح لافت، بس بيبالغ شوية في استنتاجات الدراسة.',
   opts:["Je le garderais tel quel : exagérer attire toujours les lecteurs.","Je le nuancerais : l'effet est suggéré, non démontré.","Supprimons l'article, puisqu'un titre pose toujours problème."],ok:1,
   acc:[['nuancer~'],['suggere'],['demontre','non|pas'],['titre','nuance|precis|prudent'],['reformuler'],['conclusions','limites']],
   rej:[/\bexagerer\b/],
   why:'Percutant = لافت/قوي التأثير، وnuancer = يخفف ويضبط الصياغة بدقة.'},
  {p:"L'auteur craint qu'un titre prudent ne réduise la portée de l'article.",ar:'الكاتب خايف إن عنوان حذر يقلل انتشار المقال.',
   opts:["La précision n'affaiblit pas le propos ; elle en renforce la crédibilité.","La précision affaiblit toujours le propos, mieux vaut promettre davantage.","La portée compte plus que l'exactitude, quel que soit le sujet traité."],ok:0,
   acc:[['precision','credibilite|renforce|exactitude'],['credibilite'],['exactitude','confiance|lecteurs'],['prudent','credibilite|confiance']],
   rej:[/\bpromettre davantage\b/,/\bplus que l exactitude\b/],
   why:'La crédibilité = المصداقية، وla portée = الانتشار/مدى الوصول.'},
  {p:"Faut-il mentionner le financement de l'étude dans l'article ?",ar:'لازم نذكر تمويل الدراسة في المقال؟',
   opts:["Non, le financement ne concerne jamais les lecteurs d'un article de presse.","Oui, pour suggérer que tous les résultats sont forcément achetés d'avance.","Oui, par transparence, sans en faire un procès d'intention à l'auteur."],ok:2,
   acc:[['transparence'],['oui','transparence|mentionner|financement'],['mentionner','financement'],['conflit','interets'],['declarer','financement']],
   rej:[/\bjamais les lecteurs\b/,/\bresultats sont forcement achetes\b/],
   why:"Par transparence = من باب الشفافية، وprocès d'intention = اتهام بالنوايا من غير دليل."},
  {p:'Nous publierons donc avec une note méthodologique.',ar:'يبقى هننشر مع ملحوظة منهجية.',
   opts:["C'est inutile : la rigueur n'intéresse aucun lecteur sérieux.","Publions sans note, mais avec un titre encore plus affirmatif.","C'est le bon équilibre entre accessibilité et rigueur."],ok:2,
   acc:[['equilibre'],['accessibilite','rigueur'],['note','methodologique'],['accord|parfait'],['transparence','rigueur|note']],
   rej:[/\bsans note\b/],
   why:'La rigueur = الدقة الصارمة، وl’accessibilité = سهولة الوصول والفهم.'}]},
 {id:'market',level:'A2',title:'في السوق',goal:'اشتري واسأل عن السعر والكمية',turns:[
  {p:'Bonjour ! Vous désirez ?',ar:'أهلًا! حضرتك عايز إيه؟',
   opts:["Je voudrais un kilo de tomates, s'il vous plaît.","Je voudrais une chambre pour deux nuits.","Je cherche la gare, s'il vous plaît."],ok:0,
   acc:[['voudrais|veux|prends|prendre','kilo|tomates|pommes|bananes|oranges|pain|fromage|legumes|fruits'],['kilo|demi']],
   why:"Je voudrais = عايز (بأدب)، وبعدها الكمية: un kilo de…"},
  {p:"Voilà. Et avec ceci ?",ar:'اتفضل. وحاجة تانية؟',
   opts:["Non, c'est tout, merci.","Oui, je vais à la maison.","Ceci est ma voiture."],ok:0,
   acc:[['tout'],['non'],['aussi'],['ajoute|ajouter'],['encore']],
   rej:[/\bpas tout\b/],
   why:"C'est tout = كده بس. ولو عايز حاجة تانية قول Je voudrais aussi…"},
  {p:"Ça fait quatre euros cinquante.",ar:'الحساب أربعة يورو ونص.',
   opts:["Quatre euros cinquante, c'est le prix du train ?","Voici cinq euros.","Je paie demain matin."],ok:1,
   acc:[['voici'],['voila'],['tenez'],['paie|paye','carte|especes'],['carte']],
   why:'Voici = اتفضل، لما تدي الفلوس.'},
  {p:'Merci ! Bonne journée !',ar:'شكرًا! يومك سعيد!',
   opts:["Merci, à vous aussi ! Au revoir.","Bonne nuit, à demain matin !","Je suis en vacances demain."],ok:0,
   acc:[['aussi'],['merci'],['revoir'],['bonne','journee']],
   rej:[/\bbonne nuit\b/],
   why:'À vous aussi = وانت كمان.'}]},
 {id:'hotel',level:'B1',title:'في الفندق',goal:'احجز أوضة واسأل عن الفطار والخروج',turns:[
  {p:'Bonsoir, bienvenue ! Vous avez une réservation ?',ar:'مساء الخير، أهلًا بيك! عندك حجز؟',
   opts:["Oui, au nom de Karim, pour deux nuits.","Je cherche un restaurant près de la gare.","Je pars demain en train pour Lyon."],ok:0,
   acc:[['oui'],['reservation'],['nom'],['nuits|nuit'],['non'],['chambre']],
   why:'Au nom de… = باسم…، وpour deux nuits = لليلتين.'},
  {p:'Votre chambre est au troisième étage. Le petit déjeuner est inclus.',ar:'أوضتك في الدور التالت. الفطار شامل.',
   opts:["À quelle heure est le petit déjeuner ?","Le petit déjeuner est dans ma chambre ?","Je déjeune au bureau demain."],ok:0,
   acc:[['heure'],['quand'],['et','petit'],['merci'],['parfait']],
   why:'À quelle heure… ? = الساعة كام؟'},
  {p:'De sept heures à dix heures, dans la salle au rez-de-chaussée.',ar:'من سبعة لعشرة، في القاعة في الدور الأرضي.',
   opts:["Parfait. Et le départ, c'est à quelle heure ?","Sept heures, c'est le prix de la chambre ?","Je pars à sept heures du matin."],ok:0,
   acc:[['depart'],['quitter'],['heure'],['parfait'],['merci'],['accord']],
   why:'Le départ = المغادرة/الخروج من الفندق.'},
  {p:'Avant midi. Voici votre clé, bon séjour !',ar:'قبل الضهر. اتفضل مفتاحك، إقامة سعيدة!',
   opts:["Merci beaucoup, bonne soirée !","Midi, c'est trop tard pour déjeuner.","La clé est sur la table."],ok:0,
   acc:[['merci'],['bonne','soiree|journee|nuit'],['parfait']],
   why:'Bon séjour = إقامة سعيدة.'}]}];
const convNorm=s=>String(s||'').toLowerCase().normalize('NFD')
 .replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/æ/g,'ae')
 .replace(/[’‘`]/g,"'");
const convTokens=s=>convNorm(s).split(/[^a-z0-9]+/).filter(Boolean);
function convFreeGood(t,text){
 const toks=convTokens(text);
 if(!toks.length)return false;
 /* keyword stuffing («mais mais mais») is not a reply */
 if(toks.length>2&&new Set(toks).size===1)return false;
 const joined=' '+toks.join(' ')+' ';
 if((t.rej||[]).some(re=>re.test(joined)))return false;
 /* Stage444: an explicit refusal planted before the model answer
    («je ne veux pas. Avec du lait») must not pass on keywords,
    unless the model answer itself is that refusal. */
 const modelJoined=' '+convTokens(t.opts[t.ok]).join(' ')+' ';
 for(const ref of [' je ne veux pas ',' je refuse ',' je ne peux pas ',' pas question '])
  if(joined.includes(ref)&&!modelJoined.includes(ref))return false;
 /* stage439/441: a planted negation or refusal must not pass on
    keywords alone («je ne veux pas de parfait», «je déteste la
    gare, jamais» both passed). A negative word stays allowed only
    when the model or an accept pattern itself declares that word
    (pas de lait / déteste le lait for an allergy, pas compris). */
 const accAlts=(t.acc||[]).flat().flatMap(pat=>pat.split('|'))
  .map(a=>a.replace(/~$/,'').replace(/^!/,''));
 const modelToks=convTokens(t.opts[t.ok]);
 const allowed=new Set([...accAlts,...modelToks]);
 const negWords=['pas','jamais','plus','rien','personne','aucun','aucune'];
 const hasNe=toks.some(tok=>tok==='ne'||tok==='n');
 if(toks.some(tok=>negWords.includes(tok)&&!allowed.has(tok)
  &&(hasNe||tok==='pas'||tok==='jamais')))return false;
 /* «pas de X» negates X itself: only a turn that accepts pas+X
    (pas de lait, pas de croissant) may pass on that keyword. */
 const pasDe=/ pas (?:de|du|des) ([a-z0-9]+) /.exec(joined);
 if(pasDe&&!(t.acc||[]).some(alt=>alt.some(p=>p.split('|').includes('pas'))
  &&alt.some(p=>p.split('|').some(a=>a.replace(/~$/,'')===pasDe[1])))
  &&!(' '+modelToks.join(' ')+' ').includes(' pas de '+pasDe[1]+' '))return false;
 const refusal=['deteste','refuse','refuser','interdit','horrible',
  'affreux','degoutant','nul'];
 if(toks.some(tok=>refusal.includes(tok)&&!allowed.has(tok)))return false;
 if((joined.includes(' pas question ')||joined.includes(' hors de question '))
  &&!allowed.has('question'))return false;
 const matchPat=(pat,tok)=>pat.split('|').some(alt=>
  alt.endsWith('~')?tok.startsWith(alt.slice(0,-1)):tok===alt);
 /* Stage453 (external audit): keyword presence alone accepted a
    fully reversed sentence in 214/216 turns, nonsense with a
    stuffed keyword («je voudrais une voiture café») and fragments
    («voudrais cafe»). A typed reply must now also be in order,
    complete enough, and free of unrelated content words. */
 const model=t.opts[t.ok];
 /* 1) scrambled: mostly the model's (or an option's) words, but
    not in their order — a reversed reply is not French. */
 const lcs=(a,b)=>{const dp=Array(b.length+1).fill(0);
  for(const x of a){let prev=0;for(let j=0;j<b.length;j++){
   const cur=dp[j+1];dp[j+1]=x===b[j]?prev+1:Math.max(dp[j+1],dp[j]);prev=cur}}
  return dp[b.length]};
 for(const opt of [model]){
  const ot=convTokens(opt);
  const bag=new Map();ot.forEach(x=>bag.set(x,(bag.get(x)||0)+1));
  let overlap=0;for(const x of toks)if(bag.get(x)){overlap++;bag.set(x,bag.get(x)-1)}
  if(overlap>=3&&overlap/Math.max(toks.length,ot.length)>=.6
   &&lcs(toks,ot)/Math.max(toks.length,ot.length)<.6)return false}
 /* 2) unrelated content words: every content word must belong to
    this turn (options, accept patterns, partner line) or to a
    small common-French set. «voiture» in the café turn fails. */
 const COMMON=new Set(('je tu il elle nous vous ils elles on me te se lui leur y en '
  +'le la les un une des du de au aux ce cet cette ces mon ma mes ton ta tes son sa ses '
  +'notre nos votre vos leur leurs qui que quoi dont ou quand comment pourquoi combien '
  +'est sont suis es sommes etes ai as a avons avez ont etre avoir '
  +'et mais ou donc car parce que si comme quand meme aussi tres peu beaucoup trop assez '
  +'plus moins bien mal mieux merci plait bonjour bonsoir salut oui non accord parfait '
  +'super genial volontiers plaisir pardon excusez excuse desole desolee '
  +'aujourd hui demain hier matin soir nuit jour semaine mois annee '
  +'deux trois quatre cinq six sept huit neuf dix onze douze vingt trente quarante cinquante cent mille '
  +'premier premiere deuxieme troisieme '
  +'s il vous plait silvousplait monsieur madame '
  +'veux voudrais vais aller viens venir peux pouvoir dois devoir sais savoir '
  +'faut falloir aime aimer prefere preferer cherche chercher '
  +'petit petite grand grande nouveau nouvelle autre autres meme tout toute tous toutes '
  +'chaque quelque quelques aucun aucune rien personne jamais toujours souvent parfois '
  +'ici la loin pres devant derriere gauche droite droit haut bas dedans dehors '
  +'avec sans pour chez dans sur sous entre vers avant apres pendant depuis '
  +'alors ensuite enfin abord puis enfin bref exemple fait effet '
  +'penser pense crois croit trouve trouvee semble parait '
  +'dire dit parler parle demander demande repondre repond '
  +'faire fait donner donne prendre prends mettre mets voir vois regarder regarde '
  +'ecouter ecoute entendre entends comprendre comprends '
  +'vraiment simplement seulement surtout notamment effectivement evidemment '
  +'peut etre peutetre sans doute bien sur bien entendu '
  +'bonne bon mauvais mauvaise beau belle joli jolie '
  +'heure heures minute minutes euro euros prix cher chere gratuit gratuite '
  +'carte especes argent payer paie paye par voici voila tenez '
  +'orange pomme banane citron fraise lait eau cafe the jus chocolat croissant pain fromage '
  +'rouge bleu bleue vert verte jaune noir noire blanc blanche gris grise rose marron '
  +'c est cest n ne pas').split(' '));
 const turnWords=new Set([...COMMON,...allowed,...convTokens(t.p||'')]);
 t.opts.forEach(o=>convTokens(o).forEach(x=>turnWords.add(x)));
 /* accept-pattern stems (trailing ~) cover their inflections */
 const stems=accAlts.filter(a=>a.length>=4);
 const known=x=>turnWords.has(x)||/^\d+$/.test(x)
  ||stems.some(s=>x.startsWith(s)||s.startsWith(x)&&x.length>=4)
  ||[...turnWords].some(w=>w.length>=5&&x.length>=5
   &&(x.startsWith(w.slice(0,-1))||w.startsWith(x.slice(0,-1))));
 if(toks.some(x=>x.length>=3&&!known(x)))return false;
 /* 3) completeness: a bare verb+object fragment («voudrais cafe»)
    or a lone keyword is not a reply. Short natural replies
    («Merci», «Avec du lait», «Un café merci») stay accepted. */
 const SHORT_OK=new Set(['oui','non','merci','volontiers','parfait','super','genial','accord','entendu','exactement','bientot','revoir']);
 if(toks.length===1&&!SHORT_OK.has(toks[0]))return false;
 /* two/three bare keywords with no article, preposition, subject
    or verb («etapes calendrier», «retard commande») is stuffing,
    not a reply — «avec du lait» / «un café merci» have structure */
 const STRUCT=new Set(['je','j','tu','il','elle','nous','vous','ils','elles','on','moi','un','une','des','du','de','le','la','les','au','aux','avec','sans','pour','chez','dans','sur','a','est','sont','suis','ai','as','ont','c','ce','cette','mon','ma','mes','votre','vos','notre','nos','qui','que','ou','quand','comment','combien','voici','voila','tenez','merci','plait','oui','non','accord','par','en','y','se','me','te','lui','leur','pas','plus','tres','bien','aussi','mais','et','si','que']);
 if(toks.length<=3&&!toks.some(x=>STRUCT.has(x)))return false;
 if(toks.length===2&&['oui','non'].includes(toks[1]))return false;
 /* «gare la est où» — article after its noun and où stranded after
    est (only «c'est où» is natural French) */
 if(toks.length>=3&&toks[toks.length-1]==='ou'
  &&toks[toks.length-2]==='est'&&toks[toks.length-3]!=='c')return false;
 for(let i=0;i<toks.length-1;i++)
  if(['le','la','les'].includes(toks[i+1])&&allowed.has(toks[i])
   &&!['est','sont','suis','ai','a','ont','veux','voudrais','prends','cherche','aime'].includes(toks[i])
   &&i>0&&['est','sont'].includes(toks[i+2]||''))return false;
 const VERB1=new Set(['voudrais','veux','prends','commande','cherche','aime','prefere','peux','dois','sais','vais','viens','suis','ai','habite','appelle','commence','travaille','paie','paye','regle','garde','deteste']);
 const SUBJ=new Set(['je','j','nous','vous','tu','il','elle','on','moi']);
 if(VERB1.has(toks[0])&&!SUBJ.has(toks[0]))return false;
 /* verb + bare countable noun with no article («je voudrais café») */
 const ART=new Set(['un','une','des','du','de','le','la','les','au','aux','ce','cette','mon','ma','mes','ton','ta','tes','son','sa','ses']);
 for(let i=0;i<toks.length-1;i++)
  if(VERB1.has(toks[i])&&allowed.has(toks[i+1])&&!ART.has(toks[i+1])
   &&toks[i+1].length>=3&&!['pas','plus','bien','tres','aussi','demain','ici','la'].includes(toks[i+1])
   &&convTokens(model).some((m,j,arr)=>m===toks[i+1]&&j>0&&ART.has(arr[j-1])))
   return false;
 /* 4) accept patterns must match IN ORDER (subsequence), not as a
    bag of keywords anywhere in the reply. */
 const matchInOrder=alt=>{
  let pos=0;
  for(const pat of alt){
   if(pat[0]==='!'){if(toks.some(tok=>matchPat(pat.slice(1),tok)))return false;continue}
   let found=-1;
   for(let i=pos;i<toks.length;i++)if(matchPat(pat,toks[i])){found=i;break}
   if(found<0)return false;pos=found+1}
  return true};
 return (t.acc||[]).some(matchInOrder)}
function convShuffle(a){const r=a.slice();
 for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));
  [r[i],r[j]]=[r[j],r[i]]}return r}
function viewConversation(id){
 const sc=CONV_SCENARIOS.find(s=>s.id===id);
 const bestOf=s=>{try{const v=parseInt(localStorage.getItem('mf.convBest.'+s.id),10);
   if(Number.isFinite(v))return Math.max(0,Math.min(s.turns.length,v));
   /* legacy: completion already paid the full 15 XP whatever the score */
   if(localStorage.getItem('mf.convDone.'+s.id))return s.turns.length}catch(e){}
  return null};
 if(!sc){main.innerHTML=`<h2 class="title tool-page-title conv-title">${icon('message','section-icon')} تدريب المحادثة</h2>
  <p class="muted">اختار موقف، اسمع الطرف التاني، ورد باختيار الرد الطبيعي أو اكتبه بنفسك. تدريب موجّه خطوة بخطوة، مش محادثة حرة، والرد المكتوب بيتراجع بمعناه الأساسي.</p>
  ${['A1','A2','B1','B2','C1','C2'].map(lv=>{const items=CONV_SCENARIOS.filter(s=>s.level===lv);if(!items.length)return'';
   return `<section class="conv-level" aria-label="${siteLang==='en'?'Level':'مستوى'} ${lv}"><h3 class="conv-level-title"><span>${siteLang==='en'?'Level':'مستوى'} ${lv}</span><span class="pill">${items.length} ${siteLang==='en'?'situations':'موقف'}</span></h3><div class="tools bento-grid conv-grid">${items.map(s=>{const b=bestOf(s);
   return `<a class="tool conv-card" href="#/conversation/${s.id}"><h4>${siteLang==='en'&&s.titleEn?s.titleEn:s.title}</h4><p>${siteLang==='en'&&s.goalEn?s.goalEn:s.goal}</p>${b!==null?`<p class="muted">أحسن نتيجة: ${b} من ${s.turns.length}</p>`:''}<span class="text-link">ابدأ ←</span></a>`}).join('')}</div></section>`}).join('')}`;return}
 let turn=0,score=0,sessionBest=bestOf(sc)||0;
 const render=()=>{
  if(turn>=sc.turns.length){
   const n=sc.turns.length,prev=Math.max(sessionBest,bestOf(sc)||0);
   const award=Math.max(0,Math.round(15*score/n)-Math.round(15*prev/n));
   sessionBest=Math.max(prev,score);
   try{localStorage.setItem('mf.convBest.'+sc.id,String(sessionBest))}catch(e){}
   if(award>0)addXP(award,'لتحسين نتيجتك في تدريب محادثة: '+sc.title);
   const seq=sc.turns.flatMap(t=>[t.p,t.opts[t.ok]]);
   main.innerHTML=`<h2 class="title">${icon('trophy','section-icon')} خلصت: ${siteLang==='en'&&sc.titleEn?sc.titleEn:sc.title}</h2>
    <div class="card"><p>جبت <strong>${score} من ${n}</strong> في المحاولة دي. أحسن نتيجة ليك: ${sessionBest} من ${n}.</p>
    <p class="muted">اسمع الموقف كله على بعضه، وبعدين عيده وحاول ترد بكتابتك انت من غير اختيارات، ومثّله بصوت عالي.</p>
    <p>${H.speakBtnSeq?H.speakBtnSeq(seq):''}</p>
    <p><a class="btn gold" href="#/conversation/${sc.id}" id="convAgain">عيد الموقف</a> <a class="btn btn-prev" href="#/conversation">مواقف تانية</a></p></div>`;
   const ag=$('#convAgain');if(ag)ag.onclick=e=>{e.preventDefault();turn=0;score=0;render()};return}
  const t=sc.turns[turn];let answered=false;
  const opts=convShuffle(t.opts.map((o,i)=>({o,ok:i===t.ok})));
  main.innerHTML=`<h2 class="title">${icon('message','section-icon')} ${siteLang==='en'&&sc.titleEn?sc.titleEn:sc.title} · ${sc.level}</h2>
   <div class="conv-meta"><p class="muted">الهدف: ${siteLang==='en'&&sc.goalEn?sc.goalEn:sc.goal}</p><p class="conv-meta-side"><span class="pill">خطوة ${turn+1} من ${sc.turns.length}</span><span class="pill">صح ${score}</span><button type="button" class="btn small btn-prev" id="convRestart">ابدأ من الأول</button></p></div><div class="conv-progress" aria-hidden="true"><i style="width:${Math.round(turn/sc.turns.length*100)}%"></i></div>
   <div class="card conv-stage"><div class="bubble"><span class="fr" lang="fr">${esc(t.p)}</span> ${speakBtn(t.p,'',t.p)}<br><span class="muted">${esc(siteLang==='en'&&t.en?t.en:t.ar)}</span></div>
   <p class="conv-reply-label"><strong>ردك:</strong></p><div id="convOpts">${opts.map(x=>`<button type="button" class="btn conv-opt" data-ok="${x.ok?1:0}"><span class="fr" lang="fr">${esc(x.o)}</span></button>`).join('')}</div>
   <p class="muted">أو اكتب ردك بنفسك:</p>
   <p><input id="convFree" type="text" dir="ltr" lang="fr" maxlength="300" placeholder="Écris ta réponse…" aria-label="اكتب ردك بالفرنساوي" style="width:100%">
   <button type="button" class="btn small" id="convFreeBtn">ابعت ردي</button></p>
   <div id="convFeed" role="status"></div></div>`;
  const rs=$('#convRestart');if(rs)rs.onclick=()=>{turn=0;score=0;render()};
  const markOpts=chosen=>{main.querySelectorAll('.conv-opt').forEach(x=>{
    x.disabled=true;x.classList.add('opt');
    if(x.dataset.ok==='1')x.classList.add('right');
    else if(x===chosen)x.classList.add('wrong')});
   const inp=$('#convFree'),btn=$('#convFreeBtn');
   if(inp)inp.disabled=true;if(btn)btn.disabled=true};
  const feed=(good,msg,kb)=>{const f=$('#convFeed');if(!f)return;
   const model=t.opts[t.ok];
   f.innerHTML=`<div class="tip-box ${good?'is-good':'is-bad'}"><strong>${good?'صح':'راجع دي'}</strong> — ${esc(msg)}
   <p>النموذج: <span class="fr" lang="fr">${esc(model)}</span> ${speakBtn(model,'',model)}</p>
   <span class="muted">${esc(siteLang==='en'&&t.whyEn?t.whyEn:t.why)}</span>
   <p><button type="button" class="btn gold" id="convNext">${turn+1>=sc.turns.length?'شوف النتيجة':'الخطوة اللي بعدها'}</button></p></div>`;
   const nx=$('#convNext');
   nx.onclick=()=>{turn++;render();
    const first=main.querySelector('.conv-opt,#convAgain');if(first)first.focus()};
   if(kb)nx.focus()};
  main.querySelectorAll('.conv-opt').forEach(b=>b.onclick=()=>{
   if(answered)return;answered=true;
   const good=b.dataset.ok==='1';if(good)score++;
   markOpts(b);
   feed(good,good?'رد طبيعي وصح.':'الرد ده مش مناسب للموقف ده.',
    b.matches(':focus-visible'))});
  const freeBtn=$('#convFreeBtn');
  $('#convFree').addEventListener('keydown',e=>{
   if(e.key==='Enter'){e.preventDefault();freeBtn.click()}});
  freeBtn.onclick=()=>{
   if(answered)return;
   const v=$('#convFree').value||'';
   if(!convTokens(v).length){toast('اكتب ردك بالفرنساوي');return}
   answered=true;
   const good=convFreeGood(t,v);
   if(good)score++;
   markOpts(null);
   feed(good,good?'معنى ردك وصل صح — قارن صياغته بالنموذج.':'ردك مش واضح في الموقف ده.',
    document.activeElement===freeBtn&&freeBtn.matches(':focus-visible'))}};
 render()}
if(window.MF_CONV418&&!CONV_SCENARIOS._418){CONV_SCENARIOS.push(...window.MF_CONV418);CONV_SCENARIOS._418=true}
if(window.MF_CONV419&&!CONV_SCENARIOS._419){CONV_SCENARIOS.push(...window.MF_CONV419);CONV_SCENARIOS._419=true}
if(window.MF_CONV448&&!CONV_SCENARIOS._448){CONV_SCENARIOS.push(...window.MF_CONV448);CONV_SCENARIOS._448=true}
if(window.MF_CONV451&&!CONV_SCENARIOS._451){CONV_SCENARIOS.push(...window.MF_CONV451);CONV_SCENARIOS._451=true}
if(window.MF_CONV510&&!CONV_SCENARIOS._510){CONV_SCENARIOS.push(...window.MF_CONV510);CONV_SCENARIOS._510=true}
if(window.MF_CONV511&&!CONV_SCENARIOS._511){CONV_SCENARIOS.push(...window.MF_CONV511);CONV_SCENARIOS._511=true}
window.MF209={analyzeWriting,analyzeWritingOnline,viewConversation,bankCount:()=>WB_COUNT,convScenarios:CONV_SCENARIOS,convFreeGood};
})();
