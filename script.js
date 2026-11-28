/* ═══════════════= إعدادات عامة ═══════════════ */
const state = {
  currentDept: null,
  matchGame: { pairs: [], selectedImage: null, selectedName: null, correct: 0, total: 0, finished: false },
  mcq: { questions: [], index: 0, correct: 0, finished: false },
  tf: { questions: [], index: 0, correct: 0, finished: false }
};

/* ═══════════════ الصور المشتركة للأزرار ═══════════════ */
const BTN_IMGS = {
  intro: 'file_00000000a3888210b1d228af5969c4fe.png',
  practical: 'file_00000000fa80821082c25674088705ee.png',
  events: 'file_0000000022108210a168a58cb90d17ed.png'
};

/* ═══════════════ بيانات الفروع السبعة ═══════════════ */
const DEPARTMENTS = {
  basics: {
    title: 'قسم أساسيات التمريض',
    desc: 'اكتشف الفرع وتعرّف على أهم مهاراته وتطبيقاته العملية.',
    videos: {
      intro: 'https://www.youtube.com/embed/8DldaQAYVZg',
      practical: 'https://www.youtube.com/embed/K4NMXb2ghL4'
    },
    matchPairs: [
      { img: 'file_00000000be0481f4a1c9de88770604ff.png', name: 'Stethoscope' },
      { img: 'file_00000000cb0482108bfaa40cc5dc106c.png', name: 'Syringe' },
      { img: 'file_0000000065b88210a4b9de4c4986ba29.png', name: 'Sphygmomanometer' },
      { img: 'file_000000006434821096e1647c64c18e15.png', name: 'Thermometer' },
      { img: 'file_000000004e2481f48262d541b716ef59.png', name: 'Gloves' },
      { img: 'file_00000000d88c82108c27ec42b19a5f1a.png', name: 'Mask' }
    ],
    mcq: [
      { q: 'الأداة المستخدمة لقياس ضغط الدم تسمى؟', o: ['السماعة الطبية','جهاز ضغط الدم','ميزان الحرارة','الحقنة'], a: 1 },
      { q: 'الجهاز المستخدم لسماع أصوات القلب والرئتين؟', o: ['السماعة الطبية','جهاز البخار','القسطرة','جهاز المراقبة'], a: 0 },
      { q: 'عند قياس الحرارة عن طريق الفم، متى يُمنع القياس؟', o: ['بعد شرب سوائل ساخنة أو باردة مباشرة','بعد النوم','بعد الاستحمام فقط','لا يُمنع أبداً'], a: 0 },
      { q: 'الـ 5 Rights لا تشمل؟', o: ['المريض الصحيح','لون الدواء','الجرعة الصحيحة','الوقت الصحيح'], a: 1 },
      { q: 'أفضل موقع لقياس النبض عند البالغ؟', o: ['الشريان الكعبري في الرسغ','الشريان الفخذي','الشريان السباتي في الرقبة','الشريان المأبضي'], a: 0 },
      { q: 'التخلص من الإبر المستعملة يكون في؟', o: ['صندوق الأدوات الحادة','سلة النفايات العادية','الجيب','المغسلة'], a: 0 },
      { q: 'ترتيب خطوات غسل اليدين يبدأ بـ؟', o: ['بلل اليدين ثم الصابون','تجفيف اليدين أولاً','لبس القفازات أولاً','لا ترتيب محدد'], a: 0 },
      { q: 'الحقن الجلدي زاويته؟', o: ['10–15 درجة','90 درجة','45 درجة','180 درجة'], a: 0 },
      { q: 'قبل إعطاء الدواء، أول خطوة هي؟', o: ['التحقق من هوية المريض والوصفة','تحضير الإبرة','إعطاء الدواء بسرعة','سؤال المريض عن اسمه فقط'], a: 0 },
      { q: 'التعقيم يعني؟', o: ['قتل كل الكائنات المجهرية','تقليل عدد البكتيريا فقط','غسل الأدوات بالماء','تجفيف الأدوات'], a: 0 }
    ],
    tf: [
      { q: 'النبض عند الأطفال أسرع من البالغين', a: true },
      { q: 'الترمومتر الزئبقي يُستخدم حالياً بكثرة', a: false },
      { q: 'الكمامة تحمي من رذاذ المريض', a: true },
      { q: 'الضغط الانقباضي هو الرقم السفلي', a: false },
      { q: 'غسل اليدين يكون قبل وبعد كل إجراء', a: true },
      { q: 'المحقنة تُعاد استخدامها بعد التعقيم', a: false },
      { q: 'الأكسجين يُعطى حسب وصف الطبيب', a: true },
      { q: 'قياس الحرارة الشرجي غير دقيق', a: false },
      { q: 'المراقبة المستمرة للمريض جزء من التمريض', a: true },
      { q: 'التوثيق في ملف المريض غير مهم', a: false }
    ]
  },

  adult: {
    title: 'قسم تمريض البالغين',
    desc: 'اكتشف الفرع وتعرّف على أهم مهاراته وتطبيقاته العملية.',
    hasCritical: true,
    videos: {
      intro: 'https://www.youtube.com/embed/y5YtqfYxO_4',
      practical: 'https://www.youtube.com/embed/8fqve3u4UUw'
    },
    matchPairs: [
      { img: 'file_00000000264081f494a07cb5a0346ac2.png', name: 'Oxygen mask' },
      { img: 'file_00000000d29c81f49e2897744cd017d6.png', name: 'Urinary catheter' },
      { img: 'file_00000000b0008210a1bc83bcab4a4c62.png', name: 'ECG monitor' },
      { img: 'file_000000000f9081f4bfc4466ec355f79e.png', name: 'IV drip' },
      { img: 'file_0000000050b882109939bec00424d25a.png', name: 'Chest tube' }
    ],
    mcq: [
      { q: 'المريض المصاب بضيق النفس نوضعه بوضعية؟', o: ['فاولر (شبه الجلوس)','مستلقٍ تماماً','على البطن','مقلوب'], a: 0 },
      { q: 'مريض السكري إذا انخفض السكر عنده، ما أول علامة؟', o: ['تعرق ورجفة','نعاس شديد','ارتفاع الحرارة','لا شيء'], a: 0 },
      { q: 'مريض قصور القلب نراقب بشكل يومي؟', o: ['الوزن والسوائل','لون الشعر','الطول','عدد الأسنان'], a: 0 },
      { q: 'معدل السكر الطبيعي صائماً؟', o: ['70–100 ملغم/دل','200–300 ملغم/دل','300–400 ملغم/دل','10–30 ملغم/دل'], a: 0 },
      { q: 'مريض القرحة المعدية يتجنب؟', o: ['مضادات الالتهاب غير الستيرويدية','الماء','الخضار','النوم'], a: 0 },
      { q: 'أهم فحص لمريض يأخذ الوارفارين؟', o: ['معدل السيولة INR','الوزن','الطول','لون البول فقط'], a: 0 },
      { q: 'وضعية المريض بعد التخدير العام؟', o: ['جانبية','على البطن','واقفاً','مقلوب'], a: 0 },
      { q: 'مريض ألم صدر ضاغط يمتد للذراع، اشتباه؟', o: ['جلطة قلبية','برد','صداع','وجع أسنان'], a: 0 },
      { q: 'مريض عنده قصور قلب، نقلل من؟', o: ['الملح','الماء فقط','الخضار','الفواكه'], a: 0 },
      { q: 'مريض الربو يحتاج جهاز؟', o: ['البخار (Nebulizer)','القسطرة','المغذي','جهاز الضغط'], a: 0 }
    ],
    tf: [
      { q: 'مريض السكري يحتاج فحص القدمين بانتظام', a: true },
      { q: 'الجلطة القلبية تحدث فقط للكبار بالعمر', a: false },
      { q: 'التدخين يزيد خطر أمراض القلب', a: true },
      { q: 'مريض الربو يجب أن يتجنب كل الرياضة', a: false },
      { q: 'الأكسجين قد يكون خطراً بجرعة زائدة', a: true },
      { q: 'مراقبة النبض غير مهمة لمريض القلب', a: false },
      { q: 'الغذاء الصحي يساعد في ضبط الضغط', a: true },
      { q: 'كل ألم صدر يعني جلطة', a: false },
      { q: 'مريض الفشل الكلوي يحتاج مراقبة السوائل', a: true },
      { q: 'الأنيميا تسبب تعباً وضيق نفس', a: true }
    ]
  },

  micro: {
    title: 'قسم الأحياء المجهرية',
    desc: 'اكتشف الفرع وتعرّف على أهم مهاراته وتطبيقاته العملية.',
    videos: {
      intro: 'https://www.youtube.com/embed/kFLZlnhL7UA',
      practical: 'https://www.youtube.com/embed/kv62bEB582A'
    },
    matchPairs: [
      { img: 'file_00000000c3208210b08af52df19e636c.png', name: 'بكتيريا كروية Cocci' },
      { img: 'file_0000000037b88210bba5db7e90a6ebb4.png', name: 'عصوية Bacilli' },
      { img: 'file_0000000051e48210812070669c721303.png', name: 'بكتيريا حلزونية Spirilla' },
      { img: 'file_00000000f1048210920fcc1afb3479e4.png', name: 'Virus' },
      { img: 'file_000000007ee882109ebc7430db984d75.png', name: 'Fungus' }
    ],
    mcq: [
      { q: 'البكتيريا الكروية تسمى؟', o: ['Bacilli','Cocci','Spirilla','Vibrio'], a: 1 },
      { q: 'الملاريا تسببها؟', o: ['بكتيريا Mycobacterium','طفيلي Plasmodium','فيروس Influenza','فطر Candida'], a: 1 },
      { q: 'السل تسببه؟', o: ['بكتيريا Mycobacterium','بكتيريا Staph','فيروس HIV','طفيلي Plasmodium'], a: 0 },
      { q: 'الفطريات تعالج بـ؟', o: ['مضادات حيوية','مضادات فيروسية','مضادات فطرية','مسكنات'], a: 2 },
      { q: 'الفيروسات تعالج بـ؟', o: ['مضادات حيوية','مضادات فيروسية','مضادات فطرية','لقاحات فقط'], a: 1 },
      { q: 'البكتيريا تعالج بـ؟', o: ['مضادات حيوية','مضادات فيروسية','مضادات فطرية','مضادات طفيلية'], a: 0 },
      { q: 'أكثر طريقة لنقل العدوى بالمستشفى؟', o: ['الهواء','اليدين','الماء','الطعام'], a: 1 },
      { q: 'التعقيم يقتل؟', o: ['البكتيريا فقط','الفيروسات فقط','كل الكائنات المجهرية','الفطريات فقط'], a: 2 },
      { q: 'البكتيريا العصوية تسمى؟', o: ['Cocci','Bacilli','Spirilla','Vibrio'], a: 1 },
      { q: 'البكتيريا الحلزونية تسمى؟', o: ['Cocci','Bacilli','Spirilla','Vibrio'], a: 2 }
    ],
    tf: [
      { q: 'المضاد الحيوي يعالج الفيروسات', a: false },
      { q: 'غسل اليدين يقلل العدوى', a: true },
      { q: 'البكتيريا كائن حي وحيد الخلية', a: true },
      { q: 'الفطريات تسبب أمراض جلدية', a: true },
      { q: 'التعقيم والتطهير نفس الشيء', a: false }
    ]
  },

  pediatric: {
    title: 'قسم تمريض الأطفال',
    desc: 'اكتشف الفرع وتعرّف على أهم مهاراته وتطبيقاته العملية.',
    videos: {
      intro: 'https://www.youtube.com/embed/c3u8lpq5Eq0',
      practical: 'https://www.youtube.com/embed/UeKyw2ss_Rw'
    },
    matchPairs: [
      { img: 'file_00000000015881f4bde1e8820885686f.png', name: 'Incubator' },
      { img: 'file_00000000ce9081f48f24fb7dc1d52119.png', name: 'Infant scale' },
      { img: 'file_0000000032c88210b27f425e141745d4.png', name: 'Pacifier' },
      { img: 'file_00000000aa6c81f4b0192bcc7df131a5.png', name: 'Vaccine' },
      { img: 'file_0000000068688210adccaea25bbf2f2b.png', name: 'Crib' }
    ],
    mcq: [
      { q: 'معدل نبض الطفل حديث الولادة؟', o: ['120–160','60–80','40–60','180–200'], a: 0 },
      { q: 'عدد أسنان الطفل اللبنية؟', o: ['20 سناً','32 سناً','10 أسنان','15 سناً'], a: 0 },
      { q: 'أفضل غذاء للرضيع في أول 6 أشهر؟', o: ['حليب الأم','الحليب الصناعي','الماء','العصائر'], a: 0 },
      { q: 'وزن الطفل الطبيعي عند الولادة؟', o: ['2.5–4 كغم','1–2 كغم','5–6 كغم','أقل من 1 كغم'], a: 0 },
      { q: 'علامة الجفاف عند الطفل؟', o: ['قلة التبول','زيادة الوزن','كثرة النوم','ارتفاع الطول'], a: 0 },
      { q: 'الطفل يبدأ المشي عادة بين؟', o: ['12–15 شهراً','3–5 أشهر','6–8 أشهر','24 شهراً'], a: 0 },
      { q: 'التطعيم ضد شلل الأطفال يُعطى؟', o: ['فموياً','بالعضل','تحت الجلد','بالوريد'], a: 0 },
      { q: 'الحرارة عند الطفل تُقاس غالباً؟', o: ['تحت الإبط أو شرجياً','عن طريق الأذن فقط','عن طريق الفم فقط','لا تُقاس'], a: 0 },
      { q: 'طفل عنده تشنجات وحرارة عالية، أول إجراء؟', o: ['خفض الحرارة وحماية الطفل','إعطاء ماء','تركه وحده','تغيير ملابسه فقط'], a: 0 },
      { q: 'طفل ابتلع جسماً غريباً ويسعل بشدة؟', o: ['تشجيع السعال أو مناورة هايمليك','إعطاء ماء','تركه','النوم'], a: 0 }
    ],
    tf: [
      { q: 'الطفل يحتاج تطعيمات دورية', a: true },
      { q: 'الرضاعة الصناعية أفضل من الطبيعية دائماً', a: false },
      { q: 'الطفل الخديج يحتاج رعاية خاصة', a: true },
      { q: 'الطفل لا يتأثر ببيئة المشفى', a: false },
      { q: 'اللعب مهم لنمو الطفل', a: true },
      { q: 'كل طفل يحتاج نفس كمية الغذاء', a: false },
      { q: 'الحمى عند الطفل تُعالج بالكمادات', a: true },
      { q: 'الإسهال عند الطفل لا يحتاج تعويض سوائل', a: false },
      { q: 'التطعيم الثلاثي يشمل الحصبة والنكاف والحصبة الألمانية', a: true },
      { q: 'الطفل يحتاج نوماً أقل من البالغ', a: false }
    ]
  },

  maternal: {
    title: 'قسم تمريض الأم والوليد',
    desc: 'اكتشف الفرع وتعرّف على أهم مهاراته وتطبيقاته العملية.',
    videos: {
      intro: 'https://www.youtube.com/embed/JEG1u24Qtyw',
      practical: 'https://www.youtube.com/embed/-3dZKrVMy48'
    },
    matchPairs: [
      { img: 'file_00000000a7088210bf0aa084d0b2eb03.png', name: 'Ultrasound سونار' },
      { img: 'file_000000004f0482108961d2d6239d42d5.png', name: 'Contraceptive pills' },
      { img: 'file_00000000174c821097306099667268e4.png', name: 'Speculum منظار رحم' },
      { img: 'file_00000000904c8210b26b854326805666.png', name: 'Fetal monitor' },
      { img: 'file_0000000005f08210bbc8e2d835ed1fde.png', name: 'Delivery bed' },
      { img: 'file_000000002a8c821095efb0f3e83d7c29.png', name: 'Pregnancy test' }
    ],
    mcq: [
      { q: 'مدة الحمل الطبيعية؟', o: ['40 أسبوعاً','20 أسبوعاً','60 أسبوعاً','30 أسبوعاً'], a: 0 },
      { q: 'أهم فيتامين يُعطى قبل وأثناء الحمل؟', o: ['حمض الفوليك','فيتامين د','فيتامين ج','الحديد فقط'], a: 0 },
      { q: 'المعدل الطبيعي لنبض الجنين؟', o: ['120–160','60–80','40–60','200–220'], a: 0 },
      { q: 'علامات ما قبل تسمم الحمل؟', o: ['ارتفاع الضغط + زلال بالبول + تورم','انخفاض الضغط','نقص الوزن','لا علامات'], a: 0 },
      { q: 'كم يستمر النفاس عادة؟', o: ['4–6 أسابيع','يوم واحد','3 أيام','سنة'], a: 0 },
      { q: 'أول علامة لبدء المخاض؟', o: ['انقباضات منتظمة متزايدة','نوم عميق','فقدان الشهية','صداع'], a: 0 },
      { q: 'ما يُعطى للأم بعد الولادة لمنع النزيف؟', o: ['أوكسيتوسين','مسكن','مضاد حيوي','فيتامين ج'], a: 0 },
      { q: 'أهم فحص للكشف المبكر عن سرطان عنق الرحم؟', o: ['مسحة عنق الرحم','فحص الدم','الأشعة السينية','السونار'], a: 0 },
      { q: 'أفضل وضعية للرضاعة الطبيعية؟', o: ['الجلوس مع دعم الظهر والطفل ملاصق','الوقوف','النوم على البطن','المشي'], a: 0 },
      { q: 'امرأة حامل بنزيف مهبلي وتشنجات، أول إجراء؟', o: ['استلقاء وطلب مساعدة فورية','المشي','شرب ماء','النوم'], a: 0 }
    ],
    tf: [
      { q: 'الحمل خارج الرحم حالة خطرة', a: true },
      { q: 'الرضاعة الطبيعية تمنع الحمل دائماً', a: false },
      { q: 'فحص السونار يساعد في متابعة الحمل', a: true },
      { q: 'تسمم الحمل يحدث فقط بعد الولادة', a: false },
      { q: 'الحامل تحتاج متابعة ضغط الدم', a: true },
      { q: 'الولادة القيصرية أسهل من الطبيعية دائماً', a: false },
      { q: 'التغذية الجيدة مهمة للحامل', a: true },
      { q: 'النزيف بعد الولادة غير خطير', a: false },
      { q: 'الحامل تحتاج فحص سكر الحمل', a: true },
      { q: 'الراحة الكاملة مطلوبة طوال الحمل', a: false }
    ]
  },

  mental: {
    title: 'قسم التمريض النفسي',
    desc: 'اكتشف الفرع وتعرّف على أهم مهاراته وتطبيقاته العملية.',
    videos: {
      intro: 'https://www.youtube.com/embed/hoKOJDbIvmk',
      practical: 'https://www.youtube.com/embed/CFjUdjwENRk'
    },
    matchPairs: [
      { img: 'file_000000002b1c82109cc69137bb7224ba.png', name: 'Brain' },
      { img: 'file_000000000178821091e05ee47a220ec2.png', name: 'Sedatives' },
      { img: 'file_0000000016108210b8143eb6bc0cccf3.png', name: 'Psychotherapy' },
      { img: 'file_00000000959082109fe882381b29de11.png', name: 'Depression' },
      { img: 'file_00000000841c821095c63ab1ee50cef0.png', name: 'OCD الوسواس القهري' },
      { img: 'file_0000000002bc8210bf3a74759866bd8f.png', name: 'Calm room' }
    ],
    mcq: [
      { q: 'المرض النفسي هو؟', o: ['ضعف شخصية','حالة صحية تحتاج فهم وعلاج','جنون','عقاب'], a: 1 },
      { q: 'أفضل أسلوب للتعامل مع المريض النفسي؟', o: ['الاستهزاء','الإصغاء بدون حكم','التجاهل','الصراخ'], a: 1 },
      { q: 'الاكتئاب من علاماته؟', o: ['حزن مستمر وفقدان الاهتمام','فرح زائد','نشاط مفرط','لا شيء'], a: 0 },
      { q: 'الهلوسة السمعية تعني؟', o: ['سماع أصوات لا يسمعها الآخرون','ضعف السمع','صعوبة الكلام','عمى'], a: 0 },
      { q: 'العلاج الجماعي (Group therapy) هو؟', o: ['جلسة فردية','جلسة مع عدة مرضى معاً','دواء فقط','عزل'], a: 1 },
      { q: 'من أهم مهارات الممرض النفسي؟', o: ['الصبر والإصغاء','السرعة فقط','الصمت الدائم','التجاهل'], a: 0 },
      { q: 'المريض النفسي يحتاج أولاً؟', o: ['دواء فقط','احترام وأمان','عزل','عقاب'], a: 1 },
      { q: 'متلازمة داون تسمى؟', o: ['متلازمة الحب','متلازمة الألم','متلازمة الخوف','متلازمة الغضب'], a: 0 },
      { q: 'معهد الأمل يختص بـ؟', o: ['الصم والبكم','المكفوفين','المسنين','الأطفال'], a: 0 },
      { q: 'دار المسنين تقدم؟', o: ['رعاية وحب للمسنين','تعليم فقط','علاج نفسي فقط','لا شيء'], a: 0 }
    ],
    tf: [
      { q: 'الصحة النفسية لا تقل أهمية عن الصحة الجسدية', a: true },
      { q: 'يجب على الممرض النفسي الاستماع للمريض باهتمام دون إصدار الأحكام', a: true },
      { q: 'الاكتئاب مجرد حالة حزن عابرة ولا يحتاج إلى اهتمام', a: false },
      { q: 'من واجبات الممرض النفسي المحافظة على سرية معلومات المريض', a: true },
      { q: 'يمكن أن يعاني أي شخص من اضطرابات نفسية بغض النظر عن عمره', a: true },
      { q: 'يجب السخرية من المريض النفسي حتى يتخلص من خوفه', a: false },
      { q: 'التواصل الجيد يساعد على بناء الثقة بين الممرض والمريض', a: true },
      { q: 'الهلوسة هي إدراك أشياء غير موجودة في الواقع', a: true },
      { q: 'العلاج النفسي والدعم الاجتماعي قد يساعدان في تحسين حالة المريض', a: true },
      { q: 'يجب تجاهل مشاعر المريض النفسي وعدم الاهتمام بها', a: false }
    ]
  },

  community: {
    title: 'قسم صحة المجتمع',
    desc: 'اكتشف الفرع وتعرّف على أهم مهاراته وتطبيقاته العملية.',
    videos: {
      intro: 'https://www.youtube.com/embed/NUE33nEIWhw',
      practical: 'https://www.youtube.com/embed/O7PMpTfzuMU'
    },
    matchPairs: [
      { img: 'file_000000006fa082108b4ca138c329b98e.png', name: 'Vaccine' },
      { img: 'file_0000000038108210b3940c5c415b074a.png', name: 'Soap' },
      { img: 'file_000000008ab08210b3602f2eaea31c15.png', name: 'Mosquito net' },
      { img: 'file_00000000f15c821087f2b4f5038eb18a.png', name: 'Clean water' }
    ],
    mcq: [
      { q: 'أهم إجراء للوقاية من العدوى؟', o: ['غسل اليدين','لبس الكمامة فقط','الأكل الجيد','النوم مبكراً'], a: 0 },
      { q: 'الملاريا تنتقل بواسطة؟', o: ['البعوض','الهواء','الماء','الطعام'], a: 0 },
      { q: 'الكوليرا تنتقل عن طريق؟', o: ['الماء الملوث','الهواء','اللمس','البعوض'], a: 0 },
      { q: 'السل ينتقل عن طريق؟', o: ['الرذاذ التنفسي','الماء','الطعام','الدم فقط'], a: 0 },
      { q: 'التطعيم يحمي من؟', o: ['الأمراض المعدية','الحوادث','الكسور','لا شيء'], a: 0 },
      { q: 'أكثر فئة تحتاج رعاية صحية؟', o: ['الأمهات والأطفال','الشباب فقط','الرياضيون','لا فرق'], a: 0 },
      { q: 'ماء الشرب يجب أن يكون؟', o: ['نظيفاً ومعالجاً','بارداً فقط','ملوّناً','ساكناً'], a: 0 },
      { q: 'التثقيف الصحي يهدف إلى؟', o: ['تغيير السلوك الصحي','بيع الأدوية','بناء المستشفيات','لا شيء'], a: 0 },
      { q: 'الوقاية من الأمراض تكون؟', o: ['أرخص وأقوى من العلاج','أغلى من العلاج','غير مهمة','صعبة'], a: 0 },
      { q: 'التخلص الآمن من النفايات يقلل؟', o: ['انتشار العدوى','الطعام','الماء','الهواء'], a: 0 }
    ],
    tf: [
      { q: 'غسل اليدين بالماء والصابون يساعد على الوقاية من الأمراض', a: true },
      { q: 'التطعيمات تساعد على حماية الإنسان من بعض الأمراض المعدية', a: true },
      { q: 'شرب الماء النظيف ضروري للحفاظ على صحة الإنسان', a: true },
      { q: 'التدخين لا يؤثر على صحة الإنسان', a: false },
      { q: 'من أهداف تمريض صحة المجتمع الوقاية من الأمراض وتعزيز الصحة', a: true },
      { q: 'التخلص الصحيح من النفايات يساعد على حماية البيئة والصحة العامة', a: true },
      { q: 'التغذية الصحية لا تؤثر على صحة الجسم', a: false },
      { q: 'ممارسة النشاط البدني بانتظام تساعد على المحافظة على الصحة', a: true },
      { q: 'زيارة المراكز الصحية تكون فقط عند الإصابة بمرض خطير', a: false },
      { q: 'التوعية الصحية تساعد أفراد المجتمع على اتباع العادات الصحية السليمة', a: true }
    ]
  }
};

