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

{ id:'u16', cs:'Nerozumím', en:'When your Czech runs out', place:'Say you’re still learning', pic:'post',
  story:[
    ['','Ema~Ema je~is na~at poště.~the_post_office','Ema is at the post office.'],
    ['Úřednice','Dobrý~good den!~day Co~what potřebujete?~do_you_need','Hello! What do you need?'],
    ['Ema','Promiňte,~excuse_me moje~my čeština~Czech není~isn’t moc~very dobrá.~good','Sorry, my Czech isn’t very good.'],
    ['Úřednice','To~that nevadí.~doesn’t_matter Mluvíte~do_you_speak anglicky?~English','That’s all right. Do you speak English?'],
    ['Ema','Ano,~yes mluvím~I_speak anglicky.~English Ale~but učím~I_teach se~myself česky.~Czech','Yes, I speak English. But I’m learning Czech.'],
    ['Úřednice','Výborně!~great Chcete~do_you_want poslat~to_send dopis,~a_letter nebo~or balík?~a_parcel','Great! Do you want to send a letter or a parcel?'],
    ['Ema','Nerozumím.~I_don’t_understand Můžete~can_you mluvit~speak pomaleji,~more_slowly prosím?~please','I don’t understand. Can you speak more slowly, please?'],
    ['Úřednice','Dopis,~a_letter nebo~or balík?~a_parcel','A letter or a parcel?'],
    ['Ema','Balík!~a_parcel Už~now rozumím.~I_understand Děkuji.~thank_you','A parcel! Now I understand. Thank you.']],
  listen:[2,3,4,6,8],
  scene:{ who:'Muž na zastávce', set:'A man at the tram stop starts talking to you, and he talks fast.', turns:[
    ['Dobrý den, nevíte, kolik je hodin?','Hello, do you know what time it is?',[
      ['Promiňte, nerozumím.','Sorry, I don’t understand.',1,'Nobody minds. It’s much better than nodding.'],
      ['Můžete mluvit pomaleji, prosím?','Can you speak more slowly, please?',1,'This keeps the conversation in Czech.'],
      ['Těší mě.','Nice to meet you.',0,'He hasn’t told you his name. He asked you something.']]],
    ['Aha! Mluvíte česky?','Oh! Do you speak Czech?',[
      ['Mluvím jen trochu česky.','I only speak a little Czech.',1,'You know this one from your first stop.'],
      ['Trochu, ale moje čeština není moc dobrá.','A little, but my Czech isn’t very good.',1,'Moc dobrá is “very good”. Není moc dobrá is “not very good”.'],
      ['Na shledanou!','Goodbye!',0,'Tempting, but you can do this.']]],
    ['A mluvíte anglicky?','And do you speak English?',[
      ['Ano, mluvím anglicky.','Yes, I speak English.',1,'He asked mluvíte, you answer mluvím.'],
      ['Ano, ale učím se česky.','Yes, but I’m learning Czech.',1,'A friendly way to say you’d like to keep trying.'],
      ['Ano, bydlím tady.','Yes, I live here.',0,'That answers Bydlíte tady?']]],
    ['Mluvíte moc dobře!','You speak very well!',[
      ['Děkuji, to je milé.','Thank you, that’s kind.',1,'Milé means kind or sweet.'],
      ['Děkuji, ale dělám chyby.','Thank you, but I make mistakes.',1,'Everyone does. Chyba is a mistake.'],
      ['Nevím.','I don’t know.',0,'Useful, but he didn’t ask a question.']]],
    ['Už jede tramvaj. Na shledanou!','The tram is coming. Goodbye!',[
      ['Na shledanou!','Goodbye!',1,'The same goodbye you used with Mrs Nováková.'],
      ['Děkuji za trpělivost!','Thank you for your patience!',1,'A lovely thing to say to anyone who waited for your Czech.'],
      ['Dobrý den!','Hello!',0,'That one is for arriving.']]]]},
  pattern:{ title:'Česky or čeština?', rows:[
      ['Mluvím *česky*.','I speak Czech.'],['*Čeština* je těžká.','Czech is hard.'],['Mluvíte *anglicky*?','Do you speak English?'],['Moje *angličtina* je dobrá.','My English is good.']],
    q:'When do you use the short form, česky or anglicky?',
    opts:['With verbs like speak and learn','When talking about the language itself','Only in questions'], a:0,
    why:'Česky means something like “in the Czech way”, so it goes with what you do: speak, learn, write. Čeština is the language as a thing, the one that can be hard, beautiful or not very good.',
    checks:[['Učím se ___.','I’m learning Czech.',['česky','čeština'],0],['Moje ___ není moc dobrá.','My Czech isn’t very good.',['česky','čeština'],1],['Mluvím ___.','I speak English.',['anglicky','angličtina'],0]]},
  write:{ gaps:[[2,'čeština'],[4,'anglicky'],[6,'pomaleji']], hear:'Mluvíte anglicky?', build:'Moje čeština není moc dobrá.' },
  casual:[
    ["Můžete to zopakovat, prosím?", "Prosím?", "Pardon?", "Say it with a rising voice when you missed something.", 0],
    ["Můžete to zopakovat, prosím?", "Ještě jednou, prosím.", "One more time, please.", "Short, and easy to remember.", 0],
    ["Mluvíte anglicky?", "Mluvíš anglicky?", "Do you speak English?", "To a friend.", 1]],
  say:[['Moje čeština není moc dobrá.','My Czech isn’t very good.'],['Mluvíte anglicky?','Do you speak English?'],['Můžete mluvit pomaleji, prosím?','Can you speak more slowly, please?'],['Jak se to řekne česky?','How do you say that in Czech?']]},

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

