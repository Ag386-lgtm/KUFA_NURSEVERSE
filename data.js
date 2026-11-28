// =====================================================
// بيانات فروع كلية التمريض — جامعة الكوفة
// =====================================================

const BRANCHES = [
  {
    id:"fundamentals",
    num:"01",
    title:"فرع أساسيات التمريض",
    desc:"الفرع الذي يبني القاعدة العلمية والعملية لكل ممرض.",
    img:"assets/branches/fundamentals.png",
    introVideo:"https://www.youtube.com/embed/8DldaQAYVZg",
    practicalVideo:"https://www.youtube.com/embed/K4NMXb2ghL4",
    matchImages:[
      {img:"assets/match/fundamentals/stethoscope.png", name:"Stethoscope"},
      {img:"assets/match/fundamentals/syringe.png", name:"Syringe"},
      {img:"assets/match/fundamentals/sphygmomanometer.png", name:"Sphygmomanometer"},
      {img:"assets/match/fundamentals/thermometer.png", name:"Thermometer"},
      {img:"assets/match/fundamentals/gloves.png", name:"Gloves"},
      {img:"assets/match/fundamentals/mask.png", name:"Mask"}
    ],
    mcq:[
      {q:"الأداة المستخدمة لقياس ضغط الدم تسمى؟", options:["السماعة الطبية","جهاز ضغط الدم","ميزان الحرارة","الحقنة"], correct:1},
      {q:"الجهاز المستخدم لسماع أصوات القلب والرئتين؟", options:["السماعة الطبية","جهاز البخار","القسطرة","جهاز المراقبة"], correct:0},
      {q:"عند قياس الحرارة عن طريق الفم، متى يُمنع القياس؟", options:["بعد شرب سوائل ساخنة أو باردة مباشرة","بعد النوم","بعد الاستحمام فقط","لا يُمنع أبداً"], correct:0},
      {q:"الـ 5 Rights لا تشمل؟", options:["المريض الصحيح","لون الدواء","الجرعة الصحيحة","الوقت الصحيح"], correct:1},
      {q:"أفضل موقع لقياس النبض عند البالغ؟", options:["الشريان الكعبري في الرسغ","الشريان الفخذي","الشريان السباتي في الرقبة","الشريان المأبضي"], correct:0},
      {q:"التخلص من الإبر المستعملة يكون في؟", options:["صندوق الأدوات الحادة","سلة النفايات العادية","الجيب","المغسلة"], correct:0},
      {q:"ترتيب خطوات غسل اليدين يبدأ بـ؟", options:["بلل اليدين ثم الصابون","تجفيف اليدين أولاً","لبس القفازات أولاً","لا ترتيب محدد"], correct:0},
      {q:"الحقن الجلدي زاويته؟", options:["10–15 درجة","90 درجة","45 درجة","180 درجة"], correct:0},
      {q:"قبل إعطاء الدواء، أول خطوة هي؟", options:["التحقق من هوية المريض والوصفة","تحضير الإبرة","إعطاء الدواء بسرعة","سؤال المريض عن اسمه فقط"], correct:0},
      {q:"التعقيم يعني؟", options:["قتل كل الكائنات المجهرية","تقليل عدد البكتيريا فقط","غسل الأدوات بالماء","تجفيف الأدوات"], correct:0}
    ],
    tf:[
      {q:"النبض عند الأطفال أسرع من البالغين", correct:true},
      {q:"الترمومتر الزئبقي يُستخدم حالياً بكثرة", correct:false},
      {q:"الكمامة تحمي من رذاذ المريض", correct:true},
      {q:"الضغط الانقباضي هو الرقم السفلي", correct:false},
      {q:"غسل اليدين يكون قبل وبعد كل إجراء", correct:true},
      {q:"المحقنة تُعاد استخدامها بعد التعقيم", correct:false},
      {q:"الأكسجين يُعطى حسب وصف الطبيب", correct:true},
      {q:"قياس الحرارة الشرجي غير دقيق", correct:false},
      {q:"المراقبة المستمرة للمريض جزء من التمريض", correct:true},
      {q:"التوثيق في ملف المريض غير مهم", correct:false}
    ]
  },
  {
    id:"adults",
    num:"02",
    title:"فرع تمريض البالغين",
    desc:"رعاية شاملة للبالغين في مختلف الحالات الصحية.",
    img:"assets/branches/adults.png",
    introVideo:"https://www.youtube.com/embed/y5YtqfYxO_4",
    practicalVideo:"https://www.youtube.com/embed/8fqve3u4UUw",
    matchImages:[
      {img:"assets/match/adults/oxygen-mask.png", name:"Oxygen mask"},
      {img:"assets/match/adults/urinary-catheter.png", name:"Urinary catheter"},
      {img:"assets/match/adults/ecg-monitor.png", name:"ECG monitor"},
      {img:"assets/match/adults/iv-drip.png", name:"IV drip"},
      {img:"assets/match/adults/chest-tube.png", name:"Chest tube"}
    ],
    mcq:[
      {q:"المريض المصاب بضيق النفس نوضعه بوضعية؟", options:["فاولر (شبه الجلوس)","مستلقٍ تماماً","على البطن","مقلوب"], correct:0},
      {q:"مريض السكري إذا انخفض السكر عنده، ما أول علامة؟", options:["تعرق ورجفة","نعاس شديد","ارتفاع الحرارة","لا شيء"], correct:0},
      {q:"مريض قصور القلب نراقب بشكل يومي؟", options:["الوزن والسوائل","لون الشعر","الطول","عدد الأسنان"], correct:0},
      {q:"معدل السكر الطبيعي صائماً؟", options:["70–100 ملغم/دل","200–300 ملغم/دل","300–400 ملغم/دل","10–30 ملغم/دل"], correct:0},
      {q:"مريض القرحة المعدية يتجنب؟", options:["مضادات الالتهاب غير الستيرويدية","الماء","الخضار","النوم"], correct:0},
      {q:"أهم فحص لمريض يأخذ الوارفارين؟", options:["معدل السيولة INR","الوزن","الطول","لون البول فقط"], correct:0},
      {q:"وضعية المريض بعد التخدير العام؟", options:["جانبية","على البطن","واقفاً","مقلوب"], correct:0},
      {q:"مريض ألم صدر ضاغط يمتد للذراع، اشتباه؟", options:["جلطة قلبية","برد","صداع","وجع أسنان"], correct:0},
      {q:"مريض عنده قصور قلب، نقلل من؟", options:["الملح","الماء فقط","الخضار","الفواكه"], correct:0},
      {q:"مريض الربو يحتاج جهاز؟", options:["البخار (Nebulizer)","القسطرة","المغذي","جهاز الضغط"], correct:0}
    ],
    tf:[
      {q:"مريض السكري يحتاج فحص القدمين بانتظام", correct:true},
      {q:"الجلطة القلبية تحدث فقط للكبار بالعمر", correct:false},
      {q:"التدخين يزيد خطر أمراض القلب", correct:true},
      {q:"مريض الربو يجب أن يتجنب كل الرياضة", correct:false},
      {q:"الأكسجين قد يكون خطراً بجرعة زائدة", correct:true},
      {q:"مراقبة النبض غير مهمة لمريض القلب", correct:false},
      {q:"الغذاء الصحي يساعد في ضبط الضغط", correct:true},
      {q:"كل ألم صدر يعني جلطة", correct:false},
      {q:"مريض الفشل الكلوي يحتاج مراقبة السوائل", correct:true},
      {q:"الأنيميا تسبب تعباً وضيق نفس", correct:true}
    ],
    critical:{ // وحدة إضافية — قسم الحالات الحرجة
      title:"قسم الحالات الحرجة",
      subtitle:"Critical Care Nursing",
      text:`في عالمٍ لا يحتمل التأخير، حيث تكون كل ثانية ذات أهمية، وكل قرار يحمل مسؤولية كبيرة، يأتي فرع الحالات الحرجة ليكون أحد أهم المجالات المتقدمة في علوم التمريض.

يختص هذا الفرع برعاية المرضى الذين يعانون من حالات صحية خطيرة وغير مستقرة، ويحتاجون إلى مراقبة مستمرة وتدخلات تمريضية دقيقة ورعاية متخصصة داخل وحدات العناية المركزة.

يتعرف الطالب في هذا المجال على كيفية التعامل مع الحالات الحرجة، ومراقبة العلامات الحيوية، وتقييم الحالة الصحية للمريض، وفهم أجهزة المراقبة والتنفس الاصطناعي، والتعامل مع التغيرات المفاجئة في الحالة الصحية بالتعاون مع الفريق الطبي.

ماذا ستكتشف في هذا الفرع؟
• العناية المركزة (ICU).
• مراقبة العلامات الحيوية وتفسيرها.
• رعاية المرضى ذوي الحالات غير المستقرة.
• أجهزة التنفس الاصطناعي ومراقبة القلب.
• التمريض في حالات الطوارئ.
• الإنعاش القلبي الرئوي ومبادئ دعم الحياة.
• اتخاذ القرارات التمريضية السريعة والآمنة.

رسالتنا:
ليس التمريض في الحالات الحرجة مجرد مهارة طبية، بل هو علم ودقة ومسؤولية واستعداد دائم.
هنا تتحدى المعرفة أصعب الحالات، وهنا تتحول المهارة إلى أمل، والعلم إلى رعاية تنقذ الحياة.`,
      matchImages:[
        {img:"assets/match/critical/defibrillator.png", name:"Defibrillator"},
        {img:"assets/match/critical/airway.png", name:"Airway"},
        {img:"assets/match/critical/oxygen.png", name:"Oxygen"},
        {img:"assets/match/critical/syringe.png", name:"Syringe"},
        {img:"assets/match/critical/monitor.png", name:"Monitor"}
      ],
      mcq:[
        {q:"أول خطوة عند رؤية شخص فاقد الوعي ولا يتنفس؟", options:["التأكد من الأمان ثم طلب المساعدة وبدء الإنعاش","إعطاؤه ماء","تركه وحده","الانتظار"], correct:0},
        {q:"عدد الضغطات الصدرية في الدقيقة للبالغ أثناء الإنعاش؟", options:["100–120 ضغطة","40–60 ضغطة","20–30 ضغطة","200 ضغطة"], correct:0},
        {q:"نسبة الضغطات إلى التنفس في الإنعاش للبالغ؟", options:["30 ضغطة : 2 تنفس","15 ضغطة : 2 تنفس","5 ضغطات : 1 تنفس","10 ضغطات : 5 تنفس"], correct:0},
        {q:"عند نزيف شديد من الجرح، أول إجراء؟", options:["الضغط المباشر على الجرح","إعطاء ماء","ترك الجرح مكشوفاً","المشي"], correct:0},
        {q:"عند اختناق شخص واعٍ، نستخدم؟", options:["مناورة هايمليك","إعطاء ماء","تركه","النوم"], correct:0},
        {q:"عند حرق، أول إجراء؟", options:["تبريد المنطقة بالماء","وضع ثلج مباشرة","تغطية بقطن","دهن زيت"], correct:0},
        {q:"علامات الصدمة (Shock) تشمل؟", options:["شحوب وتعرق ونبض سريع","احمرار وارتفاع حرارة","نعاس فقط","لا علامات"], correct:0},
        {q:"جهاز الصدمات الكهربائية (AED) يُستخدم؟", options:["عند توقف القلب","عند الصداع","عند الكسر","عند الحرق"], correct:0},
        {q:"عند فقدان وعي شخص مع تنفس طبيعي، نضعه في؟", options:["وضعية الإفاقة الجانبية","على البطن","مقلوباً","واقفاً"], correct:0},
        {q:"إذا كان الشخص لا يتنفس، هل نعطيه ماء؟", options:["لا، نبدأ الإنعاش","نعم","نعم بكمية قليلة","ننتظر"], correct:0}
      ],
      tf:[
        {q:"الـ CPR يبدأ فوراً عند توقف القلب", correct:true},
        {q:"نعطي ماء لمريض فاقد الوعي", correct:false},
        {q:"الضغط المباشر يوقف النزيف", correct:true},
        {q:"الحروق نغطيها بثلج مباشرة", correct:false},
        {q:"AED يستخدم مع CPR", correct:true}
      ]
    }
  },
  {
    id:"microbiology",
    num:"03",
    title:"فرع الأحياء المجهرية",
    desc:"عالم الكائنات الدقيقة وأثرها في الصحة والمرض.",
    img:"assets/branches/microbiology.png",
    introVideo:"https://www.youtube.com/embed/kFLZlnhL7UA",
    practicalVideo:"https://www.youtube.com/embed/kv62bEB582A",
    matchImages:[
      {img:"assets/match/microbiology/cocci.png", name:"بكتيريا كروية Cocci"},
      {img:"assets/match/microbiology/bacilli.png", name:"عصوية Bacilli"},
      {img:"assets/match/microbiology/spirilla.png", name:"بكتيريا حلزونية Spirilla"},
      {img:"assets/match/microbiology/virus.png", name:"Virus"},
      {img:"assets/match/microbiology/fungus.png", name:"Fungus"}
    ],
    mcq:[
      {q:"البكتيريا الكروية تسمى؟", options:["Bacilli","Cocci","Spirilla","Vibrio"], correct:1},
      {q:"الملاريا تسببها؟", options:["بكتيريا Mycobacterium","طفيلي Plasmodium","فيروس Influenza","فطر Candida"], correct:1},
      {q:"السل تسببه؟", options:["بكتيريا Mycobacterium","بكتيريا Staph","فيروس HIV","طفيلي Plasmodium"], correct:0},
      {q:"الفطريات تعالج بـ؟", options:["مضادات حيوية","مضادات فيروسية","مضادات فطرية","مسكنات"], correct:2},
      {q:"الفيروسات تعالج بـ؟", options:["مضادات حيوية","مضادات فيروسية","مضادات فطرية","لقاحات فقط"], correct:1},
      {q:"البكتيريا تعالج بـ؟", options:["مضادات حيوية","مضادات فيروسية","مضادات فطرية","مضادات طفيلية"], correct:0},
      {q:"أكثر طريقة لنقل العدوى بالمستشفى؟", options:["الهواء","اليدين","الماء","الطعام"], correct:1},
      {q:"التعقيم يقتل؟", options:["البكتيريا فقط","الفيروسات فقط","كل الكائنات المجهرية","الفطريات فقط"], correct:2},
      {q:"البكتيريا العصوية تسمى؟", options:["Cocci","Bacilli","Spirilla","Vibrio"], correct:1},
      {q:"البكتيريا الحلزونية تسمى؟", options:["Cocci","Bacilli","Spirilla","Vibrio"], correct:2}
    ],
    tf:[
      {q:"المضاد الحيوي يعالج الفيروسات", correct:false},
      {q:"غسل اليدين يقلل العدوى", correct:true},
      {q:"البكتيريا كائن حي وحيد الخلية", correct:true},
      {q:"الفطريات تسبب أمراض جلدية", correct:true},
      {q:"التعقيم والتطهير نفس الشيء", correct:false}
    ]
  },
  {
    id:"pediatrics",
    num:"04",
    title:"فرع تمريض الأطفال",
    desc:"رعاية صحية متخصصة للأطفال وحديثي الولادة.",
    img:"assets/branches/pediatrics.png",
    introVideo:"https://www.youtube.com/embed/c3u8lpq5Eq0",
    practicalVideo:"https://www.youtube.com/embed/UeKyw2ss_Rw",
    matchImages:[
      {img:"assets/match/pediatrics/incubator.png", name:"Incubator"},
      {img:"assets/match/pediatrics/infant-scale.png", name:"Infant scale"},
      {img:"assets/match/pediatrics/pacifier.png", name:"Pacifier"},
      {img:"assets/match/pediatrics/vaccine.png", name:"Vaccine"},
      {img:"assets/match/pediatrics/crib.png", name:"Crib"}
    ],
    mcq:[
      {q:"معدل نبض الطفل حديث الولادة؟", options:["120–160","60–80","40–60","180–200"], correct:0},
      {q:"عدد أسنان الطفل اللبنية؟", options:["20 سناً","32 سناً","10 أسنان","15 سناً"], correct:0},
      {q:"أفضل غذاء للرضيع في أول 6 أشهر؟", options:["حليب الأم","الحليب الصناعي","الماء","العصائر"], correct:0},
      {q:"وزن الطفل الطبيعي عند الولادة؟", options:["2.5–4 كغم","1–2 كغم","5–6 كغم","أقل من 1 كغم"], correct:0},
      {q:"علامة الجفاف عند الطفل؟", options:["قلة التبول","زيادة الوزن","كثرة النوم","ارتفاع الطول"], correct:0},
      {q:"الطفل يبدأ المشي عادة بين؟", options:["12–15 شهراً","3–5 أشهر","6–8 أشهر","24 شهراً"], correct:0},
      {q:"التطعيم ضد شلل الأطفال يُعطى؟", options:["فموياً","بالعضل","تحت الجلد","بالوريد"], correct:0},
      {q:"الحرارة عند الطفل تُقاس غالباً؟", options:["تحت الإبط أو شرجياً","عن طريق الأذن فقط","عن طريق الفم فقط","لا تُقاس"], correct:0},
      {q:"طفل عنده تشنجات وحرارة عالية، أول إجراء؟", options:["خفض الحرارة وحماية الطفل","إعطاء ماء","تركه وحده","تغيير ملابسه فقط"], correct:0},
      {q:"طفل ابتلع جسماً غريباً ويسعل بشدة؟", options:["تشجيع السعال أو مناورة هايمليك","إعطاء ماء","تركه","النوم"], correct:0}
    ],
    tf:[
      {q:"الطفل يحتاج تطعيمات دورية", correct:true},
      {q:"الرضاعة الصناعية أفضل من الطبيعية دائماً", correct:false},
      {q:"الطفل الخديج يحتاج رعاية خاصة", correct:true},
      {q:"الطفل لا يتأثر ببيئة المشفى", correct:false},
      {q:"اللعب مهم لنمو الطفل", correct:true},
      {q:"كل طفل يحتاج نفس كمية الغذاء", correct:false},
      {q:"الحمى عند الطفل تُعالج بالكمادات", correct:true},
      {q:"الإسهال عند الطفل لا يحتاج تعويض سوائل", correct:false},
      {q:"التطعيم الثلاثي يشمل الحصبة والنكاف والحصبة الألمانية", correct:true},
      {q:"الطفل يحتاج نوماً أقل من البالغ", correct:false}
    ]
  },
  {
    id:"maternal",
    num:"05",
    title:"فرع تمريض الأم والوليد",
    desc:"رعاية الأم الحامل والوليد في جميع المراحل.",
    img:"assets/branches/maternal.png",
    introVideo:"https://www.youtube.com/embed/JEG1u24Qtyw",
    practicalVideo:"https://www.youtube.com/embed/-3dZKrVMy48",
    matchImages:[
      {img:"assets/match/maternal/ultrasound.png", name:"Ultrasound سونار"},
      {img:"assets/match/maternal/contraceptive-pills.png", name:"Contraceptive pills"},
      {img:"assets/match/maternal/speculum.png", name:"Speculum منظار رحم"},
      {img:"assets/match/maternal/fetal-monitor.png", name:"Fetal monitor"},
      {img:"assets/match/maternal/delivery-bed.png", name:"Delivery bed"},
      {img:"assets/match/maternal/pregnancy-test.png", name:"Pregnancy test"}
    ],
    mcq:[
      {q:"مدة الحمل الطبيعية؟", options:["40 أسبوعاً","20 أسبوعاً","60 أسبوعاً","30 أسبوعاً"], correct:0},
      {q:"أهم فيتامين يُعطى قبل وأثناء الحمل؟", options:["حمض الفوليك","فيتامين د","فيتامين ج","الحديد فقط"], correct:0},
      {q:"المعدل الطبيعي لنبض الجنين؟", options:["120–160","60–80","40–60","200–220"], correct:0},
      {q:"علامات ما قبل تسمم الحمل؟", options:["ارتفاع الضغط + زلال بالبول + تورم","انخفاض الضغط","نقص الوزن","لا علامات"], correct:0},
      {q:"كم يستمر النفاس عادة؟", options:["4–6 أسابيع","يوم واحد","3 أيام","سنة"], correct:0},
      {q:"أول علامة لبدء المخاض؟", options:["انقباضات منتظمة متزايدة","نوم عميق","فقدان الشهية","صداع"], correct:0},
      {q:"ما يُعطى للأم بعد الولادة لمنع النزيف؟", options:["أوكسيتوسين","مسكن","مضاد حيوي","فيتامين ج"], correct:0},
      {q:"أهم فحص للكشف المبكر عن سرطان عنق الرحم؟", options:["مسحة عنق الرحم","فحص الدم","الأشعة السينية","السونار"], correct:0},
      {q:"أفضل وضعية للرضاعة الطبيعية؟", options:["الجلوس مع دعم الظهر والطفل ملاصق","الوقوف","النوم على البطن","المشي"], correct:0},
      {q:"امرأة حامل بنزيف مهبلي وتشنجات، أول إجراء؟", options:["استلقاء وطلب مساعدة فورية","المشي","شرب ماء","النوم"], correct:0}
    ],
    tf:[
      {q:"الحمل خارج الرحم حالة خطرة", correct:true},
      {q:"الرضاعة الطبيعية تمنع الحمل دائماً", correct:false},
      {q:"فحص السونار يساعد في متابعة الحمل", correct:true},
      {q:"تسمم الحمل يحدث فقط بعد الولادة", correct:false},
      {q:"الحامل تحتاج متابعة ضغط الدم", correct:true},
      {q:"الولادة القيصرية أسهل من الطبيعية دائماً", correct:false},
      {q:"التغذية الجيدة مهمة للحامل", correct:true},
      {q:"النزيف بعد الولادة غير خطير", correct:false},
      {q:"الحامل تحتاج فحص سكر الحمل", correct:true},
      {q:"الراحة الكاملة مطلوبة طوال الحمل", correct:false}
    ]
  },
  {
    id:"psychiatric",
    num:"06",
    title:"فرع التمريض النفسي",
    desc:"الصحة النفسية جزء لا يتجزأ من الصحة العامة.",
    img:"assets/branches/psychiatric.png",
    introVideo:"https://www.youtube.com/embed/hoKOJDbIvmk",
    practicalVideo:"https://www.youtube.com/embed/CFjUdjwENRk",
    matchImages:[
      {img:"assets/match/psychiatric/brain.png", name:"Brain"},
      {img:"assets/match/psychiatric/sedatives.png", name:"Sedatives"},
      {img:"assets/match/psychiatric/psychotherapy.png", name:"Psychotherapy"},
      {img:"assets/match/psychiatric/depression.png", name:"Depression"},
      {img:"assets/match/psychiatric/ocd.png", name:"OCD الوسواس القهري"},
      {img:"assets/match/psychiatric/calm-room.png", name:"Calm room"}
    ],
    mcq:[
      {q:"المرض النفسي هو؟", options:["ضعف شخصية","حالة صحية تحتاج فهم وعلاج","جنون","عقاب"], correct:1},
      {q:"أفضل أسلوب للتعامل مع المريض النفسي؟", options:["الاستهزاء","الإصغاء بدون حكم","التجاهل","الصراخ"], correct:1},
      {q:"الاكتئاب من علاماته؟", options:["حزن مستمر وفقدان الاهتمام","فرح زائد","نشاط مفرط","لا شيء"], correct:0},
      {q:"الهلوسة السمعية تعني؟", options:["سماع أصوات لا يسمعها الآخرون","ضعف السمع","صعوبة الكلام","عمى"], correct:0},
      {q:"العلاج الجماعي (Group therapy) هو؟", options:["جلسة فردية","جلسة مع عدة مرضى معاً","دواء فقط","عزل"], correct:1},
      {q:"من أهم مهارات الممرض النفسي؟", options:["الصبر والإصغاء","السرعة فقط","الصمت الدائم","التجاهل"], correct:0},
      {q:"المريض النفسي يحتاج أولاً؟", options:["دواء فقط","احترام وأمان","عزل","عقاب"], correct:1},
      {q:"متلازمة داون تسمى؟", options:["متلازمة الحب","متلازمة الألم","متلازمة الخوف","متلازمة الغضب"], correct:0},
      {q:"معهد الأمل يختص بـ؟", options:["الصم والبكم","المكفوفين","المسنين","الأطفال"], correct:0},
      {q:"دار المسنين تقدم؟", options:["رعاية وحب للمسنين","تعليم فقط","علاج نفسي فقط","لا شيء"], correct:0}
    ],
    tf:[
      {q:"الصحة النفسية لا تقل أهمية عن الصحة الجسدية", correct:true},
      {q:"يجب على الممرض النفسي الاستماع للمريض باهتمام دون إصدار الأحكام", correct:true},
      {q:"الاكتئاب مجرد حالة حزن عابرة ولا يحتاج إلى اهتمام", correct:false},
      {q:"من واجبات الممرض النفسي المحافظة على سرية معلومات المريض", correct:true},
      {q:"يمكن أن يعاني أي شخص من اضطرابات نفسية بغض النظر عن عمره", correct:true},
      {q:"يجب السخرية من المريض النفسي حتى يتخلص من خوفه", correct:false},
      {q:"التواصل الجيد يساعد على بناء الثقة بين الممرض والمريض", correct:true},
      {q:"الهلوسة هي إدراك أشياء غير موجودة في الواقع", correct:true},
      {q:"العلاج النفسي والدعم الاجتماعي قد يساعدان في تحسين حالة المريض", correct:true},
      {q:"يجب تجاهل مشاعر المريض النفسي وعدم الاهتمام بها", correct:false}
    ]
  },
  {
    id:"community",
    num:"07",
    title:"فرع صحة المجتمع",
    desc:"الوقاية وتعزيز الصحة على مستوى المجتمع.",
    img:"assets/branches/community.png",
    introVideo:"https://www.youtube.com/embed/NUE33nEIWhw",
    practicalVideo:"https://www.youtube.com/embed/O7PMpTfzuMU",
    matchImages:[
      {img:"assets/match/community/vaccine.png", name:"Vaccine"},
      {img:"assets/match/community/soap.png", name:"Soap"},
      {img:"assets/match/community/mosquito-net.png", name:"Mosquito net"},
      {img:"assets/match/community/clean-water.png", name:"Clean water"}
    ],
    mcq:[
      {q:"أهم إجراء للوقاية من العدوى؟", options:["غسل اليدين","لبس الكمامة فقط","الأكل الجيد","النوم مبكراً"], correct:0},
      {q:"الملاريا تنتقل بواسطة؟", options:["البعوض","الهواء","الماء","الطعام"], correct:0},
      {q:"الكوليرا تنتقل عن طريق؟", options:["الماء الملوث","الهواء","اللمس","البعوض"], correct:0},
      {q:"السل ينتقل عن طريق؟", options:["الرذاذ التنفسي","الماء","الطعام","الدم فقط"], correct:0},
      {q:"التطعيم يحمي من؟", options:["الأمراض المعدية","الحوادث","الكسور","لا شيء"], correct:0},
      {q:"أكثر فئة تحتاج رعاية صحية؟", options:["الأمهات والأطفال","الشباب فقط","الرياضيون","لا فرق"], correct:0},
      {q:"ماء الشرب يجب أن يكون؟", options:["نظيفاً ومعالجاً","بارداً فقط","ملوّناً","ساكناً"], correct:0},
      {q:"التثقيف الصحي يهدف إلى؟", options:["تغيير السلوك الصحي","بيع الأدوية","بناء المستشفيات","لا شيء"], correct:0},
      {q:"الوقاية من الأمراض تكون؟", options:["أرخص وأقوى من العلاج","أغلى من العلاج","غير مهمة","صعبة"], correct:0},
      {q:"التخلص الآمن من النفايات يقلل؟", options:["انتشار العدوى","الطعام","الماء","الهواء"], correct:0}
    ],
    tf:[
      {q:"غسل اليدين بالماء والصابون يساعد على الوقاية من الأمراض", correct:true},
      {q:"التطعيمات تساعد على حماية الإنسان من بعض الأمراض المعدية", correct:true},
      {q:"شرب الماء النظيف ضروري للحفاظ على صحة الإنسان", correct:true},
      {q:"التدخين لا يؤثر على صحة الإنسان", correct:false},
      {q:"من أهداف تمريض صحة المجتمع الوقاية من الأمراض وتعزيز الصحة", correct:true},
      {q:"التخلص الصحيح من النفايات يساعد على حماية البيئة والصحة العامة", correct:true},
      {q:"التغذية الصحية لا تؤثر على صحة الجسم", correct:false},
      {q:"ممارسة النشاط البدني بانتظام تساعد على المحافظة على الصحة", correct:true},
      {q:"زيارة المراكز الصحية تكون فقط عند الإصابة بمرض خطير", correct:false},
      {q:"التوعية الصحية تساعد أفراد المجتمع على اتباع العادات الصحية السليمة", correct:true}
    ]
  }
];

// دوال مساعدة
function getBranchById(id){ return BRANCHES.find(b=>b.id===id); }