/* ═══════════════ بيانات الحالات الحرجة (داخل فرع البالغين) ═══════════════ */
const CRITICAL_DATA = {
  title: '04 — فرع الحالات الحرجة | Critical Care Nursing',
  intro: `في عالمٍ لا يحتمل التأخير، حيث تكون كل ثانية ذات أهمية، وكل قرار يحمل مسؤولية كبيرة، يأتي فرع الحالات الحرجة ليكون أحد أهم المجالات المتقدمة في علوم التمريض.

يختص هذا الفرع برعاية المرضى الذين يعانون من حالات صحية خطيرة وغير مستقرة، ويحتاجون إلى مراقبة مستمرة وتدخلات تمريضية دقيقة ورعاية متخصصة داخل وحدات العناية المركزة.

يتعرف الطالب في هذا المجال على كيفية التعامل مع الحالات الحرجة، ومراقبة العلامات الحيوية، وتقييم الحالة الصحية للمريض، وفهم أجهزة المراقبة والتنفس الاصطناعي، والتعامل مع التغيرات المفاجئة في الحالة الصحية بالتعاون مع الفريق الطبي.`,
  list: [
    'العناية المركزة (ICU).',
    'مراقبة العلامات الحيوية وتفسيرها.',
    'رعاية المرضى ذوي الحالات غير المستقرة.',
    'أجهزة التنفس الاصطناعي ومراقبة القلب.',
    'التمريض في حالات الطوارئ.',
    'الإنعاش القلبي الرئوي ومبادئ دعم الحياة.',
    'اتخاذ القرارات التمريضية السريعة والآمنة.'
  ],
  message: `ليس التمريض في الحالات الحرجة مجرد مهارة طبية، بل هو علم ودقة ومسؤولية واستعداد دائم.
هنا تتحدى المعرفة أصعب الحالات، وهنا تتحول المهارة إلى أمل، والعلم إلى رعاية تنقذ الحياة.`,
  games: {
    matchPairs: [
      { img: 'file_00000000e1388210bb7bba96b8bcce21.png', name: 'Defibrillator' },
      { img: 'file_00000000ab28821081926608a2e157bd.png', name: 'Airway' },
      { img: 'file_00000000a44c82108a5f20513181a3ad.png', name: 'Oxygen' },
      { img: 'file_000000000df08210bede4a15b65696aa.png', name: 'Syringe' },
      { img: 'file_000000002b588210be5378a5b2692d0b.png', name: 'Monitor' }
    ],
    mcq: [
      { q: 'أول خطوة عند رؤية شخص فاقد الوعي ولا يتنفس؟', o: ['التأكد من الأمان ثم طلب المساعدة وبدء الإنعاش','إعطاؤه ماء','تركه وحده','الانتظار'], a: 0 },
      { q: 'عدد الضغطات الصدرية في الدقيقة للبالغ أثناء الإنعاش؟', o: ['100–120 ضغطة','40–60 ضغطة','20–30 ضغطة','200 ضغطة'], a: 0 },
      { q: 'نسبة الضغطات إلى التنفس في الإنعاش للبالغ؟', o: ['30 ضغطة : 2 تنفس','15 ضغطة : 2 تنفس','5 ضغطات : 1 تنفس','10 ضغطات : 5 تنفس'], a: 0 },
      { q: 'عند نزيف شديد من الجرح، أول إجراء؟', o: ['الضغط المباشر على الجرح','إعطاء ماء','ترك الجرح مكشوفاً','المشي'], a: 0 },
      { q: 'عند اختناق شخص واعٍ، نستخدم؟', o: ['مناورة هايمليك','إعطاء ماء','تركه','النوم'], a: 0 },
      { q: 'عند حرق، أول إجراء؟', o: ['تبريد المنطقة بالماء','وضع ثلج مباشرة','تغطية بقطن','دهن زيت'], a: 0 },
      { q: 'علامات الصدمة (Shock) تشمل؟', o: ['شحوب وتعرق ونبض سريع','احمرار وارتفاع حرارة','نعاس فقط','لا علامات'], a: 0 },
      { q: 'جهاز الصدمات الكهربائية (AED) يُستخدم؟', o: ['عند توقف القلب','عند الصداع','عند الكسر','عند الحرق'], a: 0 },
      { q: 'عند فقدان وعي شخص مع تنفس طبيعي، نضعه في؟', o: ['وضعية الإفاقة الجانبية','على البطن','مقلوباً','واقفاً'], a: 0 },
      { q: 'إذا كان الشخص لا يتنفس، هل نعطيه ماء؟', o: ['لا، نبدأ الإنعاش','نعم','نعم بكمية قليلة','ننتظر'], a: 0 }
    ],
    tf: [
      { q: 'الـ CPR يبدأ فوراً عند توقف القلب', a: true },
      { q: 'نعطي ماء لمريض فاقد الوعي', a: false },
      { q: 'الضغط المباشر يوقف النزيف', a: true },
      { q: 'الحروق نغطيها بثلج مباشرة', a: false },
      { q: 'AED يستخدم مع CPR', a: true }
    ]
  }
};

