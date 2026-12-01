export const classes = {
 '5a': {name:'5º ano A',period:'Manhã',students:28,completed:21,paths:3,skills:[['Localizar informações explícitas',82],['Interpretar textos',46],['Resolver problemas',68],['Reconhecer formas geométricas',89]],focus:'Interpretar textos',reason:'13 de 28 estudantes acertaram a atividade de interpretação.',trail:'Ler, descobrir e interpretar',subject:'Língua Portuguesa',duration:20},
 '5b': {name:'5º ano B',period:'Tarde',students:25,completed:15,paths:2,skills:[['Localizar informações explícitas',80],['Interpretar textos',72],['Resolver problemas',40],['Reconhecer formas geométricas',84]],focus:'Resolver problemas',reason:'10 de 25 estudantes acertaram a atividade de resolução de problemas.',trail:'Problemas do nosso dia a dia',subject:'Matemática',duration:25}
};
export const trails=[{id:'ler',name:'Ler, descobrir e interpretar',subject:'Língua Portuguesa',duration:20,description:'Leitura de uma crônica curta, identificação de pistas e conversa sobre os sentidos do texto.'},{id:'problemas',name:'Problemas do nosso dia a dia',subject:'Matemática',duration:25,description:'Situações do cotidiano para discutir estratégias e explicar o raciocínio.'},{id:'formas',name:'A geometria ao nosso redor',subject:'Matemática',duration:15,description:'Observação e comparação de formas presentes no ambiente da turma.'}];
export const completion=c=>Math.round(c.completed/c.students*100);
export const attention=c=>c.skills.filter(s=>s[1]<60).length;
export const intentionKey=(classId,trail)=>`${classId}:${trail}`;
