/* =====================================================================
   EDITABLE DETAILS — an empty field ("") stays hidden on the site.
   ===================================================================== */
const CONFIG = {
  whatsapp: "212670128435",          // orders: country code, digits only
  whatsappShown: "06 70 12 84 35",
  phone: "+212670128435",            // calls
  phoneShown: "06 70 12 84 35",
  email: "",
  instagram: "https://www.instagram.com/caffe_restaurant_ibtissam/",
  facebook: "",
  tiktok: "",
  hours: { fr: "Tous les jours, de 10h à 22h sans arrêt", en: "Every day, 10:00 to 22:00 non-stop", ar: "كل يوم من 10:00 إلى 22:00 دون توقف" },
  address: { fr: "Place Tamri, Talborjt, Agadir", en: "Place Tamri, Talborjt, Agadir", ar: "ساحة تامري، تالبرجت، أكادير" },
  mapQuery: "CCF4+QQW Agadir, Morocco"  // Google Maps plus code of the restaurant
};

/* ===================== TEXTS ===================== */
const LANGS = ["fr", "en", "ar"];
const L = (fr, en, ar) => ({ fr, en, ar });
const T = {
  title: L("Café & Restaurant Ibtissam — Cuisine marocaine à Talborjt, Agadir", "Café & Restaurant Ibtissam — Moroccan food in Talborjt, Agadir", "مقهى ومطعم ابتسام — مطبخ مغربي في تالبرجت، أكادير"),
  skip: L("Aller au contenu", "Skip to content", "انتقل إلى المحتوى"),
  brandSub: L("Café · Restaurant", "Café · Restaurant", "مقهى · مطعم"),
  home: L("Accueil", "Home", "الرئيسية"), about: L("À propos", "About", "من نحن"), menu: L("Menu", "Menu", "القائمة"),
  gallery: L("Galerie", "Gallery", "الصور"), reviews: L("Avis", "Reviews", "الآراء"), contact: L("Contact", "Contact", "اتصل بنا"),
  cart: L("Panier", "Cart", "السلة"), close: L("Fermer", "Close", "إغلاق"),
  heroKicker: L("Place Tamri · Talborjt · Agadir", "Place Tamri · Talborjt · Agadir", "ساحة تامري · تالبرجت · أكادير"),
  heroTitle: L("Sous l’auvent, les chaises bleues vous attendent", "Blue chairs waiting under the awning", "تحت المظلة، الكراسي الزرقاء في انتظاركم"),
  heroText: L("Cuisine marocaine, française et italienne : tajines, couscous, grillades, poissons et pâtes.", "Moroccan, French and Italian cooking: tagines, couscous, grills, fish and pasta.", "مطبخ مغربي وفرنسي وإيطالي: طواجن وكسكس ومشويات وأسماك ومعكرونة."),
  order: L("Commander", "Order", "اطلب الآن"), call: L("Appeler", "Call", "اتصل"),
  aboutTitle: L("Bleu, bois et lumière dorée", "Blue, wood and golden light", "الأزرق والخشب والضوء الذهبي"),
  about1: L("Une terrasse sous auvent sur la place, et une salle habillée de bois, de zellige et de plafonds en plâtre sculpté. Le soir, les moucharabiehs s’allument en or et les chaises se teintent de bleu profond.", "A terrace under an awning on the square, and a dining room dressed in wood, zellige and carved plaster ceilings. In the evening the lattice screens glow gold and the chairs turn a deep blue.", "شرفة تحت المظلة على الساحة، وقاعة مزينة بالخشب والزليج وأسقف الجبس المنقوش. في المساء تتوهج المشربيات بلون ذهبي وتكتسي الكراسي زرقة عميقة."),
  about2: L("À la carte : une douzaine de tajines et autant de couscous, des grillades, des poissons, des spaghettis, des salades et des jus. Deux menus complets et un petit déjeuner complet.", "On the menu: a dozen or so tagines and as many couscous dishes, grills, fish, spaghetti, salads and juices. Two set menus and a full breakfast.", "في القائمة: أكثر من اثني عشر نوعاً من الطواجن ومثلها من الكسكس، ومشويات وأسماك وسباغيتي وسلطات وعصائر، إضافة إلى وجبتين كاملتين وفطور كامل."),
  specMa: L("Marocaine", "Moroccan", "مغربي"), specFr: L("Française", "French", "فرنسي"), specIt: L("Italienne", "Italian", "إيطالي"),
  mechwi: L("Méchoui sur commande : 150 DH par personne.", "Mechoui on request: 150 DH per person.", "المشوي عند الطلب: 150 درهم للشخص."),
  altFacade: L("Façade du Café Restaurant Ibtissam : auvent saumon, chaises bleues et drapeau marocain", "Front of Café Restaurant Ibtissam: salmon awning, blue chairs and Moroccan flag", "واجهة مقهى ومطعم ابتسام: مظلة وكراسي زرقاء والعلم المغربي"),
  altBar: L("Comptoir du café vu à travers une arche en moucharabieh éclairée", "Café counter seen through a lit lattice arch", "كونتوار المقهى من خلال قوس مشربية مضيء"),
  menuTitle: L("La carte", "The menu", "قائمة الطعام"),
  menuSub: L("Prix en dirhams. Touchez un plat pour choisir la quantité.", "Prices in dirhams. Tap a dish to choose the quantity.", "الأسعار بالدرهم. اضغط على الطبق لاختيار الكمية."),
  galleryTitle: L("La maison en images", "Inside the house", "صور من المطعم"),
  g1: L("La façade et la terrasse", "The front and terrace", "الواجهة والشرفة"), g2: L("Le comptoir et son arche dorée", "The counter and its golden arch", "الكونتوار وقوسه الذهبي"),
  g3: L("La salle et la rosace du plafond", "The dining room and ceiling rosette", "القاعة ووردة السقف"), g4: L("La salle, le zellige et les boiseries", "Zellige and wood panelling", "الزليج والخشب"),
  g5: L("La salle ouverte sur la terrasse", "The room opening onto the terrace", "القاعة المفتوحة على الشرفة"),
  reviewsTitle: L("Ce qu’en disent nos clients", "What our guests say", "آراء زبنائنا"),
  reviewsSub: L("Avis Google, dans leur langue d’origine.", "Google reviews, in their original language.", "تقييمات Google بلغتها الأصلية."),
  contactTitle: L("Nous trouver", "Find us", "أين تجدوننا"), address: L("Adresse", "Address", "العنوان"),
  hoursLabel: L("Horaires de la cuisine", "Kitchen hours", "أوقات المطبخ"), phone: L("Téléphone", "Phone", "الهاتف"),
  follow: L("Réseaux", "Social", "تابعونا"), directions: L("Itinéraire", "Directions", "الاتجاهات"),
  tagline: L("Spécialité marocaine, française et italienne", "Moroccan, French and Italian specialities", "تخصصات مغربية وفرنسية وإيطالية"),
  backTop: L("Retour en haut", "Back to top", "العودة إلى الأعلى"), seeCart: L("Voir le panier", "View cart", "عرض السلة"),
  pick: L("Touchez une catégorie ci-dessus pour voir ses plats.", "Tap a category above to see its dishes.", "اضغط على صنف في الأعلى لعرض أطباقه."),
  backSets: L("Revenir aux menus complets", "Back to set menus", "العودة إلى الوجبات الكاملة"),
  again: L("Touchez encore pour vider", "Tap again to empty", "اضغط مرة أخرى للإفراغ"),
  qty: L("Quantité", "Quantity", "الكمية"), add: L("Ajouter au panier", "Add to cart", "أضف إلى السلة"),
  unit: L("Prix unitaire", "Unit price", "ثمن الوحدة"), added: L("Ajouté au panier", "Added to cart", "تمت الإضافة إلى السلة"),
  cartTitle: L("Votre commande", "Your order", "طلبكم"), empty: L("Vider", "Empty", "إفراغ"),
  cartEmpty: L("Votre panier est vide.", "Your cart is empty.", "سلتكم فارغة."), total: L("Total", "Total", "المجموع"),
  waOrder: L("Commander sur WhatsApp", "Order on WhatsApp", "اطلب عبر واتساب"), browse: L("Voir la carte", "See the menu", "تصفح القائمة"),
  remove: L("Supprimer", "Delete", "حذف"),
  items: L(n => `${n} article${n > 1 ? "s" : ""}`, n => `${n} item${n > 1 ? "s" : ""}`, n => `عدد الأطباق: ${n}`),
  cur: L("DH", "DH", "درهم"),
  waHead: L("NOUVELLE COMMANDE", "NEW ORDER", "طلب جديد"), waDetail: L("DÉTAIL DE LA COMMANDE", "ORDER DETAILS", "تفاصيل الطلب"),
  waTotal: L("TOTAL À PAYER", "TOTAL TO PAY", "المبلغ الإجمالي"), waThanks: L("Merci de confirmer ma commande !", "Please confirm my order. Thank you!", "المرجو تأكيد طلبي، وشكراً!"),
  waName: L("Café & Restaurant Ibtissam Agadir", "Café & Restaurant Ibtissam Agadir", "مقهى ومطعم ابتسام أكادير")
};