{ id:'u10', cs:'Kudy na náměstí?', en:'Finding the way', place:'Ask for and give directions', pic:'way',
  story:[
    ['','Ema~Ema hledá~is_looking_for náměstí.~the_square','Ema is looking for the square.'],
    ['Ema','Promiňte,~excuse_me jak~how se~myself dostanu~do_I_get na~to náměstí?~the_square','Excuse me, how do I get to the square?'],
    ['Paní','Jděte~go rovně~straight a~and pak~then doleva.~left','Go straight and then left.'],
    ['Ema','Je~is to~it daleko?~far','Is it far?'],
    ['Paní','Ne,~no jen~only pět~five minut~minutes pěšky.~on_foot','No, just five minutes on foot.'],
    ['','Na~on náměstí~the_square se~(goes_with_ptá) jeden~one turista~tourist ptá~asks Emy.~Ema','On the square, a tourist asks Ema.'],
    ['Turista','Prosím~please vás,~you kde~where je~is metro?~the_metro','Excuse me, where is the metro?'],
    ['Ema','Tady~here doprava~right a~and potom~then rovně.~straight','Right here, and then straight.'],
    ['Ema','Je~is to~it hned~right vedle~next_to pošty.~the_post_office','It’s right next to the post office.'],
    ['','Ema~Ema už~now zná~knows cestu!~the_way','Ema knows the way now!']],
  listen:[1,2,4,6,8],
  scene:{ who:'Turista', set:'A visitor stops you in the street. This time, you know the way.', turns:[
    ['Promiňte, mluvíte česky?','Excuse me, do you speak Czech?',[
      ['Mluvím jen trochu česky.','I only speak a little Czech.',1,'Still true, and still useful. Then help them anyway.'],
      ['Jen trochu, ale zkusím to.','Only a little, but I’ll try.',1,'Zkusím to, “I’ll try it”, is good for anything new.'],
      ['Dobrou chuť!','Enjoy your meal!',0,'Nobody is eating yet.']]],
    ['Jak se dostanu na nádraží?','How do I get to the station?',[
      ['Jeďte tramvají číslo pět.','Take tram number five.',1,'Jeďte is “go” by vehicle. Jděte is “go” on foot.'],
      ['Jděte rovně a pak doprava.','Go straight and then right.',1,'The two most useful directions in one sentence.'],
      ['Je pět hodin.','It’s five o’clock.',0,'That’s the time, and they asked the way.']]],
    ['Je to daleko?','Is it far?',[
      ['Ano, dost drahé.','Yes, quite expensive.',0,'Daleko is far. Drahé is expensive.'],
      ['Ne, deset minut pěšky.','No, ten minutes on foot.',1,'Pěšky means “on foot”.'],
      ['Ano, dost daleko.','Yes, quite far.',1,'Dost means “quite” here.']]],
    ['Je to vlevo, nebo vpravo?','Is it on the left or on the right?',[
      ['Vlevo, vedle banky.','On the left, next to the bank.',1,'Vedle is “next to”.'],
      ['Vpravo, naproti poště.','On the right, opposite the post office.',1,'Naproti is “opposite”.'],
      ['Dnes večer.','This evening.',0,'They asked where, not when.']]],
    ['Moc děkuji!','Thank you very much!',[
      ['Není zač.','You’re welcome.',1,'The standard answer to děkuji.'],
      ['Šťastnou cestu!','Have a good trip!',1,'A kind thing to say to any traveller.'],
      ['Účet, prosím.','The bill, please.',0,'Directions are free.']]]]},
  pattern:{ title:'Where it is, and which way to go', rows:[
      ['Banka je *vlevo*.','The bank is on the left.'],['Jděte *doleva*.','Go left.'],['Metro je *vpravo*.','The metro is on the right.'],['Jděte *doprava*.','Go right.']],
    q:'When do you say doleva instead of vlevo?',
    opts:['When something is on the left','When someone moves to the left','They mean the same'], a:1,
    why:'Vlevo and vpravo say where something is. Doleva and doprava say which way to go. They start with do, the same “to” you know from do centra.',
    checks:[['Zastávka je ___.','The stop is on the right.',['vpravo','doprava'],0],['Jděte ___.','Go left.',['vlevo','doleva'],1],['Pošta je ___.','The post office is on the left.',['vlevo','doleva'],0]]},
  write:{ gaps:[[2,'rovně'],[4,'pěšky'],[8,'vedle']], hear:'Jděte rovně a pak doleva.', build:'Je to daleko?' },
  casual:[
    ["Jak se dostanu na náměstí?", "Kudy na náměstí?", "Which way to the square?", "Short and normal. Start with promiňte.", 0],
    ["Promiňte.", "Promiň.", "Sorry.", "To a friend.", 1],
    ["Není to daleko.", "Je to kousek.", "It’s not far.", "Kousek means “a little piece”.", 0]],
  say:[['Jak se dostanu na náměstí?','How do I get to the square?'],['Jděte rovně a pak doleva.','Go straight and then left.'],['Je to daleko?','Is it far?'],['Můžete mi to ukázat na mapě?','Can you show me on the map?']]},

