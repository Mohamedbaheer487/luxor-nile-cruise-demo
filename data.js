/* Luxor Nile Cruise (Marina City, Port Ghalib) - demo content.
   Photos: their Google Maps profile. Videos: free stock clips from Pexels (display only). Reviews: Google. */
const C = {
 key: 'ln',
 name: { ar: 'لوكسور نايل كروز', en: 'Luxor Nile Cruise' }, sub: { ar: 'رحلات النيل · مرسى علم', en: 'Nile journeys · Marsa Alam' },
 title: { ar: 'لوكسور نايل كروز | رحلات النيل والأقصر من مرسى علم', en: 'Luxor Nile Cruise | Nile cruises & Luxor trips from Marsa Alam' },
 phone: '01010508679', phoneShow: '010 1050 8679', wa: '201010508679',
 soc: [['Facebook', 'https://www.facebook.com/luxornilecruise11'], ['Instagram', 'https://www.instagram.com/gaafar962/']],
 rating: '4.6', ratingTxt: { ar: '76 تقييمًا على جوجل', en: '76 Google reviews' },
 stats: [{ v: '4.6', ar: 'تقييم جوجل', en: 'Google rating' }, { v: '76', ar: 'تقييمًا من الضيوف', en: 'guest reviews' }, { v: 'VIP', ar: 'رحلات خاصة', en: 'Private trips' }, { v: 'IT · EN', ar: 'مرشدون بلغتك', en: 'Guides in your language' }],
 marquee: { ar: ['الأقصر', 'أسوان', 'الكرنك', 'وادي الملوك', 'أبو سمبل', 'البالون', 'الفلوكة', 'شهر العسل'], en: ['Luxor', 'Aswan', 'Karnak', 'Valley of the Kings', 'Abu Simbel', 'Hot-air balloon', 'Felucca', 'Honeymoon'] },
 hero: { mode: 'cine', wide: 'sunset-w', v: ['sail', 'sunset', 'karnak'] },
 cats: [{ id: 'cruise', ar: 'الرحلات النيلية', en: 'Nile cruises' }, { id: 'day', ar: 'رحلات اليوم', en: 'Day trips' }, { id: 'vip', ar: 'خاص وVIP', en: 'Private & VIP' }],
 services: [
  { id: 'c4', cat: 'cruise', v: 'sunset', ar: 'كروز الأقصر ← أسوان (4 ليالٍ)', en: 'Luxor → Aswan cruise (4 nights)',
   dAr: 'أشهر رحلة نيلية: من الأقصر إلى أسوان مرورًا بإسنا وإدفو وكوم أمبو، على مركب فاخر مع الوجبات والجولات.', dEn: 'The classic Nile journey: Luxor to Aswan via Esna, Edfu and Kom Ombo, on a fine ship with meals and tours.',
   meta: [{ ar: '5 أيام / 4 ليالٍ', en: '5 days / 4 nights' }, { ar: 'إقامة كاملة', en: 'Full board' }], incAr: ['كابينة على النيل', 'الوجبات كاملة', 'مرشد مصريات', 'استقبال وتوصيل من مرسى علم'], incEn: ['Nile-view cabin', 'Full board', 'Egyptologist guide', 'Transfer from Marsa Alam'] },
  { id: 'c3', cat: 'cruise', v: 'aerial', ar: 'كروز أسوان ← الأقصر (3 ليالٍ)', en: 'Aswan → Luxor cruise (3 nights)',
   dAr: 'نسخة أقصر من الرحلة، تبدأ من أسوان وتنتهي في الأقصر بالكرنك ووادي الملوك.', dEn: 'A shorter version that starts in Aswan and ends in Luxor with Karnak and the Valley of the Kings.',
   meta: [{ ar: '4 أيام / 3 ليالٍ', en: '4 days / 3 nights' }], incAr: ['كابينة على النيل', 'الوجبات كاملة', 'الجولات بمرشد', 'توصيل'], incEn: ['Nile-view cabin', 'Full board', 'Guided tours', 'Transfers'] },
  { id: 'day', cat: 'day', v: 'karnak', ar: 'يوم في الأقصر من مرسى علم', en: 'Luxor day trip from Marsa Alam',
   dAr: 'الكرنك ووادي الملوك ومعبد حتشبسوت في يوم واحد، بسيارة خاصة ومرشد.', dEn: 'Karnak, the Valley of the Kings and Hatshepsut temple in one day, by private car with a guide.',
   meta: [{ ar: 'يوم كامل', en: 'Full day' }, { ar: 'سيارة خاصة', en: 'Private car' }], incAr: ['سيارة خاصة مكيفة', 'مرشد مصريات', 'غداء على النيل', 'التذاكر عند الطلب'], incEn: ['Private air-conditioned car', 'Egyptologist guide', 'Lunch by the Nile', 'Tickets on request'] },
  { id: 'balloon', cat: 'day', v: 'balloon', ar: 'البالون فوق الأقصر', en: 'Hot-air balloon over Luxor',
   dAr: 'شروق الشمس فوق البر الغربي ووادي الملوك من السماء. تجربة لا تُنسى.', dEn: 'Sunrise over the West Bank and the Valley of the Kings from the sky. Unforgettable.',
   meta: [{ ar: 'عند الشروق', en: 'At sunrise' }], incAr: ['توصيل من الفندق أو المركب', 'رحلة 45 دقيقة تقريبًا', 'شهادة الطيران'], incEn: ['Pickup from hotel or ship', 'About 45 minutes in the air', 'Flight certificate'] },
  { id: 'abusimbel', cat: 'day', img: 'media/g0.jpg', ar: 'أبو سمبل', en: 'Abu Simbel',
   dAr: 'معبدا رمسيس الثاني ونفرتاري، إضافة من أسوان تستحق كل دقيقة.', dEn: 'The temples of Ramesses II and Nefertari, an add-on from Aswan worth every minute.',
   meta: [{ ar: 'من أسوان', en: 'From Aswan' }], incAr: ['سيارة أو طيران داخلي', 'مرشد', 'التذاكر'], incEn: ['By road or domestic flight', 'Guide', 'Tickets'] },
  { id: 'honey', cat: 'vip', img: 'media/g6.jpg', ar: 'شهر العسل على النيل', en: 'Honeymoon on the Nile',
   dAr: 'كابينة بإطلالة، عشاء خاص، فلوكة عند الغروب وبرنامج مصمم لكما فقط.', dEn: 'A cabin with a view, a private dinner, a sunset felucca and a plan made just for the two of you.',
   meta: [{ ar: 'مفصّل لكما', en: 'Made for you' }], incAr: ['ترقية الكابينة حسب التوفر', 'عشاء خاص', 'فلوكة الغروب', 'صور للذكرى'], incEn: ['Cabin upgrade when available', 'Private dinner', 'Sunset felucca', 'Photos to keep'] },
  { id: 'guide', cat: 'vip', v: 'hiero', ar: 'مرشد خاص بلغتك', en: 'Private guide in your language',
   dAr: 'مرشد مصريات خاص بالإيطالية أو الإنجليزية أو لغتك، يمشي بسرعتك ويجيب كل أسئلتك.', dEn: 'A private Egyptologist in Italian, English or your language, at your pace, answering every question.',
   meta: [{ ar: 'إيطالي · إنجليزي', en: 'Italian · English' }], incAr: ['مرشد خاص', 'برنامج مرن', 'سيارة خاصة'], incEn: ['Private guide', 'Flexible plan', 'Private car'] },
  { id: 'felucca', cat: 'vip', v: 'sail', ar: 'فلوكة الغروب', en: 'Sunset felucca',
   dAr: 'ساعة هادئة على النيل بشراع أبيض وقت الغروب.', dEn: 'A calm hour on the Nile under a white sail at sunset.',
   meta: [{ ar: 'ساعة إلى ساعتين', en: '1 to 2 hours' }], incAr: ['فلوكة خاصة', 'شاي ومشروبات', 'صور'], incEn: ['Private felucca', 'Tea and drinks', 'Photos'] }
 ],
 works: [
  { v: 'river', ar: 'النيل عند الغروب', en: 'The Nile at sunset', sAr: 'كل مساء على المركب', sEn: 'Every evening on board' },
  { v: 'obel', ar: 'مسلات الكرنك', en: 'Karnak obelisks', sAr: 'جولة الأقصر', sEn: 'Luxor tour' },
  { v: 'balloon', ar: 'شروق بالبالون', en: 'Balloon sunrise', sAr: 'الإضافة الأجمل', sEn: 'The best add-on' },
  { v: 'tour', ar: 'بين المعابد', en: 'Among the temples', sAr: 'مع مرشد خاص', sEn: 'With a private guide' },
  { v: 'cairo', ar: 'حياة على النهر', en: 'Life on the river', sAr: 'رحلة نيلية', sEn: 'Nile cruise' },
  { v: 'sail', ar: 'الفلوكة', en: 'The felucca', sAr: 'هدوء النيل', sEn: 'Nile calm' }
 ],
 wall: [{ img: 'media/g8.jpg', ar: 'مراكبنا', en: 'Our ships' }, { img: 'media/g3.jpg', ar: 'الكابينة', en: 'The cabin' }, { img: 'media/g0.jpg', ar: 'أبو سمبل', en: 'Abu Simbel' }, { img: 'media/g9.jpg', ar: 'الصالون على السطح', en: 'Sun-deck lounge' }, { img: 'media/g2.jpg', ar: 'تمثالا ممنون', en: 'Colossi of Memnon' }, { img: 'media/g6.jpg', ar: 'إطلالة النيل', en: 'Nile view' }, { img: 'media/g5.jpg', ar: 'مكتبنا في بورت غالب', en: 'Our Port Ghalib office' }, { img: 'media/g1.jpg' }],
 why: [
  { ar: 'رحلة مفصّلة لك', en: 'A trip made for you', dAr: 'ضيوفنا يذكرون أننا عدّلنا البرنامج حسب احتياجهم، حتى مع طفل رضيع.', dEn: 'Guests mention we shaped the plan around their needs, even travelling with a baby.' },
  { ar: 'سيارات خاصة', en: 'Private cars', dAr: 'توصيل خاص ونظيف من مرسى علم إلى المركب وبالعكس.', dEn: 'Clean private transfers from Marsa Alam to the ship and back.' },
  { ar: 'نتابعك حتى آخر يوم', en: 'With you to the last day', dAr: 'فريقنا على تواصل معك طوال الرحلة، وأي مشكلة نحلها فورًا.', dEn: 'Our team stays in touch through the whole trip, and fixes any issue right away.' },
  { ar: 'مكتب في بورت غالب', en: 'An office in Port Ghalib', dAr: 'تعال تكلم معنا وجهًا لوجه في مارينا سيتي.', dEn: 'Come and talk to us face to face in Marina City.' }
 ],
 reviews: [
  { n: 'Ambrosia Z.', ar: 'جعفر موثوق جدًا. استلمني من الفندق يوم الرحلة، وأوصلني للمركب وساعدني في التسجيل، واختار لي مركبًا جديدًا ونظيفًا. خدمة ممتازة وأنصح بها.', en: 'Gaafar is very reliable. On departure day he picked me up from my hotel, took me to the ship and helped me check in. He chose a nice new, clean ship for me. Very good service, highly recommended!' },
  { n: 'Wu Mona', ar: 'حجزت كروز النيل مع جولات والبالون مع جعفر. التواصل كان ممتازًا وهو سريع الرد وموثوق، وصمّم الرحلة لنا. السيارة الخاصة نظيفة والأسعار معقولة.', en: 'I booked a Nile cruise with sightseeing and the hot-air balloon with Gaafar. Communication went well; he is very responsive and reliable and customised the trip for us. The private car was clean and prices reasonable.' },
  { n: 'Nan S.', ar: 'الشركة سريعة الرد وتجد لك أفضل عرض. كنت قلقة لأن معي طفلًا رضيعًا، لكن الأستاذة هبة ساعدتني في كل شيء، حتى الطيران الداخلي، وبقيت على تواصل حتى آخر يوم. الأقصر وأسوان كانتا ساحرتين.', en: 'The company is really responsive and finds you the best offer. With a baby I was worried, but Mrs Heba guided me through everything, even domestic flights, and stayed in contact until the last day. Luxor and Aswan were magical.' }
 ],
 visit: { addr: { ar: 'مارينا سيتي، استثمار B1B 89، بورت غالب، مرسى علم', en: 'Marina City Investment B1B 89, Port Ghalib, Marsa Alam' }, hours: { ar: 'مفتوح 24 ساعة', en: 'Open 24 hours' }, note: { ar: 'أرقام أخرى: 0110 007 9049 · 0100 489 0149', en: 'Other numbers: 0110 007 9049 · 0100 489 0149' }, map: 'https://www.google.com/maps/search/?api=1&query=Luxor+nile+cruise+marina+city+Port+Ghalib', q: '25.5354936,34.633072' },
 form: {
  svcLabel: { ar: 'ماذا يهمك؟', en: 'What interests you?' },
  fields: [
   { k: 'date', type: 'date', def: 14, ar: 'تاريخ البداية', en: 'Start date' },
   { k: 'pax', type: 'number', min: 1, def: 2, ar: 'عدد المسافرين', en: 'Travellers' },
   { k: 'country', type: 'text', ar: 'الدولة', en: 'Country' },
   { k: 'lang', type: 'select', ar: 'لغة المرشد', en: 'Guide language', opts: [{ v: 'en', ar: 'الإنجليزية', en: 'English' }, { v: 'it', ar: 'الإيطالية', en: 'Italian' }, { v: 'de', ar: 'الألمانية', en: 'German' }, { v: 'ar', ar: 'العربية', en: 'Arabic' }] }
  ]
 },
 T: {
  ar: {
   slogan: 'إجازتك عندنا', navFeat: 'صمّم رحلتك', navBook: 'اطلب عرضًا',
   heroKick: 'من مرسى علم إلى النيل', heroTitle: 'رحلة على النيل <em>كما تحلم بها.</em>', heroSub: 'كروز فاخر بين الأقصر وأسوان، بالون عند الشروق، أبو سمبل وشهر عسل على النيل. نصمّم الرحلة لك من مكتبنا في بورت غالب، مع سيارات خاصة ومرشدين بلغتك.',
   heroCta: 'اطلب عرضًا مجانيًا', heroCta2: 'الرحلات',
   svKick: 'الرحلات', svTitle: 'النيل والأقصر وأسوان، <em>بطريقتك.</em>', svSub: 'اختر الرحلة لتشاهدها. الفيديوهات للعرض فقط.',
   wkKick: 'على النيل', wkTitle: 'لحظات <em>تنتظرك.</em>',
   glKick: 'من صورنا', glTitle: 'مراكبنا وكابيناتنا <em>ومكتبنا.</em>',
   whyKick: 'لماذا نحن', whyTitle: 'ضيوفنا يقولون: <em>شركة ممتازة.</em>',
   rvKick: 'آراء الضيوف', rvTitle: 'من تقييمات <em>جوجل.</em>',
   bkKick: 'اطلب عرضًا', bkTitle: 'قل لنا عن رحلتك، <em>ونرسل لك البرنامج.</em>', bkSub: 'العرض مجاني ومفصّل لك. لا دفع أونلاين: نتكلم معك أولًا.',
   st1: 'اختر ما يهمك وموعد السفر', st2: 'نرسل لك برنامجًا وسعرًا على واتساب', st3: 'نحجز ونتابعك حتى العودة',
   fNotesPh: 'شهر عسل؟ معك أطفال؟ تريد البالون؟',
   viKick: 'مكتبنا', viTitle: 'مارينا سيتي، <em>بورت غالب.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. الصور من صفحة لوكسور نايل كروز على خرائط جوجل، والفيديوهات لقطات مجانية من Pexels للعرض فقط، والتقييمات مترجمة من جوجل.'
  },
  en: {
   slogan: 'Your holiday is with us', navFeat: 'Design your trip', navBook: 'Get an offer',
   heroKick: 'From Marsa Alam to the Nile', heroTitle: 'A Nile journey <em>as you dream it.</em>', heroSub: 'Fine cruises between Luxor and Aswan, a sunrise balloon, Abu Simbel and a honeymoon on the Nile. We design the trip for you from our Port Ghalib office, with private cars and guides in your language.',
   heroCta: 'Get a free offer', heroCta2: 'The trips',
   svKick: 'Trips', svTitle: 'The Nile, Luxor and Aswan, <em>your way.</em>', svSub: 'Pick a trip to see it. Videos are for display only.',
   wkKick: 'On the Nile', wkTitle: 'Moments <em>waiting for you.</em>',
   glKick: 'Our photos', glTitle: 'Our ships, cabins <em>and office.</em>',
   whyKick: 'Why us', whyTitle: 'Guests say: <em>an excellent company.</em>',
   rvKick: 'Reviews', rvTitle: 'From <em>Google</em> reviews.',
   bkKick: 'Get an offer', bkTitle: 'Tell us about your trip, <em>we send the plan.</em>', bkSub: 'The offer is free and made for you. No online payment: we talk first.',
   st1: 'Pick what interests you and when', st2: 'We send a plan and price on WhatsApp', st3: 'We book and stay with you until you are home',
   fNotesPh: 'Honeymoon? Kids? Want the balloon?',
   viKick: 'Our office', viTitle: 'Marina City, <em>Port Ghalib.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Photos are from Luxor Nile Cruise\'s Google Maps page, videos are free Pexels stock clips for display only, and reviews are from Google.'
  }
 },
 crm: {
  prefix: 'LN', start: 7700, cur: { ar: '$', en: '$' },
  item: { ar: 'رحلة', en: 'trip' },
  flow: [{ id: 'new', ar: 'استفسار', en: 'Inquiry' }, { id: 'offer', ar: 'أُرسل البرنامج', en: 'Plan sent' }, { id: 'deposit', ar: 'دفع العربون', en: 'Deposit paid' }, { id: 'booked', ar: 'محجوز', en: 'Booked' }, { id: 'travel', ar: 'في الرحلة', en: 'Travelling' }, { id: 'done', ar: 'عاد بالسلامة', en: 'Completed' }],
  doneId: 'done', lostId: 'lost', lost: { ar: 'لم يتم', en: 'Lost' },
  kpi: ['new', 'offer', 'deposit', 'travel'],
  sources: ['whatsapp', 'website', 'facebook', 'instagram', 'google', 'hotel', 'referral', 'repeat'],
  fields: [
   { k: 'pax', type: 'number', ar: 'المسافرون', en: 'Travellers', card: true, icon: '👥 ' },
   { k: 'nights', type: 'number', ar: 'عدد الليالي', en: 'Nights', card: true, icon: '🌙 ' },
   { k: 'ship', type: 'select', ar: 'المركب', en: 'Ship', card: true, opts: [{ v: '', ar: '—', en: '—' }, { v: 'royal', ar: 'Royal Elite', en: 'Royal Elite' }, { v: 'legends', ar: 'Legends', en: 'Legends' }, { v: 'other', ar: 'مركب آخر', en: 'Other ship' }] },
   { k: 'cabin', type: 'select', ar: 'الكابينة', en: 'Cabin', opts: [{ v: 'std', ar: 'عادية', en: 'Standard' }, { v: 'bal', ar: 'بشرفة', en: 'Balcony' }, { v: 'suite', ar: 'جناح', en: 'Suite' }] },
   { k: 'lang', type: 'select', ar: 'لغة المرشد', en: 'Guide language', opts: [{ v: 'en', ar: 'إنجليزي', en: 'English' }, { v: 'it', ar: 'إيطالي', en: 'Italian' }, { v: 'de', ar: 'ألماني', en: 'German' }, { v: 'ar', ar: 'عربي', en: 'Arabic' }] },
   { k: 'agent', type: 'select', ar: 'المسؤول', en: 'Agent', opts: [{ v: '', ar: '—', en: '—' }, { v: 'gaafar', ar: 'جعفر', en: 'Gaafar' }, { v: 'heba', ar: 'هبة', en: 'Heba' }, { v: 'mohamed', ar: 'محمد', en: 'Mohamed' }] },
   { k: 'hotel', ar: 'الفندق في مرسى علم', en: 'Hotel in Marsa Alam' },
   { k: 'country', grp: 'cust', ar: 'الدولة', en: 'Country' }
  ],
  custCol: 'country',
  line: (j, h) => h.svN(j) + (j.pax ? ' · ' + j.pax + (h.lang === 'ar' ? ' مسافرين' : ' pax') : ''),
  agendaLine: (j, h) => [h.svN(j), j.nights && (j.nights + (h.lang === 'ar' ? ' ليالٍ' : ' nights')), h.fv(j, 'ship'), h.fv(j, 'agent')].filter(Boolean).join(' · '),
  msgs: (j, h) => [
   { ar: 'إرسال البرنامج', en: 'Send plan', text: `Hello ${j.name}, greetings from Luxor Nile Cruise! Here is your plan for ${h.svN(j)} starting ${j.date} for ${j.pax || 2} travellers. Total: ${h.money(j.total)}. A deposit confirms your cabin. Any questions, we are here.` },
   { ar: 'تأكيد الحجز', en: 'Confirm booking', text: `Dear ${j.name}, your booking is confirmed! Start ${j.date}${j.ship ? ', ship ' + h.fv(j, 'ship') : ''}. Our private car will pick you up from ${j.hotel || 'your hotel'}. Luxor Nile Cruise` },
   { ar: 'متابعة أثناء الرحلة', en: 'During the trip', text: `Hello ${j.name}, how is everything on the Nile? If you need anything at all, just write to us here. Luxor Nile Cruise` }
  ],
  follow: { days: 2, ar: 'اطلب تقييم جوجل', en: 'Ask for a Google review', msg: j => `Dear ${j.name}, welcome back! We hope the Nile was magical. A short Google review would help other travellers find us: https://www.google.com/maps/search/?api=1&query=Luxor+nile+cruise+marina+city+Port+Ghalib` },
  print: { ar: 'برنامج الرحلة', en: 'Trip voucher' },
  T: {
   ar: { newItem: '+ استفسار جديد', v_board: 'الرحلات', v_agenda: 'المغادرات', s_agenda: 'مين مسافر إمتى وعلى أي مركب', needReply: 'استفسارات تحتاج رد', total: 'إجمالي السعر ($)', d_info: 'الرحلة', time: 'ساعة الاستلام' },
   en: { newItem: '+ New inquiry', v_board: 'Trips', v_agenda: 'Departures', s_agenda: 'Who travels when, on which ship', needReply: 'Inquiries to answer', total: 'Total price ($)', d_info: 'Trip', time: 'Pickup time' }
  },
  seed: [
   { name: 'Giulia Conti', phone: '393351234567', country: 'Italia', services: ['c4', 'balloon'], d: 3, time: '05:00', status: 'deposit', pax: 2, nights: 4, ship: 'royal', cabin: 'bal', lang: 'it', agent: 'gaafar', hotel: 'Albatros Palace', source: 'facebook', total: 1480, paid: 400 },
   { name: 'Li Na', phone: '8613812345678', country: 'China', services: ['c3', 'abusimbel'], d: 6, time: '04:30', status: 'offer', pax: 3, nights: 3, ship: 'legends', cabin: 'std', lang: 'en', agent: 'heba', source: 'google', total: 1650, paid: 0, notes: 'Travelling with a baby, needs a cot' },
   { name: 'James & Emma Carter', phone: '447700900456', country: 'UK', services: ['honey', 'c4', 'felucca'], d: 10, time: '05:00', status: 'new', pax: 2, nights: 4, lang: 'en', source: 'website', notes: 'Honeymoon in March' },
   { name: 'Roberto Galli', phone: '393401112233', country: 'Italia', services: ['day', 'guide'], d: 1, time: '04:00', status: 'booked', pax: 4, lang: 'it', agent: 'mohamed', hotel: 'Jaz Grand Marsa', source: 'hotel', total: 520, paid: 520 },
   { name: 'Sabine Koch', phone: '491609876543', country: 'Deutschland', services: ['c4'], d: 0, time: '05:00', status: 'travel', pax: 2, nights: 4, ship: 'royal', cabin: 'std', lang: 'de', agent: 'gaafar', hotel: 'Port Ghalib Resort', source: 'repeat', total: 1240, paid: 1240 },
   { name: 'Ahmed Fathy', phone: '01112223334', country: 'Egypt', services: ['day'], d: 2, time: '04:00', status: 'new', pax: 5, lang: 'ar', source: 'whatsapp' },
   { name: 'Wu Mona', phone: '886912345678', country: 'Taiwan', services: ['c4', 'balloon'], d: -9, time: '05:00', status: 'done', pax: 2, nights: 4, ship: 'royal', lang: 'en', agent: 'gaafar', source: 'google', total: 1420, paid: 1420 },
   { name: 'Ambrosia Z.', phone: '15551234567', country: 'USA', services: ['c3'], d: -4, time: '05:00', status: 'done', pax: 1, nights: 3, ship: 'royal', lang: 'en', agent: 'gaafar', source: 'facebook', total: 690, paid: 690, fu: 1 },
   { name: 'Marta Ruiz', phone: '34612345678', country: 'España', services: ['c4'], d: 8, time: '05:00', status: 'offer', pax: 2, nights: 4, lang: 'en', agent: 'heba', source: 'instagram', total: 1300, paid: 0 },
   { name: 'Paolo Neri', phone: '393471112222', country: 'Italia', services: ['c4'], d: 5, status: 'lost', pax: 2, nights: 4, lang: 'it', source: 'website', notes: 'Chose a package from home' }
  ]
 }
};