/* ═══════════════ التنقل بين الصفحات ═══════════════ */
function showPage(id){
  document.querySelectorAll('.container').forEach(c => c.classList.remove('active'));
  const el = document.getElementById(id);
  if(el) el.classList.add('active');
  window.scrollTo({top:0, behavior:'smooth'});
  closeSidebar();

  if(id === 'deptPage' && state.currentDept){
    renderDeptPage(state.currentDept);
  }
}

function openDept(key){
  state.currentDept = key;
  showPage('deptPage');
}

/* ═══════════════ رسم صفحة الفرع ═══════════════ */
function renderDeptPage(key){
  const dept = DEPARTMENTS[key];
  if(!dept) return;

  document.getElementById('deptTitle').textContent = dept.title;
  document.getElementById('deptDesc').textContent = dept.desc;

  // قسم الحالات الحرجة
  const critBox = document.getElementById('criticalInfo');
  if(dept.hasCritical){
    critBox.style.display = 'block';
    critBox.innerHTML = `
      <h3>${CRITICAL_DATA.title}</h3>
      ${CRITICAL_DATA.intro.split('\n\n').map(p=>`<p>${p}</p>`).join('')}
      <h3>ماذا ستكتشف في هذا الفرع؟</h3>
      <ul>${CRITICAL_DATA.list.map(i=>`<li>${i}</li>`).join('')}</ul>
      <h3>رسالتنا</h3>
      ${CRITICAL_DATA.message.split('\n').map(p=>`<p>${p}</p>`).join('')}
    `;
  } else {
    critBox.style.display = 'none';
    critBox.innerHTML = '';
  }

  // الأزرار الثلاثة
  const actions = document.getElementById('deptActions');
  let html = `
    <div class="action-box" onclick="openVideo('${key}','intro')">
      <div class="action-img" style="background-image:url('${BTN_IMGS.intro}')"></div>
      <div class="action-body"><h3>01 — تعرّف على الفرع</h3><p>فيديو تعريفي بالفرع وأهدافه ومواده الدراسية.</p></div>
    </div>
    <div class="action-box" onclick="openVideo('${key}','practical')">
      <div class="action-img" style="background-image:url('${BTN_IMGS.practical}')"></div>
      <div class="action-body"><h3>02 — الجانب العملي</h3><p>فيديوهات المهارات والتطبيقات العملية.</p></div>
    </div>
    <div class="action-box" onclick="openGame('${key}', ${dept.hasCritical})">
      <div class="action-img" style="background-image:url('${BTN_IMGS.events}')"></div>
      <div class="action-body"><h3>03 — ساحة الفعاليات</h3><p>ثلاث مراحل من الألعاب والتحديات التعليمية.</p></div>
    </div>
  `;
  actions.innerHTML = html;
}