{ id:'u9', cs:'V baru', en:'At the bar', place:'Order a round', pic:'bar',
  story:[
    ['','Večer~in_the_evening jde~goes Ema~Ema s~with Tomášem~Tomáš do~to baru.~a_bar','In the evening Ema goes to a bar with Tomáš.'],
    ['Tomáš','Co~what si~for_yourself dáš?~will_you_have','What will you have?'],
    ['Ema','Dám~I’ll_have si~for_myself bílé~white víno.~wine A~and ty?~you','I’ll have white wine. And you?'],
    ['Tomáš','Já~I si~for_myself dám~will_have pivo.~beer','I’ll have a beer.'],
    ['Tomáš','Dobrý~good večer,~evening jedno~one malé~small pivo~beer a~and jedno~one bílé~white víno,~wine prosím.~please','Good evening, one small beer and one white wine, please.'],
    ['Barman','Zaplatíte~will_you_pay hned,~right_away nebo~or až~only potom?~later','Will you pay now or later?'],
    ['Tomáš','Až~only potom,~later děkuju.~thank_you','Later, thank you.'],
    ['Tomáš','Tak~so na~to zdraví!~health','Well, cheers!'],
    ['Ema','Na~to zdraví!~health Je~it_is tady~here hezky.~nice','Cheers! It’s nice here.']],
  listen:[1,2,4,5,8],
  scene:{ who:'Barman', set:'It’s your turn at the bar.', turns:[
    ['Dobrý večer, co to bude?','Good evening, what will it be?',[
      ['Dvě piva, prosím.','Two beers, please.',1,'Jedno pivo, dvě piva, pět piv. It changes at five, just like crowns.'],
      ['Jedno malé pivo, prosím.','One small beer, please.',1,'A small beer is usually 0.3 litres, a large one half a litre.'],
      ['Dobré ráno!','Good morning!',0,'Rather late, or very early.']]],
    ['Světlé, nebo tmavé?','Light or dark?',[
      ['S mlékem, prosím.','With milk, please.',0,'Please don’t. They’re asking about the beer.'],
      ['Světlé, prosím.','Light, please.',1,'Světlé is pale lager, the usual choice.'],
      ['Tmavé, prosím.','Dark, please.',1,'Dark beer is often a little sweeter.']]],
    ['A něco k jídlu?','And something to eat?',[
      ['Ne, to je všechno.','No, that’s everything.',1,'The same line works in a shop.'],
      ['Ano, jednou hranolky, prosím.','Yes, one portion of chips, please.',1,'Jednou means “once”. It’s how you order one portion.'],
      ['Ano, na sedm hodin.','Yes, for seven o’clock.',0,'That’s for a booking.']]],
    ['Zaplatíte hned, nebo až potom?','Will you pay now or later?',[
      ['Hned, kartou.','Now, by card.',1,'Hned means “right away”.'],
      ['Až potom, děkuji.','Later, thank you.',1,'They’ll keep count for you.'],
      ['Vedle banky.','Next to the bank.',0,'They asked when, not where.']]]]},
  pattern:{ title:'Describing words match their noun', rows:[
      ['velk*ý* čaj','a large tea'],['velk*á* káva','a large coffee'],['velk*é* pivo','a large beer']],
    q:'Why does the ending of velký change?',
    opts:['It matches the noun’s family','It depends on the price','It makes it more polite'], a:0,
    why:'Remember the three families: jeden, jedna, jedno? Describing words follow them too: -ý with čaj, -á with káva, -é with pivo.',
    checks:[['Jedno ___ pivo, prosím.','One small beer, please.',['malý','malá','malé'],2],['Káva je ___.','The coffee is good.',['dobrý','dobrá','dobré'],1],['Čaj je ___.','The tea is good.',['dobrý','dobrá','dobré'],0]]},
  write:{ gaps:[[2,'víno'],[5,'hned'],[7,'zdraví']], hear:'Na zdraví!', build:'Dvě piva, prosím.' },
  casual:[
    ["Co si dáte?", "Co si dáš?", "What will you have?", "To a friend.", 1],
    ["Kde jsou toalety?", "Kde je záchod?", "Where’s the toilet?", "Záchod is the everyday word, and it isn’t rude.", 0],
    ["Půjdeme na pivo?", "Jdeme na pivo?", "Shall we go for a beer?", "The classic Czech invitation.", 1]],
  say:[['Dvě piva, prosím.','Two beers, please.'],['Na zdraví!','Cheers!'],['Kde jsou toalety?','Where are the toilets?'],['Až potom, děkuji.','Later, thank you.']]},