/* ===================== MENU =====================
   Item: [id, price, fr, en, ar, options?]
   Option value: { n: names, extra: added price (optional), sub: nested option (optional) } */
const V = (fr, en, ar, more) => Object.assign({ n: L(fr, en, ar) }, more);
const O = (label, values) => ({ label, values });

const FILLINGS = O(L("Garniture du sandwich", "Sandwich filling", "حشوة الساندويتش"), [
  V("Fromage", "Cheese", "جبن"), V("Brochette", "Skewer", "قضبان"), V("Kefta", "Kefta", "كفتة"),
  V("Thon", "Tuna", "تونة"), V("Merguez", "Merguez", "مرقاز"), V("Poulet", "Chicken", "دجاج")]);

const TAJINES = [
  ["t-legumes",40,"Tajine de légumes","Vegetable tagine","طاجين الخضر"], ["t-poulet",48,"Tajine au poulet","Chicken tagine","طاجين الدجاج"],
  ["t-kebab",50,"Tajine kebab aux œufs","Kebab and egg tagine","طاجين الكباب بالبيض"], ["t-kefta",50,"Tajine kefta aux œufs","Kefta and egg tagine","طاجين الكفتة بالبيض"],
  ["t-dinde",50,"Tajine à la dinde","Turkey tagine","طاجين الديك الرومي"], ["t-boeuf",55,"Tajine au bœuf","Beef tagine","طاجين لحم البقر"],
  ["t-poisson",55,"Tajine de poisson","Fish tagine","طاجين السمك"], ["t-calamar",55,"Tajine de calamar","Calamari tagine","طاجين الكلمار"],
  ["t-pruneaux",60,"Tajine aux pruneaux","Prune tagine","طاجين بالبرقوق"], ["t-mouton",60,"Tajine de mouton","Mutton tagine","طاجين الغنمي"],
  ["t-crevettes",60,"Tajine de crevettes","Prawn tagine","طاجين القمرون"], ["t-chevre",60,"Tajine de chèvre","Goat tagine","طاجين الماعز"],
  ["t-chameau",60,"Tajine de chameau","Camel tagine","طاجين الإبل"]];

