// Josué 1:9 palavra por palavra (protótipo do estudo interlinear).
//
// Fontes:
// - Texto hebraico: Westminster Leningrad Codex (domínio público).
// - Lema (número de Strong) e morfologia: Open Scriptures Hebrew Bible
//   (CC BY 4.0) — https://github.com/openscriptures/morphhb
// - Glosas, definições e notas em português: escritas para este site.

export interface Palavra {
  /** Palavra em hebraico, com sinais vocálicos (sem acentos de cantilação). */
  hebraico: string;
  /** Transliteração simplificada para leitura em português. */
  translit: string;
  /** Tradução da palavra neste versículo. */
  glosa: string;
  /** Número de Strong (H…) da palavra principal. */
  strong: string;
  /** Forma de dicionário (lema). */
  lema: string;
  lemaTranslit: string;
  /** Significado da palavra no dicionário. */
  significado: string;
  /** Análise gramatical em linguagem simples. */
  gramatica: string;
  /** Observação de estudo (opcional). */
  nota?: string;
}

export interface Referencia {
  ref: string;
  texto: string;
}

export const VERSICULO = {
  livro: 'Josué',
  capitulo: 1,
  versiculo: 9,
  referencia: 'Josué 1:9',
  /** Tradução literal, feita para acompanhar o hebraico palavra por palavra. */
  traducaoLiteral:
    'Não te ordenei eu? Sê forte e corajoso! Não te apavores e não te desanimes, porque contigo está o SENHOR, teu Deus, em tudo por onde andares.',
  estudo: {
    titulo: 'Josué 1:9: o que significa "seja forte e corajoso"?',
    slug: 'josue-1-9-seja-forte-e-corajoso',
  },
};