{ id:'u13', cs:'Jak se jmenujete?', en:'All about you', place:'Answer basic questions', pic:'party',
  story:[
    ['','Tomáš~Tomáš má~has narozeniny.~a_birthday Ema~Ema je~is na~at oslavě.~the_party','It’s Tomáš’s birthday. Ema is at the party.'],
    ['Klára','Ahoj!~hi Jak~how se~yourself jmenuješ?~are_you_called','Hi! What’s your name?'],
    ['Ema','Jmenuju~I’m_called se~myself Ema.~Ema A~and ty?~you','My name is Ema. And you?'],
    ['Klára','Já~I jsem~am Klára.~Klára Odkud~from_where jsi?~are_you','I’m Klára. Where are you from?'],
    ['Ema','Jsem~I_am z~from Kanady,~Canada ale~but teď~now bydlím~I_live v~in Praze.~Prague','I’m from Canada, but now I live in Prague.'],
    ['Klára','A~and co~what děláš?~do_you_do','And what do you do?'],
    ['Ema','Pracuju~I_work v~in kanceláři~an_office a~and učím~I_teach se~myself česky.~Czech','I work in an office, and I’m learning Czech.'],
    ['Klára','Jak~how dlouho~long se~yourself učíš~do_you_teach česky?~Czech','How long have you been learning Czech?'],
    ['Ema','Tři~three měsíce.~months Čeština~Czech je~is těžká,~hard ale~but krásná.~beautiful','Three months. Czech is hard, but beautiful.']],
  listen:[1,3,4,6,8],
  scene:{ who:'Paní ve vlaku', set:'The woman next to you on the train is curious.', turns:[
    ['Dobrý den, jak se jmenujete?','Hello, what’s your name?',[
      ['Jmenuji se Alex. A vy?','My name is Alex. And you?',1,'Swap in your own name when you say it.'],
      ['Jsem Alex, těší mě.','I’m Alex, nice to meet you.',1,'Jsem plus your name is just as good.'],
      ['Dobrou chuť!','Enjoy your meal!',0,'Not unless she’s sharing her sandwich.']]],
    ['Jste tady na dovolené?','Are you here on holiday?',[
      ['Ano, na dva týdny.','Yes, for two weeks.',1,'Na plus a length of time is “for”.'],
      ['Ne, jsem tady kvůli práci.','No, I’m here for work.',1,'Kvůli means “because of”.'],
      ['Ne, vlevo.','No, on the left.',0,'That’s for giving directions.']]],
    ['A co děláte?','And what do you do?',[
      ['Je mi špatně.','I feel ill.',0,'Keep that one for the doctor.'],
      ['Pracuji v obchodě.','I work in a shop.',1,'Swap in your own: v kanceláři, ve škole, v restauraci.'],
      ['Učím angličtinu.','I teach English.',1,'Učím is “I teach”. Učím se is “I learn”.']]],
    ['Máte sourozence?','Do you have brothers or sisters?',[
      ['Ano, mám bratra a sestru.','Yes, I have a brother and a sister.',1,'Bratr and sestra, with the endings for things you have.'],
      ['Ne, nemám.','No, I don’t.',1,'Máte? Nemám. The short answer you already know.'],
      ['Ano, jedno malé.','Yes, one small one.',0,'That’s how you’d order a beer.']]],
    ['Proč se učíte česky?','Why are you learning Czech?',[
      ['Líbí se mi Praha.','I like Prague.',1,'It always goes down well.'],
      ['Chci mluvit s lidmi.','I want to talk to people.',1,'And look, you’re doing it.'],
      ['V deset hodin.','At ten o’clock.',0,'Proč is why. Kdy is when.']]],
    ['Mluvíte moc dobře!','You speak very well!',[
      ['Děkuji, to je milé.','Thank you, that’s kind.',1,'You used this one at the tram stop.'],
      ['Děkuji, ale moje čeština není moc dobrá.','Thank you, but my Czech isn’t very good.',1,'After this whole conversation, nobody will believe you.'],
      ['Není zač.','You’re welcome.',0,'She paid you a compliment, so thank her.']]]]},
  pattern:{ title:'Six words that open every question', rows:[
      ['*Kdo* je to?','Who is that?'],['*Co* děláte?','What do you do?'],['*Kde* bydlíte?','Where do you live?'],['*Kdy* přijdete?','When will you come?'],['*Proč* se učíte česky?','Why are you learning Czech?'],['*Jak* se jmenujete?','What’s your name?']],
    q:'Where does the question word go?',
    opts:['At the start','At the end','Before the last word'], a:0,
    why:'First, just like in English. There is no extra “do” or “does” to add. For a yes or no question, you only raise your voice: Bydlíte tady?',
    checks:[['___ bydlíte?','Where do you live?',['Kdo','Kde','Kdy'],1],['___ přijdete?','When will you come?',['Kdo','Kde','Kdy'],2],['___ je to?','Who is that?',['Kdo','Kde','Kdy'],0]]},
  write:{ gaps:[[2,'jmenuju'],[4,'bydlím'],[8,'těžká']], hear:'Učím se česky.', build:'Jak se jmenujete?' },
  casual:[
    ["Jak se jmenujete?", "Jak se jmenuješ?", "What’s your name?", "At parties, and with people your own age.", 1],
    ["Jmenuji se Ema.", "Jmenuju se Ema.", "My name is Ema.", "The same change as děkuji and děkuju.", 0],
    ["Co děláte?", "Co děláš?", "What do you do?", "To a friend. It also means “What are you doing?”", 1]],
  say:[['Jak se jmenujete?','What’s your name?'],['Jsem tady na dovolené.','I’m here on holiday.'],['Učím se česky.','I’m learning Czech.'],['Co děláte?','What do you do?']]},