/* ═══════════════ الفيديو المنبثق ═══════════════ */
function openVideo(deptKey, type){
  const dept = DEPARTMENTS[deptKey];
  const url = dept.videos[type];
  document.getElementById('videoIframe').src = url + '?autoplay=1';
  document.getElementById('videoModal').classList.add('open');
}
function closeVideo(){
  document.getElementById('videoIframe').src = '';
  document.getElementById('videoModal').classList.remove('open');
}

/* ═══════════════ الألعاب ═══════════════ */
function openGame(deptKey, isCritical){
  const data = isCritical ? CRITICAL_DATA.games : DEPARTMENTS[deptKey];
  const gameData = {
    matchPairs: isCritical ? data.matchPairs : data.matchPairs,
    mcq: isCritical ? data.mcq : data.mcq,
    tf: isCritical ? data.tf : data.tf
  };

  // خلط العناصر
  state.matchGame = {
    pairs: shuffle([...gameData.matchPairs]),
    selectedImage: null,
    selectedName: null,
    correct: 0,
    total: gameData.matchPairs.length,
    finished: false
  };
  state.mcq = { questions: shuffle([...gameData.mcq]), index: 0, correct: 0, finished: false };
  state.tf = { questions: shuffle([...gameData.tf]), index: 0, correct: 0, finished: false };

  document.getElementById('gameModal').classList.add('open');
  renderStage1();
}

