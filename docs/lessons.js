// All course content. Story words are written word~meaning (underscores become spaces).
// Scene replies: [Czech, English, 1 = fits / 0 = doesn't, why]
// Write: gaps are [story line, missing word]; hear and build must be phrases from say.
// Casual: [proper version, relaxed version, English, when to use it, 0 = fine with anyone, 1 = friends only, 2 = relaxed places]
// Pattern rows: *stars* mark the part to notice.
const LESSONS = [
{ id:'u1', cs:'Nový domov', en:'A new home', place:'Meet a neighbour', pic:'home',
  story:[
    ['','Ema~Ema je~is nová~new v~in Praze.~Prague','Ema is new in Prague.'],
    ['','Dnes~today má~she_has nový~new byt.~flat','Today she has a new flat.'],
    ['','Na~on schodech~the_stairs je~is paní~Mrs Nováková.~Nováková','Mrs Nováková is on the stairs.'],
    ['Paní Nováková','Dobrý~good den!~day','Hello!'],
    ['Ema','Dobrý~good den!~day Já~I jsem~am Ema.~Ema',"Hello! I'm Ema."],
    ['Paní Nováková','Těší~it_pleases mě.~me Já~I jsem~am Nováková.~Nováková',"Nice to meet you. I'm Mrs Nováková."],
    ['Paní Nováková','Jste~you_are z~from Anglie?~England','Are you from England?'],
    ['Ema','Ne,~no jsem~I_am z~from Kanady.~Canada Mluvím~I_speak jen~only trochu~a_little česky.~Czech',"No, I'm from Canada. I only speak a little Czech."],
    ['Paní Nováková',"To~that nevadí.~doesn't_matter Vítejte!~welcome","That's all right. Welcome!"]],
  listen:[0,1,4,6,7],
  scene:{ who:'Paní Nováková', set:'You pass your new neighbour on the stairs.', turns:[
    ['Dobrý den!','Hello!',[
      ['Ahoj!','Hi!',0,'Ahoj is for friends, family and children. With a neighbour you have just met, use Dobrý den.'],
      ['Dobrý den!','Hello!',1,'The safe greeting for any adult you don’t know.'],
      ['Na shledanou!','Goodbye!',0,'That one is for leaving.']]],
    ['Bydlíte tady?','Do you live here?',[
      ['Ano, bydlím tady.','Yes, I live here.',1,'She said bydlíte (you live). You answer bydlím (I live).'],
      ['Ne, děkuji.','No, thank you.',0,'That turns down an offer, but she asked a question about you.'],
      ['Dobrou noc!','Good night!',0,'Only when someone is off to bed.']]],
    ['Mluvíte česky?','Do you speak Czech?',[
      ['Těší mě.','Nice to meet you.',0,'You say this when someone tells you their name.'],
      ['Mluvím jen trochu česky.','I only speak a little Czech.',1,'A sentence you will use a lot.'],
      ['Nerozumím.','I don’t understand.',1,'Honest, and always useful.']]],
    ['Tak na shledanou!','Goodbye, then!',[
      ['Na shledanou!','Goodbye!',1,'The polite goodbye, the partner of Dobrý den.'],
      ['Vítejte!','Welcome!',0,'That greets someone who is arriving.'],
      ['Těší mě.','Nice to meet you.',0,'Close, but she is saying goodbye.']]]]},
  pattern:{ title:'The verb already says who', rows:[
      ['*Jsem* z Kanady.','I am from Canada.'],['*Jste* z Anglie?','Are you from England?'],['Ema *je* z Kanady.','Ema is from Canada.']],
    q:'The first sentence has no separate word for “I”. How do you know who it is about?',
    opts:['From the word jsem','From the word z','You have to guess'], a:0,
    why:'Jsem means “I am” all by itself. Czech has a word for I (já), but mostly leaves it out. Jste is the polite “you are”, for strangers and for groups.',
    checks:[['___ z Londýna.','I am from London.',['Jsem','Jste','Je'],0],['___ z Prahy?','Are you from Prague? (to a stranger)',['Jsem','Jste','Je'],1],['Paní Nováková ___ doma.','Mrs Nováková is at home.',['jsem','jste','je'],2]]},
  write:{ gaps:[[4, 'jsem'], [1, 'byt'], [7, 'trochu']], hear:'Na shledanou!', build:'Mluvím jen trochu česky.' },
  casual:[
    ["Dobrý den!", "Ahoj!", "Hi!", "For friends, and anyone who already calls you ty.", 1],
    ["Na shledanou!", "Nashle!", "Bye!", "You’ll hear it a lot in shops, but some people find it too familiar from a stranger. Na shledanou is always safe.", 2],
    ["Mluvíte česky?", "Mluvíš česky?", "Do you speak Czech?", "Friends get the ty form: mluvíš instead of mluvíte.", 1]],
  say:[['Dobrý den!','Hello!'],['Těší mě.','Nice to meet you.'],['Mluvím jen trochu česky.','I only speak a little Czech.'],['Na shledanou!','Goodbye!']]},

{ id:'u2', cs:'V kavárně', en:'At the café', place:'Order a coffee', pic:'cafe',
  story:[
    ['','Ráno~in_the_morning má~has Ema~Ema hlad.~hunger','In the morning Ema is hungry.'],
    ['','Vedle~next_to domu~the_building je~is malá~small kavárna.~café','Next to her building there is a small café.'],
    ['Barista','Dobrý~good den,~day co~what si~for_yourself dáte?~will_you_have','Hello, what will you have?'],
    ['Ema','Dám~I’ll_have si~for_myself kávu,~coffee prosím.~please','I’ll have a coffee, please.'],
    ['Barista','S~with mlékem?~milk','With milk?'],
    ['Ema','Ano,~yes s~with mlékem.~milk A~and jeden~one koláč.~pastry','Yes, with milk. And one pastry.'],
    ['Barista','Tady,~here nebo~or s~with sebou?~you_(to_go)','For here, or to go?'],
    ['Ema','Tady,~here prosím.~please','For here, please.'],
    ['','Káva~coffee je~is dobrá~good a~and koláč~pastry je~is ještě~even lepší.~better','The coffee is good and the pastry is even better.']],
  listen:[1,2,3,6,8],
  scene:{ who:'Barista', set:'It’s your turn at the counter.', turns:[
    ['Dobrý den, co si dáte?','Hello, what will you have?',[
      ['Dám si čaj, prosím.','I’ll have a tea, please.',1,'Dám si works for anything you order.'],
      ['Účet, prosím.','The bill, please.',0,'Save this one for the end of a meal.'],
      ['Kávu, prosím.','A coffee, please.',1,'Short, and perfectly polite.']]],
    ['Ještě něco?','Anything else?',[
      ['Ano, vodu, prosím.','Yes, a water, please.',1,'Voda is water. When you order it, it becomes vodu.'],
      ['Jsem z Kanady.','I’m from Canada.',0,'Nice to know, but they want the rest of your order.'],
      ['Ne, to je všechno.','No, that’s everything.',1,'The natural way to finish an order.']]],
    ['Platíte kartou?','Are you paying by card?',[
      ['Ano, s mlékem.','Yes, with milk.',0,'That’s about coffee. Kartou means “by card”.'],
      ['Ne, hotově.','No, in cash.',1,'Hotově means “in cash”.'],
      ['Ano, kartou.','Yes, by card.',1,'You can reuse the word you just heard.']]],
    ['Děkuji, hezký den!','Thank you, have a nice day!',[
      ['Dobrou chuť!','Enjoy your meal!',0,'You say this to someone who is about to eat.'],
      ['Děkuji, vám také!','Thank you, you too!',1,'Works for any kind wish.'],
      ['Hezký den!','Have a nice day!',1,'Saying it straight back is fine.']]]]},
  pattern:{ title:'Káva becomes kávu when you order it', rows:[
      ['Káv*a* je dobrá.','The coffee is good.'],['Dám si káv*u*.','I’ll have a coffee.'],['Dám si vod*u*.','I’ll have a water.'],['Dám si čaj.','I’ll have a tea.']],
    q:'What happens to words ending in -a when you order them?',
    opts:['Nothing','The -a turns into -u','They lose the -a'], a:1,
    why:'Czech marks the thing you have, want or buy by changing its ending. For words in -a, that ending is -u. Words like čaj and koláč stay as they are.',
    checks:[['Dám si ___.','I’ll have a lemonade.',['limonáda','limonádu'],1],['___ je dobrá.','The coffee is good.',['Káva','Kávu'],0],['Dám si ___.','I’ll have a soup.',['polévka','polévku'],1]]},
  write:{ gaps:[[3, 'kávu'], [4, 'mlékem'], [8, 'lepší']], hear:'Kávu, prosím.', build:'Dám si čaj, prosím.' },
  casual:[
    ["Kávu, prosím.", "Kafe, prosím.", "A coffee, please.", "Kafe is the everyday word, and it doesn’t change when you order it.", 0],
    ["Děkuji.", "Děkuju.", "Thank you.", "What most people say out loud. Děkuji is what you will see written.", 0],
    ["Děkuji, vám také!", "Díky, vám taky!", "Thanks, you too!", "Díky and taky are the relaxed děkuji and také.", 2]],
  say:[['Kávu, prosím.','A coffee, please.'],['Dám si čaj, prosím.','I’ll have a tea, please.'],['Ne, to je všechno.','No, that’s everything.'],['Děkuji, vám také!','Thank you, you too!']]},

{ id:'u3', cs:'Tramvaj do centra', en:'The tram to the centre', place:'Find your way', pic:'tram',
  story:[
    ['','Ema~Ema jede~is_going do~to centra.~the_centre','Ema is going to the centre.'],
    ['','Čeká~she_waits na~for tramvaj.~the_tram','She is waiting for the tram.'],
    ['Ema','Prosím~please vás,~you jede~goes tahle~this tramvaj~tram do~to centra?~the_centre','Excuse me, does this tram go to the centre?'],
    ['Muž','Ne,~no tahle~this_one ne.~not Musíte~you_must jet~go dvaadvacítkou.~by_number_22','No, not this one. You have to take the 22.'],
    ['Ema','A~and kde~where je~is zastávka?~the_stop','And where is the stop?'],
    ['Muž','Tam~there vlevo,~on_the_left vedle~next_to banky.~the_bank','Over there on the left, next to the bank.'],
    ['','Tramvaj~the_tram přijíždí.~is_arriving Ema~Ema nastupuje.~gets_on','The tram arrives. Ema gets on.'],
    ['Hlášení','Příští~next zastávka:~stop Národní~National třída.~Avenue','Next stop: Národní třída.'],
    ['','Ema~Ema se~herself dívá~looks z~out_of okna.~the_window Praha~Prague je~is krásná.~beautiful','Ema looks out of the window. Prague is beautiful.']],
  listen:[1,2,4,5,8],
  scene:{ who:'Kolemjdoucí', set:'You look lost, and a passer-by stops.', turns:[
    ['Dobrý den, potřebujete pomoc?','Hello, do you need help?',[
      ['Ne, děkuji.','No, thank you.',0,'Polite, but you really are lost. Take the help!'],
      ['Ano, kde je zastávka?','Yes, where is the stop?',1,'Kde je…? finds anything: a stop, a toilet, a bank.'],
      ['Dám si čaj.','I’ll have a tea.',0,'They’re offering help, not drinks.']]],
    ['Tam vpravo. Kam jedete?','There on the right. Where are you going?',[
      ['Jedu do centra.','I’m going to the centre.',1,'Jedete? Jedu. The ending switches from you to I.'],
      ['Jedu na nádraží.','I’m going to the station.',1,'Some places take na instead of do. The station is one.'],
      ['Jsem z centra.','I’m from the centre.',0,'Z means from. They asked kam, where to.']]],
    ['Máte jízdenku?','Do you have a ticket?',[
      ['Ano, jsem.','Yes, I am.',0,'They asked máte (do you have), so the answer uses mám.'],
      ['Ano, mám.','Yes, I do.',1,'Literally “Yes, I have”.'],
      ['Ne. Kde koupím jízdenku?','No. Where can I buy a ticket?',1,'Very useful at an unfamiliar stop.']]],
    ['Vaše tramvaj už jede!','Your tram is coming!',[
      ['Děkuji, na shledanou!','Thank you, goodbye!',1,'Thanks and goodbye in one breath. Now run!'],
      ['Vítejte!','Welcome!',0,'That greets someone who is arriving.'],
      ['Kolik to stojí?','How much does it cost?',0,'You’d miss the tram.']]]]},
  pattern:{ title:'One verb, a different ending for each person', rows:[
      ['Jed*u* do centra.','I’m going to the centre.'],['Kam jed*eš*?','Where are you going? (to a friend)'],['Tramvaj jed*e*.','The tram is going.'],['Kam jed*ete*?','Where are you going? (to a stranger, or a group)']],
    q:'Which ending means “I”?',
    opts:['-e','-ete','-u'], a:2,
    why:'Jed- carries the meaning, and the ending says who. Other verbs use -m for I, like mluvím and mám. Jedu is for going by vehicle. If you walk, it’s jdu.',
    checks:[['___ na nádraží.','I’m going to the station.',['Jedu','Jede','Jedete'],0],['Kam ___?','Where are you going? (to a stranger)',['jedu','jede','jedete'],2],['Ema ___ do centra.','Ema is going to the centre.',['jedu','jede','jedete'],1]]},
  write:{ gaps:[[0, 'jede'], [4, 'zastávka'], [5, 'vlevo']], hear:'Jedu do centra.', build:'Kde je zastávka?' },
  casual:[
    ["Prosím vás, jede tahle tramvaj do centra?", "Jede to do centra?", "Does this go to the centre?", "Short and normal. Start with Dobrý den.", 0],
    ["Kde koupím jízdenku?", "Kde koupím lístek?", "Where can I buy a ticket?", "Lístek is the everyday word for a ticket.", 0],
    ["Kam jedete?", "Kam jedeš?", "Where are you going?", "To a friend.", 1]],
  say:[['Kde je zastávka?','Where is the stop?'],['Jedu do centra.','I’m going to the centre.'],['Kde koupím jízdenku?','Where can I buy a ticket?'],['Prosím vás, jede tahle tramvaj do centra?','Excuse me, does this tram go to the centre?']]},

{ id:'u4', cs:'V obchodě', en:'At the shop', place:'Buy groceries', pic:'shop',
  story:[
    ['','Ema~Ema nemá~doesn’t_have doma~at_home nic~nothing k~for jídlu.~eating','Ema has nothing to eat at home.'],
    ['','Jde~she_goes do~to obchodu.~the_shop','She goes to the shop.'],
    ['','Potřebuje~she_needs chleba,~bread mléko~milk a~and tři~three jablka.~apples','She needs bread, milk and three apples.'],
    ['Ema','Dobrý~good den,~day kde~where máte~do_you_have mléko?~milk','Hello, where do you have milk?'],
    ['Prodavač','Vzadu~at_the_back vpravo.~on_the_right','At the back, on the right.'],
    ['','Ema~Ema jde~goes k~to pokladně.~the_checkout','Ema goes to the checkout.'],
    ['Pokladní','Dobrý~good den.~day Chcete~do_you_want tašku?~a_bag','Hello. Do you want a bag?'],
    ['Ema','Ne,~no mám~I_have svoji.~my_own Kolik~how_much to~it stojí?~costs','No, I have my own. How much is it?'],
    ['Pokladní','Devadesát~ninety osm~eight korun,~crowns prosím.~please','Ninety-eight crowns, please.']],
  listen:[1,2,3,6,8],
  scene:{ who:'Pokladní', set:'You are in the corner shop.', turns:[
    ['Dobrý den, hledáte něco?','Hello, are you looking for something?',[
      ['Ano, kde máte chleba?','Yes, where do you have bread?',1,'Kde máte…? is the shop version of Kde je…? Chleba is what people say. Labels often say chléb.'],
      ['Platím kartou.','I’m paying by card.',0,'A bit early. You haven’t picked anything yet.'],
      ['Jen se dívám, děkuji.','I’m just looking, thanks.',1,'Good for browsing in peace.']]],
    ['Máte klubovou kartu?','Do you have a loyalty card?',[
      ['Ne, hotově.','No, in cash.',0,'That’s how you pay. This is about a loyalty card.'],
      ['Ne, nemám.','No, I don’t.',1,'You will be asked this in most supermarkets.'],
      ['Ano, jsem.','Yes, I am.',0,'Máte…? needs mám or nemám.']]],
    ['Bude to sto dvacet korun.','That’s 120 crowns.',[
      ['Kartou, prosím.','By card, please.',1,'One word and please is all you need.'],
      ['Tři jablka.','Three apples.',0,'They have told you the price, so it’s time to pay.'],
      ['Kolik, prosím?','How much, please?',1,'Handy when a number goes by too fast.']]],
    ['Chcete účtenku?','Do you want a receipt?',[
      ['Není zač.','You’re welcome.',0,'That’s the answer to děkuji.'],
      ['Ano, prosím.','Yes, please.',1,'Účtenka is a till receipt.'],
      ['Ne, děkuji.','No, thank you.',1,'Děkuji softens any no.']]]]},
  pattern:{ title:'Things change at five', rows:[
      ['jedna korun*a*','one crown'],['dvě korun*y*','two crowns'],['čtyři korun*y*','four crowns'],['pět korun','five crowns'],['sto korun','a hundred crowns']],
    q:'When does koruny turn into korun?',
    opts:['From three','From five','Only at a hundred'], a:1,
    why:'Czech has one form for 1, another for 2 to 4, and another from 5 up. Prices are nearly always over five, so korun is the one you will hear.',
    checks:[['Stojí to deset ___.','It costs ten crowns.',['koruna','koruny','korun'],2],['Mám tři ___.','I have three crowns.',['koruna','koruny','korun'],1],['Stojí to padesát ___.','It costs fifty crowns.',['koruna','koruny','korun'],2]]},
  write:{ gaps:[[2, 'mléko'], [7, 'kolik'], [8, 'korun']], hear:'Kartou, prosím.', build:'Kolik to stojí?' },
  casual:[
    ["Kolik to stojí?", "Kolik to je?", "How much is it?", "Just as polite, and a bit shorter.", 0],
    ["Ne, děkuji.", "Ne, díky.", "No, thanks.", "Fine at any checkout.", 2],
    ["sto korun", "stovka", "a hundred crowns", "You’ll hear stovka for the price and for the banknote.", 0]],
  say:[['Kolik to stojí?','How much does it cost?'],['Jen se dívám, děkuji.','I’m just looking, thanks.'],['Kde máte chleba?','Where do you have bread?'],['Kartou, prosím.','By card, please.']]},

{ id:'u7', cs:'V restauraci', en:'At the restaurant', place:'Eat out', pic:'food',
  story:[
    ['','Večer~in_the_evening jde~goes Ema~Ema do~to restaurace.~a_restaurant','In the evening Ema goes to a restaurant.'],
    ['Ema','Dobrý~good den,~day máte~do_you_have volný~free stůl?~table','Hello, do you have a free table?'],
    ['Číšník','Pro~for kolik~how_many osob?~people','For how many people?'],
    ['Ema','Pro~for jednu.~one','For one.'],
    ['Číšník','Tady~here je~is jídelní~food lístek.~card Co~what si~for_yourself dáte~will_you_have k~for pití?~drinking','Here is the menu. What will you have to drink?'],
    ['Ema','Vodu~water a~and svíčkovou,~beef_in_cream_sauce prosím.~please','A water and svíčková, please.'],
    ['Číšník','Chutnalo~did_it_taste_good vám~to_you to?~it','Did you enjoy it?'],
    ['Ema','Bylo~was to~it výborné!~excellent Zaplatím,~I’ll_pay prosím.~please','It was excellent! I’d like to pay, please.'],
    ['Číšník','Bude~will_be to~it dvě~two stě~hundred osmdesát~eighty korun.~crowns','That’ll be 280 crowns.']],
  listen:[1,2,4,6,7],
  scene:{ who:'Číšník', set:'You walk into a busy restaurant.', turns:[
    ['Dobrý den, máte rezervaci?','Hello, do you have a reservation?',[
      ['Ne, máte volný stůl?','No, do you have a free table?',1,'Volný means free, as in not taken.'],
      ['Ano, na sedm hodin.','Yes, for seven o’clock.',1,'With bookings, “for” a time is na.'],
      ['Ano, s mlékem.','Yes, with milk.',0,'He’s asking about a booking, not your coffee.']]],
    ['Co si dáte k pití?','What will you have to drink?',[
      ['Jedno pivo, prosím.','One beer, please.',1,'The best-known sentence in the country.'],
      ['Vodu, prosím.','A water, please.',1,'You usually pay for water in Czech restaurants.'],
      ['Dám si guláš.','I’ll have the goulash.',0,'K pití means “to drink”. Food comes next.']]],
    ['Už máte vybráno?','Have you chosen?',[
      ['Zaplatím, prosím.','I’d like to pay, please.',0,'You haven’t eaten yet!'],
      ['Ještě ne, moment.','Not yet, one moment.',1,'Gets you a few more minutes with the menu.'],
      ['Ano, dám si guláš.','Yes, I’ll have the goulash.',1,'The same dám si you use in a café.']]],
    ['Chutnalo vám to?','Did you enjoy it?',[
      ['Dobrou chuť!','Enjoy your meal!',0,'That’s for before the meal.'],
      ['Ano, bylo to výborné.','Yes, it was excellent.',1,'Waiters often ask, so this is worth knowing.'],
      ['Ne, hotově.','No, in cash.',0,'He’s asking about the food. Paying comes next.']]],
    ['Ještě něco?','Anything else?',[
      ['Ne, zaplatím, prosím.','No, I’d like to pay, please.',1,'Zaplatím, prosím is how you ask for the bill.'],
      ['Ano, jednu kávu, prosím.','Yes, one coffee, please.',1,'Jedna káva becomes jednu kávu when you order it.'],
      ['Pro dva.','For two.',0,'That’s for getting a table.']]]]},
  pattern:{ title:'Words come in three families', rows:[
      ['*jeden* čaj','one tea'],['*jedna* káva','one coffee'],['*jedno* pivo','one beer'],['Dám si *jednu* kávu.','I’ll have one coffee.']],
    q:'What decides between jeden, jedna and jedno?',
    opts:['How big the thing is','How the word ends','How polite you are'], a:1,
    why:'Most words ending in a consonant take jeden, most in -a take jedna, and most in -o take jedno. When you order an -a word, jedna becomes jednu, just as káva becomes kávu.',
    checks:[['___ pivo, prosím.','One beer, please.',['Jeden','Jednu','Jedno'],2],['Dám si ___ koláč.','I’ll have one pastry.',['jeden','jednu','jedno'],0],['___ kávu, prosím.','One coffee, please.',['Jeden','Jednu','Jedno'],1]]},
  write:{ gaps:[[1, 'stůl'], [5, 'vodu'], [7, 'zaplatím']], hear:'Jedno pivo, prosím.', build:'Máte volný stůl?' },
  casual:[
    ["Je toto místo volné?", "Je tady volno?", "Is this seat free?", "For a chair or a shared table, which is common in busy pubs. For a table of your own, keep Máte volný stůl?", 0],
    ["Bylo to výborné.", "Bylo to super.", "It was great.", "Super means just what you think.", 2],
    ["Ještě jedno pivo, prosím.", "Ještě jedno, prosím.", "Another one, please.", "Everyone knows what you mean.", 0]],
  say:[['Máte volný stůl?','Do you have a free table?'],['Jedno pivo, prosím.','One beer, please.'],['Bylo to výborné.','It was excellent.'],['Zaplatím, prosím.','I’d like to pay, please.']]},

{ id:'u8', cs:'Jak se máte?', en:'Small talk', place:'Chat with a neighbour', pic:'chat',
  story:[
    ['','V~on pátek~Friday Ema~Ema potká~meets paní~Mrs Novákovou.~Nováková','On Friday Ema meets Mrs Nováková.'],
    ['Paní Nováková','Dobrý~good den,~day Emo!~Ema Jak~how se~yourself máte?~do_you_have','Hello, Ema! How are you?'],
    ['Ema','Děkuji,~thank_you dobře.~well A~and vy?~you','Well, thank you. And you?'],
    ['Paní Nováková','Ujde~it’s_passable to.~it Dnes~today je~it_is hezky,~nice že?~right','Not bad. It’s nice today, isn’t it?'],
    ['Ema','Ano,~yes konečně~finally svítí~is_shining slunce.~the_sun','Yes, the sun is shining at last.'],
    ['Paní Nováková','Co~what děláte~are_you_doing o~at víkendu?~the_weekend','What are you doing at the weekend?'],
    ['Ema','Jdu~I’m_going na~to trh.~the_market A~and v~on neděli~Sunday budu~I’ll_be doma.~at_home','I’m going to the market. And on Sunday I’ll be at home.'],
    ['Paní Nováková','Líbí~pleases se~(goes_with_líbí) vám~you Praha?~Prague','Do you like Prague?'],
    ['Ema','Moc~a_lot se~(goes_with_líbí) mi~me líbí!~it_pleases','I like it a lot!']],
  listen:[1,3,4,5,7],
  scene:{ who:'Soused', set:'You share the lift with a chatty neighbour.', turns:[
    ['Dobrý den, jak se máte?','Hello, how are you?',[
      ['Dobře, děkuji. A vy?','Well, thank you. And you?',1,'A vy? keeps the chat going.'],
      ['Ujde to.','Not bad.',1,'Czechs often answer modestly, so this sounds natural.'],
      ['Není zač.','You’re welcome.',0,'That’s the answer to děkuji.']]],
    ['Dnes je hezky, že?','It’s nice today, isn’t it?',[
      ['Ano, moc hezky.','Yes, very nice.',1,'Repeating their word with moc is an easy way to agree.'],
      ['Ano, jednu kávu.','Yes, one coffee.',0,'Hezky means nice. This is about the weather.'],
      ['Ano, konečně svítí slunce.','Yes, the sun is shining at last.',1,'Straight out of Ema’s story.']]],
    ['Odkud jste?','Where are you from?',[
      ['Jsem z Kanady.','I’m from Canada.',1,'Swap in your own: z Anglie, z Irska, z Austrálie.'],
      ['Jsem z Ameriky.','I’m from America.',1,'Swap in your own: z Anglie, z Irska, z Austrálie.'],
      ['Jedu do centra.','I’m going to the centre.',0,'Odkud is where from. Kam is where to.']]],
    ['Jak dlouho tady budete?','How long will you be here?',[
      ['Týden.','A week.',1,'One word is a full answer.'],
      ['Pět korun.','Five crowns.',0,'Jak dlouho is how long. Kolik is how much.'],
      ['Dva týdny.','Two weeks.',1,'Týden is a week, dva týdny is two.']]],
    ['Líbí se vám Praha?','Do you like Prague?',[
      ['Ano, moc se mi líbí!','Yes, I like it a lot!',1,'You will be asked this often, and this answer always pleases.'],
      ['Ano, je krásná.','Yes, it’s beautiful.',1,'Krásná is what Ema thought from the tram.'],
      ['Ne, nemám.','No, I don’t have any.',0,'That answers máte…?']]],
    ['Tady vystupuji. Mějte se hezky!','This is my floor. Take care!',[
      ['Dobrou chuť!','Enjoy your meal!',0,'He’s leaving, not eating.'],
      ['Vy také, na shledanou!','You too, goodbye!',1,'A warm way to finish.'],
      ['Hezký den!','Have a nice day!',1,'Works at the end of nearly any chat.']]]]},
  pattern:{ title:'Czech says “it pleases me”', rows:[
      ['Praha se *mi* líbí.','I like Prague.'],['Líbí se *vám* Praha?','Do you like Prague?'],['Káva *mi* chutná.','I like the coffee.'],['Chutnalo *vám* to?','Did you enjoy it? (the food)']],
    q:'What do mi and vám tell you?',
    opts:['Who likes it','Where it is','How much they like it'], a:0,
    why:'Prague does the pleasing. Mi means to me, vám means to you. Use líbí se for things you see or experience, and chutná for food and drink.',
    checks:[['Praha se ___ líbí.','I like Prague.',['mi','vám','já'],0],['Líbí se ___ Praha?','Do you like Prague? (to a stranger)',['mi','vám','vy'],1],['Káva mi ___.','I like the coffee.',['má','chutná','jede'],1]]},
  write:{ gaps:[[1, 'jak'], [4, 'slunce'], [8, 'líbí']], hear:'Moc se mi líbí!', build:'Dnes je hezky, že?' },
  casual:[
    ["Jak se máte?", "Jak se máš?", "How are you?", "To a friend.", 1],
    ["Dobře, děkuji. A vy?", "Dobře, díky. A ty?", "Good, thanks. And you?", "Ty is the friendly “you”, vy the polite one.", 1],
    ["Mějte se hezky!", "Měj se!", "Take care!", "A warm goodbye to a friend.", 1],
    ["", "Můžeme si tykat?", "Shall we use ty?", "How people switch to the friendly form. Let someone older offer first. To accept, just say ano.", 0]],
  say:[['Jak se máte?','How are you?'],['Dobře, děkuji. A vy?','Well, thank you. And you?'],['Dnes je hezky, že?','It’s nice today, isn’t it?'],['Moc se mi líbí!','I like it a lot!']]},

{ id:'u5', cs:'V bytě je zima', en:'The flat is cold', place:'Get something fixed', pic:'heat',
  story:[
    ['','Je~it_is zima~winter a~and Ema~Ema je~is doma.~at_home','It’s winter and Ema is at home.'],
    ['','V~in bytě~the_flat je~it_is taky~also zima!~cold','It’s cold in the flat too!'],
    ['','Topení~the_heating nefunguje.~doesn’t_work','The heating isn’t working.'],
    ['','Ema~Ema volá~calls panu~Mr Dvořákovi.~Dvořák Pan~Mr Dvořák~Dvořák je~is správce~caretaker domu.~of_the_building','Ema calls Mr Dvořák. He is the caretaker of the building.'],
    ['Ema','Dobrý~good den,~day tady~here Ema.~Ema Nefunguje~doesn’t_work mi~for_me topení.~heating','Hello, this is Ema. My heating isn’t working.'],
    ['Pan Dvořák','Aha.~I_see A~and teplá~warm voda~water funguje?~works','I see. And is the hot water working?'],
    ['Ema','Ano,~yes voda~water funguje.~works','Yes, the water is working.'],
    ['Pan Dvořák','Dobře.~okay Přijdu~I’ll_come dnes~today večer.~in_the_evening','Okay. I’ll come this evening.'],
    ['','V~at osm~eight hodin~o’clock je~it_is v~in bytě~the_flat zase~again teplo.~warm','At eight o’clock the flat is warm again.']],
  listen:[1,2,5,7,8],
  scene:{ who:'Pan Dvořák', set:'You phone the caretaker, and he picks up.', turns:[
    ['Dvořák, prosím.','Hello, Dvořák speaking.',[
      ['Těší mě, jsem Dvořák.','Nice to meet you, I’m Dvořák.',0,'He is Dvořák! Czechs often answer the phone with their surname.'],
      ['Dobrý den, mám problém.','Hello, I have a problem.',1,'A clear way to start any call like this.'],
      ['Dobrou noc!','Good night!',0,'That would end the call before it began.']]],
    ['Co se stalo?','What happened?',[
      ['Nefunguje topení.','The heating isn’t working.',1,'Nefunguje works for a lift, a phone, anything broken.'],
      ['Nic, děkuji.','Nothing, thanks.',0,'Then you will stay cold.'],
      ['Neteče teplá voda.','There’s no hot water.',1,'Literally “warm water isn’t flowing”.']]],
    ['Kdy budete doma?','When will you be at home?',[
      ['V Praze.','In Prague.',0,'He asked kdy (when), not kde (where). They are easy to mix up.'],
      ['Dnes večer.','This evening.',1,'Dnes is today, večer is evening.'],
      ['Zítra ráno.','Tomorrow morning.',1,'Zítra is tomorrow, ráno is morning.']]],
    ['Dobře, přijdu v šest.','Okay, I’ll come at six.',[
      ['Výborně, děkuji.','Great, thank you.',1,'Výborně is a warm “excellent”.'],
      ['Děkuji moc!','Thanks a lot!',1,'Moc means a lot.'],
      ['Jsem z Kanady.','I’m from Canada.',0,'He just needs a yes to the time.']]]]},
  pattern:{ title:'Add ne- to say not', rows:[
      ['Voda funguje.','The water works.'],['Topení *ne*funguje.','The heating doesn’t work.'],['Mám čas.','I have time.'],['*Ne*mám čas.','I don’t have time.']],
    q:'How does Czech say “not”?',
    opts:['With a separate word after the verb','With ne- stuck on the front of the verb','By changing the ending'], a:1,
    why:'Put ne- on the front, with no space. It works for nearly every verb: rozumím, nerozumím. One exception to remember: je (is) becomes není (isn’t).',
    checks:[['___ česky.','I don’t speak Czech.',['Mluvím','Nemluvím'],1],['Výtah ___.','The lift isn’t working.',['funguje','nefunguje'],1],['Ema ___ doma.','Ema isn’t at home.',['neje','není'],1]]},
  write:{ gaps:[[2, 'nefunguje'], [5, 'voda'], [7, 'večer']], hear:'Zítra ráno.', build:'Dobrý den, mám problém.' },
  casual:[
    ["Výborně, děkuji.", "Super, díky.", "Great, thanks.", "Works for any good news.", 2],
    ["Nefunguje topení.", "Topení netopí.", "The heating isn’t working.", "Literally “the heating isn’t heating”.", 0],
    ["Dobře.", "Jasně.", "Sure.", "You will hear this one all day long.", 2]],
  say:[['Dobrý den, mám problém.','Hello, I have a problem.'],['Nefunguje topení.','The heating isn’t working.'],['Nerozumím.','I don’t understand.'],['Zítra ráno.','Tomorrow morning.']]},

{ id:'u6', cs:'U lékařky', en:'At the doctor’s', place:'Say what hurts', pic:'doctor',
  story:[
    ['','Dnes~today Ema~Ema nejde~isn’t_going do~to práce.~work','Today Ema isn’t going to work.'],
    ['','Bolí~hurts ji~her hlava~head a~and má~she_has rýmu.~a_runny_nose','Her head hurts and she has a runny nose.'],
    ['Sestra','Dobrý~good den,~day jste~are_you objednaná?~booked_in','Hello, do you have an appointment?'],
    ['Ema','Ano,~yes na~for deset~ten hodin.~o’clock','Yes, for ten o’clock.'],
    ['Lékařka','Co~what vás~you trápí?~troubles','What’s the matter?'],
    ['Ema','Bolí~hurts mě~me hlava.~head A~and taky~also mě~me bolí~it_hurts v~in krku.~the_throat','My head hurts. And I have a sore throat too.'],
    ['Lékařka','Máte~do_you_have horečku?~a_fever','Do you have a fever?'],
    ['Ema','Ne,~no nemám.~I_don’t_have','No, I don’t.'],
    ['Lékařka','Musíte~you_must odpočívat~rest a~and hodně~a_lot pít.~drink','You must rest and drink a lot.'],
    ['','Doma~at_home Ema~Ema pije~drinks čaj~tea a~and paní~Mrs Nováková~Nováková nese~brings polévku.~soup','At home Ema drinks tea, and Mrs Nováková brings soup.']],
  listen:[1,2,5,8,9],
  scene:{ who:'Lékařka', set:'You have come to the surgery.', turns:[
    ['Dobrý den, máte termín?','Hello, do you have an appointment?',[
      ['Ano, na devět hodin.','Yes, for nine o’clock.',1,'Like a restaurant booking: na. You may also be asked jste objednaný? (to a man) or jste objednaná? (to a woman).'],
      ['Ano, kartou.','Yes, by card.',0,'Termín is an appointment, nothing to do with paying.'],
      ['Ne, ale je mi špatně.','No, but I feel ill.',1,'Je mi špatně often means you feel sick to your stomach.']]],
    ['Co vás trápí?','What’s the matter?',[
      ['Bolí mě břicho.','My stomach hurts.',1,'Bolí mě plus the body part.'],
      ['Bolí mě tramvaj.','My tram hurts.',0,'Good grammar, strange illness. Try a body part.'],
      ['Bolí mě v krku.','I have a sore throat.',1,'Literally “it hurts me in the throat”.']]],
    ['Jak dlouho?','For how long?',[
      ['Dva kilometry.','Two kilometres.',0,'Dlouho is about time, not distance.'],
      ['Dva dny.','Two days.',1,'Dva dny: two days. From five it’s pět dní.'],
      ['Od včerejška.','Since yesterday.',1,'Od means since or from. In conversation you may also hear od včera.']]],
    ['Tady je recept. Lékárna je vedle.','Here is a prescription. The pharmacy is next door.',[
      ['Dobrou chuť!','Enjoy your meal!',0,'Recept can also be a recipe, but not today.'],
      ['Děkuji, na shledanou.','Thank you, goodbye.',1,'Lékárna, the pharmacy, usually has a green cross.'],
      ['Co si dáte?','What will you have?',0,'That’s the barista’s line.']]]]},
  pattern:{ title:'Czech says “hurts me the head”', rows:[
      ['Bolí *mě* hlava.','My head hurts.'],['Bolí *mě* noha.','My leg hurts.'],['Bolí *vás* břicho?','Does your stomach hurt?'],['Těší *mě*.','Nice to meet you. (It pleases me.)']],
    q:'What is the job of mě here?',
    opts:['It means “my”','It shows who feels it','It means “very”'], a:1,
    why:'The head does the hurting, and you are the one it happens to: mě, me. You have used this since your first lesson, in Těší mě. Swap mě for vás to ask someone else.',
    checks:[['Bolí ___ hlava.','My head hurts.',['mě','vás','já'],0],['Bolí ___ noha?','Does your leg hurt? (to a stranger)',['mě','vás','jste'],1],['Bolí mě ___.','My stomach hurts.',['břicho','termín','recept'],0]]},
  write:{ gaps:[[5, 'hlava'], [8, 'pít'], [9, 'čaj']], hear:'Bolí mě hlava.', build:'Bolí mě v krku.' },
  casual:[
    ["Od včerejška.", "Od včera.", "Since yesterday.", "Common in conversation.", 0],
    ["Co vás trápí?", "Co ti je?", "What’s wrong?", "A friend asking, not a doctor.", 1],
    ["Brzy se uzdravte!", "Brzy se uzdrav!", "Get well soon!", "To a friend.", 1]],
  say:[['Bolí mě hlava.','My head hurts.'],['Bolí mě v krku.','I have a sore throat.'],['Máte volný termín?','Do you have a free appointment?'],['Od včerejška.','Since yesterday.']]}
];
// Split a story line into [word, meaning] pairs
const words = s => s.split(' ').map(t => { const [w,g] = t.split('~'); return [w, (g||'').replace(/_/g,' ')]; });
const plain = s => words(s).map(w => w[0]).join(' ');
const bare = w => w.toLowerCase().replace(/[^\p{L}\d ]/gu,'').trim();
if (typeof module !== 'undefined') module.exports = { LESSONS, words, plain, bare };