{ id:'u11', cs:'Na nádraží', en:'At the train station', place:'Buy a ticket, catch a train', pic:'train',
  story:[
    ['','V~on sobotu~Saturday jede~goes Ema~Ema vlakem~by_train do~to Brna.~Brno','On Saturday Ema is going to Brno by train.'],
    ['Ema','Dobrý~good den,~day jednu~one jízdenku~ticket do~to Brna,~Brno prosím.~please','Hello, one ticket to Brno, please.'],
    ['Pokladní','Jednosměrnou,~one-way nebo~or zpáteční?~return','One-way or return?'],
    ['Ema','Zpáteční,~return prosím.~please V~at kolik~how_many hodin~hours jede~goes vlak?~the_train','Return, please. What time does the train leave?'],
    ['Pokladní','V~at deset~ten patnáct,~fifteen nástupiště~platform číslo~number tři.~three','At ten fifteen, platform number three.'],
    ['Hlášení','Vlak~the_train do~to Brna~Brno má~has deset~ten minut~minutes zpoždění.~delay','The train to Brno is ten minutes late.'],
    ['Ema','Promiňte,~excuse_me jede~goes tenhle~this vlak~train do~to Brna?~Brno','Excuse me, does this train go to Brno?'],
    ['Průvodčí','Ano,~yes nastupte~get_on si,~yourself prosím.~please','Yes, please get on.'],
    ['','Ema~Ema má~has místo~a_seat u~by okna.~the_window','Ema has a seat by the window.']],
  listen:[1,3,4,5,6],
  scene:{ who:'Pokladní', set:'You’re at the ticket window.', turns:[
    ['Dobrý den, kam pojedete?','Hello, where will you be going?',[
      ['Do Brna, prosím.','To Brno, please.',1,'Short, and exactly what they need.'],
      ['Do Českého Krumlova, prosím.','To Český Krumlov, please.',1,'Town names change after do, so listen out for them.'],
      ['Z Prahy, prosím.','From Prague, please.',0,'That’s where you’re starting. Kam is where to.']]],
    ['Kdy chcete jet?','When do you want to go?',[
      ['Zítra ráno.','Tomorrow morning.',1,'Zítra is tomorrow, ráno is morning.'],
      ['Dnes, co nejdřív.','Today, as soon as possible.',1,'Co nejdřív is “as soon as possible”.'],
      ['Vlevo.','On the left.',0,'Kdy is when. Kde is where.']]],
    ['Jednosměrnou, nebo zpáteční?','One-way or return?',[
      ['Zpáteční, prosím.','Return, please.',1,'There and back.'],
      ['Jen tam.','Just one way.',1,'Literally “only there”.'],
      ['S sebou.','To go.',0,'That’s for coffee.']]],
    ['Musíte přestoupit v Pardubicích.','You have to change in Pardubice.',[
      ['Dobře. A z kterého nástupiště?','Okay. And from which platform?',1,'A good question at any big station.'],
      ['Můžete mluvit pomaleji, prosím?','Can you speak more slowly, please?',1,'You learned this at the post office. Stations are noisy, so use it.'],
      ['Nemám hlad.','I’m not hungry.',0,'Přestoupit is to change trains.']]],
    ['Vlak jede v deset patnáct.','The train leaves at ten fifteen.',[
      ['Děkuji, na shledanou.','Thank you, goodbye.',1,'You’re ready to go.'],
      ['Můžete to napsat, prosím?','Can you write it down, please?',1,'Always worth asking with times and numbers.'],
      ['Pro dva.','For two.',0,'That’s for a table.']]]]},
  pattern:{ title:'By train, by tram, by card', rows:[
      ['Jedu vlak*em*.','I’m going by train.'],['Jedu autobus*em*.','I’m going by bus.'],['Jedu tramvaj*í*.','I’m going by tram.'],['Platím kart*ou*.','I’m paying by card.']],
    q:'What do these endings add?',
    opts:['“To”','“By”','“A lot of”'], a:1,
    why:'There is no separate word for “by” here. The ending does the job: -em for words like vlak and autobus, -ou for words in -a like karta, and -í for tramvaj.',
    checks:[['Jedu ___.','I’m going by bus.',['autobus','autobusem'],1],['Platím ___.','I’m paying by card.',['karta','kartou'],1],['___ jede do Brna.','The train is going to Brno.',['Vlak','Vlakem'],0]]},
  write:{ gaps:[[1,'jízdenku'],[4,'nástupiště'],[5,'zpoždění']], hear:'Zpáteční, prosím.', build:'V kolik hodin jede vlak?' },
  casual:[
    ["V kolik hodin jede vlak?", "V kolik to jede?", "What time does it go?", "For a train, a bus or a tram.", 0],
    ["Jednu jízdenku do Brna, prosím.", "Jednou do Brna, prosím.", "One to Brno, please.", "The quick way to buy a ticket. Jednou means “once”.", 0],
    ["Vlak má zpoždění.", "Má to zpoždění.", "It’s late.", "Fine for anything on wheels.", 0]],
  say:[['Jednu jízdenku do Brna, prosím.','One ticket to Brno, please.'],['Zpáteční, prosím.','Return, please.'],['V kolik hodin jede vlak?','What time does the train leave?'],['Z kterého nástupiště?','From which platform?']]},