function shuffle(arr){
  for(let i=arr.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]] = [arr[j],arr[i]];
  }
  return arr;
}

/* ─── المرحلة الأولى: مطابقة الصور ─── */
function renderStage1(){
  const g = state.matchGame;
  const names = shuffle([...g.pairs.map(p=>p.name)]);

  let html = `
    <div class="game-header">
      <h3>المرحلة 1 — طابق الصورة مع اسمها</h3>
      <span>${g.correct} / ${g.total}</span>
    </div>
    <div class="game-progress"><div style="width:${(g.correct/g.total)*100}%"></div></div>
    <div class="stage-title">اختر صورة ثم اختر اسمها الصحيح</div>
    <div class="match-grid">
  `;
  g.pairs.forEach((p, idx) => {
    html += `<div class="match-item ${p.done?'done':''}" data-img-idx="${idx}" onclick="selectImage(${idx})">
      <img src="${p.img}" alt="${p.name}" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22><text x=%2250%22 y=%2255%22 font-size=%2214%22 text-anchor=%22middle%22 fill=%22%23999%22>صورة</text></svg>'">
    </div>`;
  });
  html += `</div><div class="match-grid" id="namesGrid">`;
  names.forEach(n => {
    const pair = g.pairs.find(p=>p.name===n);
    html += `<div class="match-item ${pair.done?'done':''}" data-name="${n}" onclick="selectName('${n.replace(/'/g,"\\'")}')">
      <div class="name">${n}</div>
    </div>`;
  });
  html += `</div>`;

  document.getElementById('gameContent').innerHTML = html;
}