const DESSERT65 = [V("Salade de fruits","Fruit salad","سلطة الفواكه"), V("Crème caramel","Crème caramel","كريم كراميل"), V("Yaourt maison","Homemade yoghurt","ياغورت منزلي")];
const COURSE = { e: L("Entrée","Starter","المقبلات"), s: L("Suite","Main","الطبق الرئيسي"), d: L("Dessert","Dessert","التحلية") };
const SALADS_SET = [V("Salade mixte","Mixed salad","سلطة مشكلة"), V("Salade marocaine","Moroccan salad","سلطة مغربية"), V("Salade de tomates","Tomato salad","سلطة الطماطم")];

const MENU = [
 { id:"formules", name:L("Menus complets","Set menus","الوجبات الكاملة"), items:[
  ["m65",65,"Menu complet 65","Set menu 65","وجبة كاملة 65",[
    O(COURSE.e,[...SALADS_SET, V("Soupe de légumes","Vegetable soup","شوربة الخضر"), V("Harira","Harira","حريرة"), V("Omelette nature","Plain omelette","أومليت سادة"), V("Omelette fines herbes","Herb omelette","أومليت بالأعشاب")]),
    O(COURSE.s,[V("Sauté de dinde","Sautéed turkey","ديك رومي سوتيه"), V("Poulet rôti","Roast chicken","دجاج محمر"), V("Spaghetti bolognaise","Spaghetti bolognese","سباغيتي بولونيز"), V("Spaghetti pomodore","Spaghetti pomodoro","سباغيتي بالطماطم"), V("Couscous légumes","Vegetable couscous","كسكس بالخضر"), V("Tajine légumes","Vegetable tagine","طاجين الخضر"), V("Sandwich au choix","Sandwich of your choice","ساندويتش حسب الاختيار",{sub:FILLINGS})]),
    O(COURSE.d,DESSERT65)],
    L("Entrée, suite et dessert au choix.","Starter, main and dessert of your choice.","مقبلات وطبق رئيسي وتحلية حسب اختياركم.")],
  ["m80",80,"Menu complet 80","Set menu 80","وجبة كاملة 80",[
    O(COURSE.e,[...SALADS_SET, V("Thon","Tuna","تونة"), V("Sardines","Sardines","سردين"), V("Soupe de légumes","Vegetable soup","شوربة الخضر"), V("Soupe marocaine","Moroccan soup","شوربة مغربية"), V("Omelette nature","Plain omelette","أومليت سادة"), V("Omelette fines herbes","Herb omelette","أومليت بالأعشاب")]),
    O(COURSE.s,[V("Tajine au choix","Tagine of your choice","طاجين حسب الاختيار",{sub:O(L("Quel tajine ?","Which tagine?","أي طاجين؟"), TAJINES.map(t => V(t[2],t[3],t[4])))}),
      V("Couscous","Couscous","كسكس",{sub:O(L("Couscous au choix","Couscous choice","نوع الكسكس"),[V("Bœuf","Beef","لحم البقر"),V("Kefta","Kefta","كفتة"),V("Poulet","Chicken","دجاج"),V("Dinde","Turkey","ديك رومي"),V("Poisson","Fish","سمك")])}),
      V("Brochettes","Skewers","قضبان"), V("Viande","Meat","لحم"), V("Poisson","Fish","سمك")]),
    O(COURSE.d,[...DESSERT65, V("Oranges à la cannelle","Oranges with cinnamon","برتقال بالقرفة"), V("Mousse chocolat","Chocolate mousse","موس الشوكولاتة")])],
    L("Entrée, suite et dessert au choix.","Starter, main and dessert of your choice.","مقبلات وطبق رئيسي وتحلية حسب اختياركم.")],
  ["pdj",45,"Petit déjeuner complet","Full breakfast","فطور كامل",[O(L("Boisson chaude","Hot drink","المشروب الساخن"),[V("Café","Coffee","قهوة"),V("Thé","Tea","أتاي")])],
    L("Pain, beurre, confiture, omelette, café ou thé et jus d’orange.","Bread, butter, jam, omelette, coffee or tea and orange juice.","خبز وزبدة ومربى وأومليت وقهوة أو شاي وعصير برتقال.")]
 ]},
 { id:"salades", name:L("Salades","Salads","السلطات"), d:L("Salade de la carte.","From our salad selection.","من قائمة السلطات."), items:[
  ["s-carottes",25,"Salade de carottes à l’orange","Carrot and orange salad","سلطة الجزر بالبرتقال"],["s-betteraves",25,"Betteraves sucrées","Sweet beetroot","شمندر حلو"],["s-tomates",25,"Salade de tomates","Tomato salad","سلطة الطماطم"],["s-marocaine",25,"Salade marocaine","Moroccan salad","سلطة مغربية"],["s-nicoise",30,"Salade niçoise","Niçoise salad","سلطة نيسواز"],["s-chef",40,"Salade du chef","Chef’s salad","سلطة الشاف"],["s-sardine",35,"Salade de sardines","Sardine salad","سلطة السردين"],["s-thon",35,"Salade au thon","Tuna salad","سلطة التونة"],["s-crevettes",45,"Salade de crevettes","Prawn salad","سلطة القمرون"],["s-cocktail",50,"Cocktail de crevettes","Prawn cocktail","كوكتيل القمرون"]]},
 { id:"soupes", name:L("Soupes","Soups","الشوربات"), d:L("Soupe servie à la carte.","From our soup selection.","من قائمة الشوربات."), items:[
  ["so-harira",10,"Harira","Harira","حريرة"],["so-legumes",15,"Soupe de légumes","Vegetable soup","شوربة الخضر"],["so-oignon",25,"Soupe à l’oignon","Onion soup","شوربة البصل"],["so-tomates",25,"Soupe de tomates","Tomato soup","شوربة الطماطم"],["so-poulet",25,"Soupe au poulet","Chicken soup","شوربة الدجاج"],["so-poisson",30,"Soupe de poisson","Fish soup","شوربة السمك"]]},
 { id:"tajines", name:L("Tajines","Tagines","الطواجن"), d:L("Spécialité marocaine, en tajine.","Moroccan speciality, cooked as a tagine.","طبق مغربي مطهو في الطاجين."), items:TAJINES },
 { id:"couscous", name:L("Couscous","Couscous","الكسكس"), d:L("Couscous marocain.","Moroccan couscous.","كسكس مغربي."), items:[
  ["c-legumes",40,"Couscous aux légumes","Vegetable couscous","كسكس بالخضر"],["c-poulet",48,"Couscous au poulet","Chicken couscous","كسكس بالدجاج"],["c-merguez",50,"Couscous merguez","Merguez couscous","كسكس بالمرقاز"],["c-dinde",50,"Couscous à la dinde","Turkey couscous","كسكس بالديك الرومي"],["c-boeuf",55,"Couscous au bœuf","Beef couscous","كسكس بلحم البقر"],["c-poisson",55,"Couscous au poisson","Fish couscous","كسكس بالسمك"],["c-calamar",55,"Couscous au calamar","Calamari couscous","كسكس بالكلمار"],["c-brochettes",55,"Couscous aux brochettes","Skewer couscous","كسكس بالقضبان"],["c-kefta",55,"Couscous kefta","Kefta couscous","كسكس بالكفتة"],["c-mouton",60,"Couscous au mouton","Mutton couscous","كسكس بالغنمي"],["c-chevre",60,"Couscous à la chèvre","Goat couscous","كسكس بالماعز"],["c-chameau",60,"Couscous au chameau","Camel couscous","كسكس بلحم الإبل"],["c-royal",75,"Couscous royal","Royal couscous","كسكس ملكي"]]},
 { id:"viandes", name:L("Viandes","Meat & grills","اللحوم والمشويات"), d:L("Plat de viande de la carte.","From our meat and grill selection.","من قائمة اللحوم."), items:[
  ["v-poulet",45,"Poulet rôti","Roast chicken","دجاج محمر"],["v-hamburger",45,"Hamburger","Hamburger","همبرغر"],["v-bpoulet",48,"Brochettes de poulet","Chicken skewers","قضبان الدجاج"],
  ["v-bchoix",50,"Brochettes au choix","Skewers of your choice","قضبان حسب الاختيار",[O(L("Brochettes","Skewers","نوع القضبان"),[V("Dinde","Turkey","ديك رومي"),V("Merguez","Merguez","مرقاز"),V("Mixte","Mixed","مشكلة"),V("Kefta","Kefta","كفتة")])]],
  ["v-escalope",50,"Escalope","Escalope","إسكالوب"],["v-cheese",50,"Cheeseburger","Cheeseburger","تشيز برغر"],["v-saute",55,"Sauté de bœuf","Sautéed beef","لحم بقري سوتيه"],["v-bviande",55,"Brochettes de viande","Meat skewers","قضبان اللحم"],["v-osso",55,"Osso-buco","Osso buco","أوسو بوكو"],["v-steak",60,"Steak au poivre","Pepper steak","ستيك بالإبزار"],["v-entrecote",60,"Entrecôte","Rib steak","أنتركوت"],["v-foie",65,"Brochettes de foie","Liver skewers","قضبان الكبد"],["v-agneau",65,"Côte d’agneau","Lamb chops","ضلع الخروف"],["v-grillade",75,"Grillade mixte","Mixed grill","مشاوي مشكلة"]]},
 { id:"poissons", name:L("Poissons","Fish","الأسماك"), d:L("Poisson et fruits de mer.","Fish and seafood.","سمك وفواكه البحر."), items:[
  ["p-merlan",55,"Filet de merlan","Whiting fillet","فيليه الميرلان"],["p-pilpil",55,"Crevettes pil-pil","Prawns pil-pil","قمرون بيل بيل"],["p-friture",55,"Friture de calamar","Fried calamari","كلمار مقلي"],["p-calprov",55,"Calamar provençal","Provençal calamari","كلمار على الطريقة البروفنسالية"],["p-crprov",55,"Crevettes provençales","Provençal prawns","قمرون على الطريقة البروفنسالية"],["p-meuniere",60,"Sole meunière","Sole meunière","سمك موسى مونيير"],["p-grillee",60,"Sole grillée","Grilled sole","سمك موسى مشوي"],["p-lotte",65,"Brochettes de lotte","Monkfish skewers","قضبان سمك اللوط"],["p-mixte",75,"Friture mixte","Mixed fried fish","مقلي مشكل"]]},
 { id:"spaghettis", name:L("Spaghettis","Spaghetti","السباغيتي"), d:L("Spaghettis à l’italienne.","Italian-style spaghetti.","سباغيتي على الطريقة الإيطالية."), items:[
  ["sp-pomodore",40,"Spaghetti pomodore","Spaghetti pomodoro","سباغيتي بالطماطم"],["sp-poulet",45,"Spaghetti au poulet","Chicken spaghetti","سباغيتي بالدجاج"],["sp-bolo",45,"Spaghetti bolognaise","Spaghetti bolognese","سباغيتي بولونيز"],["sp-crevettes",55,"Spaghetti aux crevettes","Prawn spaghetti","سباغيتي بالقمرون"],["sp-mer",60,"Spaghetti aux fruits de mer","Seafood spaghetti","سباغيتي بفواكه البحر"]]},
 { id:"omelettes", name:L("Omelettes","Omelettes","الأومليت"), d:L("Préparation aux œufs.","Egg dish.","طبق بالبيض."), items:[
  ["o-mayo",20,"Œuf mayonnaise","Egg mayonnaise","بيض بالمايونيز"],["o-nature",25,"Omelette nature","Plain omelette","أومليت سادة"],["o-herbes",30,"Omelette fines herbes","Herb omelette","أومليت بالأعشاب"],["o-tomate",30,"Omelette à la tomate","Tomato omelette","أومليت بالطماطم"],["o-pdt",30,"Omelette aux pommes de terre","Potato omelette","أومليت بالبطاطس"],["o-fromage",35,"Omelette au fromage","Cheese omelette","أومليت بالجبن"],["o-champi",40,"Omelette aux champignons","Mushroom omelette","أومليت بالفطر"],["o-crevettes",45,"Omelette aux crevettes","Prawn omelette","أومليت بالقمرون"],["o-espagnole",45,"Omelette espagnole","Spanish omelette","أومليت إسبانية"]]},
 { id:"sandwichs", name:L("Sandwichs","Sandwiches","الساندويتشات"), d:L("Garniture au choix.","Choose your filling.","اختاروا الحشوة."), items:[
  ["sw",35,"Sandwich","Sandwich","ساندويتش",[FILLINGS]]]},
 { id:"desserts", name:L("Desserts","Desserts","التحليات"), d:L("Pour finir en douceur.","A sweet finish.","لختام حلو."), items:[
  ["d-yaourt",10,"Yaourt maison","Homemade yoghurt","ياغورت منزلي"],["d-creme",18,"Crème caramel","Crème caramel","كريم كراميل"],["d-orange",20,"Orange à la cannelle","Orange with cinnamon","برتقال بالقرفة"],["d-fruits",25,"Salade de fruits","Fruit salad","سلطة الفواكه"],["d-glaces",25,"Glaces","Ice cream","مثلجات"],["d-mousse",25,"Mousse chocolat","Chocolate mousse","موس الشوكولاتة"],["d-liegeois",30,"Café liégeois","Café liégeois","قهوة لييجوا"],["d-coke",30,"Coke maison","House “Coke”","Coke maison"]]},
 { id:"jus", name:L("Jus","Juices","العصائر"), d:L("Jus de la maison.","From our juice selection.","من قائمة العصائر."), items:[
  ["j-mixte",25,"Jus de fruits mixte","Mixed fruit juice","عصير فواكه مشكل"],["j-banane",20,"Jus de banane","Banana juice","عصير الموز"],["j-avocat",20,"Jus d’avocat","Avocado juice","عصير الأفوكا"],["j-orange",20,"Jus d’orange","Orange juice","عصير البرتقال"],["j-carotte",20,"Jus de carotte","Carrot juice","عصير الجزر"],["j-betterave",20,"Jus de betterave","Beetroot juice","عصير الشمندر"]]},
 { id:"boissons", name:L("Boissons","Drinks","المشروبات"), d:L("Boisson chaude ou fraîche.","Hot or cold drink.","مشروب ساخن أو بارد."), items:[
  ["b-eau15",15,"Eau 1,5 L","Water 1.5 L","ماء 1.5 ل"],["b-eau05",12,"Eau 0,5 L","Water 0.5 L","ماء 0.5 ل"],["b-psoda",12,"Petit soda","Small soda","مشروب غازي صغير"],["b-gsoda",20,"Grand soda","Large soda","مشروب غازي كبير"],["b-pthe",12,"Petit thé","Small tea","أتاي صغير"],["b-gthe",20,"Grand thé","Large tea","أتاي كبير"],["b-creme",15,"Café crème","Café crème","قهوة بالحليب"],["b-ness",15,"Café ness ness","Ness ness coffee","قهوة نص نص"],["b-noir",15,"Café noir","Black coffee","قهوة سوداء"],["b-cappu",20,"Cappuccino","Cappuccino","كابتشينو"]]},
 { id:"commande", name:L("Sur commande","On request","حسب الطلب"), d:L("Spécialité à commander à l’avance.","Speciality to order ahead.","طبق خاص يُطلب مسبقاً."), items:[
  ["mechwi",150,"Méchoui (1 personne)","Mechoui (1 person)","مشوي (شخص واحد)"]]}
];