{ id:'u12', cs:'V hotelu', en:'At the hotel', place:'Check in and ask for help', pic:'hotel',
  story:[
    ['','Ema~Ema je~is v~in Brně~Brno a~and hledá~is_looking_for hotel.~the_hotel','Ema is in Brno and is looking for the hotel.'],
    ['Ema','Dobrý~good večer,~evening mám~I_have rezervaci~a_reservation na~for jednu~one noc.~night','Good evening, I have a reservation for one night.'],
    ['Recepční','Na~under jaké~what jméno?~name','Under what name?'],
    ['Ema','Ema~Ema Martin.~Martin','Ema Martin.'],
    ['Recepční','Tady~here je~is klíč.~the_key Pokoj~room číslo~number dvanáct,~twelve druhé~second patro.~floor','Here is the key. Room number twelve, second floor.'],
    ['Ema','V~at kolik~how_many hodin~hours je~is snídaně?~breakfast','What time is breakfast?'],
    ['Recepční','Od~from sedmi~seven do~to deseti.~ten','From seven to ten.'],
    ['Ema','A~and jaké~what je~is heslo~the_password na~for wifi?~the_wifi','And what is the wifi password?'],
    ['Recepční','Je~it_is na~on stole~the_table v~in pokoji.~the_room Dobrou~good noc!~night','It’s on the table in the room. Good night!']],
  listen:[1,4,5,6,8],
  scene:{ who:'Recepční', set:'You arrive at the front desk.', turns:[
    ['Dobrý den, máte rezervaci?','Hello, do you have a reservation?',[
      ['Ano, na dvě noci.','Yes, for two nights.',1,'Jedna noc, dvě noci, pět nocí.'],
      ['Ne. Máte volný pokoj?','No. Do you have a free room?',1,'The same volný as in Máte volný stůl?'],
      ['Ano, vlakem.','Yes, by train.',0,'That says how you got here.']]],
    ['Můžu vidět váš pas?','Can I see your passport?',[
      ['Ano, tady je.','Yes, here it is.',1,'Works for a ticket or a card too.'],
      ['Moment, prosím.','One moment, please.',1,'It’s always at the bottom of the bag.'],
      ['Ne, hotově.','No, in cash.',0,'Pas is a passport. They’re not asking for money yet.']]],
    ['Snídaně je od sedmi.','Breakfast is from seven.',[
      ['Výborně, děkuji.','Great, thank you.',1,'A friendly answer to any good news.'],
      ['A do kolika?','And until when?',1,'Do kolika asks for the end time. Good if you sleep late.'],
      ['Na zdraví!','Cheers!',0,'A little early for that.']]],
    ['Potřebujete ještě něco?','Do you need anything else?',[
      ['Ano, jaké je heslo na wifi?','Yes, what’s the wifi password?',1,'Heslo is a password.'],
      ['Ano, nefunguje sprcha.','Yes, the shower isn’t working.',1,'Nefunguje works for anything that’s broken.'],
      ['Ano, jsem.','Yes, I am.',0,'They asked potřebujete, “do you need”.']]],
    ['V kolik hodin odjíždíte?','What time are you leaving?',[
      ['V deset ráno.','At ten in the morning.',1,'Ráno works for “in the morning”.'],
      ['Asi v devět.','Around nine.',1,'Asi means “about” or “maybe”.'],
      ['Do Prahy.','To Prague.',0,'That’s where to. They asked what time.']]]]},
  pattern:{ title:'Můžu…? gets you almost anything', rows:[
      ['*Můžu* platit kartou?','Can I pay by card?'],['*Můžu* si tady sednout?','Can I sit here?'],['*Můžete* mi pomoct?','Can you help me?'],['*Můžete* to napsat?','Can you write it down?']],
    q:'What is the difference between můžu and můžete?',
    opts:['Můžu is polite, můžete isn’t','Můžu is “can I”, můžete is “can you”','There isn’t one'], a:1,
    why:'As always, the ending says who: -u for I, -ete for you. The second verb keeps its basic form, which ends in -t.',
    checks:[['___ platit kartou?','Can I pay by card?',['Můžu','Můžete'],0],['___ mi pomoct?','Can you help me?',['Můžu','Můžete'],1],['Můžu si tady ___?','Can I sit here?',['sednout','sedím'],0]]},
  write:{ gaps:[[1,'noc'],[4,'klíč'],[7,'heslo']], hear:'Můžete mi pomoct?', build:'V kolik hodin je snídaně?' },
  casual:[
    ["Mohu platit kartou?", "Můžu platit kartou?", "Can I pay by card?", "Mohu sounds formal. Můžu is what people say.", 0],
    ["Potřebuji pomoct.", "Potřebuju pomoct.", "I need help.", "Another -uji that becomes -uju when people talk.", 0],
    ["Dobrou noc!", "Dobrou!", "Night!", "For friends and family.", 1]],
  say:[['Mám rezervaci na dvě noci.','I have a reservation for two nights.'],['V kolik hodin je snídaně?','What time is breakfast?'],['Jaké je heslo na wifi?','What’s the wifi password?'],['Můžete mi pomoct?','Can you help me?']]},