function selectImage(idx){
  const g = state.matchGame;
  if(g.pairs[idx].done) return;
  g.selectedImage = idx;
  document.querySelectorAll('[data-img-idx]').forEach(el=>el.classList.remove('selected'));
  document.querySelector(`[data-img-idx="${idx}"]`).classList.add('selected');
  tryMatch();
}

function selectName(name){
  const g = state.matchGame;
  const pair = g.pairs.find(p=>p.name===name);
  if(pair && pair.done) return;
  g.selectedName = name;
  document.querySelectorAll('[data-name]').forEach(el=>el.classList.remove('selected'));
  document.querySelector(`[data-name="${name.replace(/'/g,"\\'")}"]`).classList.add('selected');
  tryMatch();
}

function tryMatch(){
  const g = state.matchGame;
  if(g.selectedImage === null || g.selectedName === null) return;
  const pair = g.pairs[g.selectedImage];
  if(pair.name === g.selectedName){
    pair.done = true;
    g.correct++;
  }
  g.selectedImage = null;
  g.selectedName = null;

  if(g.correct >= g.total){
    g.finished = true;
    setTimeout(()=>{ state.mcq.index = 0; renderStage2(); }, 500);
  } else {
    renderStage1();
  }
}

/* ─── المرحلة الثانية: اختيار من متعدد ─── */
function renderStage2(){
  const g = state.mcq;
  if(g.index >= g.questions.length){
    setTimeout(renderStage3, 500);
    return;
  }
  const q = g.questions[g.index];
  let html = `
    <div class="game-header">
      <h3>المرحلة 2 — اختيار من متعدد</h3>
      <span>${g.index+1} / ${g.questions.length}</span>
    </div>
    <div class="game-progress"><div style="width:${(g.index/g.questions.length)*100}%"></div></div>
    <div class="quiz-card">
      <h4>${q.q}</h4>
  `;
  q.o.forEach((opt, i) => {
    html += `<div class="quiz-option" data-i="${i}" onclick="answerMCQ(${i})">${String.fromCharCode(65+i)}. ${opt}</div>`;
  });
  html += `</div>`;
  document.getElementById('gameContent').innerHTML = html;
}