/* ===================== APP ===================== */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const store = { get(k){ try { return localStorage.getItem(k); } catch { return null; } }, set(k,v){ try { localStorage.setItem(k,v); } catch {} } };
const ITEMS = {};
MENU.forEach(c => c.items.forEach(a => {
  const [id, price, fr, en, ar, x, y] = a;
  ITEMS[id] = { id, price, name: L(fr,en,ar), opts: Array.isArray(x) ? x : [], desc: y || c.d };
}));

const param = new URLSearchParams(location.search).get("lang");
let lang = [param, store.get("ibt-lang")].find(l => LANGS.includes(l)) || "fr";
const t = k => T[k][lang];
const money = n => `${n} ${t("cur")}`;

/* Selection = list of chosen indexes, in the order the choices are shown */
function resolve(item, picks) {
  let i = 0, extra = 0; const parts = [];
  const walk = o => {
    const v = o.values[picks[i++]]; if (!v) return false;
    extra += v.extra || 0; parts.push({ group: o.label, value: v.n, nested: false });
    if (v.sub) { const s = v.sub.values[picks[i++]]; if (!s) return false; extra += s.extra || 0; parts[parts.length-1].sub = s.n; }
    return true;
  };
  if (!item.opts.every(walk) || i !== picks.length) return null;
  const text = parts.map(p => `${p.group[lang]}: ${p.value[lang]}${p.sub ? ` (${p.sub[lang]})` : ""}`).join(", ");
  return { unit: item.price + extra, text };
}