{ id:'u14', cs:'Můžu vám pomoct?', en:'Working in a shop', place:'Help a customer', pic:'retail',
  story:[
    ['','Ema~Ema pomáhá~is_helping v~in obchodě~a_shop s~with oblečením.~clothes','Ema is helping out in a clothes shop.'],
    ['Ema','Dobrý~good den,~day můžu~can_I vám~you pomoct?~help','Hello, can I help you?'],
    ['Zákaznice','Ano,~yes hledám~I’m_looking_for modrý~a_blue svetr.~jumper','Yes, I’m looking for a blue jumper.'],
    ['Ema','Jakou~what máte~do_you_have velikost?~size','What size are you?'],
    ['Zákaznice','Střední.~medium Můžu~can_I si~for_myself ho~it zkusit?~try','Medium. Can I try it on?'],
    ['Ema','Samozřejmě.~of_course Kabinka~the_fitting_room je~is vzadu~at_the_back vlevo.~on_the_left','Of course. The fitting room is at the back on the left.'],
    ['Zákaznice','Je~is mi~for_me malý.~small Máte~do_you_have větší?~a_bigger_one','It’s too small for me. Do you have a bigger one?'],
    ['Ema','Bohužel~unfortunately ne,~not ale~but máme~we_have zelený.~a_green_one','I’m afraid not, but we have a green one.'],
    ['Zákaznice','Ten~that_one je~is krásný!~beautiful Vezmu~I’ll_take si~for_myself ho.~it','That one is beautiful! I’ll take it.']],
  listen:[1,2,3,6,7],
  scene:{ who:'Zákazník', set:'You’re behind the counter, and a customer walks in. Now you’re the one helping.', turns:[
    ['Dobrý den.','Hello.',[
      ['Co chceš?','What do you want?',0,'Much too blunt, and it says ty to a stranger.'],
      ['Dobrý den, můžu vám pomoct?','Hello, can I help you?',1,'Friendly and polite, in any shop.'],
      ['Dobrý den, přejete si?','Hello, what would you like?',1,'A traditional shop phrase. Literally “do you wish?”']]],
    ['Máte tohle tričko v černé barvě?','Do you have this T-shirt in black?',[
      ['Ano, jakou máte velikost?','Yes, what size are you?',1,'Velikost is size.'],
      ['Moment, podívám se.','One moment, I’ll have a look.',1,'Buys you time, and sounds helpful.'],
      ['Ano, jednu kávu.','Yes, one coffee.',0,'Černá káva is a thing, but they want a T-shirt.']]],
    ['Kolik to stojí?','How much is it?',[
      ['Tři sta korun.','Three hundred crowns.',1,'Sto, dvě stě, tři sta, pět set.'],
      ['Je ve slevě, stojí dvě stě korun.','It’s reduced, it costs 200 crowns.',1,'Sleva is a discount. You’ll see it in shop windows.'],
      ['Dvě hodiny.','Two hours.',0,'Kolik here is about money, not time.']]],
    ['Můžu ho vrátit?','Can I return it?',[
      ['Ano, s účtenkou.','Yes, with the receipt.',1,'Účtenka is the receipt.'],
      ['Bohužel ne.','I’m afraid not.',1,'Bohužel softens any bad news.'],
      ['Ano, tramvají.','Yes, by tram.',0,'Vrátit is to give something back.']]],
    ['Dobře, vezmu si ho.','Okay, I’ll take it.',[
      ['Zaplatíte kartou, nebo hotově?','Will you pay by card or in cash?',1,'You have heard this from the other side.'],
      ['Chcete tašku?','Do you want a bag?',1,'Now you are the one asking.'],
      ['Jen se dívám.','I’m just looking.',0,'That’s the customer’s line.']]]]},
  pattern:{ title:'Bigger, smaller, better', rows:[
      ['Ten svetr je velk*ý*.','That jumper is big.'],['Tenhle je vět*ší*.','This one is bigger.'],['Ten svetr je mal*ý*.','That jumper is small.'],['Tenhle je men*ší*.','This one is smaller.']],
    q:'What does the ending -ší tell you?',
    opts:['“Very”','“Not”','“More”, like -er in English'], a:2,
    why:'It compares, like -er in bigger. The most common ones change more than their ending, so learn them whole: větší (bigger), menší (smaller), lepší (better), horší (worse).',
    checks:[['Máte ___?','Do you have a bigger one?',['velký','větší'],1],['Tenhle koláč je ___.','This pastry is better.',['dobrý','lepší'],1],['Ten hotel je ___.','That hotel is small.',['malý','menší'],0]]},
  write:{ gaps:[[2,'hledám'],[3,'velikost'],[7,'bohužel']], hear:'Bohužel, to nemáme.', build:'Můžu vám pomoct?' },
  casual:[
    ["Můžu vám pomoct?", "Co to bude?", "What will it be?", "At a counter, like a bakery or a bar.", 2],
    ["Je to ve slevě.", "Je to v akci.", "It’s on offer.", "Look for the word AKCE in supermarkets.", 0],
    ["Počkejte chvíli, prosím.", "Moment, prosím.", "One moment, please.", "Shorter, and still polite.", 0]],
  say:[['Můžu vám pomoct?','Can I help you?'],['Jakou máte velikost?','What size are you?'],['Bohužel, to nemáme.','I’m afraid we don’t have that.'],['Zaplatíte kartou, nebo hotově?','Will you pay by card or in cash?']]},