function answerMCQ(i){
  const g = state.mcq;
  const q = g.questions[g.index];
  document.querySelectorAll('.quiz-option').forEach(el=>el.classList.add('disabled'));
  const correctEl = document.querySelector(`.quiz-option[data-i="${q.a}"]`);
  if(correctEl) correctEl.classList.add('correct');
  if(i === q.a){
    g.correct++;
  } else {
    const wrongEl = document.querySelector(`.quiz-option[data-i="${i}"]`);
    if(wrongEl) wrongEl.classList.add('wrong');
  }
  g.index++;
  setTimeout(renderStage2, 900);
}

/* ─── المرحلة الثالثة: صح / خطأ ─── */
function renderStage3(){
  const g = state.tf;
  if(g.index >= g.questions.length){
    setTimeout(showResult, 500);
    return;
  }
  const q = g.questions[g.index];
  let html = `
    <div class="game-header">
      <h3>المرحلة 3 — صح أم خطأ</h3>
      <span>${g.index+1} / ${g.questions.length}</span>
    </div>
    <div class="game-progress"><div style="width:${(g.index/g.questions.length)*100}%"></div></div>
    <div class="quiz-card">
      <h4>${q.q}</h4>
      <div class="quiz-option" onclick="answerTF(true)">✅ صح</div>
      <div class="quiz-option" onclick="answerTF(false)">❌ خطأ</div>
    </div>
  `;
  document.getElementById('gameContent').innerHTML = html;
}