let cart = [];
try { cart = JSON.parse(store.get("ibt-cart")) || []; } catch {}
cart = (Array.isArray(cart) ? cart : []).filter(l => l && ITEMS[l.id] && Array.isArray(l.picks) && resolve(ITEMS[l.id], l.picks) && l.qty >= 1 && l.qty <= 99);
const count = () => cart.reduce((s,l) => s + l.qty, 0);
const total = () => cart.reduce((s,l) => s + l.qty * resolve(ITEMS[l.id], l.picks).unit, 0);

function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

/* ---------- menu + category strip ---------- */
let activeCat = "formules";
function renderList() {
  const list = $("#menuList"); list.textContent = "";
  const c = MENU.find(m => m.id === activeCat);
  const sec = el("div", "cat" + (c.id === "formules" ? " formulas" : "")); sec.id = "cat-" + c.id;
  const grid = el("div", "items");
  c.items.forEach(a => {
    const it = ITEMS[a[0]], card = el("article", "item"); card.dataset.id = it.id;
    const foot = el("div", "item-foot"), btn = el("button", "btn gold", t("order"));
    btn.type = "button"; btn.setAttribute("aria-label", `${t("order")} — ${it.name[lang]}`);
    foot.append(el("span", "price", money(it.price)), btn);
    card.append(el("h4", "", it.name[lang]), el("p", "", it.desc[lang]), foot);
    grid.append(card);
  });
  sec.append(el("h3", "", c.name[lang]), grid); list.append(sec);
  reveal("#menuList h3, #menuList .item");
  if (c.id === "formules") list.append(el("p", "menu-hint", t("pick")));
  else { const back = el("button", "back-sets", t("backSets")); back.type = "button"; back.addEventListener("click", () => showCategory("formules")); list.append(back); }
  $$(".chip").forEach(b => b.setAttribute("aria-pressed", b.dataset.cat === activeCat));
}
/* Instant jumps: a smooth scroll can be cancelled on some phones while the category strip is moving. */
function jump(id) {
  const target = id === "top" ? null : document.getElementById(id);
  const gap = id === "menuList" ? $("#header").offsetHeight + $("#chips").offsetHeight : $("#header").offsetHeight;
  window.scrollTo(0, target ? Math.max(0, target.getBoundingClientRect().top + window.pageYOffset - gap) : 0);
}
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const id = a.getAttribute("href").slice(1);
  if (id !== "top" && !document.getElementById(id)) return;
  e.preventDefault(); if (id === "main") $("#main").setAttribute("tabindex", "-1"), $("#main").focus({ preventScroll: true });
  setNav(false); jump(id);
});
function showCategory(id) {
  activeCat = id; renderList();
  jump("menuList");
}
function renderMenu() {
  const track = $("#track"); track.textContent = "";
  /* enough copies to loop seamlessly on very wide screens; copies are hidden from keyboard and screen readers */
  for (let copy = 0; copy < 3; copy++) MENU.forEach(c => {
    const b = el("button", "chip", c.name[lang]); b.type = "button"; b.dataset.cat = c.id; b.dir = "auto";
    if (copy) { b.tabIndex = -1; b.setAttribute("aria-hidden", "true"); }
    track.append(b);
  });
  renderList();
}

