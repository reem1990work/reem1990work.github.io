(() => {
  const groups = [
    ['.skip-link', ['انتقل إلى المحتوى']],
    ['.wordmark', ['ريم سيد']],
    ['.site-nav a', ['الخبرة', 'التخصصات', 'الأسواق', 'تواصل معي']],
    ['#hero-title', ['ريم سيد محمد']],
    ['.hero-intro', ['استراتيجية للعلامات التجارية، وتوجيه إبداعي، وحملات تصل إلى جمهورها. أقرّب العلامات التجارية من جمهورها في العراق والإمارات.']],
    ['.hero-secondary', ['تعرّف على خبرتي']],
    ['.hero-achievement h2', ['منذ عام 2018', 'فلورمار', 'العراق والإمارات', 'إطلاق العلامات التجارية']],
    ['.achievement-label', ['خبرة في التسويق', 'مديرة تسويق منذ عام 2023', 'خبرة في الأسواق الإقليمية', 'من التخطيط إلى التنفيذ']],
    ['.achievement-description', ['استراتيجية العلامات التجارية ووسائل التواصل الاجتماعي والحملات الإعلانية.', 'الاستراتيجية الرقمية والتوجيه الإبداعي وتدريب الفرق.', 'حملات وشراكات مع صنّاع المحتوى في كلا السوقين.', 'إطلاق المنتجات وافتتاح فروع فلورمار وباغي خاتينا.']],
    ['#intro-title', ['من الاستراتيجية إلى التنفيذ.']],
    ['.project-category', ['استراتيجية الحملات', 'المحتوى وهوية العلامة', 'الإطلاقات والإعلانات المدفوعة']],
    ['.project-copy h3', ['خطة واضحة لكل قناة.', 'محتوى هادف.', 'من الفكرة إلى الإطلاق.']],
    ['.project-copy > p:last-child', ['تموضع العلامة وأفكار الحملات والإعلانات المدفوعة ضمن رسالة متسقة.', 'خطط محتوى وكتابة إبداعية وتوجيه لصنّاع المحتوى بما يلائم الجمهور.', 'تنسيق حملات المنتجات وافتتاح الفروع والتعاون مع المؤثرين من البداية إلى النهاية.']],
    ['#experience-title', ['خبرة عبر علامات وقطاعات متنوعة.']],
    ['.experience-date', ['2023 — حتى الآن', '2018 — 2025', 'مستمر', 'عمل حر']],
    ['.experience-main h3', ['مديرة تسويق <span>فلورمار</span>', 'التسويق ووسائل التواصل الاجتماعي <span>مراكز التجميل والعيادات</span>', 'مديرة التسويق ووسائل التواصل الاجتماعي <span>مطعما تنورين وهامالايا</span>', 'مدرّبة ومستشارة تسويق <span>مستقلة</span>']],
    ['.experience-main p', ['قيادة الاستراتيجية الرقمية والحملات المدفوعة والتوجيه الإبداعي، إلى جانب إطلاق المنتجات وتدريب فرق خدمة العملاء.', 'استراتيجية المحتوى والحملات الترويجية لروما وإليغانزا وعيادة SIK.', 'محتوى اجتماعي وتخطيط الحملات والعروض الموجهة للعملاء في قطاع الضيافة.', 'استشارات عملية في المحتوى والحملات المدفوعة وتنمية الحضور الرقمي وتجربة العملاء.']],
    ['#expertise-title', ['أفكار متميزة.<br>وتنفيذ مدروس.']],
    ['.expertise-list h3', ['استراتيجية العلامة والحملات', 'المحتوى وشراكات صنّاع المحتوى', 'الفرق وتجربة العملاء', 'التسويق والتكنولوجيا']],
    ['.expertise-list p', ['تموضع العلامة والإعلانات المدفوعة وخطط الإطلاق بتوجه إبداعي واضح.', 'هوية تحريرية وخطط نشر وموجزات إبداعية تحافظ على اتساق الرسالة.', 'تدريب عملي ودعم للحسابات الرقمية لمساعدة الفرق على الإنجاز.', 'المساهمة في تصميم سير العمل واختبار تطبيق حضور الموظفين لفلورمار وباغي خاتينا وتقديم الملاحظات عند إطلاقه.']],
    ['#markets-title', ['حضور إقليمي.<br>وفهم محلي.']],
    ['.markets-copy > p', ['خبرة في التجميل والتجزئة والعطور والضيافة، وحملات تراعي جمهور كل سوق وثقافته.']],
    ['.market-ledger dt', ['الأسواق', 'القطاعات', 'التعاونات']],
    ['.market-ledger dd', ['العراق، الإمارات', 'التجميل والعيادات والمكياج والعطور والمطاعم والمحتوى الرقمي والتسويق عبر المؤثرين', 'هديل العزاوي، سرى حميد، سيفدا، نايا، مها ماروش، المصورة أغدير، شهد حسن، هند نزار، ود حيدر، سارة الجاف، مرمر، سارة العزاوي، هنادي، وآخرون.']],
    ['#education-title', ['تعلّم مستمر.']],
    ['.education-list strong', ['برمجة الذكاء الاصطناعي', 'دراسات في إدارة الأعمال', 'بكالوريوس في علوم الهندسة الوراثية']],
    ['.education-list span', ['أربيل، العراق · برنامج لمدة عام ونصف، 2025–2026', 'جامعة ستانفورد، الولايات المتحدة · برنامج لمدة عامين، 2019–2020', 'الجامعة التكنولوجية، بغداد · 2010–2015']],
    ['#contact-title', ['لنجعل حملتك القادمة <strong class="accent">أكثر تأثيراً.</strong>']],
    ['.footer-inner p:last-child', ['بغداد، العراق']]
  ];
  const entries = groups.flatMap(([selector, values]) => [...document.querySelectorAll(selector)].map((el, i) => ({el, en: el.innerHTML, ar: values[i]})));
  const action = document.querySelector('.hero-actions .button-primary');
  const actionText = [...action.childNodes].find(node => node.nodeType === Node.TEXT_NODE);
  const originalAction = actionText.nodeValue;
  const picker = document.querySelector('[data-language]');
  const imgs = [...document.querySelectorAll('img')];
  const originalAlts = imgs.map(img => img.alt);
  const alts = ['ملاحظات تخطيط حملة على مكتب', 'مساحة عمل إبداعية تضم كاميرا وحاسوباً', 'لوحة أداء التسويق على حاسوب', 'زميلات يقدمن أفكاراً في اجتماع عمل', 'اجتماع مهني في بغداد', 'كتب ومواد للدراسة'];
  const footer = document.querySelector('.footer-inner p:first-child');
  function apply(lang) {
    const ar = lang === 'ar';
    document.documentElement.lang = lang; document.documentElement.dir = ar ? 'rtl' : 'ltr';
    entries.forEach(({el, en, ar: value}) => { el.innerHTML = ar ? value : en; });
    actionText.nodeValue = ar ? 'ابدأ المحادثة ' : originalAction;
    imgs.forEach((img, i) => { img.alt = ar ? alts[i] : originalAlts[i]; });
    footer.lastChild.nodeValue = ar ? ' ريم سيد محمد' : ' Reem Sayed Mohammed';
    document.title = ar ? 'ريم سيد محمد | مديرة تسويق' : 'Reem Sayed Mohammed | Marketing Manager';
    document.querySelector('.wordmark').setAttribute('aria-label', ar ? 'ريم سيد محمد، الصفحة الرئيسية' : 'Reem Sayed Mohammed, home');
    document.querySelector('.site-nav').setAttribute('aria-label', ar ? 'التنقل الرئيسي' : 'Primary navigation');
    document.querySelector('.hero-achievements').setAttribute('aria-label', ar ? 'أبرز الخبرات المهنية' : 'Professional experience highlights');
    picker.setAttribute('aria-label', ar ? 'اللغة' : 'Language');
    document.querySelector('.menu-toggle .sr-only').textContent = ar ? 'فتح القائمة' : 'Open navigation';
    try { localStorage.setItem('portfolio-language', lang); } catch (_) {}
  }
  picker.addEventListener('change', () => apply(picker.value));
  let saved; try { saved = localStorage.getItem('portfolio-language'); } catch (_) {}
  picker.value = saved === 'en' ? 'en' : 'ar'; apply(picker.value);
})();