function answerTF(val){
  const g = state.tf;
  const q = g.questions[g.index];
  document.querySelectorAll('.quiz-option').forEach(el=>el.classList.add('disabled'));
  const opts = document.querySelectorAll('.quiz-option');
  if(val === q.a){
    g.correct++;
  }
  g.index++;
  setTimeout(renderStage3, 900);
}

/* ─── النتيجة النهائية ─── */
function showResult(){
  const m = state.matchGame;
  const mcq = state.mcq;
  const tf = state.tf;
  const totalQ = mcq.questions.length + tf.questions.length;
  const totalCorrect = mcq.correct + tf.correct;
  const pct = Math.round((totalCorrect / totalQ) * 100);

  let msg = '';
  if(pct >= 90) msg = '🏆 ممتاز! أداء رائع جداً';
  else if(pct >= 75) msg = '👏 جيد جداً! استمر';
  else if(pct >= 50) msg = '💪 مقبول، تحتاج مراجعة';
  else msg = '📚 تحتاج مراجعة أكبر، لا تستسلم';

  let html = `
    <div class="result-box">
      <h3 style="color:var(--primary)">🎉 انتهت ساحة الفعاليات</h3>
      <div class="score">${pct}%</div>
      <div class="msg">${msg}</div>
      <p style="margin-bottom:20px;opacity:.8">نتيجة المطابقة: ${m.correct}/${m.total} · الاختيارات: ${mcq.correct}/${mcq.questions.length} · صح/خطأ: ${tf.correct}/${tf.questions.length}</p>
      <div class="cert">
        🏅 شهادة إنجاز<br>
        أكملت ساحة فعاليات هذا الفرع بنجاح<br>
        النتيجة النهائية: ${pct}%
      </div>
      <button class="btn-nav" onclick="closeGame()">إغلاق</button>
    </div>
  `;
  document.getElementById('gameContent').innerHTML = html;
}

function closeGame(){
  document.getElementById('gameContent').innerHTML = '';
  document.getElementById('gameModal').classList.remove('open');
}

/* ═══════════════ الوضع الليلي ═══════════════ */
function toggleTheme(){
  const html = document.documentElement;
  const btn = document.getElementById('themeBtn');
  if(html.getAttribute('data-theme') === 'light'){
    html.setAttribute('data-theme','dark');
    btn.textContent = '☀️ الوضع النهاري';
  } else {
    html.setAttribute('data-theme','light');
    btn.textContent = '🌙 الوضع الليلي';
  }
}

/* ═══════════════ القائمة الجانبية ═══════════════ */
function toggleSidebar(){
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('overlay').classList.toggle('active');
}
function closeSidebar(){
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('overlay').classList.remove('active');
}

/* ═══════════════ إغلاق المودالات عند النقر على الخلفية ═══════════════ */
document.addEventListener('click', e=>{
  if(e.target.id === 'videoModal') closeVideo();
  if(e.target.id === 'gameModal') closeGame();
});

/* ═══════════════ إغلاق بالضغط على ESC ═══════════════ */
document.addEventListener('keydown', e=>{
  if(e.key === 'Escape'){
    closeVideo();
    closeGame();
    closeSidebar();
  }
});

/* ═══════════════ التهيئة الأولى ═══════════════ */
document.addEventListener('DOMContentLoaded', ()=>{
  // تمييز الزر الأول في الصفحة الرئيسية
});
