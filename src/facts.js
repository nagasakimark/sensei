// What each student likes, does and dreams of. Found out by talking at break time, and used again in lessons.
// g = the grade it opens in. all = picture, English. who = which one each student has, in the order of students.js.
const T=(k,g,icon,q,ja,s,all,who)=>({k,g,icon,q,ja,s,all:all.split(', ').map(x=>{const[p,...w]=x.split(' ');return[p,w.join(' ')]}),who});
export const FACTS=[
 T('color',3,'🎨','What color do you like?','何色が すき？','I like {w}.','🌸 pink, 🟣 purple, 🟢 green, 🟠 orange, 🔵 blue, 🟡 yellow, 🔴 red',[0,1,2,3,4,4,6,6,5,1,3,2]),
 T('food',3,'🍴','What food do you like?','どんな 食べものが すき？','I like {w}.','🍮 pudding, 🍕 pizza, 🍣 sushi, 🍳 omelets, 🍜 ramen, 🍦 ice cream, 🍔 hamburgers, 🍝 spaghetti, 🍗 fried chicken, 🍛 curry and rice, 🍰 cake, 🥩 steak',[0,1,2,3,4,5,6,7,8,9,10,11]),
 T('sport',3,'⚽','What sport do you like?','どんな スポーツが すき？','I like {w}.','🏊 swimming, 🏸 badminton, ⚽ soccer, 🎾 tennis, ⚾ baseball, 🏀 basketball, 🏐 volleyball, 🏓 table tennis',[0,1,2,3,4,0,5,6,2,7,6,4]),
 T('animal',3,'🐾','What animal do you like?','どんな 動物が すき？','I like {w}.','🐰 rabbits, 🐱 cats, 🦁 lions, 🐶 dogs, 🐴 horses, 🐬 dolphins, 🐻 bears, 🐦 birds, 🐘 elephants, 🐨 koalas, 🐧 penguins',[0,1,2,3,4,5,6,7,1,8,9,10]),
 T('day',4,'📅','What day do you like?','何曜日が すき？','I like {w}.','日 Sundays, 月 Mondays, 水 Wednesdays, 金 Fridays, 土 Saturdays',[4,0,3,1,2,4,0,3,4,2,3,0]),
 T('bed',4,'🌙','What time do you go to bed?','何時に ねる？','I go to bed at {w}.','8:30 8:30, 9:00 9:00, 9:30 9:30, 10:00 10:00, 10:30 10:30',[0,3,2,1,4,1,2,1,0,3,2,4]),
 T('birthday',5,'🎂','When is your birthday?','たん生日は いつ？','My birthday is {w}.','3/3 March 3rd, 10/10 October 10th, 5/5 May 5th, 11/3 November 3rd, 4/10 April 10th, 7/20 July 20th, 9/2 September 2nd, 2/14 February 14th, 6/12 June 12th, 12/31 December 31st, 8/8 August 8th, 1/7 January 7th',[0,1,2,3,4,5,6,7,8,9,10,11]),
 T('subject',5,'📚','What subject do you like?','どんな 教科が すき？','I like {w}.','🎵 music, 🧪 science, 🏃 P.E., 🍳 home economics, ➗ math, 🎨 arts and crafts, 🌏 social studies, 🔤 English',[0,1,2,3,4,5,2,5,3,6,7,1]),
 T('can',5,'💪','What can you do?','なにが できる？','I can {w}.','🏊 swim fast, 🎹 play the piano, 🚲 ride a unicycle, 🍳 cook well, 🏃 run fast, 💃 dance well, 🎸 play the guitar, 🎤 sing well, 🎨 draw well, 🦘 jump high',[7,1,4,3,4,0,6,8,9,2,5,1]),
 T('place',6,'✈️','Where do you want to go?','どこに 行きたい？','I want to go to {w}.','🍕 Italy, 🗽 America, 🦁 Kenya, 🐨 Australia, 🗼 France, 🌴 Hawaii, 🐼 China, 🐪 Egypt, 🐘 India',[4,1,2,3,1,5,0,4,6,7,8,3]),
 T('treasure',6,'💎','What is your treasure?','たからものは なに？','My treasure is my {w}.','🧸 teddy bear, 🔭 telescope, ⚽ soccer ball, 🐶 dog, ⚾ baseball glove, 📷 camera, 🎸 guitar, 💍 ring, 🐱 cat, 📕 book, 🎤 microphone, ⌚ watch',[0,1,2,3,4,5,6,7,8,9,10,11]),
 T('dream',6,'🌠','What do you want to be?','なにに なりたい？','I want to be {w}.','🍰 a pastry chef, 🚀 an astronaut, 🩺 a doctor, 🐶 a vet, ⚾ a baseball player, 🐬 a dolphin trainer, 🎸 a musician, 💐 a florist, 🍳 a cook, 🦖 a scientist, 🎤 a singer, 🏫 a teacher',[0,1,2,3,4,5,6,7,8,9,10,11])];
export const fact=k=>FACTS.find(f=>f.k===k);
// [picture, English] for a student. Each new class mixes the answers up differently.
export const own=(f,s)=>f.all[f.who[(s.p+s.cls*(FACTS.indexOf(f)*2+1))%12]];
export const says=(f,w)=>f.s.replace('{w}',w).replace('..','.');
const norm=q=>q.toLowerCase().replace(/[^a-z ]/g,'').trim();
export const byQ=q=>FACTS.find(f=>norm(f.q)===norm(q));
