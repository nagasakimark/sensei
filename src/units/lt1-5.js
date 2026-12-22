// How to write a unit
//  ask    questions for Ask the Class. In "wrong", *word* marks the one mistake and cards[0] is the fix.
//  rows   answers for Red Pen, each with its possible mistakes.
//  asks   Question Time.   who  Who Is It?   board  Board Work.
//  Join words with _ to keep them on one card.
export default {
  id:'lt1-5', book:"Let's Try! 1", unit:'Unit 5', title:'What do you like?', ja:'なにが すき？', color:'#ff8a3d', grade:'3年生',
  goal:'「なにが すき？」に ちゃんと こたえているかな？',
  ask:[
    {q:'What color do you like?', ja:'なにいろが すき？',
      right:['I like blue.','I like red.','I like green.','I like purple.'],
      wrong:[
        {s:'I like *dogs*.', cards:['pink','cats','milk'], gag:'🐶', why:'「いろ」を きいて いるよ'},
        {s:'I *am* blue.', cards:['like','can','go'], gag:'🔵', why:'「わたしは あおです」に なっちゃう！'},
        {s:'I like *pizza*.', cards:['yellow','tennis','rice'], gag:'🍕', why:'「いろ」を きいて いるよ'}]},
    {q:'What sport do you like?', ja:'どんな スポーツが すき？',
      right:['I like soccer.','I like tennis.','I like baseball.','I like dodgeball.'],
      wrong:[
        {s:'I *am* soccer.', cards:['like','can','go'], gag:'⚽', why:'「わたしは サッカーです」に なっちゃう！'},
        {s:'I like *onions*.', cards:['basketball','tomatoes','white'], gag:'🧅', why:'「スポーツ」を きいて いるよ'},
        {s:'I like *yellow*.', cards:['swimming','black','cake'], gag:'🟡', why:'「スポーツ」を きいて いるよ'}]},
    {q:'What food do you like?', ja:'どんな たべものが すき？',
      right:['I like sushi.','I like ramen.','I like pizza.','I like curry and rice.'],
      wrong:[
        {s:'I *am* pizza.', cards:['like','can','go'], gag:'🍕', why:'「わたしは ピザです」に なっちゃう！'},
        {s:'I like *volleyball*.', cards:['spaghetti','green','tennis'], gag:'🏐', why:'「たべもの」を きいて いるよ'},
        {s:'I like *purple*.', cards:['hamburgers','judo','red'], gag:'🟣', why:'「たべもの」を きいて いるよ'}]},
    {q:'What fruit do you like?', ja:'どんな くだものが すき？',
      right:['I like bananas.','I like peaches.','I like melons.','I like strawberries.'],
      wrong:[
        {s:'I like *lions*.', cards:['apples','dogs','blue'], gag:'🦁', why:'「くだもの」を きいて いるよ'},
        {s:'I like *carrots*.', cards:['grapes','potatoes','onions'], gag:'🥕', why:'carrots は やさいだよ'},
        {s:'I *am* bananas.', cards:['like','can','go'], gag:'🍌', why:'「わたしは バナナです」に なっちゃう！'}]},
    {q:'What animal do you like?', ja:'どんな どうぶつが すき？',
      right:['I like cats.','I like pandas.','I like rabbits.','I like dogs.'],
      wrong:[
        {s:'I like *milk*.', cards:['koalas','rice','pink'], gag:'🥛', why:'「どうぶつ」を きいて いるよ'},
        {s:'I *am* gorillas.', cards:['like','can','go'], gag:'🦍', why:'「わたしは ゴリラです」に なっちゃう！'},
        {s:'I like *baseball*.', cards:['tigers','soccer','juice'], gag:'⚾', why:'「どうぶつ」を きいて いるよ'}]},
    {q:'Do you like cats?', ja:'ねこは すき？',
      right:['Yes, I do.',"No, I don't."],
      wrong:[
        {s:'Yes, I *am*.', cards:['do','like','can'], gag:'🐱', why:'Do you ～? には do で こたえるよ'},
        {s:'No, I *not*.', cards:["don't",'am','like'], gag:'🙀', why:"No, I don't. と こたえるよ"}]},
  ],
  paperTitle:'すきなもの テスト', paperHint:'絵と 英語は あっているかな？', perPaper:3,
  rows:[
    {pic:'🍎', s:'I like apples.', bad:[['I like *bananas*.',['apples','grapes','peaches']]]},
    {pic:'🍌', s:'I like bananas.', bad:[['I like *lemons*.',['bananas','onions','melons']]]},
    {pic:'🍓', s:'I like strawberries.', bad:[['I like *tomatoes*.',['strawberries','apples','carrots']]]},
    {pic:'🐶', s:'I like dogs.', bad:[['I like *cats*.',['dogs','rabbits','pandas']],['I *am* dogs.',['like','can','go']]]},
    {pic:'🐱', s:'I like cats.', bad:[['I like *rabbits*.',['cats','dogs','lions']]]},
    {pic:'🐼', s:'I like pandas.', bad:[['I like *koalas*.',['pandas','monkeys','tigers']]]},
    {pic:'⚽', s:'I like soccer.', bad:[['I like *tennis*.',['soccer','baseball','swimming']]]},
    {pic:'🏀', s:'I like basketball.', bad:[['I like *baseball*.',['basketball','volleyball','soccer']]]},
    {pic:'⚾', s:'I like baseball.', bad:[['I like *soccer*.',['baseball','basketball','tennis']]]},
    {pic:'🍕', s:'I like pizza.', bad:[['I like *sushi*.',['pizza','salad','ramen']],['I *am* pizza.',['like','can','go']]]},
    {pic:'🍣', s:'I like sushi.', bad:[['I like *spaghetti*.',['sushi','soup','pizza']]]},
    {pic:'🍔', s:'I like hamburgers.', bad:[['I like *pizza*.',['hamburgers','salad','sushi']]]},
    {pic:'🔵', s:'I like blue.', bad:[['I like *red*.',['blue','yellow','green']]]},
    {pic:'🟡', s:'I like yellow.', bad:[['I like *green*.',['yellow','purple','black']]]},
    {pic:'🟣', s:'I like purple.', bad:[['I like *yellow*.',['purple','white','green']]]},
  ],
  // Question Time: students ask the teacher. cards[0] is the right reply.
  asks:[
    {pic:'🍓', q:"What's this?", ja:'これは なに？', cards:["It's a strawberry.","It's a banana.",'I like red.'], why:"What's this? には It's a ～."},
    {pic:'🐼', q:"What's this?", ja:'これは なに？', cards:["It's a panda.","It's a koala.","It's a rabbit."], why:'🐼 = panda'},
    {q:'Do you like dogs?', ja:'先生は 犬が すき？', cards:['Yes, I do.','Yes, I am.','Yes, it is.'], why:'Do you ～? には do で こたえるよ'},
    {q:'What color do you like?', ja:'先生は なにいろが すき？', cards:['I like blue.','I like pizza.','Yes, I do.'], why:'「いろ」を きいて いるよ'},
    {pic:'🍎🍎🍎', q:'How many apples?', ja:'りんごは いくつ？', cards:['Three apples.','Two apples.','Five apples.'], why:'🍎🍎🍎 = three'},
    {q:'How are you?', ja:'げんき？', cards:["I'm happy.",'I like soccer.','Yes, I do.'], why:"How are you? には I'm ～."},
    {q:'What sport do you like?', ja:'先生は どんな スポーツが すき？', cards:['I like tennis.','I like milk.',"No, I don't."], why:'「スポーツ」を きいて いるよ'},
    {q:"What's 「ねこ」 in English?", ja:'「ねこ」は 英語で なに？', cards:['Cat.','Cap.','Cow.'], why:'ねこ = cat、 cap は ぼうし、 cow は うし'},
    {q:"What's 「みどり」 in English?", ja:'「みどり」は 英語で なに？', cards:['Green.','Gray.','Black.'], why:'みどり = green、 gray は はいいろ'},
  ],
  // Who Is It?: papers with no name. {w} is filled from the list.
  who:{yes:'I like {w}.', no:"I don't like {w}.", yesTag:'すき', noTag:'にがて',
    items:[['🐱','cats'],['🐶','dogs'],['🐼','pandas'],['⚽','soccer'],['⚾','baseball'],['🎾','tennis'],['🍕','pizza'],['🍣','sushi'],['🥛','milk'],['🍌','bananas'],['🍓','strawberries'],['🥕','carrots'],['🔵','blue'],['🟡','yellow']]},
  // Board Work: put the words in order. extra = one card that is not needed.
  board:[
    {s:'I like blue.', ja:'わたしは 青が すきです。'},
    {s:'What do you like?', ja:'あなたは なにが すきですか。'},
    {s:"I don't like milk.", ja:'わたしは 牛にゅうが すきでは ありません。', extra:'am'},
    {s:'Do you like cats?', ja:'あなたは ねこが すきですか。', extra:'am'},
    {s:'What color do you like?', ja:'あなたは なにいろが すきですか。', extra:'sport'},
    {s:'What sport do you like?', ja:'あなたは どんな スポーツが すきですか。', extra:'color'},
  ],
};