(function marquee() {
  const box = $("#chips"); let pos = 0, last = 0, hold = 0, hover = false, touching = false;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let onScreen = !window.IntersectionObserver;
  if (window.IntersectionObserver) new IntersectionObserver(es => onScreen = es[es.length - 1].isIntersecting).observe(box);
  const pause = (ms = 2500) => hold = performance.now() + ms;
  box.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") hover = true; });
  box.addEventListener("pointerleave", () => hover = false);
  box.addEventListener("touchstart", () => touching = true, { passive: true });
  ["touchend","touchcancel"].forEach(n => box.addEventListener(n, () => { touching = false; pause(); }, { passive: true }));
  box.addEventListener("wheel", () => pause(), { passive: true });
  function step(now) {
    const dt = Math.min(now - (last || now), 50); last = now;
    const one = $("#track").scrollWidth / 3;
    const stop = !onScreen || hover || touching || now < hold || box.contains(document.activeElement) && document.activeElement.matches(":focus-visible") || calm.matches;
    if (!stop && one) {
      if (Math.abs(box.scrollLeft - pos) > 2) pos = box.scrollLeft;
      pos += dt * 0.03; if (pos >= one) pos -= one;
      box.scrollLeft = pos;
    } else pos = box.scrollLeft;
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
  box.addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    pause(4000); showCategory(b.dataset.cat);
  });
})();