export const PALAVRAS: Palavra[] = [
  {
    hebraico: 'הֲלוֹא',
    translit: 'halô',
    glosa: 'não…?',
    strong: 'H3808',
    lema: 'לֹא',
    lemaTranslit: 'lô',
    significado: 'Não. A negação mais comum do hebraico.',
    gramatica: 'Partícula interrogativa (ha-) + negação.',
    nota:
      'A pergunta "Não te ordenei eu?" espera um "sim" como resposta. Deus lembra a Josué que a missão não foi ideia dele: foi uma ordem do próprio Senhor.',
  },
  {
    hebraico: 'צִוִּיתִיךָ',
    translit: 'tsivvitíkha',
    glosa: 'te ordenei',
    strong: 'H6680',
    lema: 'צָוָה',
    lemaTranslit: 'tsavá',
    significado: 'Ordenar, dar uma ordem, encarregar alguém de uma tarefa.',
    gramatica: 'Verbo no piel, perfeito, 1ª pessoa do singular ("eu"), com sufixo "te".',
    nota:
      'É o mesmo verbo usado para os mandamentos (mitsvá vem da mesma raiz). A coragem de Josué está ligada a uma ordem que Deus deu.',
  },
  {
    hebraico: 'חֲזַק',
    translit: 'chazáq',
    glosa: 'sê forte',
    strong: 'H2388',
    lema: 'חָזַק',
    lemaTranslit: 'chazáq',
    significado: 'Ser ou tornar-se forte, firmar-se, segurar com força.',
    gramatica: 'Verbo no qal, imperativo, 2ª pessoa do masculino singular.',
    nota:
      'É uma ordem, não um elogio. Aparece nos versículos 6, 7 e 9, e o povo repete a mesma frase no versículo 18.',
  },
  {
    hebraico: 'וֶאֱמָץ',
    translit: 've\'emáts',
    glosa: 'e sê corajoso',
    strong: 'H553',
    lema: 'אָמַץ',
    lemaTranslit: '\'amáts',
    significado: 'Ser firme, robusto, decidido; ter coragem.',
    gramatica: 'Conjunção "e" + verbo no qal, imperativo, 2ª pessoa do masculino singular.',
    nota:
      'Os dois verbos juntos (chazáq ve\'emáts) formam uma expressão fixa, usada também por Moisés a Josué (Deuteronômio 31:7) e por Davi a Salomão (1 Crônicas 22:13).',
  },
  {
    hebraico: 'אַל',
    translit: '\'al',
    glosa: 'não',
    strong: 'H408',
    lema: 'אַל',
    lemaTranslit: '\'al',
    significado: 'Não. Negação usada para proibições e pedidos ("não faças…").',
    gramatica: 'Partícula de negação.',
  },
  {
    hebraico: 'תַּעֲרֹץ',
    translit: 'ta\'arôts',
    glosa: 'te apavores',
    strong: 'H6206',
    lema: 'עָרַץ',
    lemaTranslit: '\'aráts',
    significado: 'Tremer, ficar apavorado; também causar terror.',
    gramatica: 'Verbo no qal, jussivo, 2ª pessoa do masculino singular.',
    nota:
      'Não é uma preocupação leve: é o pavor diante de algo maior do que nós. O texto reconhece que havia motivo real para ter medo.',
  },
  {
    hebraico: 'וְאַל',
    translit: 've\'al',
    glosa: 'e não',
    strong: 'H408',
    lema: 'אַל',
    lemaTranslit: '\'al',
    significado: 'Não. Negação usada para proibições e pedidos ("não faças…").',
    gramatica: 'Conjunção "e" + partícula de negação.',
  },
  {
    hebraico: 'תֵּחָת',
    translit: 'techát',
    glosa: 'te desanimes',
    strong: 'H2865',
    lema: 'חָתַת',
    lemaTranslit: 'chatát',
    significado: 'Ser quebrado, abatido; ficar desanimado ou consternado.',
    gramatica: 'Verbo no nifal, jussivo, 2ª pessoa do masculino singular.',
    nota:
      'A ideia é de alguém que "quebra" por dentro. O primeiro verbo fala do medo que paralisa; este, do desânimo que faz desistir.',
  },
  {
    hebraico: 'כִּי',
    translit: 'ki',
    glosa: 'porque',
    strong: 'H3588',
    lema: 'כִּי',
    lemaTranslit: 'ki',
    significado: 'Porque, pois, que.',
    gramatica: 'Conjunção.',
    nota: 'Aqui está o motivo da coragem: não a força de Josué, mas a presença de Deus.',
  },
  {
    hebraico: 'עִמְּךָ',
    translit: '\'immekhá',
    glosa: 'contigo',
    strong: 'H5973',
    lema: 'עִם',
    lemaTranslit: '\'im',
    significado: 'Com, junto de, na companhia de.',
    gramatica: 'Preposição + sufixo "ti" (2ª pessoa do masculino singular).',
    nota:
      'No hebraico, "contigo" vem antes de "o SENHOR", dando ênfase: é justamente contigo que o Senhor está.',
  },
  {
    hebraico: 'יְהוָה',
    translit: 'YHWH',
    glosa: 'o SENHOR',
    strong: 'H3068',
    lema: 'יְהוָה',
    lemaTranslit: 'YHWH',
    significado:
      'O nome próprio de Deus, revelado a Moisés (Êxodo 3:14-15). Nas Bíblias em português aparece como SENHOR, em letras maiúsculas.',
    gramatica: 'Nome próprio.',
    nota:
      'É o nome ligado à aliança. O Deus que estava com Moisés é o mesmo que promete estar com Josué.',
  },
  {
    hebraico: 'אֱלֹהֶיךָ',
    translit: '\'eloheikhá',
    glosa: 'teu Deus',
    strong: 'H430',
    lema: 'אֱלֹהִים',
    lemaTranslit: '\'elohím',
    significado: 'Deus. A palavra mais comum para Deus no Antigo Testamento.',
    gramatica: 'Substantivo masculino plural, construto, com sufixo "teu".',
    nota: 'Não é um deus distante: é "o teu Deus", numa relação pessoal.',
  },
  {
    hebraico: 'בְּכֹל',
    translit: 'bekhól',
    glosa: 'em tudo',
    strong: 'H3605',
    lema: 'כֹּל',
    lemaTranslit: 'kol',
    significado: 'Todo, tudo, inteiro.',
    gramatica: 'Preposição "em" + substantivo masculino singular.',
  },
  {
    hebraico: 'אֲשֶׁר',
    translit: '\'ashér',
    glosa: 'por onde',
    strong: 'H834',
    lema: 'אֲשֶׁר',
    lemaTranslit: '\'ashér',
    significado: 'Que, o qual, onde. Liga uma frase à outra.',
    gramatica: 'Partícula relativa.',
  },
  {
    hebraico: 'תֵּלֵךְ',
    translit: 'telékh',
    glosa: 'andares',
    strong: 'H3212',
    lema: 'יָלַךְ',
    lemaTranslit: 'yalákh',
    significado: 'Ir, andar, caminhar; também viver de certo modo.',
    gramatica: 'Verbo no qal, imperfeito, 2ª pessoa do masculino singular.',
    nota:
      'A promessa acompanha o caminho: o Senhor está com Josué por onde ele for, na missão que o próprio Deus lhe deu (v. 7-8).',
  },
];

export const REFERENCIAS: Referencia[] = [
  { ref: 'Josué 1:6-7', texto: 'A mesma ordem aparece duas vezes antes, ligada à obediência à Lei.' },
  { ref: 'Josué 1:18', texto: 'O povo repete a Josué: "seja forte e corajoso".' },
  { ref: 'Deuteronômio 31:6-8', texto: 'Moisés passa a liderança a Josué com a mesma promessa da presença de Deus.' },
  { ref: '1 Crônicas 22:13', texto: 'Davi usa a mesma expressão ao encarregar Salomão de construir o templo.' },
  { ref: 'Isaías 41:10', texto: '"Não temas, porque eu sou contigo": a mesma base para a coragem.' },
  { ref: 'Mateus 28:20', texto: 'Jesus promete aos discípulos estar com eles todos os dias, na missão que lhes deu.' },
  { ref: 'Hebreus 13:5', texto: 'A promessa de Deuteronômio 31:6 é aplicada aos cristãos: "nunca te deixarei".' },
];