{ id:'u15', cs:'Zákaznický servis', en:'Customer service', place:'Solve a problem by phone', pic:'service',
  story:[
    ['','Ema~Ema dnes~today pomáhá~is_helping zákazníkům.~customers','Today Ema is helping customers.'],
    ['Ema','Dobrý~good den,~day jak~how vám~you mohu~can_I pomoci?~help','Hello, how can I help you?'],
    ['Zákazník','Dobrý~good den,~day nepřišel~didn’t_come mi~to_me balík.~the_parcel','Hello, my parcel hasn’t arrived.'],
    ['Ema','To~that mě~me mrzí.~makes_sorry Jaké~what je~is číslo~the_number objednávky?~of_the_order','I’m sorry about that. What is the order number?'],
    ['Zákazník','Čtyři,~four sedm,~seven dva,~two devět.~nine','Four, seven, two, nine.'],
    ['Ema','Moment,~moment prosím.~please Podívám~I’ll_look se~(goes_with_podívám) na~at to.~it','One moment, please. I’ll look into it.'],
    ['Ema','Balík~the_parcel je~is na~on cestě.~the_way Přijde~it_will_come zítra.~tomorrow','The parcel is on its way. It will come tomorrow.'],
    ['Zákazník','Výborně,~great děkuji~thank_you za~for pomoc.~the_help','Great, thank you for your help.'],
    ['Ema','Není~it_isn’t zač.~for_what Hezký~nice den!~day','You’re welcome. Have a nice day!']],
  listen:[1,2,3,5,6],
  scene:{ who:'Zákaznice', set:'The phone rings, and you answer for the company. Stay calm and kind.', turns:[
    ['Dobrý den, mám problém.','Hello, I have a problem.',[
      ['Dobrý den, jak vám mohu pomoci?','Hello, how can I help you?',1,'Mohu and pomoci are the more formal můžu and pomoct. Good for this job.'],
      ['Dobrý den, co se stalo?','Hello, what happened?',1,'Simple, and it gets straight to the problem.'],
      ['Já taky.','Me too.',0,'Honest, but not very helpful.']]],
    ['Můj balík je rozbitý.','My parcel is broken.',[
      ['Výborně!','Great!',0,'Rozbitý means broken. She won’t be pleased.'],
      ['To mě mrzí.','I’m sorry about that.',1,'Shows sympathy without taking the blame.'],
      ['Omlouvám se. Pošleme vám nový.','I apologise. We’ll send you a new one.',1,'Omlouvám se is a proper apology.']]],
    ['Kdy přijde ten nový?','When will the new one come?',[
      ['Zítra odpoledne.','Tomorrow afternoon.',1,'Ráno, odpoledne, večer: morning, afternoon, evening.'],
      ['Na poště.','At the post office.',0,'That’s where. She asked kdy, when.'],
      ['Za tři dny.','In three days.',1,'Za plus a time is “in”: za hodinu, za týden.']]],
    ['A co mám udělat s tím starým?','And what should I do with the old one?',[
      ['Můžete to zopakovat, prosím?','Can you repeat that, please?',1,'The most useful sentence on any phone call.'],
      ['Můžete ho vyhodit.','You can throw it away.',1,'Vyhodit is to throw away.'],
      ['Dám si ho.','I’ll have it.',0,'That’s for ordering food.']]],
    ['Dobře, děkuji za pomoc.','Okay, thank you for your help.',[
      ['Není zač. Hezký den!','You’re welcome. Have a nice day!',1,'A perfect ending to a call.'],
      ['Měj se!','Take care!',0,'Too familiar for a customer.'],
      ['Děkuji, na shledanou.','Thank you, goodbye.',1,'On the phone you may also hear na slyšenou, “until we hear each other”.']]]]},
  pattern:{ title:'Budu puts it in the future', rows:[
      ['Zítra *budu* doma.','Tomorrow I’ll be at home.'],['*Bude* to sto korun.','It will be a hundred crowns.'],['*Budeme* čekat.','We will wait.'],['*Budete* platit kartou?','Will you be paying by card?']],
    q:'What do budu, bude, budeme and budete add?',
    opts:['They make it polite','They put it in the future','They make it a question'], a:1,
    why:'Budu is “I will be”, or just “I will” before another verb: budu čekat, I will wait. The endings still say who. Some verbs have a future of their own, like přijdu, I’ll come.',
    checks:[['Zítra ___ doma.','Tomorrow I’ll be at home.',['budu','bude','budete'],0],['___ platit kartou?','Will you be paying by card? (to a customer)',['Budu','Bude','Budete'],2],['___ to sto korun.','It will be a hundred crowns.',['Budu','Bude','Budete'],1]]},
  write:{ gaps:[[2,'balík'],[3,'číslo'],[6,'zítra']], hear:'To mě mrzí.', build:'Jak vám mohu pomoci?' },
  casual:[
    ["Jak vám mohu pomoci?", "Co pro vás můžu udělat?", "What can I do for you?", "Friendly, and still polite.", 0],
    ["Omlouvám se.", "Pardon!", "Sorry!", "For small things, like bumping into someone on the tram.", 0],
    ["To nevadí.", "V pohodě.", "No worries.", "Very common. Pohoda is a feeling of ease.", 1]],
  say:[['Jak vám mohu pomoci?','How can I help you?'],['To mě mrzí.','I’m sorry about that.'],['Můžete to zopakovat, prosím?','Can you repeat that, please?'],['Moment, prosím.','One moment, please.']]},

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