/* ---------- pop-up windows ---------- */
let opener = null;
const openModal = () => $(".modal:not([hidden])");
function openWin(d) {
  if (!openModal()) opener = document.activeElement;
  d.hidden = false; document.body.classList.add("locked"); d.querySelector(".x").focus();
}
function closeWin(d) {
  d.hidden = true; if (!openModal()) document.body.classList.remove("locked");
  if (opener && opener.isConnected) opener.focus({ preventScroll: true });
}
$$(".modal").forEach(d => d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-close]")) closeWin(d); }));
document.addEventListener("keydown", e => {
  const d = openModal(); if (!d) return;
  if (e.key === "Escape") return closeWin(d);
  if (e.key !== "Tab") return;
  const f = [...d.querySelectorAll("button, a[href], input")].filter(x => x.offsetParent !== null);
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

/* ---------- item window ---------- */
let current = null, qty = 1;
function fieldset(o, name, isSub) {
  const fs = el("fieldset", isSub ? "sub-set" : ""), row = el("div", "choices");
  fs.append(el("legend", "", o.label[lang]), row);
  o.values.forEach((v, i) => {
    const lab = el("label", "choice"), inp = el("input");
    inp.type = "radio"; inp.name = name; inp.value = i; inp.checked = i === 0;
    lab.append(inp, el("span", "", v.n[lang] + (v.extra ? ` +${money(v.extra)}` : ""))); row.append(lab);
  });
  return fs;
}
function drawSubs() {
  current.opts.forEach((o, g) => {
    const v = o.values[$(`input[name=o${g}]:checked`).value], wrap = $(`#grp${g}`), old = wrap.querySelector(".sub-set");
    if (old && old.dataset.for !== v.n.fr) old.remove();
    if (v.sub && !wrap.querySelector(".sub-set")) { const f = fieldset(v.sub, "s" + g, true); f.dataset.for = v.n.fr; wrap.append(f); }
  });
}
function picks() {
  const out = [];
  current.opts.forEach((o, g) => {
    const i = +$(`input[name=o${g}]:checked`).value; out.push(i);
    if (o.values[i].sub) out.push(+$(`input[name=s${g}]:checked`).value);
  });
  return out;
}
function price() {
  const r = resolve(current, picks());
  $("#itemUnit").textContent = `${t("unit")} : ${money(r.unit)}`;
  $("#qty").textContent = qty;
  $("#addBtn").textContent = `${t("add")} — ${money(r.unit * qty)}`;
}
function openItem(id) {
  current = ITEMS[id]; qty = 1;
  $("#itemName").textContent = current.name[lang]; $("#itemDesc").textContent = current.desc[lang];
  const box = $("#itemOpts"); box.textContent = "";
  current.opts.forEach((o, g) => { const w = el("div"); w.id = "grp" + g; w.append(fieldset(o, "o" + g)); box.append(w); });
  drawSubs(); price(); openWin($("#itemDlg")); $("#itemDlg .sheet-body").scrollTop = 0;
}
$("#menuList").addEventListener("click", e => { const c = e.target.closest(".item"); if (c) openItem(c.dataset.id); });
$("#itemOpts").addEventListener("change", () => { drawSubs(); price(); });
$("#minus").addEventListener("click", () => { qty = Math.max(1, qty - 1); price(); });
$("#plus").addEventListener("click", () => { qty = Math.min(99, qty + 1); price(); });
$("#itemForm").addEventListener("submit", e => {
  e.preventDefault();
  const p = picks(), same = cart.find(l => l.id === current.id && l.picks.join() === p.join());
  if (same) same.qty = Math.min(99, same.qty + qty); else cart.push({ id: current.id, picks: p, qty });
  closeWin($("#itemDlg")); save(); bump(); $("#live").textContent = `${t("added")} : ${current.name[lang]}`;
});

/* ---------- cart + WhatsApp ---------- */
function message() {
  const bar = "━━━━━━━━━━━━━━━━━━━━━";
  const lines = cart.map(l => {
    const it = ITEMS[l.id], r = resolve(it, l.picks);
    return `• ${l.qty}x *${it.name[lang]}${r.text ? " - " + r.text : ""}* — ${money(r.unit * l.qty)}`;
  });
  return [`🛒 *${t("waHead")} — ${t("waName")}*`, bar, `📋 *${t("waDetail")}:*`, "", ...lines, "", bar, `💰 *${t("waTotal")}: ${money(total())}*`, bar, t("waThanks")].join("\n");
}
function renderCart() {
  const n = count(), ul = $("#cartList"); ul.textContent = "";
  cart.forEach((l, i) => {
    const it = ITEMS[l.id], r = resolve(it, l.picks), li = el("li", "line-card");
    li.append(el("h4", "", it.name[lang])); if (r.text) li.append(el("p", "", r.text));
    const foot = el("div", "line-foot"), step = el("span", "stepper");
    const mk = (label, act, cls, aria) => { const b = el("button", cls, label); b.type = "button"; b.dataset.act = act; b.dataset.i = i; b.setAttribute("aria-label", aria); return b; };
    step.append(mk("−", "less", "", "− " + it.name[lang]), el("output", "", l.qty), mk("+", "more", "", "+ " + it.name[lang]));
    foot.append(step, el("span", "price", money(r.unit * l.qty)), mk(t("remove"), "del", "del", `${t("remove")} ${it.name[lang]}`));
    li.append(foot); ul.append(li);
  });
  $("#badge").textContent = n; $("#badge").hidden = !n;
  $("#cartbar").hidden = !n; $("#barCount").textContent = t("items")(n); $("#barTotal").textContent = money(total());
  $("#cartCount").textContent = t("items")(n); $("#cartTotal").textContent = money(total());
  $("#cartEmpty").hidden = !!n; $("#emptyBtn").hidden = !n;
  const a = $("#waOrder");
  if (n && CONFIG.whatsapp) { a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message())}`; a.removeAttribute("aria-disabled"); }
  else { a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); }
  a.hidden = !CONFIG.whatsapp;
}
function save() { store.set("ibt-cart", JSON.stringify(cart)); renderCart(); }
$$("[data-cart-open]").forEach(b => b.addEventListener("click", () => openWin($("#cartDlg"))));
$("#cartList").addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  const l = cart[b.dataset.i];
  if (b.dataset.act === "more") l.qty = Math.min(99, l.qty + 1);
  else if (b.dataset.act === "less" && l.qty > 1) l.qty--;
  else cart.splice(b.dataset.i, 1);
  save();
  const again = $(`#cartList [data-act="${b.dataset.act}"][data-i="${b.dataset.i}"]`); (again || $("#cartDlg .x")).focus();
});
let armed = 0;
$("#emptyBtn").addEventListener("click", e => {
  const b = e.currentTarget;
  if (armed) { clearTimeout(armed); armed = 0; b.textContent = t("empty"); cart = []; save(); return; }
  b.textContent = t("again"); armed = setTimeout(() => { armed = 0; b.textContent = t("empty"); }, 3000);
});
$("#goMenu").addEventListener("click", () => { closeWin($("#cartDlg")); jump("menu"); });

/* ---------- gallery ---------- */
const shots = $$(".shot img"); let shown = 0;
function show(i) {
  shown = (i + shots.length) % shots.length;
  $("#viewImg").src = shots[shown].dataset.full; $("#viewImg").alt = shots[shown].alt;
  $("#viewCap").textContent = `${shots[shown].alt} · ${shown + 1}/${shots.length}`;
}
$$(".shot").forEach((b, i) => b.addEventListener("click", () => { show(i); openWin($("#viewer")); }));
$("#prev").addEventListener("click", () => show(shown - 1));
$("#next").addEventListener("click", () => show(shown + 1));
$("#viewer").addEventListener("keydown", e => { if (e.key === "ArrowLeft") show(shown - 1); if (e.key === "ArrowRight") show(shown + 1); });
let startX = null;
$("#viewer").addEventListener("touchstart", e => startX = e.touches.length === 1 ? e.touches[0].clientX : null, { passive: true });
$("#viewer").addEventListener("touchend", e => {
  if (startX == null) return; const d = e.changedTouches[0].clientX - startX;
  if (Math.abs(d) > 50) show(shown + (d < 0 ? 1 : -1));
});

/* ---------- navigation ---------- */
const nav = $("#nav"), burger = $("#burger");
const setNav = v => { nav.classList.toggle("open", v); burger.setAttribute("aria-expanded", v); };
burger.addEventListener("click", () => setNav(!nav.classList.contains("open")));
document.addEventListener("click", e => { if (!e.target.closest("#burger") && (e.target.closest("#nav a") || !e.target.closest("#nav"))) setNav(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setNav(false); });

/* ---------- contact details from CONFIG ---------- */
function contacts() {
  const enc = encodeURIComponent(CONFIG.mapQuery);
  const values = { address: CONFIG.address[lang], hours: CONFIG.hours[lang], phone: CONFIG.phoneShown || CONFIG.phone, whatsapp: CONFIG.whatsappShown || CONFIG.whatsapp, email: CONFIG.email };
  $$("[data-text]").forEach(e => e.textContent = values[e.dataset.text] || "");
  const has = { address: values.address, hours: values.hours, phone: CONFIG.phone, whatsapp: CONFIG.whatsapp, email: CONFIG.email, social: CONFIG.instagram || CONFIG.facebook || CONFIG.tiktok };
  $$("[data-row]").forEach(e => e.hidden = !has[e.dataset.row]);
  const link = (a, url, external) => { a.hidden = !url; if (!url) return; a.href = url; if (external) { a.target = "_blank"; a.rel = "noopener"; } };
  $$("[data-call]").forEach(a => link(a, CONFIG.phone && "tel:" + CONFIG.phone));
  $$("[data-wa]").forEach(a => link(a, CONFIG.whatsapp && "https://wa.me/" + CONFIG.whatsapp));
  $$("[data-mail]").forEach(a => link(a, CONFIG.email && "mailto:" + CONFIG.email));
  $$("[data-social]").forEach(a => link(a, CONFIG[a.dataset.social], true));
  $$("[data-directions]").forEach(a => link(a, CONFIG.mapQuery && `https://www.google.com/maps/dir/?api=1&destination=${enc}`, true));
  const src = `https://www.google.com/maps?q=${enc}&hl=${lang}&z=17&output=embed`;
  if (CONFIG.mapQuery && $("#map").getAttribute("src") !== src) $("#map").src = src;
}

/* ---------- scroll animations ---------- */
const moving = window.IntersectionObserver && !matchMedia("(prefers-reduced-motion: reduce)").matches;
const watcher = moving && new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach((e, i) => {
    e.target.style.setProperty("--d", Math.min(i, 5) * 0.09 + "s");
    e.target.classList.add("in"); watcher.unobserve(e.target);
  });
}, { rootMargin: "0px 0px -6% 0px" });
function reveal(selector) {
  if (!watcher) return;
  $$(selector).forEach(n => { n.classList.add("rv"); watcher.observe(n); });
}
/* once finished, remove the classes so hover effects work normally */
document.addEventListener("animationend", e => { if (e.animationName === "rise" || e.animationName === "unveil") e.target.classList.remove("rv"); });
reveal(".section h2, .section .sub, .about p, .specs li, .arch, .shot, .review, .info > div, .contact .actions, .map, .footer-in > *");

const bar = el("span", "progress"); $("#header").append(bar);
function onScroll() {
  const room = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${room > 0 ? Math.min(1, window.pageYOffset / room) : 0})`;
  $("#header").classList.toggle("scrolled", window.pageYOffset > 8);
}
window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
function bump() {
  ["#badge", "#cartbar"].forEach(s => { const n = $(s); n.classList.remove("bump"); void n.offsetWidth; n.classList.add("bump"); });
}

/* ---------- language ---------- */
function setLang(l) {
  lang = l; store.set("ibt-lang", l);
  document.documentElement.lang = l; document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  document.title = t("title");
  $$("[data-i18n]").forEach(e => e.textContent = t(e.dataset.i18n));
  $$("[data-i18n-alt]").forEach(e => e.alt = t(e.dataset.i18nAlt));
  $$("[data-i18n-aria]").forEach(e => e.setAttribute("aria-label", t(e.dataset.i18nAria)));
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === l));
  renderMenu(); renderCart(); contacts();
}
$$("[data-lang]").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
setLang(lang);

document.getElementById("nojs").remove();
