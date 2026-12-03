/* ============================================================
   ALAMBRATOR Math Academy v5 — data.js
   كل الرموز الرياضية بصيغة MathJax: \(...\) للسطري، \[...\] للمستقل
   ============================================================ */

const topics = [
  {id:'basic',name:'قواعد الاشتقاق الأساسية',en:'Differentiation – Basic Rules',icon:'∂',source:'received',desc:'الثابت والقوة والجمع والطرح والجذور والأسس الكسرية والسالبة.',sheets:'Sheet (1)'},
  {id:'trig',name:'الدوال المثلثية',en:'Trigonometric Functions',icon:'∿',source:'received',desc:'مشتقات sin وcos وtan وcot وsec وcosec وتطبيقاتها.',sheets:'Sheet (2)'},
  {id:'inverse',name:'الدوال المثلثية العكسية',en:'Inverse Trigonometric Functions',icon:'↶',source:'received',desc:'مشتقات الدوال العكسية الست وقواعد المقامات والإشارات.',sheets:'Sheet (3)'},
  {id:'chain',name:'قاعدة السلسلة والاشتقاق المركب',en:'Chain Rule',icon:'⛓',source:'received',desc:'اشتقاق دالة داخل دالة وتحديد الداخل والخارج.',sheets:'Sheets (1, 2, 5)'},
  {id:'logexp',name:'الدوال الأسية واللوغاريتمية',en:'Exponential & Logarithmic',icon:'eˣ',source:'received',desc:'قواعد ln وlog وeˣ والأساس a وتطبيقات الضرب والسلسلة.',sheets:'Sheet (4)'},
  {id:'hyper',name:'الدوال الزائدية والعكسية',en:'Hyperbolic Functions',icon:'⌁',source:'received',desc:'sinh وcosh وtanh وبقية الدوال ومشتقات العكسية.',sheets:'Sheet (5)'},
  {id:'second',name:'المشتقات الثانية والعليا',en:'Higher Derivatives',icon:'∂²',source:'received',desc:'إيجاد المشتقة الأولى ثم الثانية وتطبيقات أوراق العمل.',sheets:'Sheets (1, 2, 4)'},
  {id:'proof',name:'مسائل الإثبات',en:'Show That Problems',icon:'✓',source:'received',desc:'تنظيم خطوات الإثبات والاشتقاق والتبسيط.',sheets:'Sheets (1, 3, 4)'},
  {id:'implicit',name:'الاشتقاق الضمني',en:'Implicit Differentiation',icon:'∂y',source:'received',desc:'اشتقاق المعادلات التي يظهر فيها x و y معًا.',sheets:'صفحة 18 + Sheet 5'},
  {id:'parametric',name:'الاشتقاق البارامتري',en:'Parametric Differentiation',icon:'t→',source:'received',desc:'إيجاد dy/dx من x و y بدلالة متغير وسيط t.',sheets:'صفحتا 19–20'},
  {id:'logdiff',name:'الاشتقاق اللوغاريتمي',en:'Logarithmic Differentiation',icon:'ln',source:'received',desc:'أخذ ln للطرفين عند وجود متغير في الأس.',sheets:'Sheet 3'},
  {id:'higher',name:'المشتقات العليا والرتب المتتابعة',en:'Higher Order Derivatives',icon:'∂ⁿ',source:'received',desc:'المشتقة الثانية والثالثة والنونية.',sheets:'صفحتا 19–22'},
  {id:'integration',name:'التكامل (القوانين الأساسية)',en:'Integration – Basic Formulas',icon:'∫',source:'received',desc:'قوانين التكامل غير المحدد: القوة، اللوغاريتمي والأسي، المثلثي، الثابت المضروب والتعويض.',sheets:'ملف قوانين التكامل'},
  {id:'matrices',name:'المصفوفات والنظم الخطية',en:'Matrices & Linear Systems',icon:'▦',source:'mentioned',desc:'المصفوفات، المحددات، المعكوس، حل النظم الخطية، القيم والمتجهات الذاتية.',sheets:'مذكرة الماث كاملة'},
  {id:'lhopital',name:'قاعدة لوبيتال',en:"L’Hôpital's Rule",icon:'lim',source:'mentioned',desc:'النهايات غير المعينة وشروط التطبيق.',sheets:'بانتظار الورقة'},
  {id:'maclaurin',name:'متسلسلة ماكلورين',en:'Maclaurin Series',icon:'Σ',source:'mentioned',desc:'توسع تايلور حول الصفر.',sheets:'بانتظار الورقة'},
  {id:'taylor',name:'متسلسلة تايلور',en:'Taylor Series',icon:'T',source:'mentioned',desc:'التوسع حول نقطة عامة.',sheets:'بانتظار الورقة'}
];
const defaultLessonTabs = [
  'افهم شكل السؤال','اختَر القاعدة','القانون بالعربي والرموز',
  'حل خطوة بخطوة','اختبر فهمك','ملخص ومراجعة','إضافة','تطبيق موسّع'
];

/* أسماء مخصصة لكل درس حسب مراحله الفعلية */
const customLessonTabs = {
  chain: ['افهم شكل السؤال','اختَر القاعدة','القانون بالعربي والرموز','مثال محلول','خطأ شائع','تطبيق على الضمني','تطبيق على البارامتري'],
  implicit: ['افهم شكل السؤال','خطة الحل','القواعد بالعربي','مثال محلول','اختبر نفسك','ملخص ومراجعة'],
  parametric: ['افهم شكل السؤال','طريقة الحل','القانون بالعربي','مثال مطابق','المشتقة الثانية','ملخص ومراجعة'],
  integration: ['ما هو التكامل؟','القواعد الأساسية','اللوغاريتمي والأسي','المثلثية','الصور الخاصة','التعويض','أمثلة محلولة','أخطاء وملخص'],
  matrices: ['المصفوفة وأنواعها','العمليات','المحددات','المعكوس','النظم الخطية','القيم الذاتية','أمثلة محلولة','أخطاء وملخص'],
  logdiff: ['متى أستخدمه؟','الخطوات بالترتيب','القانون المفتاح','مثال','تأكد من فهمك','ملخص']
};

function getLessonTabs(lessonId, count){
  const custom = customLessonTabs[lessonId];
  if(custom && custom.length >= count){
    return custom.slice(0, count);
  }
  return defaultLessonTabs.slice(0, count);
}
/* ============================================================
   الدروس — كل الرموز بصيغة MathJax
   ============================================================ */
const lessons = {

basic:[
`<h3>مقدمة: كيف نشتق؟</h3><p>الاشتقاق هو إيجاد معدل تغير الدالة بالنسبة إلى المتغير <span dir="ltr">\\(x\\)</span>. إذا كانت <span dir="ltr">\\(y\\)</span> دالة في <span dir="ltr">\\(x\\)</span>، فإن المشتقة تكتب بالصور التالية:</p><div class="formula-box">\\[y'=\\frac{dy}{dx}=f'(x)\\]</div><p>في ورقة <b>Sheet (1)</b> المطلوب غالبًا إيجاد المشتقة الأولى أو الثانية.</p>`,
`<h3>الفكرة ببساطة</h3><p>ابدأ بتحديد شكل كل حد. إذا كان الحد قوة لـ <span dir="ltr">\\(x\\)</span> فاستخدم قاعدة القوة. وإذا كان هناك قوس مرفوع لأس فغالبًا تحتاج قاعدة السلسلة. وإذا وجدت ضربًا أو قسمة بين دالتين فاختر قاعدة الضرب أو القسمة.</p>`,
`<h3>القوانين الأساسية</h3>
<p><b>قاعدة الثابت:</b> مشتقة أي عدد ثابت تساوي صفرًا.</p><div class="formula-box">\\[\\frac{d}{dx}(c)=0\\]</div>
<p><b>قاعدة القوة:</b> ننزل الأس ليصبح معاملًا، ثم نضربه في المعامل الموجود، ونطرح واحدًا من الأس.</p><div class="formula-box">\\[\\frac{d}{dx}(x^n)=n\\,x^{n-1}\\]</div>
<p><b>قاعدة الجمع والطرح:</b> نشتق كل حد بمفرده.</p><div class="formula-box">\\[(u\\pm v)'=u'\\pm v'\\]</div>
<p><b>قاعدة الضرب:</b> مشتقة الأول في الثاني، زائد الأول في مشتقة الثاني.</p><div class="formula-box">\\[(uv)'=u'v+uv'\\]</div>
<p><b>قاعدة القسمة:</b> مشتقة البسط في المقام، ناقص البسط في مشتقة المقام، على مربع المقام.</p><div class="formula-box">\\[\\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}\\]</div>
<p><b>قاعدة الجذر:</b> حوّل الجذر إلى أس كسري ثم اشتق بقاعدة القوة.</p><div class="formula-box">\\[\\sqrt[n]{x^m}=x^{m/n}\\]</div>`,
`<h3>أمثلة محلولة</h3>
<p><b>مثال 1:</b> أوجد مشتقة <span dir="ltr">\\(y=x^5+3x^3+8x+7\\)</span>.</p>
<p>نشتق كل حد: مشتقة <span dir="ltr">\\(x^5\\)</span> هي <span dir="ltr">\\(5x^4\\)</span>، ومشتقة <span dir="ltr">\\(3x^3\\)</span> هي <span dir="ltr">\\(9x^2\\)</span>، ومشتقة <span dir="ltr">\\(8x\\)</span> هي <span dir="ltr">\\(8\\)</span>، ومشتقة الثابت <span dir="ltr">\\(7\\)</span> تساوي صفرًا.</p>
<div class="formula-box">\\[\\boxed{y'=5x^4+9x^2+8}\\]</div>
<p><b>مثال 2:</b> <span dir="ltr">\\(y=(x^2+3x+5)^4\\)</span>. نستخدم قاعدة السلسلة: مشتقة الخارج × مشتقة الداخل.</p>
<div class="formula-box">\\[y'=4(x^2+3x+5)^3(2x+3)\\]</div>`,
`<h3>أخطاء شائعة</h3>
<ul>
<li>نسيان ضرب المعامل الموجود أمام <span dir="ltr">\\(x\\)</span> في الأس.</li>
<li>نسيان طرح واحد من الأس.</li>
<li>اعتبار مشتقة الثابت هي الثابت نفسه؛ الصحيح أنها صفر.</li>
<li>في قاعدة الضرب لا نضرب المشتقتين معًا، بل نستخدم <span dir="ltr">\\(u'v+uv'\\)</span>.</li>
<li>في قاعدة القسمة انتبه لترتيب البسط وإشارة الطرح.</li>
</ul>`,
`<h3>ملخص سريع</h3>
<div class="formula-box">\\[c\\to 0,\\qquad x^n\\to n\\,x^{n-1}\\]</div>
<div class="formula-box">\\[(u+v)'=u'+v',\\qquad (uv)'=u'v+uv'\\]</div>
<div class="formula-box">\\[\\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}\\]</div>
<p>اسأل نفسك قبل الحل: هل يوجد جمع؟ ضرب؟ قسمة؟ قوس مركب؟ ثم اختر القاعدة المناسبة.</p>`
],

trig:[
`<h3>مقدمة الدوال المثلثية</h3><p>هذه الدوال تظهر مباشرة في <b>Sheet (2)</b>. احفظ المشتقات الأساسية، ثم انتبه إلى مشتقة ما بداخل الدالة إذا كان مثلثيًا مركبًا مثل <span dir="ltr">\\(\\sin(3x)\\)</span>.</p>`,
`<h3>كيف أتعرف على السؤال؟</h3><p>إذا رأيت <span dir="ltr">\\(\\sin\\)</span> أو <span dir="ltr">\\(\\cos\\)</span> أو <span dir="ltr">\\(\\tan\\)</span> أو <span dir="ltr">\\(\\cot\\)</span> أو <span dir="ltr">\\(\\sec\\)</span> أو <span dir="ltr">\\(\\csc\\)</span> فابدأ بجدول المشتقات. إذا كانت الزاوية ليست <span dir="ltr">\\(x\\)</span> وحدها، اضرب في مشتقة الزاوية باستخدام قاعدة السلسلة.</p>`,
`<h3>جدول القوانين</h3>
<div class="formula-box">\\[(\\sin u)'=u'\\cos u\\]</div>
<div class="formula-box">\\[(\\cos u)'=-u'\\sin u\\]</div>
<div class="formula-box">\\[(\\tan u)'=u'\\sec^2 u\\]</div>
<div class="formula-box">\\[(\\cot u)'=-u'\\csc^2 u\\]</div>
<div class="formula-box">\\[(\\sec u)'=u'\\sec u\\tan u\\]</div>
<div class="formula-box">\\[(\\csc u)'=-u'\\csc u\\cot u\\]</div>`,
`<h3>أمثلة محلولة</h3>
<p><b>مثال 1:</b> <span dir="ltr">\\(y=\\cos 3x\\)</span>. مشتقة الخارج هي <span dir="ltr">\\(-\\sin 3x\\)</span>، ومشتقة الداخل <span dir="ltr">\\(3\\)</span>.</p>
<div class="formula-box">\\[\\boxed{y'=-3\\sin 3x}\\]</div>
<p><b>مثال 2:</b> <span dir="ltr">\\(y=\\sin^3 x=(\\sin x)^3\\)</span>.</p>
<div class="formula-box">\\[\\boxed{y'=3\\sin^2 x\\cos x}\\]</div>`,
`<h3>أخطاء شائعة</h3>
<ul>
<li>نسيان السالب في مشتقة <span dir="ltr">\\(\\cos\\)</span> و <span dir="ltr">\\(\\cot\\)</span> و <span dir="ltr">\\(\\csc\\)</span>.</li>
<li>نسيان مشتقة الزاوية الداخلية.</li>
<li>الخلط بين <span dir="ltr">\\(\\sin^3 x\\)</span> و <span dir="ltr">\\(\\sin(x^3)\\)</span>.</li>
</ul>`,
`<h3>ملخص الدوال المثلثية</h3><p>احفظ جدول المشتقات الست، ثم طبّق قاعدة السلسلة إذا كانت الزاوية <span dir="ltr">\\(u\\)</span> وليست <span dir="ltr">\\(x\\)</span> فقط.</p>`
],

inverse:[
`<h3>مقدمة الدوال المثلثية العكسية</h3><p>الرمز <span dir="ltr">\\(\\sin^{-1}x\\)</span> يعني الدالة العكسية (Arc Sine)، وليس مقلوب الجيب. وهو موضوع <b>Sheet (3)</b>.</p>`,
`<h3>كيف تختار القانون؟</h3><p>حدد اسم الدالة العكسية أولًا، ثم حدد <span dir="ltr">\\(u\\)</span> وما مشتقته. انتبه إلى أن مشتقة <span dir="ltr">\\(\\cos^{-1}\\)</span> و <span dir="ltr">\\(\\cot^{-1}\\)</span> و <span dir="ltr">\\(\\csc^{-1}\\)</span> تحتوي على إشارة سالبة.</p>`,
`<h3>قوانين الاشتقاق</h3>
<div class="formula-box">\\[(\\sin^{-1}u)'=\\frac{u'}{\\sqrt{1-u^2}}\\]</div>
<div class="formula-box">\\[(\\cos^{-1}u)'=-\\frac{u'}{\\sqrt{1-u^2}}\\]</div>
<div class="formula-box">\\[(\\tan^{-1}u)'=\\frac{u'}{1+u^2}\\]</div>
<div class="formula-box">\\[(\\cot^{-1}u)'=-\\frac{u'}{1+u^2}\\]</div>
<div class="formula-box">\\[(\\sec^{-1}u)'=\\frac{u'}{|u|\\sqrt{u^2-1}}\\]</div>
<div class="formula-box">\\[(\\csc^{-1}u)'=-\\frac{u'}{|u|\\sqrt{u^2-1}}\\]</div>`,
`<h3>أمثلة محلولة من Sheet (3)</h3>
<p><b>السؤال 2:</b> <span dir="ltr">\\(y=\\tan^{-1}(x^2)\\)</span>. نضع <span dir="ltr">\\(u=x^2\\)</span>، إذن <span dir="ltr">\\(u'=2x\\)</span>.</p>
<div class="formula-box">\\[y'=\\frac{u'}{1+u^2}=\\frac{2x}{1+x^4}\\]</div>
<p><b>السؤال 3:</b> <span dir="ltr">\\(y=\\cos^{-1}(3x^4)\\)</span>. هنا <span dir="ltr">\\(u'=12x^3\\)</span>.</p>
<div class="formula-box">\\[\\boxed{y'=-\\frac{12x^3}{\\sqrt{1-9x^8}}}\\]</div>`,
`<h3>أخطاء شائعة</h3>
<ul>
<li>اعتبار الأس <span dir="ltr">\\(-1\\)</span> مقلوبًا وليس دالة عكسية.</li>
<li>نسيان مشتقة <span dir="ltr">\\(u\\)</span>.</li>
<li>نسيان السالب في <span dir="ltr">\\(\\cos^{-1}\\)</span> و <span dir="ltr">\\(\\cot^{-1}\\)</span> و <span dir="ltr">\\(\\csc^{-1}\\)</span>.</li>
<li>نسيان القيمة المطلقة في مقام <span dir="ltr">\\(\\sec^{-1}\\)</span> و <span dir="ltr">\\(\\csc^{-1}\\)</span>.</li>
</ul>`,
`<h3>ملخص</h3><p><span dir="ltr">\\(\\sin\\)</span> و <span dir="ltr">\\(\\cos\\)</span> مقامهما جذر <span dir="ltr">\\(1-u^2\\)</span>. <span dir="ltr">\\(\\tan\\)</span> و <span dir="ltr">\\(\\cot\\)</span> مقامهما <span dir="ltr">\\(1+u^2\\)</span>. <span dir="ltr">\\(\\sec\\)</span> و <span dir="ltr">\\(\\csc\\)</span> مقامهما <span dir="ltr">\\(|u|\\sqrt{u^2-1}\\)</span>.</p>`
],

chain:[
`<h3>مقدمة قاعدة السلسلة</h3><p>نستخدمها عندما تكون لدينا دالة داخل دالة، مثل <span dir="ltr">\\((x^2+1)^5\\)</span> أو <span dir="ltr">\\(\\sin(x^3)\\)</span>.</p>`,
`<h3>طريقة التفكير</h3><p>سمِّ الجزء الداخلي <span dir="ltr">\\(u\\)</span>. اشتق الشكل الخارجي مع إبقاء <span dir="ltr">\\(u\\)</span> كما هو، ثم اضرب في مشتقة <span dir="ltr">\\(u\\)</span>.</p>`,
`<h3>القانون بالعربي</h3>
<p><b>مشتقة الدالة المركبة = مشتقة الدالة الخارجية × مشتقة الدالة الداخلية.</b></p>
<div class="formula-box">\\[\\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dx}\\]</div>
<p><b>الصيغة الموجبة:</b> عندما يكون القوس (u+v) ومشتقة الداخل (u′+v′):</p>
<div class="formula-box">\\[\\dfrac{d}{dx}(u+v)^n=n(u+v)^{n-1}\\cdot(u'+v')\\]</div>
<p><b>الصيغة السالبة:</b> عندما يكون القوس (u−v) ومشتقة الداخل (u′−v′):</p>
<div class="formula-box">\\[\\dfrac{d}{dx}(u-v)^n=n(u-v)^{n-1}\\cdot(u'-v')\\]</div>
<div class="notice"><b>مثال توضيحي:</b> <span dir="ltr">\\((2x-3)^4\\)</span> → نستخدم الصيغة السالبة: <span dir="ltr">\\(4(2x-3)^3\\cdot(2)\\)</span> = <span dir="ltr">\\(8(2x-3)^3\\)</span>.</div>`,
`<h3>مثال</h3>
<p><span dir="ltr">\\(y=(x^2+3x+5)^4\\)</span>. مشتقة الخارج <span dir="ltr">\\(4(x^2+3x+5)^3\\)</span>، ومشتقة الداخل <span dir="ltr">\\(2x+3\\)</span>.</p>
<div class="formula-box">\\[\\boxed{y'=4(x^2+3x+5)^3(2x+3)}\\]</div>`,
`<h3>خطأ شائع</h3><p>لا تتوقف عند مشتقة الخارج؛ يجب ضربها في مشتقة الداخل دائمًا.</p>`,

`<h3>تطبيق السلسلة على الاشتقاق الضمني</h3>
<p>عندما تكون <span dir="ltr">\\(y\\)</span> دالة في <span dir="ltr">\\(x\\)</span>، فإن أي تعبير يحتوي على <span dir="ltr">\\(y\\)</span> يُشتق بقاعدة السلسلة:</p>
<div class="formula-box">\\[\\dfrac{d}{dx}(y^n)=n\\,y^{n-1}\\cdot y'\\]</div>
<div class="formula-box">\\[\\dfrac{d}{dx}(xy)=y+x\\,y'\\]</div>
<div class="formula-box">\\[\\dfrac{d}{dx}(\\sin y)=\\cos y\\cdot y'\\]</div>
<p><b>مثال:</b> إذا كانت <span dir="ltr">\\(x^2+y^2=25\\)</span>، نشتق الطرفين:</p>
<div class="formula-box">\\[2x+2y\\,y'=0\\]</div>
<div class="formula-box">\\[\\boxed{y'=-\\dfrac{x}{y}}\\]</div>
<div class="notice"><b>لماذا السلسلة؟</b> لأن <span dir="ltr">\\(y\\)</span> ليست متغيرًا مستقلًا، بل دالة في <span dir="ltr">\\(x\\)</span>، فمشتقتها هي <span dir="ltr">\\(y'\\)</span>.</div>`,

`<h3>تطبيق السلسلة على الاشتقاق البارامتري</h3>
<p>في الدوال البارامترية، <span dir="ltr">\\(x\\)</span> و <span dir="ltr">\\(y\\)</span> كلتاهما دالة في <span dir="ltr">\\(t\\)</span>، لذلك نستخدم السلسلة لإيجاد <span dir="ltr">\\(\\dfrac{dy}{dx}\\)</span>:</p>
<div class="formula-box">\\[\\dfrac{dy}{dx}=\\dfrac{dy/dt}{dx/dt}\\]</div>
<p><b>مثال:</b> <span dir="ltr">\\(x=t^2,\\; y=t^3\\)</span></p>
<div class="formula-box">\\[\\dfrac{dx}{dt}=2t,\\quad \\dfrac{dy}{dt}=3t^2\\]</div>
<div class="formula-box">\\[\\boxed{\\dfrac{dy}{dx}=\\dfrac{3t^2}{2t}=\\dfrac{3t}{2}}\\]</div>
<div class="notice"><b>للمشتقة الثانية:</b> نشتق <span dir="ltr">\\(\\dfrac{dy}{dx}\\)</span> بالنسبة إلى <span dir="ltr">\\(t\\)</span> ثم نقسم على <span dir="ltr">\\(\\dfrac{dx}{dt}\\)</span>:</div>
<div class="formula-box">\\[\\dfrac{d^2y}{dx^2}=\\dfrac{\\dfrac{d}{dt}\\left(\\dfrac{dy}{dx}\\right)}{\\dfrac{dx}{dt}}\\]</div>`
],

logexp:[
`<h3>مقدمة الأسية واللوغاريتمية</h3><p>تظهر في <b>Sheet (4)</b>، ومنها <span dir="ltr">\\(e^x\\)</span> و <span dir="ltr">\\(\\ln x\\)</span> و <span dir="ltr">\\(\\log_a x\\)</span>.</p>`,
`<h3>الفكرة</h3><p>في اللوغاريتم الطبيعي نقسم مشتقة الداخل على الداخل. في الدالة الأسية ذات الأس <span dir="ltr">\\(e\\)</span> نحتفظ بالدالة كما هي ونضرب في مشتقة الأس.</p>`,
`<h3>قوانين اللوغاريتم والأسية</h3>
<div class="formula-box">\\[(\\ln u)'=\\frac{u'}{u}\\]</div>
<div class="formula-box">\\[(\\log_a u)'=\\frac{u'}{u\\ln a}\\]</div>
<div class="formula-box">\\[(e^u)'=u'e^u\\]</div>
<div class="formula-box">\\[(a^u)'=u'a^u\\ln a\\]</div>
<p>قوانين اللوغاريتم: <span dir="ltr">\\(\\ln(ab)=\\ln a+\\ln b\\)</span>، و <span dir="ltr">\\(\\ln(a/b)=\\ln a-\\ln b\\)</span>، و <span dir="ltr">\\(\\ln(a^n)=n\\ln a\\)</span>.</p>`,
`<h3>مثال من Sheet (4)</h3>
<p><span dir="ltr">\\(y=x^3\\ln(\\cos x)\\)</span>. نستخدم قاعدة الضرب. مشتقة <span dir="ltr">\\(x^3\\)</span> هي <span dir="ltr">\\(3x^2\\)</span>، ومشتقة <span dir="ltr">\\(\\ln(\\cos x)\\)</span> هي <span dir="ltr">\\(-\\tan x\\)</span>.</p>
<div class="formula-box">\\[\\boxed{y'=3x^2\\ln(\\cos x)-x^3\\tan x}\\]</div>`,
`<h3>أخطاء شائعة</h3>
<ul>
<li>نسيان مشتقة الداخل في <span dir="ltr">\\(\\ln u\\)</span> و <span dir="ltr">\\(e^u\\)</span>.</li>
<li>الخلط بين <span dir="ltr">\\(\\log\\)</span> العشري و <span dir="ltr">\\(\\ln\\)</span> الطبيعي.</li>
<li>نسيان قاعدة الضرب إذا كان <span dir="ltr">\\(x^3\\)</span> مضروبًا في اللوغاريتم.</li>
</ul>`,
`<h3>ملخص</h3>
<div class="formula-box">\\[\\ln u\\to\\frac{u'}{u},\\qquad e^u\\to u'e^u\\]</div>`
],

hyper:[
`<h3>مقدمة الدوال الزائدية</h3><p>الدوال الزائدية تشبه المثلثية في جدول الاشتقاق، لكنها مرتبطة بالدوال الأسية.</p>`,
`<h3>التعرف على الدوال</h3><p>الدوال الأساسية هي <span dir="ltr">\\(\\sinh\\)</span> و <span dir="ltr">\\(\\cosh\\)</span> و <span dir="ltr">\\(\\tanh\\)</span> و <span dir="ltr">\\(\\coth\\)</span> و <span dir="ltr">\\(\\operatorname{sech}\\)</span> و <span dir="ltr">\\(\\operatorname{csch}\\)</span>. انتبه إلى الإشارات السالبة في مشتقات <span dir="ltr">\\(\\coth\\)</span> و <span dir="ltr">\\(\\operatorname{sech}\\)</span> و <span dir="ltr">\\(\\operatorname{csch}\\)</span>.</p>`,
`<h3>قوانين الاشتقاق</h3>
<div class="formula-box">\\[(\\sinh u)'=u'\\cosh u\\]</div>
<div class="formula-box">\\[(\\cosh u)'=u'\\sinh u\\]</div>
<div class="formula-box">\\[(\\tanh u)'=u'\\operatorname{sech}^2 u\\]</div>
<div class="formula-box">\\[(\\coth u)'=-u'\\operatorname{csch}^2 u\\]</div>
<div class="formula-box">\\[(\\operatorname{sech} u)'=-u'\\operatorname{sech} u\\tanh u\\]</div>
<div class="formula-box">\\[(\\operatorname{csch} u)'=-u'\\operatorname{csch} u\\coth u\\]</div>
<p>هوية أساسية: <span dir="ltr">\\(\\cosh^2 x-\\sinh^2 x=1\\)</span>.</p>`,
`<h3>مثال</h3>
<p>إذا <span dir="ltr">\\(y=\\sinh(3x)\\)</span>، فمشتقة الخارج <span dir="ltr">\\(\\cosh(3x)\\)</span>، ومشتقة الداخل <span dir="ltr">\\(3\\)</span>.</p>
<div class="formula-box">\\[y'=3\\cosh(3x)\\]</div>`,
`<h3>أخطاء شائعة</h3><p>لا تخلط بين <span dir="ltr">\\(\\sinh\\)</span> و <span dir="ltr">\\(\\sin\\)</span>، أو <span dir="ltr">\\(\\cosh\\)</span> و <span dir="ltr">\\(\\cos\\)</span>. الدوال الزائدية ليست الدوال المثلثية نفسها.</p>`,
`<h3>ملخص</h3><p>استخدم جدول الدوال الست، واضرب في مشتقة الداخل إذا كانت الدالة مركبة.</p>`
],

second:[
`<h3>ما المقصود بالمشتقة الثانية؟</h3><p>هي اشتقاق المشتقة الأولى مرة أخرى.</p>`,
`<h3>الخطوات</h3><ol><li>أوجد <span dir="ltr">\\(y'\\)</span> أولًا.</li><li>اشتق الناتج مرة ثانية.</li><li>بسّط الحدود واكتب <span dir="ltr">\\(y''\\)</span> أو <span dir="ltr">\\(\\frac{d^2y}{dx^2}\\)</span>.</li></ol>`,
`<h3>الرموز</h3>
<div class="formula-box">\\[y'=\\frac{dy}{dx},\\qquad y''=\\frac{d^2y}{dx^2}\\]</div>`,
`<h3>مثال</h3>
<p><span dir="ltr">\\(y=x^4-3x^{-2}+15x+10\\)</span>.</p>
<p>أولًا: <span dir="ltr">\\(y'=4x^3+6x^{-3}+15\\)</span>.</p>
<p>ثانيًا: <span dir="ltr">\\(y''=12x^2-18x^{-4}\\)</span>.</p>`,
`<h3>خطأ شائع</h3><p>لا تكتب المشتقة الثانية مباشرة دون إظهار المشتقة الأولى؛ إظهار المرحلتين يقلل أخطاء الأسس والإشارات.</p>`,
`<h3>ملخص</h3><p>اشتق مرتين بالتتابع، مع تطبيق قواعد الاشتقاق نفسها في كل مرة.</p>`
],

proof:[
`<h3>كيف تتعامل مع Show That؟</h3><p>ابدأ من الدالة المعطاة، حدد القاعدة، اشتق، ثم بسّط حتى تصل إلى الطرف المطلوب.</p>`,
`<h3>خطة الإثبات</h3><ol><li>اكتب المعطى كما هو.</li><li>حدد هل تحتاج سلسلة أو ضربًا أو قسمة.</li><li>نفذ الاشتقاق دون القفز على الخطوات.</li><li>استخدم التبسيط الجبري أو الهوية المناسبة.</li><li>قارن الناتج بالمطلوب.</li></ol>`,
`<h3>قواعد مساعدة</h3><p>راجع قواعد القوة والسلسلة والضرب والقسمة والدوال المثلثية والعكسية؛ اختيار القانون يعتمد على شكل المسألة.</p>`,
`<h3>مثال من Sheet (1)</h3>
<p>إذا <span dir="ltr">\\(y=\\frac{2x}{\\sqrt{x^2+4}}\\)</span>، نكتب <span dir="ltr">\\(y=2x(x^2+4)^{-1/2}\\)</span>، ثم نستخدم قاعدة الضرب والسلسلة.</p>
<div class="formula-box">\\[y'=2(x^2+4)^{-1/2}-2x^2(x^2+4)^{-3/2}\\]</div>
<p>بتوحيد المقام:</p>
<div class="formula-box">\\[\\boxed{y'=\\frac{8}{(x^2+4)^{3/2}}}\\]</div>`,
`<h3>أخطاء شائعة</h3><p>لا تبدأ من النتيجة المطلوبة وتفترض صحتها. ابدأ من المعطى، واكتب سبب كل تحويل.</p>`,
`<h3>ملخص</h3><p>المعطى ← اختيار القاعدة ← الاشتقاق ← التبسيط ← النتيجة المطلوبة.</p>`
],

implicit:[
`<h3>أولًا: كيف أعرف أن السؤال اشتقاق ضمني؟</h3>
<p>إذا وجدت <span dir="ltr">\\(x\\)</span> و <span dir="ltr">\\(y\\)</span> في المعادلة نفسها، مثل <span dir="ltr">\\(x^2+xy=10\\)</span>، ولم تكن <span dir="ltr">\\(y\\)</span> مكتوبة وحدها، فهذا غالبًا اشتقاق ضمني. اعتبر <span dir="ltr">\\(y\\)</span> دالة في <span dir="ltr">\\(x\\)</span>؛ لذلك مشتقة <span dir="ltr">\\(y\\)</span> بالنسبة إلى <span dir="ltr">\\(x\\)</span> هي <span dir="ltr">\\(y'\\)</span> وليست صفرًا.</p>
<div class="notice"><b>علامة مهمة:</b> كلما اشتققت حدًا يحتوي على <span dir="ltr">\\(y\\)</span>، اسأل: هل أحتاج قاعدة السلسلة؟ نعم، لأن <span dir="ltr">\\(y\\)</span> متغيرة مع <span dir="ltr">\\(x\\)</span>.</div>`,
`<h3>خطة الحل الثابتة</h3>
<ol>
<li>اشتق طرفي المعادلة بالنسبة إلى <span dir="ltr">\\(x\\)</span>.</li>
<li>اشتق حدود <span dir="ltr">\\(x\\)</span> بالقواعد العادية.</li>
<li>عند اشتقاق <span dir="ltr">\\(y\\)</span> اكتب <span dir="ltr">\\(y'\\)</span>.</li>
<li>عند اشتقاق <span dir="ltr">\\(xy\\)</span> استخدم قاعدة الضرب: مشتقة الأول في الثاني + الأول في مشتقة الثاني.</li>
<li>اجمع كل الحدود التي تحتوي على <span dir="ltr">\\(y'\\)</span> في طرف واحد.</li>
<li>أخرج <span dir="ltr">\\(y'\\)</span> عاملًا مشتركًا، ثم اقسم لعزله.</li>
</ol>
<p>لا تنسَ: <span dir="ltr">\\(\\dfrac{d(y^2)}{dx}=2y\\,y'\\)</span> وليس <span dir="ltr">\\(2y\\)</span> فقط.</p>`,
`<h3>القواعد بالعربي</h3>
<p><b>قاعدة القوة مع y:</b> ننزل الأس، ونطرح واحدًا من الأس، ثم نضرب في مشتقة الداخل <span dir="ltr">\\(y'\\)</span>.</p>
<div class="formula-box">\\[\\frac{d}{dx}(y^n)=n\\,y^{n-1}y'\\]</div>
<p><b>قاعدة الضرب للحد xy:</b> مشتقة <span dir="ltr">\\(x\\)</span> في <span dir="ltr">\\(y\\)</span> + <span dir="ltr">\\(x\\)</span> في مشتقة <span dir="ltr">\\(y\\)</span>.</p>
<div class="formula-box">\\[\\frac{d}{dx}(xy)=y+xy'\\]</div>`,
`<h3>مثال: أوجد y′ إذا كان</h3>
<div class="formula-box">\\[x^2+xy=10\\]</div>
<p><b>الخطوة 1 – اشتق الطرفين:</b></p>
<div class="formula-box">\\[2x+(y+xy')=0\\]</div>
<p><b>الخطوة 2 – اجمع حدود y′ وحدها:</b></p>
<div class="formula-box">\\[xy'=-2x-y\\]</div>
<p><b>الخطوة 3 – اقسم على x:</b></p>
<div class="formula-box">\\[\\boxed{y'=-\\frac{2x+y}{x}}\\]</div>
<hr>
<h3>مثال آخر</h3>
<div class="formula-box">\\[x^2y+y^2x=6\\]</div>
<p>بالتفاضل حدًا حدًا:</p>
<div class="formula-box">\\[2xy+x^2y'+2yy'x+y^2=0\\]</div>
<div class="formula-box">\\[y'(x^2+2xy)=-(2xy+y^2)\\]</div>
<div class="formula-box">\\[\\boxed{y'=-\\frac{2xy+y^2}{x^2+2xy}}\\]</div>`,
`<h3>اختبر نفسك</h3>
<p>إذا كانت <span dir="ltr">\\(x+3y^2=xy\\)</span>، فما أول سطر صحيح بعد الاشتقاق؟</p>
<details class="practice-reveal"><summary>إظهار الحل</summary>
<p><span dir="ltr">\\(1+6yy'=y+xy'\\)</span></p>
<p>لأن مشتقة <span dir="ltr">\\(3y^2\\)</span> هي <span dir="ltr">\\(6yy'\\)</span>، ومشتقة <span dir="ltr">\\(xy\\)</span> هي <span dir="ltr">\\(y+xy'\\)</span>.</p>
<div class="formula-box">\\[\\boxed{y'=\\frac{y-1}{6y-x}}\\]</div>
</details>`,
`<h3>ملخص الاشتقاق الضمني</h3>
<ul>
<li><span dir="ltr">\\(y\\)</span> متغيرة وليست ثابتة.</li>
<li>اشتق <span dir="ltr">\\(y^n\\)</span> إلى <span dir="ltr">\\(ny^{n-1}y'\\)</span>.</li>
<li>اشتق <span dir="ltr">\\(xy\\)</span> بقاعدة الضرب: <span dir="ltr">\\(y+xy'\\)</span>.</li>
<li>اجمع حدود <span dir="ltr">\\(y'\\)</span> ثم اعزلها.</li>
</ul>
<div class="formula-box" dir="rtl" style="font-size:1.15em;text-align:center;padding:10px 16px"><b>اشتق الطرفين</b> ← <b>اجمع حدود المشتقة</b> ← <b>اعزل المشتقة</b> <bdi dir="ltr">(y′)</bdi></div>`
],

parametric:[
`<h3>ما معنى التمثيل البارامتري؟</h3>
<p>في هذا النوع لا تكون <span dir="ltr">\\(y\\)</span> معطاة مباشرة بدلالة <span dir="ltr">\\(x\\)</span>. بدلًا من ذلك يعطينا السؤال معادلتين: <span dir="ltr">\\(x=f(t)\\)</span> و <span dir="ltr">\\(y=g(t)\\)</span>. المتغير <span dir="ltr">\\(t\\)</span> يسمى المتغير الوسيط.</p>
<p>المطلوب غالبًا إيجاد ميل المنحنى <span dir="ltr">\\(\\frac{dy}{dx}\\)</span>، وأحيانًا المشتقة الثانية.</p>`,
`<h3>طريقة الحل</h3>
<ol>
<li>احسب <span dir="ltr">\\(\\dfrac{dx}{dt}\\)</span> من معادلة <span dir="ltr">\\(x\\)</span>.</li>
<li>احسب <span dir="ltr">\\(\\dfrac{dy}{dt}\\)</span> من معادلة <span dir="ltr">\\(y\\)</span>.</li>
<li>اقسم مشتقة <span dir="ltr">\\(y\\)</span> على مشتقة <span dir="ltr">\\(x\\)</span>.</li>
<li>إذا طلب قيمة عند <span dir="ltr">\\(t\\)</span> محدد، عوّض في الناتج النهائي.</li>
<li>للمشتقة الثانية: اشتق <span dir="ltr">\\(\\frac{dy}{dx}\\)</span> بالنسبة إلى <span dir="ltr">\\(t\\)</span> ثم اقسم على <span dir="ltr">\\(\\frac{dx}{dt}\\)</span>.</li>
</ol>`,
`<h3>القانون بالعربي</h3>
<p>المشتقة بالنسبة إلى <span dir="ltr">\\(x\\)</span> = مشتقة <span dir="ltr">\\(y\\)</span> بالنسبة إلى <span dir="ltr">\\(t\\)</span> ÷ مشتقة <span dir="ltr">\\(x\\)</span> بالنسبة إلى <span dir="ltr">\\(t\\)</span>.</p>
<div class="formula-box">\\[\\frac{dy}{dx}=\\frac{\\dfrac{dy}{dt}}{\\dfrac{dx}{dt}}\\]</div>
<p>والمشتقة الثانية:</p>
<div class="formula-box">\\[\\frac{d^2y}{dx^2}=\\frac{\\dfrac{d}{dt}\\left(\\dfrac{dy}{dx}\\right)}{\\dfrac{dx}{dt}}\\]</div>`,
`<h3>مثال مطابق</h3>
<div class="formula-box">\\[x=t\\ln t,\\qquad y=\\frac{\\ln t}{t}\\]</div>
<p><b>1) اشتق x:</b></p>
<div class="formula-box">\\[\\frac{dx}{dt}=\\ln t+1\\]</div>
<p><b>2) اشتق y</b> بكتابتها <span dir="ltr">\\(y=(\\ln t)t^{-1}\\)</span> وبقاعدة الضرب:</p>
<div class="formula-box">\\[\\frac{dy}{dt}=\\frac{1-\\ln t}{t^2}\\]</div>
<p><b>3) اقسم المشتقتين:</b></p>
<div class="formula-box">\\[\\boxed{\\frac{dy}{dx}=\\frac{1-\\ln t}{t^2(\\ln t+1)}}\\]</div>
<hr>
<h3>مثال آخر</h3>
<div class="formula-box">\\[x=2t^2+1,\\qquad y=t^3-3t\\]</div>
<div class="formula-box">\\[\\frac{dx}{dt}=4t,\\qquad \\frac{dy}{dt}=3t^2-3\\]</div>
<div class="formula-box">\\[\\boxed{\\frac{dy}{dx}=\\frac{3t^2-3}{4t}=\\frac{3}{4}t-\\frac{3}{4t}}\\]</div>`,
`<h3>المشتقة الثانية في البارامتري</h3>
<p>لا تشتق <span dir="ltr">\\(\\frac{dy}{dx}\\)</span> مباشرة بالنسبة إلى <span dir="ltr">\\(x\\)</span>؛ التعبير ما زال بدلالة <span dir="ltr">\\(t\\)</span>. اشتقه بالنسبة إلى <span dir="ltr">\\(t\\)</span> أولًا ثم اقسم على <span dir="ltr">\\(\\frac{dx}{dt}\\)</span>.</p>
<div class="formula-box">\\[\\frac{d^2y}{dx^2}=\\frac{\\dfrac{d}{dt}\\left(\\dfrac{dy}{dx}\\right)}{\\dfrac{dx}{dt}}\\]</div>
<p>في المثال <span dir="ltr">\\(x=2t^2+1,\\; y=t^3-3t\\)</span>:</p>
<div class="formula-box">\\[\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right)=\\frac{3}{4}+\\frac{3}{4t^2}\\]</div>
<div class="formula-box">\\[\\boxed{\\frac{d^2y}{dx^2}=\\frac{3}{16t}+\\frac{3}{16t^3}}\\]</div>`,
`<h3>ملخص البارامتري</h3>
<div class="formula-box">\\[\\boxed{\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}}\\]</div>
<div class="formula-box">\\[\\boxed{\\frac{d^2y}{dx^2}=\\frac{d(dy/dx)/dt}{dx/dt}}\\]</div>`
],

logdiff:[
`<h3>متى أستخدم الاشتقاق اللوغاريتمي؟</h3>
<p>عندما تكون الدالة فيها متغير في الأس مثل <span dir="ltr">\\(y=x^{\\sin x}\\)</span>، أو حاصل ضرب وقوى كثيرة يصعب اشتقاقها مباشرة. الفكرة هي أخذ اللوغاريتم الطبيعي للطرفين لتسهيل الأسس والضرب.</p>`,
`<h3>الخطوات بالترتيب</h3>
<ol>
<li>اكتب <span dir="ltr">\\(\\ln y=\\ln f(x)\\)</span>.</li>
<li>استخدم خواص اللوغاريتم لتحويل الأس إلى معامل.</li>
<li>اشتق الطرفين ضمنيًا، وتذكر أن مشتقة <span dir="ltr">\\(\\ln y\\)</span> هي <span dir="ltr">\\(\\frac{y'}{y}\\)</span>.</li>
<li>اضرب في <span dir="ltr">\\(y\\)</span> لعزل <span dir="ltr">\\(y'\\)</span>.</li>
<li>عوّض عن <span dir="ltr">\\(y\\)</span> بالدالة الأصلية.</li>
</ol>`,
`<h3>القانون المفتاح</h3>
<div class="formula-box">\\[\\frac{d}{dx}(\\ln y)=\\frac{1}{y}\\cdot\\frac{dy}{dx}\\]</div>
<p>خواص نحتاجها:</p>
<div class="formula-box">\\[\\ln(ab)=\\ln a+\\ln b,\\qquad \\ln(a^n)=n\\ln a\\]</div>`,
`<h3>مثال</h3>
<div class="formula-box">\\[y=x^{\\sin x}\\]</div>
<p>نأخذ ln للطرفين:</p>
<div class="formula-box">\\[\\ln y=\\sin x\\cdot\\ln x\\]</div>
<p>نشتق الطرفين:</p>
<div class="formula-box">\\[\\frac{y'}{y}=\\cos x\\cdot\\ln x+\\frac{\\sin x}{x}\\]</div>
<p>نضرب في y ثم نعوض:</p>
<div class="formula-box">\\[\\boxed{y'=x^{\\sin x}\\left(\\cos x\\ln x+\\frac{\\sin x}{x}\\right)}\\]</div>`,
`<h3>تأكد من فهمك</h3>
<p>في السطر <span dir="ltr">\\(\\ln y=x\\ln(\\sin x)\\)</span>، مشتقة الطرف الأيسر هي <span dir="ltr">\\(\\frac{y'}{y}\\)</span>، أما الطرف الأيمن فيحتاج قاعدة الضرب.</p>`,
`<h3>ملخص</h3>
<p>خذ ln للطرفين، فك اللوغاريتمات، اشتق ضمنيًا، اضرب في y، ثم عوّض عن y.</p>
<div class="formula-box">\\[\\boxed{y'=y\\cdot\\frac{d}{dx}\\left(\\ln f(x)\\right)}\\]</div>`
],

higher:[
`<h3>ما المقصود بالمشتقات العليا؟</h3><p>المشتقة الثانية هي مشتقة المشتقة الأولى، والثالثة مشتقة الثانية، وهكذا.</p>`,
`<h3>طريقة الحل</h3>
<ol>
<li>أوجد المشتقة الأولى كاملة.</li>
<li>اشتق الناتج مرة ثانية للحصول على <span dir="ltr">\\(y''\\)</span>.</li>
<li>كرر العملية للحصول على <span dir="ltr">\\(y'''\\)</span> أو المشتقة النونية.</li>
</ol>`,
`<h3>الرموز</h3>
<div class="formula-box">\\[y',\\quad y'',\\quad y''',\\quad y^{(n)}\\]</div>
<div class="formula-box">\\[\\frac{dy}{dx},\\quad\\frac{d^2y}{dx^2},\\quad\\frac{d^ny}{dx^n}\\]</div>`,
`<h3>مثال</h3>
<div class="formula-box">\\[y=e^{3x-2}\\]</div>
<p>كل مرة نستخدم قاعدة السلسلة، ومشتقة الأس <span dir="ltr">\\(3x-2\\)</span> هي <span dir="ltr">\\(3\\)</span>.</p>
<div class="formula-box">\\[y'=3e^{3x-2}\\]</div>
<div class="formula-box">\\[y''=9e^{3x-2}\\]</div>
<div class="formula-box">\\[y'''=27e^{3x-2}\\]</div>
<p>النمط العام:</p>
<div class="formula-box">\\[\\boxed{y^{(n)}=3^n e^{3x-2}}\\]</div>`,
`<h3>تدريب سريع</h3>
<p>إذا كانت <span dir="ltr">\\(y=\\cos(4x)\\)</span>:</p>
<div class="formula-box">\\[y'=-4\\sin 4x\\]</div>
<div class="formula-box">\\[y''=-16\\cos 4x\\]</div>
<div class="formula-box">\\[y'''=64\\sin 4x\\]</div>`,
`<h3>ملخص</h3><p>المشتقة العليا تعني تكرار الاشتقاق. اكتب كل مرحلة منفصلة، وراقب معامل السلسلة الذي يتكرر.</p>`
],

integration:[
`<h3>ما هو التكامل؟</h3><p>التكامل العكسي (غير المحدد) هو العملية المعاكسة للاشتقاق: نبحث عن دالة مشتقتها هي الدالة المعطاة. لهذا نكتب ثابت التكامل <span dir="ltr">\\(C\\)</span> دائمًا، لأن مشتقة أي ثابت صفر.</p>
<div class="formula-box">\\[\\int f(x)\\,dx=F(x)+C\\quad\\Longleftrightarrow\\quad F'(x)=f(x)\\]</div>
<div class="notice"><b>طريقة التحقق:</b> بعد أي تكامل، اشتق الناتج. إذا حصلت على الدالة الأصلية فالحل صحيح.</div>`,
`<h3>القواعد الأساسية</h3>
<p><b>قاعدة الثابت:</b> تكامل الثابت يعطي الثابت مضروبًا في <span dir="ltr">\\(x\\)</span>.</p><div class="formula-box">\\[\\int c\\,dx=cx+C\\]</div>
<p><b>قاعدة القوة:</b> نزيد الأس بواحد ثم نقسم على الأس الجديد.</p><div class="formula-box">\\[\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C\\qquad (n\\neq -1)\\]</div>
<p><b>تكامل الواحد:</b></p><div class="formula-box">\\[\\int 1\\,dx=x+C\\]</div>
<p><b>قاعدة الثابت المضروب:</b> نُخرج الثابت خارج علامة التكامل.</p><div class="formula-box">\\[\\int k\\,f(x)\\,dx=k\\int f(x)\\,dx\\]</div>
<div class="notice"><b>تنبيه:</b> قاعدة القوة لا تنطبق عندما <span dir="ltr">\\(n=-1\\)</span>؛ تلك الحالة لها قانون اللوغاريتم في الدرس التالي.</div>`,
`<h3>التكاملات اللوغاريتمية والأسية</h3>
<p><b>اللوغاريتم الطبيعي:</b> هذه هي حالة <span dir="ltr">\\(n=-1\\)</span> التي تستثنيها قاعدة القوة.</p><div class="formula-box">\\[\\int \\frac{1}{x}\\,dx=\\ln|x|+C\\]</div>
<p><b>الدالة الأسية (e):</b> تبقى كما هي.</p><div class="formula-box">\\[\\int e^x\\,dx=e^x+C\\]</div>
<p><b>الدالة الأسية (a):</b> نقسم على لوغاريتم الأساس.</p><div class="formula-box">\\[\\int a^x\\,dx=\\frac{a^x}{\\ln a}+C\\qquad (a>0,\\ a\\neq 1)\\]</div>`,
`<h3>التكاملات المثلثية</h3>
<div class="formula-box">\\[\\int \\sin x\\,dx=-\\cos x+C\\]</div>
<div class="formula-box">\\[\\int \\cos x\\,dx=\\sin x+C\\]</div>
<div class="formula-box">\\[\\int \\tan x\\,dx=\\ln|\\sec x|+C\\]</div>
<div class="formula-box">\\[\\int \\sec x\\,dx=\\ln|\\sec x+\\tan x|+C\\]</div>
<div class="notice"><b>ملاحظة:</b> <span dir="ltr">\\(\\ln|\\sec x|=-\\ln|\\cos x|\\)</span>، فالصيغتان لتكامل الظل متكافئتان. وانتبه للإشارة السالبة في تكامل الجيب.</div>`,
`<h3>الصور المثلثية الخاصة</h3>
<p>هذه القوانين هي عكس مشتقات الدوال المثلثية التي درستها في باب الاشتقاق:</p>
<div class="formula-box">\\[\\int \\sec^2 x\\,dx=\\tan x+C\\]</div>
<div class="formula-box">\\[\\int \\csc^2 x\\,dx=-\\cot x+C\\]</div>
<div class="formula-box">\\[\\int \\sec x\\tan x\\,dx=\\sec x+C\\]</div>
<div class="formula-box">\\[\\int \\csc x\\cot x\\,dx=-\\csc x+C\\]</div>
<p>لاحظ أن الإشارة السالبة تظهر مع <span dir="ltr">\\(\\csc^2\\)</span> و <span dir="ltr">\\(\\csc\\cot\\)</span>، تمامًا كما في مشتقاتها.</p>`,
`<h3>التعويض (الفكرة الأساسية)</h3>
<p>إذا ظهر في التكامل دالة داخل دالة مع مشتقة الداخل، نضع <span dir="ltr">\\(u=g(x)\\)</span> فيتحول التكامل إلى صورة أبسط:</p>
<div class="formula-box">\\[\\int f(g(x))\\,g'(x)\\,dx=\\int f(u)\\,du\\qquad (u=g(x),\\ du=g'(x)\\,dx)\\]</div>
<p><b>الخطوات:</b></p>
<ol><li>اختر <span dir="ltr">\\(u\\)</span> (غالبًا الداخل).</li><li>احسب <span dir="ltr">\\(du\\)</span>.</li><li>عوّض وكامل بالنسبة إلى <span dir="ltr">\\(u\\)</span>.</li><li>ارجع إلى <span dir="ltr">\\(x\\)</span> في النهاية.</li></ol>`,
`<h3>أمثلة محلولة</h3>
<p><b>مثال 1:</b> <span dir="ltr">\\(\\int (4x^3-6x^2+5)\\,dx\\)</span>. نكامل كل حد بقاعدة القوة والثابت:</p>
<div class="formula-box">\\[\\boxed{x^4-2x^3+5x+C}\\]</div>
<p><b>مثال 2:</b> <span dir="ltr">\\(\\int \\left(\\dfrac{1}{x}+e^x\\right)dx\\)</span></p>
<div class="formula-box">\\[\\boxed{\\ln|x|+e^x+C}\\]</div>
<p><b>مثال 3:</b> <span dir="ltr">\\(\\int (\\sin x+3\\cos x)\\,dx\\)</span></p>
<div class="formula-box">\\[\\boxed{-\\cos x+3\\sin x+C}\\]</div>
<p><b>مثال 4 (تعويض):</b> <span dir="ltr">\\(\\int 2x(x^2+1)^5\\,dx\\)</span>. نضع <span dir="ltr">\\(u=x^2+1\\)</span> فيكون <span dir="ltr">\\(du=2x\\,dx\\)</span>:</p>
<div class="formula-box">\\[\\int u^5\\,du=\\frac{u^6}{6}+C\\;\\Rightarrow\\;\\boxed{\\frac{(x^2+1)^6}{6}+C}\\]</div>
<p><b>مثال 5 (تعويض):</b> <span dir="ltr">\\(\\int \\cos(3x)\\,dx\\)</span>. نضع <span dir="ltr">\\(u=3x\\)</span> فيكون <span dir="ltr">\\(dx=\\dfrac{du}{3}\\)</span>:</p>
<div class="formula-box">\\[\\boxed{\\frac{1}{3}\\sin(3x)+C}\\]</div>
<p><b>مثال 6 (تعويض):</b> <span dir="ltr">\\(\\int x\\,e^{x^2}\\,dx\\)</span>. نضع <span dir="ltr">\\(u=x^2\\)</span> فيكون <span dir="ltr">\\(x\\,dx=\\dfrac{du}{2}\\)</span>:</p>
<div class="formula-box">\\[\\boxed{\\frac{1}{2}e^{x^2}+C}\\]</div>`,
`<h3>أخطاء شائعة وملخص</h3>
<ul>
<li>نسيان ثابت التكامل <span dir="ltr">\\(C\\)</span>.</li>
<li>تطبيق قاعدة القوة على <span dir="ltr">\\(\\dfrac{1}{x}\\)</span>؛ الصحيح <span dir="ltr">\\(\\ln|x|\\)</span>.</li>
<li>نسيان الإشارة السالبة في <span dir="ltr">\\(\\int\\sin x\\,dx=-\\cos x\\)</span>.</li>
<li>كتابة <span dir="ltr">\\(\\int a^x dx=a^x\\)</span> بدل القسمة على <span dir="ltr">\\(\\ln a\\)</span>.</li>
<li>في التعويض: نسيان تعديل <span dir="ltr">\\(dx\\)</span> (مثل القسمة على 3 في <span dir="ltr">\\(\\cos 3x\\)</span>)، أو نسيان الرجوع إلى <span dir="ltr">\\(x\\)</span>.</li>
</ul>
<div class="formula-box">\\[\\int x^n dx=\\frac{x^{n+1}}{n+1}+C,\\qquad \\int\\frac{dx}{x}=\\ln|x|+C,\\qquad \\int e^x dx=e^x+C\\]</div>
<p>للتحقق من أي نتيجة: اشتقها. ويمكنك أيضًا مقارنة التكامل المحدد بالآلة الحاسبة (وضع "تكامل محدد").</p>`
],

matrices:[
`<h3>ما هي المصفوفة وأنواعها؟</h3><p>المصفوفة جدول مستطيل من الأعداد مرتب في صفوف وأعمدة. حجمها <span dir="ltr">\\(m\\times n\\)</span> يعني <span dir="ltr">\\(m\\)</span> صفًا و<span dir="ltr">\\(n\\)</span> عمودًا، والعنصر <span dir="ltr">\\(a_{ij}\\)</span> يقع في الصف <span dir="ltr">\\(i\\)</span> والعمود <span dir="ltr">\\(j\\)</span>.</p>
<div class="formula-box">\\[A=\\begin{bmatrix}a_{11}&a_{12}\\\\a_{21}&a_{22}\\end{bmatrix}\\]</div>
<p><b>أهم الأنواع:</b></p>
<ul><li><b>مصفوفة مربعة:</b> عدد الصفوف = عدد الأعمدة (<span dir="ltr">\\(m=n\\)</span>).</li>
<li><b>مصفوفة قطرية:</b> مربعة وكل عنصر خارج القطر الرئيسي يساوي صفرًا (<span dir="ltr">\\(a_{ij}=0\\)</span> عندما <span dir="ltr">\\(i\\ne j\\)</span>).</li>
<li><b>مصفوفة الوحدة <span dir="ltr">\\(I\\)</span>:</b> قطرية وعناصر قطرها كلها 1، وتُعامل معاملة الرقم 1 في الضرب: <span dir="ltr">\\(AI=IA=A\\)</span>.</li>
<li><b>المصفوفة الصفرية:</b> كل عناصرها أصفار.</li>
<li><b>المصفوفة المثلثية:</b> كل العناصر فوق القطر (أو تحته) أصفار.</li>
<li><b>المصفوفة المنقولة <span dir="ltr">\\(A^T\\)</span>:</b> نبدّل الصفوف بالأعمدة.</li></ul>
<div class="notice"><b>تنبيه:</b> المحدد والمعكوس والقيم الذاتية كلها تُعرَّف للمصفوفات المربعة فقط.</div>`,
`<h3>العمليات على المصفوفات</h3>
<p><b>الجمع والطرح:</b> بين مصفوفتين من نفس الحجم فقط، عنصرًا بعنصر.</p><div class="formula-box">\\[\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}+\\begin{bmatrix}5&0\\\\-1&2\\end{bmatrix}=\\begin{bmatrix}6&2\\\\2&6\\end{bmatrix}\\]</div>
<p><b>الضرب في عدد:</b> نضرب كل عنصر في العدد.</p><div class="formula-box">\\[3\\begin{bmatrix}1&-2\\\\0&4\\end{bmatrix}=\\begin{bmatrix}3&-6\\\\0&12\\end{bmatrix}\\]</div>
<p><b>ضرب مصفوفتين:</b> يُشترط أن يساوي عدد أعمدة الأولى عدد صفوف الثانية. العنصر <span dir="ltr">\\((AB)_{ij}\\)</span> = (الصف <span dir="ltr">\\(i\\)</span> من <span dir="ltr">\\(A\\)</span>) × (العمود <span dir="ltr">\\(j\\)</span> من <span dir="ltr">\\(B\\)</span>) بضرب العناصر المتقابلة وجمعها.</p>
<div class="formula-box">\\[\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}\\begin{bmatrix}5&6\\\\7&8\\end{bmatrix}=\\begin{bmatrix}1\\cdot5+2\\cdot7&1\\cdot6+2\\cdot8\\\\3\\cdot5+4\\cdot7&3\\cdot6+4\\cdot8\\end{bmatrix}=\\begin{bmatrix}19&22\\\\43&50\\end{bmatrix}\\]</div>
<p><b>خواص مهمة:</b> (الأولى تحدث غالبًا)</p><div class="formula-box">\\[AB\\ne BA\\qquad (AB)^T=B^TA^T\\qquad (AB)C=A(BC)\\]</div>
<div class="notice"><b>تنبيه:</b> ضرب المصفوفات ليس إبداليًا. لا تبدّل ترتيب الضرب أبدًا.</div>`,
`<h3>المحددات (Determinants)</h3>
<p>لكل مصفوفة مربعة <span dir="ltr">\\(A\\)</span> عدد يُسمى المحدد ويُكتب <span dir="ltr">\\(|A|\\)</span> أو <span dir="ltr">\\(\\det A\\)</span>.</p>
<p><b>محدد 2×2:</b> حاصل ضرب القطر الرئيسي ناقص حاصل ضرب القطر الآخر.</p><div class="formula-box">\\[\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=ad-bc\\]</div>
<p><b>محدد 3×3:</b> نفك على الصف الأول بإشارات المصفوفة <span dir="ltr">\\(+\\ -\\ +\\)</span>.</p>
<div class="formula-box">\\[\\begin{vmatrix}a&b&c\\\\d&e&f\\\\g&h&i\\end{vmatrix}=a\\begin{vmatrix}e&f\\\\h&i\\end{vmatrix}-b\\begin{vmatrix}d&f\\\\g&i\\end{vmatrix}+c\\begin{vmatrix}d&e\\\\g&h\\end{vmatrix}\\]</div>
<p><b>مثال:</b></p><div class="formula-box">\\[\\begin{vmatrix}1&2&3\\\\0&1&4\\\\5&6&0\\end{vmatrix}=1(0-24)-2(0-20)+3(0-5)=-24+40-15=1\\]</div>
<p><b>خواص:</b></p><ul><li>تبديل صفين يغيّر إشارة المحدد.</li><li>إذا تساوى صفان (أو تناسبا) يكون المحدد صفرًا.</li><li><span dir="ltr">\\(|AB|=|A||B|\\)</span> و<span dir="ltr">\\(|A^T|=|A|\\)</span>.</li><li>محدد المصفوفة المثلثية = حاصل ضرب عناصر القطر.</li></ul>
<div class="notice"><b>نصيحة:</b> اختر الصف أو العمود الذي به أكثر أصفار لتقليل العمل.</div>`,
`<h3>المصفوفة المرافقة والمعكوس</h3>
<p>المعكوس <span dir="ltr">\\(A^{-1}\\)</span> هو المصفوفة التي تحقق <span dir="ltr">\\(AA^{-1}=A^{-1}A=I\\)</span>. وهو موجود فقط إذا كان <span dir="ltr">\\(|A|\\ne0\\)</span>.</p>
<div class="formula-box">\\[A^{-1}=\\frac{1}{|A|}\\,\\operatorname{adj}A\\]</div>
<p><b>خطوات إيجاد <span dir="ltr">\\(\\operatorname{adj}A\\)</span>:</b></p>
<ol><li>نحسب لكل عنصر <b>المعامل المرافق</b> <span dir="ltr">\\(C_{ij}=(-1)^{i+j}M_{ij}\\)</span> حيث <span dir="ltr">\\(M_{ij}\\)</span> محدد ما يتبقى بعد حذف الصف <span dir="ltr">\\(i\\)</span> والعمود <span dir="ltr">\\(j\\)</span>.</li>
<li>نكوّن مصفوفة المعاملات المرافقة.</li><li>ننقلها (Transpose) فنحصل على <span dir="ltr">\\(\\operatorname{adj}A\\)</span>.</li></ol>
<p><b>حالة 2×2 (اختصار):</b></p><div class="formula-box">\\[\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}^{-1}=\\frac{1}{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}\\]</div>
<p><b>مثال:</b> <span dir="ltr">\\(A=\\begin{bmatrix}2&1\\\\4&3\\end{bmatrix}\\)</span> محددها <span dir="ltr">\\(2\\)</span>، إذن:</p>
<div class="formula-box">\\[A^{-1}=\\frac12\\begin{bmatrix}3&-1\\\\-4&2\\end{bmatrix}=\\begin{bmatrix}\\tfrac32&-\\tfrac12\\\\-2&1\\end{bmatrix}\\]</div>
<div class="notice"><b>خواص:</b> <span dir="ltr">\\((AB)^{-1}=B^{-1}A^{-1}\\)</span> و<span dir="ltr">\\(|A^{-1}|=\\dfrac1{|A|}\\)</span>.</div>`,
`<h3>حل النظم الخطية</h3>
<p>النظام الخطي يُكتب بصورة مصفوفية <span dir="ltr">\\(AX=B\\)</span>. له حل وحيد أو عدد لا نهائي من الحلول أو لا يوجد له حل.</p>
<p><b>1) الحذف الجاوسي (Gauss):</b> نكوّن المصفوفة الممتدة <span dir="ltr">\\([A\\,|\\,B]\\)</span> ونطبق عمليات الصفوف (تبديل صفين، ضرب صف في عدد غير صفري، إضافة مضاعف صف إلى آخر) حتى تصبح مثلثية أو في الصورة الدرجية المختزلة.</p>
<p><b>2) طريقة المعكوس:</b> إذا كان <span dir="ltr">\\(|A|\\ne0\\)</span> فإن</p><div class="formula-box">\\[X=A^{-1}B\\]</div>
<p><b>3) قاعدة كرامر (Cramer):</b> لنظام مربع و<span dir="ltr">\\(|A|\\ne0\\)</span>:</p><div class="formula-box">\\[x_i=\\frac{|A_i|}{|A|}\\]</div>
<p>حيث <span dir="ltr">\\(A_i\\)</span> هي <span dir="ltr">\\(A\\)</span> بعد استبدال العمود <span dir="ltr">\\(i\\)</span> بعمود الثوابت <span dir="ltr">\\(B\\)</span>.</p>
<p><b>مثال (كرامر):</b> <span dir="ltr">\\(2x+y=5,\\ x+3y=10\\)</span></p>
<div class="formula-box">\\[|A|=\\begin{vmatrix}2&1\\\\1&3\\end{vmatrix}=5,\\quad x=\\frac{\\begin{vmatrix}5&1\\\\10&3\\end{vmatrix}}{5}=\\frac{5}{5}=1,\\quad y=\\frac{\\begin{vmatrix}2&5\\\\1&10\\end{vmatrix}}{5}=\\frac{15}{5}=3\\]</div>
<div class="notice"><b>حالات الحل:</b> إذا ظهر صف أصفار في الجانب الأيسر مع ثابت غير صفري في الأيمن فلا يوجد حل. وإذا قلّ عدد المعادلات المستقلة عن عدد المجاهيل فالحلول لا نهائية ونعبّر عنها بمعامل حر <span dir="ltr">\\(t\\)</span>.</div>`,
`<h3>القيم الذاتية والمتجهات الذاتية</h3>
<p>لمصفوفة مربعة <span dir="ltr">\\(A\\)</span>، العدد <span dir="ltr">\\(\\lambda\\)</span> قيمة ذاتية والمتجه <span dir="ltr">\\(v\\ne0\\)</span> متجه ذاتي إذا كان:</p>
<div class="formula-box">\\[Av=\\lambda v\\]</div>
<p>ولإيجادها نحل <b>المعادلة المميزة</b>:</p><div class="formula-box">\\[|A-\\lambda I|=0\\]</div>
<p>ثم نعوّض كل قيمة <span dir="ltr">\\(\\lambda\\)</span> في <span dir="ltr">\\((A-\\lambda I)v=0\\)</span> ونحل النظام لإيجاد المتجه.</p>
<p><b>مثال:</b> <span dir="ltr">\\(A=\\begin{bmatrix}4&1\\\\2&3\\end{bmatrix}\\)</span></p>
<div class="formula-box">\\[\\begin{vmatrix}4-\\lambda&1\\\\2&3-\\lambda\\end{vmatrix}=\\lambda^2-7\\lambda+10=(\\lambda-2)(\\lambda-5)=0\\]</div>
<ul><li><span dir="ltr">\\(\\lambda=5\\)</span>: <span dir="ltr">\\(-x+y=0\\)</span> فالمتجه <span dir="ltr">\\(c\\begin{bmatrix}1\\\\1\\end{bmatrix}\\)</span>.</li>
<li><span dir="ltr">\\(\\lambda=2\\)</span>: <span dir="ltr">\\(2x+y=0\\)</span> فالمتجه <span dir="ltr">\\(c\\begin{bmatrix}1\\\\-2\\end{bmatrix}\\)</span>.</li></ul>
<div class="notice"><b>للتحقق:</b> مجموع القيم الذاتية = أثر المصفوفة (مجموع القطر)، وحاصل ضربها = المحدد. هنا <span dir="ltr">\\(5+2=7=4+3\\)</span> و<span dir="ltr">\\(5\\cdot2=10=|A|\\)</span>.</div>
<p><b>نظرية كيلي-هاملتون:</b> كل مصفوفة تحقق معادلتها المميزة. لمصفوفة 2×2:</p><div class="formula-box">\\[A^2-(\\operatorname{tr}A)\\,A+|A|\\,I=0\\]</div>
<p>وتفيد في حساب القوى العليا. مثال: <span dir="ltr">\\(A=\\begin{bmatrix}-2&4\\\\-1&3\\end{bmatrix}\\)</span> أثرها 1 ومحددها <span dir="ltr">\\(-2\\)</span>، إذن <span dir="ltr">\\(A^2=A+2I\\)</span>.</p>`,
`<h3>أمثلة محلولة</h3>
<p><b>مثال 1: نظام 3×3 بالحذف.</b> <span dir="ltr">\\(x+y+z=6,\\ 2y+5z=-4,\\ 2x+5y-z=27\\)</span></p>
<p>نطرح ضعف المعادلة الأولى من الثالثة: <span dir="ltr">\\(3y-3z=15\\Rightarrow y-z=5\\)</span>. نعوّض <span dir="ltr">\\(y=5+z\\)</span> في الثانية: <span dir="ltr">\\(10+2z+5z=-4\\Rightarrow z=-2\\)</span> ثم <span dir="ltr">\\(y=3\\)</span> و<span dir="ltr">\\(x=5\\)</span>.</p>
<div class="formula-box">\\[(x,y,z)=(5,\\,3,\\,-2)\\]</div>
<p><b>مثال 2: معكوس مصفوفة 3×3.</b> <span dir="ltr">\\(A=\\begin{bmatrix}1&2&3\\\\0&1&4\\\\5&6&0\\end{bmatrix}\\)</span> ومحددها 1، والمعاملات المرافقة تعطي بعد النقل:</p>
<div class="formula-box">\\[A^{-1}=\\begin{bmatrix}-24&18&5\\\\20&-15&-4\\\\-5&4&1\\end{bmatrix}\\]</div>
<p><b>مثال 3: قوة مصفوفة بكيلي-هاملتون.</b> <span dir="ltr">\\(A=\\begin{bmatrix}-2&4\\\\-1&3\\end{bmatrix}\\)</span> ومنها <span dir="ltr">\\(A^2=A+2I\\)</span>.</p>
<div class="formula-box">\\[A^2=\\begin{bmatrix}-2&4\\\\-1&3\\end{bmatrix}+\\begin{bmatrix}2&0\\\\0&2\\end{bmatrix}=\\begin{bmatrix}0&4\\\\-1&5\\end{bmatrix}\\]</div>
<p><b>مثال 4: محدد.</b> <span dir="ltr">\\(\\begin{vmatrix}2&-2\\\\4&3\\end{vmatrix}=2\\cdot3-(-2)(4)=6+8=14\\)</span></p>`,
`<h3>أخطاء شائعة وملخص</h3>
<ul><li>الخلط بين ضرب المصفوفات (<span dir="ltr">\\(AB\\ne BA\\)</span>) والضرب العادي.</li>
<li>نسيان نقل مصفوفة المعاملات المرافقة (Transpose) عند حساب <span dir="ltr">\\(\\operatorname{adj}A\\)</span>.</li>
<li>نسيان قاعدة الإشارات <span dir="ltr">\\((-1)^{i+j}\\)</span> عند فك المحدد.</li>
<li>محاولة إيجاد معكوس مصفوفة محددها صفر.</li>
<li>في 2×2: تبديل موضعي <span dir="ltr">\\(a,d\\)</span> وتغيير إشارتي <span dir="ltr">\\(b,c\\)</span> فقط، وليس العكس.</li>
<li>عند ضرب صف في عدد في الحذف الجاوسي لا يجوز الضرب في صفر.</li></ul>
<div class="formula-box">\\[|A|=ad-bc,\\quad A^{-1}=\\frac{\\operatorname{adj}A}{|A|},\\quad x_i=\\frac{|A_i|}{|A|},\\quad |A-\\lambda I|=0\\]</div>
<div class="notice"><b>ملخص:</b> مصفوفة، محدد، معكوس، نظام خطي، قيم ذاتية. المحدد هو الاختبار: إن كان صفرًا فلا معكوس ولا حل وحيد.</div>`
],
lhopital:[
`<h3>مقدمة قاعدة لوبيتال</h3>
<p>تُستخدم القاعدة في حساب بعض النهايات عندما يؤدي التعويض المباشر إلى صورة غير معينة، وأشهرها <span dir="ltr">\\(\\dfrac{0}{0}\\)</span> أو <span dir="ltr">\\(\\dfrac{\\infty}{\\infty}\\)</span>.</p>`,
`<h3>متى أستخدمها؟</h3>
<ol>
<li>احسب النهاية بالتعويض المباشر أولًا.</li>
<li>تأكد أن الصورة <span dir="ltr">\\(\\dfrac{0}{0}\\)</span> أو <span dir="ltr">\\(\\dfrac{\\infty}{\\infty}\\)</span>.</li>
<li>تحقق من شروط النظرية في جوار النقطة.</li>
<li>اشتق البسط وحده والمقام وحده.</li>
</ol>`,
`<h3>القانون</h3>
<div class="formula-box">\\[\\lim_{x\\to a}\\frac{f(x)}{g(x)}=\\lim_{x\\to a}\\frac{f'(x)}{g'(x)}\\]</div>
<p>حيث يجب أن تتحقق شروط لوبيتال، وأن تكون النهاية على الطرف الأيمن موجودة أو لا نهائية.</p>`,
`<h3>مثال تأسيسي</h3>
<p>احسب <span dir="ltr">\\(\\lim_{x\\to 0}\\dfrac{\\sin x}{x}\\)</span>. بالتعويض نحصل على <span dir="ltr">\\(\\dfrac{0}{0}\\)</span>، فنستخدم لوبيتال:</p>
<div class="formula-box">\\[\\lim_{x\\to 0}\\frac{\\cos x}{1}=1\\]</div>`,
`<h3>أخطاء شائعة</h3>
<ul>
<li>استخدام لوبيتال قبل التأكد من الصورة غير المعينة.</li>
<li>اشتقاق الكسر كله بدل اشتقاق البسط والمقام كلٌّ على حدة.</li>
<li>الاعتقاد أن كل صورة غير معينة تُحل مباشرة بلوبيتال؛ بعض الصور تحتاج تحويلًا أولًا.</li>
</ul>`,
`<h3>ملخص</h3><p>التعويض أولًا، تحقق من <span dir="ltr">\\(\\frac{0}{0}\\)</span> أو <span dir="ltr">\\(\\frac{\\infty}{\\infty}\\)</span>، ثم اشتق البسط والمقام واحسب النهاية الجديدة.</p>`
],

maclaurin:[
`<h3>مقدمة متسلسلة ماكلورين</h3><p>ماكلورين هي متسلسلة تايلور عندما يكون مركز التوسع صفرًا.</p>`,
`<h3>طريقة البناء</h3><p>نحسب قيمة الدالة عند صفر، ثم مشتقتها الأولى عند صفر، ثم الثانية، وهكذا.</p>`,
`<h3>القانون</h3>
<div class="formula-box">\\[f(x)=f(0)+\\frac{f'(0)}{1!}x+\\frac{f''(0)}{2!}x^2+\\cdots\\]</div>
<div class="formula-box">\\[f(x)=\\sum_{n=0}^{\\infty}\\frac{f^{(n)}(0)}{n!}x^n\\]</div>`,
`<h3>متسلسلات أساسية</h3>
<div class="formula-box">\\[\\sin x=x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\cdots\\]</div>
<div class="formula-box">\\[\\cos x=1-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\cdots\\]</div>
<div class="formula-box">\\[e^x=1+x+\\frac{x^2}{2!}+\\frac{x^3}{3!}+\\cdots\\]</div>
<div class="formula-box">\\[\\ln(1+x)=x-\\frac{x^2}{2}+\\frac{x^3}{3}-\\cdots\\]</div>`,
`<h3>أخطاء شائعة</h3>
<ul>
<li>نسيان أن مركز ماكلورين هو صفر.</li>
<li>نسيان العامل المضروب في المقام.</li>
<li>إهمال مجال التقارب.</li>
</ul>`,
`<h3>ملخص</h3><p>احسب المشتقات المتتابعة عند صفر، ثم عوض بها في صيغة ماكلورين.</p>`
],

taylor:[
`<h3>مقدمة متسلسلة تايلور</h3><p>متسلسلة تايلور تمثل الدالة حول نقطة عامة <span dir="ltr">\\(a\\)</span>.</p>`,
`<h3>طريقة الحل</h3>
<ol>
<li>حدد مركز التوسع <span dir="ltr">\\(a\\)</span>.</li>
<li>احسب <span dir="ltr">\\(f(a)\\)</span> والمشتقات المتتابعة.</li>
<li>عوّض في القانون.</li>
<li>اكتب الحدود المطلوبة فقط إذا طلب السؤال عددًا محددًا.</li>
</ol>`,
`<h3>القانون العام</h3>
<div class="formula-box">\\[f(x)=f(a)+\\frac{f'(a)}{1!}(x-a)+\\frac{f''(a)}{2!}(x-a)^2+\\cdots\\]</div>
<div class="formula-box">\\[f(x)=\\sum_{n=0}^{\\infty}\\frac{f^{(n)}(a)}{n!}(x-a)^n\\]</div>`,
`<h3>مثال</h3><p>إذا كان <span dir="ltr">\\(a=0\\)</span> تتحول تايلور إلى ماكلورين. إذا كان <span dir="ltr">\\(a=1\\)</span>، تظهر القوى في صورة <span dir="ltr">\\((x-1)\\)</span>.</p>`,
`<h3>أخطاء شائعة</h3>
<ul>
<li>التعويض بالمشتقات عند صفر رغم أن المركز <span dir="ltr">\\(a\\)</span> ليس صفرًا.</li>
<li>كتابة <span dir="ltr">\\(x\\)</span> بدل <span dir="ltr">\\((x-a)\\)</span>.</li>
<li>نسيان <span dir="ltr">\\(n!\\)</span> في المقام.</li>
</ul>`,
`<h3>ملخص</h3><p>تايلور حول <span dir="ltr">\\(a\\)</span>، وماكلورين حالة خاصة عندما <span dir="ltr">\\(a=0\\)</span>.</p>`
]
};

/* ============================================================
   مكتبة القوانين — كلها MathJax
   ============================================================ */
const laws = [
['قاعدة الثابت','Constant Rule','مشتقة أي عدد ثابت تساوي صفرًا.','\\(\\dfrac{d}{dx}(c)=0\\)','عندما يكون الحد رقمًا لا يحتوي على x.'],
['قاعدة القوة','Power Rule','ننزل الأس ليصبح معاملًا، ثم نطرح واحدًا من الأس.','\\(\\dfrac{d}{dx}(x^n)=n\\,x^{n-1}\\)','مع القوى الصحيحة والسالبة والكسرية.'],
['قاعدة الجمع والطرح','Sum & Difference','اشتق كل حد على حدة.','\\((u\\pm v)\'=u\'\\pm v\'\\)','عندما تتكون الدالة من حدود بينها جمع أو طرح.'],
['قاعدة الضرب','Product Rule','مشتقة الأول في الثاني زائد الأول في مشتقة الثاني.','\\((uv)\'=u\'v+uv\'\\)','عندما تكون الدالة حاصل ضرب دالتين.'],
['قاعدة القسمة','Quotient Rule','مشتقة البسط في المقام ناقص البسط في مشتقة المقام، على مربع المقام.','\\(\\left(\\dfrac{u}{v}\\right)\'=\\dfrac{u\'v-uv\'}{v^2}\\)','عندما تكون الدالة كسرًا بين دالتين.'],
['قاعدة السلسلة', 'Chain Rule', 'مشتقة الدالة الخارجية مضروبة في مشتقة الدالة الداخلية.', '\\(\\dfrac{dy}{dx}=\\dfrac{dy}{du}\\cdot\\dfrac{du}{dx}\\)', 'عندما تكون هناك دالة داخل دالة.'],

['قاعدة السلسلة — الصيغة الموجبة', 'Chain Rule (+)', 'عندما يكون الداخل مجموعًا (u+v) مرفوعًا لأس n، ننزل الأس ونضرب في مشتقة الداخل (u′+v′).', '\\(\\dfrac{d}{dx}(u+v)^n=n(u+v)^{n-1}\\cdot(u\'+v\')\\)', 'عندما يكون القوس على صورة (u+v) مرفوعًا لأس.'],

['قاعدة السلسلة — الصيغة السالبة', 'Chain Rule (−)', 'عندما يكون الداخل فرقًا (u−v) مرفوعًا لأس n، ننزل الأس ونضرب في مشتقة الداخل (u′−v′).', '\\(\\dfrac{d}{dx}(u-v)^n=n(u-v)^{n-1}\\cdot(u\'-v\')\\)', 'عندما يكون القوس على صورة (u−v) مرفوعًا لأس.'],

['مشتقة الجيب','Sine','مشتقة الجيب هي جيب التمام مضروبًا في مشتقة الداخل.','\\((\\sin u)\'=u\'\\cos u\\)','في الدوال المثلثية.'],
['مشتقة جيب التمام','Cosine','مشتقة جيب التمام هي سالب الجيب مضروبًا في مشتقة الداخل.','\\((\\cos u)\'=-u\'\\sin u\\)','في الدوال المثلثية.'],
['مشتقة الظل','Tangent','مشتقة الظل هي مربع القاطع مضروبًا في مشتقة الداخل.','\\((\\tan u)\'=u\'\\sec^2 u\\)','في دالة الظل.'],
['مشتقة ظل التمام','Cotangent','سالب مشتقة الداخل مضروبة في مربع قاطع التمام.','\\((\\cot u)\'=-u\'\\csc^2 u\\)','في دالة cot.'],
['مشتقة القاطع','Secant','مشتقة الداخل مضروبة في القاطع والظل.','\\((\\sec u)\'=u\'\\sec u\\tan u\\)','في دالة sec.'],
['مشتقة قاطع التمام','Cosecant','سالب مشتقة الداخل مضروبة في قاطع التمام وظل التمام.','\\((\\csc u)\'=-u\'\\csc u\\cot u\\)','في دالة cosec أو csc.'],

['مشتقة الجيب العكسي','Inverse Sine','مشتقة الداخل على الجذر التربيعي لـ 1 ناقص مربع الداخل.','\\((\\sin^{-1}u)\'=\\dfrac{u\'}{\\sqrt{1-u^2}}\\)','عندما تكون الدالة Arc Sine.'],
['مشتقة جيب التمام العكسي','Inverse Cosine','سالب مشتقة الداخل على الجذر التربيعي لـ 1 ناقص مربع الداخل.','\\((\\cos^{-1}u)\'=-\\dfrac{u\'}{\\sqrt{1-u^2}}\\)','عندما تكون الدالة Arc Cosine.'],
['مشتقة الظل العكسي','Inverse Tangent','مشتقة الداخل على 1 زائد مربع الداخل.','\\((\\tan^{-1}u)\'=\\dfrac{u\'}{1+u^2}\\)','عندما تكون الدالة Arc Tangent.'],
['مشتقة ظل التمام العكسي','Inverse Cotangent','سالب مشتقة الداخل على 1 زائد مربع الداخل.','\\((\\cot^{-1}u)\'=-\\dfrac{u\'}{1+u^2}\\)','عندما تكون الدالة Arc Cotangent.'],
['مشتقة القاطع العكسي','Inverse Secant','مشتقة الداخل على القيمة المطلقة للداخل مضروبة في جذر مربع الداخل ناقص واحد.','\\((\\sec^{-1}u)\'=\\dfrac{u\'}{|u|\\sqrt{u^2-1}}\\)','على المجال المعتاد.'],
['مشتقة قاطع التمام العكسي','Inverse Cosecant','سالب مشتقة الداخل على القيمة المطلقة للداخل مضروبة في جذر مربع الداخل ناقص واحد.','\\((\\csc^{-1}u)\'=-\\dfrac{u\'}{|u|\\sqrt{u^2-1}}\\)','على المجال المعتاد.'],

['مشتقة الجيب الزائدي','Hyperbolic Sine','مشتقة الجيب الزائدي هي جيب التمام الزائدي في مشتقة الداخل.','\\((\\sinh u)\'=u\'\\cosh u\\)','في الدوال الزائدية.'],
['مشتقة جيب التمام الزائدي','Hyperbolic Cosine','مشتقة جيب التمام الزائدي هي الجيب الزائدي في مشتقة الداخل.','\\((\\cosh u)\'=u\'\\sinh u\\)','في الدوال الزائدية.'],
['مشتقة الظل الزائدي','Hyperbolic Tangent','مشتقة الداخل في مربع القاطع الزائدي.','\\((\\tanh u)\'=u\'\\operatorname{sech}^2 u\\)','في الدوال الزائدية.'],
['مشتقة ظل التمام الزائدي','Hyperbolic Cotangent','سالب مشتقة الداخل في مربع قاطع التمام الزائدي.','\\((\\coth u)\'=-u\'\\operatorname{csch}^2 u\\)','في الدوال الزائدية.'],
['مشتقة القاطع الزائدي','Hyperbolic Secant','سالب مشتقة الداخل في القاطع الزائدي والظل الزائدي.','\\((\\operatorname{sech} u)\'=-u\'\\operatorname{sech} u\\tanh u\\)','في الدوال الزائدية.'],
['مشتقة قاطع التمام الزائدي','Hyperbolic Cosecant','سالب مشتقة الداخل في قاطع التمام الزائدي وظل التمام الزائدي.','\\((\\operatorname{csch} u)\'=-u\'\\operatorname{csch} u\\coth u\\)','في الدوال الزائدية.'],

['مشتقة الجيب الزائدي العكسي','Inverse Hyperbolic Sine','مشتقة الداخل على جذر 1 زائد مربع الداخل.','\\((\\sinh^{-1}u)\'=\\dfrac{u\'}{\\sqrt{1+u^2}}\\)','على المجال الحقيقي.'],
['مشتقة جيب التمام الزائدي العكسي','Inverse Hyperbolic Cosine','مشتقة الداخل على جذر مربع الداخل ناقص واحد.','\\((\\cosh^{-1}u)\'=\\dfrac{u\'}{\\sqrt{u^2-1}}\\)','على المجال \\(u>1\\).'],
['مشتقة الظل الزائدي العكسي','Inverse Hyperbolic Tangent','مشتقة الداخل على 1 ناقص مربع الداخل.','\\((\\tanh^{-1}u)\'=\\dfrac{u\'}{1-u^2}\\)','عندما \\(|u|<1\\).'],
['مشتقة ظل التمام الزائدي العكسي','Inverse Hyperbolic Cotangent','مشتقة الداخل على 1 ناقص مربع الداخل.','\\((\\coth^{-1}u)\'=\\dfrac{u\'}{1-u^2}\\)','عندما \\(|u|>1\\).'],
['مشتقة القاطع الزائدي العكسي','Inverse Hyperbolic Secant','سالب مشتقة الداخل على القيمة المطلقة للداخل مضروبة في جذر 1 ناقص مربع الداخل.','\\((\\operatorname{sech}^{-1}u)\'=-\\dfrac{u\'}{|u|\\sqrt{1-u^2}}\\)','على المجال \\(0<u<1\\).'],
['مشتقة قاطع التمام الزائدي العكسي','Inverse Hyperbolic Cosecant','سالب مشتقة الداخل على القيمة المطلقة للداخل مضروبة في جذر 1 زائد مربع الداخل.','\\((\\operatorname{csch}^{-1}u)\'=-\\dfrac{u\'}{|u|\\sqrt{1+u^2}}\\)','على المجال \\(u\\ne 0\\).'],

['مشتقة اللوغاريتم الطبيعي','Natural Log','مشتقة الداخل مقسومة على الداخل.','\\((\\ln u)\'=\\dfrac{u\'}{u}\\)','عندما تكون الدالة ln لداخل موجب.'],
['مشتقة اللوغاريتم لأساس a','Log base a','مشتقة الداخل على (الداخل × ln a).','\\((\\log_a u)\'=\\dfrac{u\'}{u\\ln a}\\)','للأساس \\(a>0, a\\ne 1\\).'],
['مشتقة الدالة الأسية','Exponential','الدالة الأسية e مرفوعة للداخل، مضروبة في مشتقة الأس.','\\((e^u)\'=u\'e^u\\)','عندما تكون الدالة e مرفوعة لقوة.'],
['مشتقة الأساس الأُسّي a','Power base a','مشتقة الداخل × a^u × ln a.','\\((a^u)\'=u\'a^u\\ln a\\)','للأساس \\(a>0\\).'],

['قاعدة لوبيتال','L’Hôpital','في صورتي 0/0 أو ∞/∞ ومع تحقق الشروط، يمكن اشتقاق البسط والمقام كلٌّ على حدة.','\\(\\lim\\dfrac{f(x)}{g(x)}=\\lim\\dfrac{f\'(x)}{g\'(x)}\\)','بعد التحقق من شروط النظرية.'],
['متسلسلة ماكلورين','Maclaurin','متسلسلة تايلور عندما يكون مركز التوسع صفرًا.','\\(f(x)=\\sum_{n=0}^{\\infty}\\dfrac{f^{(n)}(0)}{n!}\\,x^n\\)','لتقريب الدوال حول x=0.'],
['متسلسلة تايلور', 'Taylor', 'توسع الدالة حول نقطة عامة a.', '\\(f(x)=\\sum_{n=0}^{\\infty}\\dfrac{f^{(n)}(a)}{n!}\\,(x-a)^n\\)', 'لتقريب الدوال حول نقطة a.'],

['الاشتقاق الضمني — القاعدة العامة', 'Implicit Differentiation', 'نشتق الطرفين بالنسبة إلى x، ونعتبر y دالة في x، ثم نجمع حدود y′ ونعزلها.', '\\(\\dfrac{dy}{dx}=-\\dfrac{F_x}{F_y}\\)', 'عندما تكون المعادلة على صورة F(x,y)=0 ولا يمكن حل y صراحة.'],

['الاشتقاق الضمني — مشتقة y^n', 'Implicit — Power of y', 'نطبق قاعدة السلسلة على y، ثم نضرب في y′.', '\\(\\dfrac{d}{dx}(y^n)=n\\,y^{n-1}\\,y\'\\)', 'عند اشتقاق أي حد يحتوي على y مرفوعة لأس.'],

['الاشتقاق الضمني — مشتقة xy', 'Implicit — Product xy', 'نستخدم قاعدة الضرب: مشتقة x في y + x في مشتقة y.', '\\(\\dfrac{d}{dx}(xy)=y+x\\,y\'\\)', 'عندما يظهر حاصل ضرب x في y داخل المعادلة.'],

['الاشتقاق البارامتري — المشتقة الأولى', 'Parametric — First Derivative', 'نشتق y و x بالنسبة إلى t، ثم نقسم مشتقة y على مشتقة x.', '\\(\\dfrac{dy}{dx}=\\dfrac{dy/dt}{dx/dt}\\)', 'عندما تكون x=f(t) و y=g(t) بدلالة متغير وسيط t.'],

['الاشتقاق البارامتري — المشتقة الثانية', 'Parametric — Second Derivative', 'نشتق (dy/dx) بالنسبة إلى t، ثم نقسم على (dx/dt).', '\\(\\dfrac{d^2y}{dx^2}=\\dfrac{\\dfrac{d}{dt}\\left(\\dfrac{dy}{dx}\\right)}{\\dfrac{dx}{dt}}\\)', 'عندما يُطلب حساب المشتقة الثانية لدالة بارامترية.'],

['تكامل الثابت','Constant Rule','تكامل الثابت يعطي الثابت مضروبًا في x.','\\(\\int c\\,dx=cx+C\\)','عندما يكون المطلوب تكامل عدد ثابت.'],
['تكامل القوة','Power Rule (Integral)','نزيد الأس بواحد ثم نقسم على الأس الجديد.','\\(\\int x^n\\,dx=\\dfrac{x^{n+1}}{n+1}+C\\)','لكل \\(n\\neq -1\\).'],
['تكامل الواحد','Integral of 1','تكامل 1 هو x.','\\(\\int 1\\,dx=x+C\\)','حالة خاصة من قاعدة الثابت.'],
['تكامل اللوغاريتم الطبيعي','Natural Log Integral','تكامل 1/x هو لوغاريتم القيمة المطلقة لـ x.','\\(\\int \\dfrac{1}{x}\\,dx=\\ln|x|+C\\)','حالة \\(n=-1\\) التي تستثنيها قاعدة القوة.'],
['تكامل الدالة الأسية e','Exponential (e)','الدالة e^x تبقى كما هي.','\\(\\int e^x\\,dx=e^x+C\\)','عند تكامل الدالة الأسية الطبيعية.'],
['تكامل الدالة الأسية a','Exponential (a)','نقسم a^x على لوغاريتم الأساس.','\\(\\int a^x\\,dx=\\dfrac{a^x}{\\ln a}+C\\)','للأساس \\(a>0,\\ a\\neq 1\\).'],
['تكامل الجيب','Sine Integral','تكامل الجيب هو سالب جيب التمام.','\\(\\int \\sin x\\,dx=-\\cos x+C\\)','في التكاملات المثلثية.'],
['تكامل جيب التمام','Cosine Integral','تكامل جيب التمام هو الجيب.','\\(\\int \\cos x\\,dx=\\sin x+C\\)','في التكاملات المثلثية.'],
['تكامل الظل','Tangent Integral','لوغاريتم القيمة المطلقة للقاطع.','\\(\\int \\tan x\\,dx=\\ln|\\sec x|+C\\)','يساوي أيضًا \\(-\\ln|\\cos x|+C\\).'],
['تكامل القاطع','Secant Integral','لوغاريتم القيمة المطلقة لمجموع القاطع والظل.','\\(\\int \\sec x\\,dx=\\ln|\\sec x+\\tan x|+C\\)','في تكامل القاطع.'],
['تكامل مربع القاطع','Sec Squared','تكامل مربع القاطع هو الظل.','\\(\\int \\sec^2 x\\,dx=\\tan x+C\\)','عكس مشتقة الظل.'],
['تكامل مربع قاطع التمام','Csc Squared','تكامل مربع قاطع التمام هو سالب ظل التمام.','\\(\\int \\csc^2 x\\,dx=-\\cot x+C\\)','عكس مشتقة ظل التمام.'],
['تكامل القاطع في الظل','Sec·Tan','تكامل القاطع في الظل هو القاطع.','\\(\\int \\sec x\\tan x\\,dx=\\sec x+C\\)','عكس مشتقة القاطع.'],
['تكامل قاطع التمام في ظل التمام','Csc·Cot','تكامل قاطع التمام في ظل التمام هو سالب قاطع التمام.','\\(\\int \\csc x\\cot x\\,dx=-\\csc x+C\\)','عكس مشتقة قاطع التمام.'],
['قاعدة الثابت المضروب','Constant Multiple Rule','نُخرج الثابت خارج علامة التكامل.','\\(\\int k\\,f(x)\\,dx=k\\int f(x)\\,dx\\)','عندما تكون الدالة مضروبة في عدد ثابت.'],
['التعويض','Substitution','نضع u=g(x) فيتحول التكامل إلى تكامل في u.','\\(\\int f(g(x))\\,g\'(x)\\,dx=\\int f(u)\\,du\\)','عندما تظهر دالة داخل دالة مع مشتقة الداخل.'],
['محدد 2×2','2×2 Determinant','حاصل ضرب القطر الرئيسي ناقص حاصل ضرب القطر الآخر.','\\(\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=ad-bc\\)','لحساب محدد أي مصفوفة 2×2.'],
['محدد 3×3 (الفك)','3×3 Determinant Expansion','نفك على الصف الأول بالإشارات + − + ونضرب كل عنصر في محدد ما يتبقى.','\\(|A|=a\\,M_{11}-b\\,M_{12}+c\\,M_{13}\\)','لحساب محدد 3×3.'],
['المعامل المرافق','Cofactor','محدد المصفوفة بعد حذف الصف i والعمود j مضروبًا في (−1)^(i+j).','\\(C_{ij}=(-1)^{i+j}M_{ij}\\)','عند حساب المرافقة ومحدد 3×3.'],
['معكوس المصفوفة','Matrix Inverse','المعكوس هو المرافقة مقسومة على المحدد، ويوجد فقط إذا كان المحدد لا يساوي صفرًا.','\\(A^{-1}=\\dfrac{1}{|A|}\\operatorname{adj}A\\)','لإيجاد معكوس مصفوفة مربعة.'],
['معكوس 2×2','2×2 Inverse','نبدّل موضعي a وd ونغيّر إشارتي b وc ثم نقسم على المحدد.','\\(\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}^{-1}=\\dfrac{1}{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}\\)','اختصار لمعكوس 2×2.'],
['منقول حاصل الضرب','Transpose of a Product','منقول حاصل الضرب يعكس ترتيب العوامل.','\\((AB)^T=B^TA^T\\)','عند نقل حاصل ضرب مصفوفتين.'],
['معكوس حاصل الضرب','Inverse of a Product','معكوس حاصل الضرب يعكس ترتيب المعكوسات.','\\((AB)^{-1}=B^{-1}A^{-1}\\)','عند عكس حاصل ضرب مصفوفتين.'],
['محدد حاصل الضرب','Determinant of a Product','محدد حاصل الضرب هو حاصل ضرب المحددين.','\\(|AB|=|A|\\,|B|\\)','لحساب محدد حاصل ضرب دون ضربه.'],
['قاعدة كرامر','Cramer\'s Rule','كل مجهول هو محدد المصفوفة بعد استبدال عموده بعمود الثوابت مقسومًا على محدد المعاملات.','\\(x_i=\\dfrac{|A_i|}{|A|}\\)','لنظام مربع محدده لا يساوي صفرًا.'],
['حل النظام بالمعكوس','Solving by Inverse','إذا كان النظام AX=B والمحدد لا يساوي صفرًا فإن X=A⁻¹B.','\\(X=A^{-1}B\\)','عند حل نظام مربع بالمصفوفات.'],
['المعادلة المميزة','Characteristic Equation','القيم الذاتية هي جذور محدد (A − λI) المساوي للصفر.','\\(|A-\\lambda I|=0\\)','لإيجاد القيم الذاتية.'],
['المتجه الذاتي','Eigenvector','نعوّض كل قيمة ذاتية ونحل النظام المتجانس لإيجاد المتجه.','\\((A-\\lambda I)\\,v=0\\)','لإيجاد المتجهات الذاتية.'],
['أثر ومحدد وقيم ذاتية','Trace & Determinant','مجموع القيم الذاتية يساوي الأثر، وحاصل ضربها يساوي المحدد.','\\(\\sum\\lambda_i=\\operatorname{tr}A,\\ \\prod\\lambda_i=|A|\\)','للتحقق من القيم الذاتية.'],
['كيلي-هاملتون (2×2)','Cayley–Hamilton (2×2)','المصفوفة تحقق معادلتها المميزة.','\\(A^2-(\\operatorname{tr}A)A+|A|I=0\\)','لحساب قوى مصفوفة 2×2.']

];
/* ============================================================
   بنك الأسئلة — النسخة المُصححة
   - كل الأسئلة بصيغة MathJax
   - فهرس a هنا "لا يُعتمد للعرض" — يتم خلط الخيارات عند التشغيل
   ============================================================ */
const quizBank = [
// ===== التفاضل الأساسي =====
{q:'إذا كانت \\(y=x^5+3x^3+8x+7\\)، فما المشتقة؟',
 o:['\\(5x^4+9x^2+8\\)','\\(5x^4+3x^2+8\\)','\\(x^4+9x^2+7\\)','\\(5x^4+9x^2+8x\\)'],
 a:0, e:'نشتق كل حد: \\(5x^4\\) ثم \\(9x^2\\) ثم \\(8\\)، ومشتقة الثابت صفر.'},

{q:'مشتقة \\(\\dfrac{1}{x}\\) تساوي:',
 o:['\\(-\\dfrac{1}{x^2}\\)','\\(\\dfrac{1}{x^2}\\)','\\(\\ln x\\)','\\(-\\ln x\\)'],
 a:0, e:'نكتبها \\(x^{-1}\\) ونشتق بقاعدة القوة: \\(-1\\cdot x^{-2}=-\\dfrac{1}{x^2}\\).'},

{q:'مشتقة \\(\\sqrt{x}\\) تساوي:',
 o:['\\(\\dfrac{1}{2\\sqrt{x}}\\)','\\(\\dfrac{1}{\\sqrt{x}}\\)','\\(2\\sqrt{x}\\)','\\(\\dfrac{1}{2}x\\)'],
 a:0, e:'نكتبها \\(x^{1/2}\\)، ثم \\(\\dfrac{1}{2}x^{-1/2}=\\dfrac{1}{2\\sqrt{x}}\\).'},

{q:'مشتقة \\(\\sqrt[3]{x}\\) تساوي:',
 o:['\\(\\dfrac{1}{3\\sqrt[3]{x^2}}\\)','\\(\\dfrac{1}{3\\sqrt[3]{x}}\\)','\\(3\\sqrt[3]{x^2}\\)','\\(\\dfrac{1}{\\sqrt[3]{x}}\\)'],
 a:0, e:'\\(x^{1/3}\\to \\dfrac{1}{3}x^{-2/3}=\\dfrac{1}{3\\sqrt[3]{x^2}}\\).'},

{q:'مشتقة \\(x\\sin x\\) تساوي:',
 o:['\\(\\sin x+x\\cos x\\)','\\(\\cos x\\)','\\(x\\cos x\\)','\\(\\sin x-x\\cos x\\)'],
 a:0, e:'قاعدة الضرب: مشتقة الأول في الثاني + الأول في مشتقة الثاني.'},

{q:'مشتقة \\(\\dfrac{x^2+1}{x}\\) يمكن إيجادها باستخدام:',
 o:['قاعدة القسمة','قاعدة السلسلة فقط','قاعدة الثابت','قاعدة الضرب فقط'],
 a:0, e:'الصيغة كسر بين دالتين؛ قاعدة القسمة مناسبة، ويمكن تبسيطها أولًا.'},

{q:'مشتقة \\(\\dfrac{2x}{x+1}\\) تساوي:',
 o:['\\(\\dfrac{2}{(x+1)^2}\\)','\\(\\dfrac{2x}{(x+1)^2}\\)','\\(\\dfrac{2}{x+1}\\)','\\(\\dfrac{-2}{(x+1)^2}\\)'],
 a:0, e:'قاعدة القسمة: \\(\\dfrac{2(x+1)-2x\\cdot 1}{(x+1)^2}=\\dfrac{2}{(x+1)^2}\\).'},

{q:'قاعدة الضرب تُكتب:',
 o:['\\(u\'v+uv\'\\)','\\(u\'v\'\\)','\\(u\'v-uv\'\\)','\\(\\dfrac{u\'v-uv\'}{v^2}\\)'],
 a:0, e:'قاعدة الضرب: مشتقة الأول في الثاني + الأول في مشتقة الثاني.'},

// ===== قاعدة السلسلة =====
{q:'إذا كانت \\(y=(3x+1)^5\\)، فما المشتقة؟',
 o:['\\(15(3x+1)^4\\)','\\(5(3x+1)^4\\)','\\(3(3x+1)^5\\)','\\((3x+1)^4\\)'],
 a:0, e:'قاعدة السلسلة: ننزل الأس 5 ثم نضرب في مشتقة الداخل 3.'},

{q:'ما الوصف الصحيح لقاعدة السلسلة؟',
 o:['مشتقة الخارج × مشتقة الداخل','مشتقة الأول في الثاني + الأول في مشتقة الثاني','مشتقة البسط في المقام على مربع المقام','مشتقة الأول ÷ مشتقة الثاني'],
 a:0, e:'قاعدة السلسلة تستخدم مع الدالة داخل الدالة.'},

{q:'مشتقة \\(\\sin(x^2)\\) تساوي:',
 o:['\\(2x\\cos(x^2)\\)','\\(\\cos(x^2)\\)','\\(2x\\sin(x^2)\\)','\\(-2x\\cos(x^2)\\)'],
 a:0, e:'السلسلة: \\(\\cos(x^2)\\cdot 2x\\).'},

{q:'مشتقة \\(e^{\\sin x}\\) تساوي:',
 o:['\\(\\cos x\\cdot e^{\\sin x}\\)','\\(e^{\\sin x}\\)','\\(\\sin x\\cdot e^{\\sin x}\\)','\\(\\cos x\\)'],
 a:0, e:'السلسلة: \\(e^{\\sin x}\\cdot (\\sin x)\'=\\cos x\\cdot e^{\\sin x}\\).'},

{q:'مشتقة \\((x^2+1)^{10}\\) تساوي:',
 o:['\\(10(x^2+1)^9\\cdot 2x\\)','\\(10(x^2+1)^9\\)','\\(20(x^2+1)^{10}\\)','\\(2x(x^2+1)^9\\)'],
 a:0, e:'السلسلة: الأس في (الداخل)^(الأس−1) × مشتقة الداخل.'},

// ===== الدوال المثلثية =====
{q:'مشتقة \\(\\sin x\\) تساوي:',
 o:['\\(\\cos x\\)','\\(-\\cos x\\)','\\(-\\sin x\\)','\\(\\tan x\\)'],
 a:0, e:'مشتقة الجيب هي جيب التمام.'},

{q:'مشتقة \\(\\cos x\\) تساوي:',
 o:['\\(-\\sin x\\)','\\(\\sin x\\)','\\(\\cos x\\)','\\(\\tan x\\)'],
 a:0, e:'مشتقة جيب التمام سالبة الجيب.'},

{q:'مشتقة \\(\\tan x\\) تساوي:',
 o:['\\(\\sec^2 x\\)','\\(\\sec x\\tan x\\)','\\(-\\csc^2 x\\)','\\(\\cos^2 x\\)'],
 a:0, e:'مشتقة الظل هي مربع القاطع.'},

{q:'مشتقة \\(\\cot x\\) تساوي:',
 o:['\\(-\\csc^2 x\\)','\\(\\sec^2 x\\)','\\(\\csc^2 x\\)','\\(-\\sec^2 x\\)'],
 a:0, e:'مشتقة ظل التمام سالبة مربع قاطع التمام.'},

{q:'مشتقة \\(\\sec x\\) تساوي:',
 o:['\\(\\sec x\\tan x\\)','\\(-\\sec x\\tan x\\)','\\(\\sec^2 x\\)','\\(\\csc x\\cot x\\)'],
 a:0, e:'مشتقة القاطع هي القاطع في الظل.'},

{q:'مشتقة \\(\\csc x\\) تساوي:',
 o:['\\(-\\csc x\\cot x\\)','\\(\\csc x\\cot x\\)','\\(-\\csc^2 x\\)','\\(\\sec x\\tan x\\)'],
 a:0, e:'مشتقة قاطع التمام سالبة قاطع التمام في ظل التمام.'},

{q:'مشتقة \\(\\cos(3x)\\) تساوي:',
 o:['\\(-3\\sin(3x)\\)','\\(-\\sin(3x)\\)','\\(3\\sin(3x)\\)','\\(3\\cos(3x)\\)'],
 a:0, e:'مشتقة cos سالبة sin، ونضرب في مشتقة الداخل 3.'},

{q:'مشتقة \\(\\sin^3 x\\) تساوي:',
 o:['\\(3\\sin^2 x\\cos x\\)','\\(3\\sin^2 x\\)','\\(\\cos^3 x\\)','\\(3\\cos^2 x\\sin x\\)'],
 a:0, e:'\\((\\sin x)^3\\to 3(\\sin x)^2\\cdot\\cos x\\).'},

{q:'مشتقة \\(\\tan(2x)\\) تساوي:',
 o:['\\(2\\sec^2(2x)\\)','\\(\\sec^2(2x)\\)','\\(2\\tan(2x)\\)','\\(\\sec(2x)\\tan(2x)\\)'],
 a:0, e:'السلسلة: \\(\\sec^2(2x)\\cdot 2\\).'},

// ===== المثلثية العكسية =====
{q:'مشتقة \\(\\sin^{-1}(x)\\) تساوي:',
 o:['\\(\\dfrac{1}{\\sqrt{1-x^2}}\\)','\\(-\\dfrac{1}{\\sqrt{1-x^2}}\\)','\\(\\dfrac{1}{1+x^2}\\)','\\(\\cos^{-1}(x)\\)'],
 a:0, e:'قانون الجيب العكسي: \\(u\'/\\sqrt{1-u^2}\\) مع \\(u=x\\).'},

{q:'مشتقة \\(\\cos^{-1}(x)\\) تساوي:',
 o:['\\(-\\dfrac{1}{\\sqrt{1-x^2}}\\)','\\(\\dfrac{1}{\\sqrt{1-x^2}}\\)','\\(-\\dfrac{1}{1+x^2}\\)','\\(\\dfrac{1}{1+x^2}\\)'],
 a:0, e:'مشتقة جيب التمام العكسي سالبة.'},

{q:'مشتقة \\(\\tan^{-1}(x)\\) تساوي:',
 o:['\\(\\dfrac{1}{1+x^2}\\)','\\(-\\dfrac{1}{1+x^2}\\)','\\(\\dfrac{1}{\\sqrt{1-x^2}}\\)','\\(\\sec^2 x\\)'],
 a:0, e:'مشتقة الظل العكسي: \\(\\dfrac{1}{1+x^2}\\).'},

{q:'مشتقة \\(\\cot^{-1}(x)\\) تساوي:',
 o:['\\(-\\dfrac{1}{1+x^2}\\)','\\(\\dfrac{1}{1+x^2}\\)','\\(-\\csc^2 x\\)','\\(\\dfrac{1}{\\sqrt{1-x^2}}\\)'],
 a:0, e:'مشتقة ظل التمام العكسي سالبة \\(\\dfrac{1}{1+x^2}\\).'},

{q:'مشتقة \\(\\sec^{-1}(x)\\) تساوي:',
 o:['\\(\\dfrac{1}{|x|\\sqrt{x^2-1}}\\)','\\(\\dfrac{1}{x\\sqrt{x^2-1}}\\)','\\(-\\dfrac{1}{|x|\\sqrt{x^2-1}}\\)','\\(\\dfrac{1}{1+x^2}\\)'],
 a:0, e:'مشتقة القاطع العكسي: \\(\\dfrac{1}{|x|\\sqrt{x^2-1}}\\).'},

{q:'مشتقة \\(\\csc^{-1}(x)\\) تساوي:',
 o:['\\(-\\dfrac{1}{|x|\\sqrt{x^2-1}}\\)','\\(\\dfrac{1}{|x|\\sqrt{x^2-1}}\\)','\\(\\dfrac{1}{\\sqrt{1-x^2}}\\)','\\(-\\csc x\\cot x\\)'],
 a:0, e:'مشتقة قاطع التمام العكسي سالبة.'},

{q:'إذا كانت \\(y=\\tan^{-1}(x^2)\\)، فما المشتقة؟',
 o:['\\(\\dfrac{2x}{1+x^4}\\)','\\(\\dfrac{1}{1+x^2}\\)','\\(-\\dfrac{2x}{1+x^4}\\)','\\(\\dfrac{2x}{1+x^2}\\)'],
 a:0, e:'قانون الظل العكسي: مشتقة الداخل \\(2x\\) على \\(1+(x^2)^2\\).'},

{q:'إذا كانت \\(y=\\sin^{-1}(3x)\\)، فالمشتقة:',
 o:['\\(\\dfrac{3}{\\sqrt{1-9x^2}}\\)','\\(\\dfrac{1}{\\sqrt{1-9x^2}}\\)','\\(-\\dfrac{3}{\\sqrt{1-9x^2}}\\)','\\(\\dfrac{3}{\\sqrt{1-x^2}}\\)'],
 a:0, e:'مشتقة الداخل 3 على جذر \\(1-(3x)^2\\).'},

{q:'مشتقة \\(\\tan^{-1}(5x)\\) تساوي:',
 o:['\\(\\dfrac{5}{1+25x^2}\\)','\\(\\dfrac{1}{1+25x^2}\\)','\\(\\dfrac{5}{1+5x^2}\\)','\\(\\dfrac{5}{1+x^2}\\)'],
 a:0, e:'مشتقة الداخل 5 على \\(1+(5x)^2\\).'},

// ===== الأسية واللوغاريتمية =====
{q:'مشتقة \\(e^x\\) تساوي:',
 o:['\\(e^x\\)','\\(xe^{x-1}\\)','\\(\\ln x\\)','\\(e^{x-1}\\)'],
 a:0, e:'مشتقة \\(e^x\\) هي \\(e^x\\) نفسها.'},

{q:'مشتقة \\(e^{2x}\\) تساوي:',
 o:['\\(2e^{2x}\\)','\\(e^{2x}\\)','\\(2xe^{2x}\\)','\\(e^{2}\\)'],
 a:0, e:'مشتقة \\(e^u\\) هي \\(u\'e^u\\)، ومشتقة \\(2x\\) تساوي 2.'},

{q:'مشتقة \\(a^x\\) (حيث a>0) تساوي:',
 o:['\\(a^x\\ln a\\)','\\(a^x\\)','\\(xa^{x-1}\\)','\\(\\dfrac{a^x}{\\ln a}\\)'],
 a:0, e:'قاعدة الدالة الأسية ذات الأساس a: \\(a^x\\ln a\\).'},

{q:'مشتقة \\(\\ln x\\) تساوي:',
 o:['\\(\\dfrac{1}{x}\\)','\\(\\ln x\\)','\\(x\\ln x\\)','\\(\\dfrac{1}{x\\ln 10}\\)'],
 a:0, e:'مشتقة اللوغاريتم الطبيعي هي \\(\\dfrac{1}{x}\\).'},

{q:'مشتقة \\(\\ln(5x)\\) تساوي:',
 o:['\\(\\dfrac{1}{x}\\)','\\(\\dfrac{5}{x}\\)','\\(\\ln 5\\)','\\(\\dfrac{1}{5x}\\)'],
 a:0, e:'مشتقة \\(\\ln(u)\\) هي \\(\\dfrac{u\'}{u}=\\dfrac{5}{5x}=\\dfrac{1}{x}\\).'},

{q:'مشتقة \\(\\ln(x^2+1)\\) تساوي:',
 o:['\\(\\dfrac{2x}{x^2+1}\\)','\\(\\dfrac{1}{x^2+1}\\)','\\(2x\\ln(x^2+1)\\)','\\(\\dfrac{1}{2x}\\)'],
 a:0, e:'مشتقة \\(\\ln(u)\\) هي \\(\\dfrac{u\'}{u}\\).'},

{q:'مشتقة \\(\\log_{10}(x)\\) تساوي:',
 o:['\\(\\dfrac{1}{x\\ln 10}\\)','\\(\\dfrac{1}{x}\\)','\\(\\ln 10\\)','\\(\\dfrac{\\ln 10}{x}\\)'],
 a:0, e:'مشتقة \\(\\log_a(u)=\\dfrac{u\'}{u\\ln a}\\).'},

{q:'مشتقة \\(x^3\\ln x\\) تساوي:',
 o:['\\(3x^2\\ln x+x^2\\)','\\(3x^2\\ln x\\)','\\(x^3\\cdot\\dfrac{1}{x}\\)','\\(3x^2+x^2\\ln x\\)'],
 a:0, e:'قاعدة الضرب: \\(3x^2\\ln x+x^3\\cdot\\dfrac{1}{x}=3x^2\\ln x+x^2\\).'},

// ===== الزائدية =====
{q:'مشتقة \\(\\sinh x\\) تساوي:',
 o:['\\(\\cosh x\\)','\\(-\\cosh x\\)','\\(\\operatorname{sech}^2 x\\)','\\(\\sin x\\)'],
 a:0, e:'مشتقة \\(\\sinh\\) هي \\(\\cosh\\).'},

{q:'مشتقة \\(\\cosh x\\) تساوي:',
 o:['\\(\\sinh x\\)','\\(-\\sinh x\\)','\\(\\operatorname{sech}^2 x\\)','\\(\\cos x\\)'],
 a:0, e:'مشتقة \\(\\cosh\\) هي \\(\\sinh\\).'},

{q:'مشتقة \\(\\tanh x\\) تساوي:',
 o:['\\(\\operatorname{sech}^2 x\\)','\\(\\operatorname{csch}^2 x\\)','\\(\\sec^2 x\\)','\\(-\\operatorname{sech}^2 x\\)'],
 a:0, e:'مشتقة \\(\\tanh\\) هي \\(\\operatorname{sech}^2\\).'},

{q:'مشتقة \\(\\sinh(4x)\\) تساوي:',
 o:['\\(4\\cosh(4x)\\)','\\(\\cosh(4x)\\)','\\(4\\sinh(4x)\\)','\\(\\cosh(4x)\\cdot 4x\\)'],
 a:0, e:'السلسلة: \\(\\cosh(4x)\\cdot 4\\).'},

{q:'مشتقة \\(\\tanh(2x)\\) تساوي:',
 o:['\\(2\\operatorname{sech}^2(2x)\\)','\\(\\operatorname{sech}^2(2x)\\)','\\(-2\\operatorname{sech}^2(2x)\\)','\\(2\\operatorname{csch}^2(2x)\\)'],
 a:0, e:'السلسلة: \\(\\operatorname{sech}^2(2x)\\cdot 2\\).'},

// ===== المشتقات العليا =====
{q:'إذا \\(y=x^4\\)، فإن \\(y\'\'\\) تساوي:',
 o:['\\(12x^2\\)','\\(4x^3\\)','\\(24x\\)','\\(24\\)'],
 a:0, e:'\\(y\'=4x^3\\) ثم \\(y\'\'=12x^2\\).'},

{q:'إذا \\(y=e^x\\)، فإن المشتقة الثالثة:',
 o:['\\(e^x\\)','\\(3e^x\\)','\\(0\\)','\\(e^{3x}\\)'],
 a:0, e:'مشتقة \\(e^x\\) تظل \\(e^x\\) عند كل رتبة.'},

{q:'إذا \\(y=\\sin x\\)، فإن المشتقة الرابعة \\(y^{(4)}\\) تساوي:',
 o:['\\(\\sin x\\)','\\(\\cos x\\)','\\(-\\sin x\\)','\\(-\\cos x\\)'],
 a:0, e:'دورة: \\(\\sin\\to\\cos\\to-\\sin\\to-\\cos\\to\\sin\\).'},

{q:'إذا \\(y=e^{3x}\\)، فإن \\(y^{(n)}\\) تساوي:',
 o:['\\(3^n e^{3x}\\)','\\(3e^{3x}\\)','\\(e^{3nx}\\)','\\(n\\cdot e^{3x}\\)'],
 a:0, e:'كل اشتقاق يضرب في 3، إذن \\(3^n\\).'},

// ===== الضمني والبارامتري =====
{q:'في الاشتقاق الضمني، مشتقة \\(y^2\\) بالنسبة إلى \\(x\\) هي:',
 o:['\\(2y\\,y\'\\)','\\(2y\\)','\\(2y\'\\)','\\(y^2\\)'],
 a:0, e:'نعتبر \\(y\\) دالة في \\(x\\) فنطبق السلسلة.'},

{q:'مشتقة \\(xy\\) بالنسبة إلى \\(x\\) هي:',
 o:['\\(y+xy\'\\)','\\(y\'\\)','\\(xy\'\\)','\\(y-xy\'\\)'],
 a:0, e:'قاعدة الضرب: \\((x)\'y+x(y)\'=y+xy\'\\).'},

{q:'إذا \\(x=2t\\) و \\(y=t^2\\)، فإن \\(\\dfrac{dy}{dx}\\) تساوي:',
 o:['\\(t\\)','\\(2t\\)','\\(\\dfrac{t}{2}\\)','\\(2\\)'],
 a:0, e:'\\((dy/dt)/(dx/dt)=2t/2=t\\).'},

{q:'إذا \\(x=t^2, y=t^3\\)، فإن \\(\\dfrac{dy}{dx}\\) تساوي:',
 o:['\\(\\dfrac{3t}{2}\\)','\\(\\dfrac{2}{3t}\\)','\\(\\dfrac{3t^2}{2t}\\)','\\(t\\)'],
 a:0, e:'\\((3t^2)/(2t)=\\dfrac{3t}{2}\\).'},

// ===== النهايات والمتسلسلات =====
{q:'قاعدة لوبيتال تُطبق على صورة:',
 o:['\\(\\dfrac{0}{0}\\) أو \\(\\dfrac{\\infty}{\\infty}\\)','\\(\\dfrac{1}{0}\\) فقط','أي كسر جبري','\\(\\dfrac{0}{1}\\)'],
 a:0, e:'لوبيتال للصور غير المعينة فقط، وأشهرها 0/0 و∞/∞.'},

{q:'\\(\\lim_{x\\to 0}\\dfrac{\\sin x}{x}\\) تساوي:',
 o:['\\(1\\)','\\(0\\)','\\(\\infty\\)','غير موجودة'],
 a:0, e:'صورة 0/0؛ بتطبيق لوبيتال: \\(\\dfrac{\\cos x}{1}\\to 1\\).'},

{q:'متسلسلة ماكلورين هي متسلسلة تايلور حول:',
 o:['\\(a=0\\)','\\(a=1\\)','\\(a=-1\\)','\\(a\\to\\infty\\)'],
 a:0, e:'ماكلورين حالة خاصة عندما يكون مركز التوسع صفرًا.'},

{q:'في متسلسلة تايلور حول \\(a\\)، الحد العام يتضمن:',
 o:['\\((x-a)^n\\)','\\(x^n\\) فقط','\\((x+a)^n\\)','\\(a^n\\)'],
 a:0, e:'مركز التوسع a يجعل الحدود \\((x-a)^n\\).'},

{q:'مفكوك \\(\\sin x\\) في ماكلورين يبدأ بـ:',
 o:['\\(x-\\dfrac{x^3}{3!}+\\dfrac{x^5}{5!}-\\cdots\\)','\\(1-\\dfrac{x^2}{2!}+\\cdots\\)','\\(x+\\dfrac{x^2}{2}+\\cdots\\)','\\(1+x+\\dfrac{x^2}{2!}+\\cdots\\)'],
 a:0, e:'\\(\\sin\\) دالة فردية؛ حدودها الفردية فقط بإشارات متبادلة.'},

{q:'مفكوك \\(e^x\\) في ماكلورين:',
 o:['\\(1+x+\\dfrac{x^2}{2!}+\\dfrac{x^3}{3!}+\\cdots\\)','\\(1-x+\\dfrac{x^2}{2!}-\\cdots\\)','\\(x+\\dfrac{x^2}{2}+\\cdots\\)','\\(1+x+x^2+x^3+\\cdots\\)'],
 a:0, e:'\\(e^x\\) كل الحدود موجبة، والمعاملات \\(1/n!\\).'}, 
 
 // ===== أسئلة إضافية — الزائدية =====
{q:'مشتقة \\(\\operatorname{sech} x\\) تساوي:',
 o:['\\(-\\operatorname{sech} x\\tanh x\\)','\\(\\operatorname{sech} x\\tanh x\\)','\\(\\operatorname{sech}^2 x\\)','\\(-\\operatorname{csch}^2 x\\)'],
 a:0, e:'مشتقة القاطع الزائدي سالبة \\(\\operatorname{sech}\\cdot\\tanh\\).'},

{q:'مشتقة \\(\\coth x\\) تساوي:',
 o:['\\(-\\operatorname{csch}^2 x\\)','\\(\\operatorname{csch}^2 x\\)','\\(\\operatorname{sech}^2 x\\)','\\(-\\operatorname{sech}^2 x\\)'],
 a:0, e:'مشتقة ظل التمام الزائدي سالبة مربع قاطع التمام الزائدي.'},

{q:'مشتقة \\(\\operatorname{csch} x\\) تساوي:',
 o:['\\(-\\operatorname{csch} x\\coth x\\)','\\(\\operatorname{csch} x\\coth x\\)','\\(-\\operatorname{csch}^2 x\\)','\\(\\operatorname{sech} x\\tanh x\\)'],
 a:0, e:'مشتقة قاطع التمام الزائدي سالبة \\(\\operatorname{csch}\\cdot\\coth\\).'},

{q:'مشتقة \\(\\sinh^{-1}(x)\\) تساوي:',
 o:['\\(\\dfrac{1}{\\sqrt{1+x^2}}\\)','\\(\\dfrac{1}{\\sqrt{x^2-1}}\\)','\\(\\dfrac{1}{1-x^2}\\)','\\(\\dfrac{1}{1+x^2}\\)'],
 a:0, e:'\\((\\sinh^{-1}u)\'=u\'/\\sqrt{1+u^2}\\).'},

{q:'مشتقة \\(\\cosh^{-1}(x)\\) تساوي:',
 o:['\\(\\dfrac{1}{\\sqrt{x^2-1}}\\)','\\(\\dfrac{1}{\\sqrt{1+x^2}}\\)','\\(\\dfrac{1}{1-x^2}\\)','\\(\\dfrac{1}{x}\\)'],
 a:0, e:'\\((\\cosh^{-1}u)\'=u\'/\\sqrt{u^2-1}\\) للمجال \\(u>1\\).'},

// ===== أسئلة إضافية — مشتقات عليا =====
{q:'إذا \\(y=x^3-2x\\)، فإن \\(y\'\'\'\\) (الثالثة) تساوي:',
 o:['\\(6\\)','\\(0\\)','\\(6x\\)','\\(3x^2\\)'],
 a:0, e:'\\(y\'=3x^2-2\\)، \\(y\'\'=6x\\)، \\(y\'\'\'=6\\).'},

{q:'إذا \\(y=\\sin(2x)\\)، فإن \\(y\'\'\\) تساوي:',
 o:['\\(-4\\sin(2x)\\)','\\(-2\\sin(2x)\\)','\\(4\\cos(2x)\\)','\\(2\\cos(2x)\\)'],
 a:0, e:'\\(y\'=2\\cos(2x)\\)، \\(y\'\'=-4\\sin(2x)\\).'},

{q:'إذا \\(y=\\cos(x)\\)، فإن \\(y\'\'\\) تساوي:',
 o:['\\(-\\cos(x)\\)','\\(\\cos(x)\\)','\\(\\sin(x)\\)','\\(-\\sin(x)\\)'],
 a:0, e:'\\(y\'=-\\sin x\\)، \\(y\'\'=-\\cos x\\).'},

{q:'إذا \\(y=\\ln x\\)، فإن \\(y\'\'\\) تساوي:',
 o:['\\(-\\dfrac{1}{x^2}\\)','\\(\\dfrac{1}{x^2}\\)','\\(-\\dfrac{1}{x}\\)','\\(\\dfrac{1}{x}\\)'],
 a:0, e:'\\(y\'=1/x\\)، \\(y\'\'=-1/x^2\\).'},

{q:'إذا \\(y=\\sin x\\)، فإن \\(y^{(n)}\\) تتبع دورة كل:',
 o:['4 مشتقات','2 مشتقتين','3 مشتقات','6 مشتقات'],
 a:0, e:'\\(\\sin\\to\\cos\\to-\\sin\\to-\\cos\\to\\sin\\) — دورة كل 4.'},

{q:'إذا \\(y=\\cos x\\)، فإن \\(y^{(n)}\\) تتبع دورة كل:',
 o:['4 مشتقات','2 مشتقتين','3 مشتقات','6 مشتقات'],
 a:0, e:'دورة \\(\\cos\\to-\\sin\\to-\\cos\\to\\sin\\to\\cos\\) — كل 4.'},

// ===== أسئلة إضافية — ضمني =====
{q:'إذا كانت \\(x^2+y^2=25\\)، فإن \\(\\dfrac{dy}{dx}\\) تساوي:',
 o:['\\(-\\dfrac{x}{y}\\)','\\(\\dfrac{x}{y}\\)','\\(-\\dfrac{y}{x}\\)','\\(\\dfrac{2x}{2y}\\)'],
 a:0, e:'\\(2x+2yy\'=0\\to y\'=-x/y\\).'},

{q:'إذا كانت \\(\\sin y=x\\)، فإن \\(\\dfrac{dy}{dx}\\) تساوي:',
 o:['\\(\\dfrac{1}{\\cos y}\\)','\\(\\cos y\\)','\\(-\\cos y\\)','\\(\\dfrac{1}{\\sin y}\\)'],
 a:0, e:'\\(\\cos y\\cdot y\'=1\\to y\'=1/\\cos y\\).'},

{q:'إذا كانت \\(\\cos y=x^2\\)، فإن \\(\\dfrac{dy}{dx}\\) تساوي:',
 o:['\\(-\\dfrac{2x}{\\sin y}\\)','\\(\\dfrac{2x}{\\sin y}\\)','\\(-2x\\sin y\\)','\\(2x\\cos y\\)'],
 a:0, e:'\\(-\\sin y\\cdot y\'=2x\\to y\'=-2x/\\sin y\\).'},

{q:'إذا كانت \\(e^{xy}=x+y\\)، فإن \\(\\dfrac{dy}{dx}\\) تساوي:',
 o:['\\(\\dfrac{1-ye^{xy}}{xe^{xy}-1}\\)','\\(\\dfrac{1+e^{xy}}{1-e^{xy}}\\)','\\(\\dfrac{xe^{xy}}{ye^{xy}}\\)','\\(\\dfrac{1-y}{x-1}\\)'],
 a:0, e:'\\(e^{xy}(y+xy\')=1+y\'\\to y\'(xe^{xy}-1)=1-ye^{xy}\\).'},

{q:'إذا كانت \\(\\ln(xy)=x\\)، فإن \\(\\dfrac{dy}{dx}\\) تساوي:',
 o:['\\(y(x-1)/x\\)','\\(y/x\\)','\\(x/y\\)','\\(y(1-x)/x\\)'],
 a:0, e:'\\(\\dfrac{1}{xy}(y+xy\')=1\\to y\'=\\dfrac{xy-y}{x}=\\dfrac{y(x-1)}{x}\\).'},

{q:'إذا كانت \\(\\tan y=x^3\\)، فإن \\(\\dfrac{dy}{dx}\\) تساوي:',
 o:['\\(\\dfrac{3x^2}{\\sec^2 y}\\)','\\(\\dfrac{3x^2}{1+x^2}\\)','\\(\\dfrac{x^3}{\\sec^2 y}\\)','\\(3x^2\\sec^2 y\\)'],
 a:0, e:'\\(\\sec^2 y\\cdot y\'=3x^2\\to y\'=3x^2/\\sec^2 y\\).'},

{q:'إذا كانت \\(x^3+y^3=6xy\\)، فإن \\(\\dfrac{dy}{dx}\\) تساوي:',
 o:['\\(\\dfrac{2y-x^2}{y^2-2x}\\)','\\(\\dfrac{x^2-2y}{y^2-2x}\\)','\\(\\dfrac{2x-y^2}{x^2-2y}\\)','\\(\\dfrac{y^2-2x}{2y-x^2}\\)'],
 a:0, e:'\\(3x^2+3y^2y\'=6y+6xy\'\\to y\'(3y^2-6x)=6y-3x^2\\to y\'=\\dfrac{2y-x^2}{y^2-2x}\\).'},

{q:'إذا كانت \\(xy^2=x+y\\)، فإن \\(\\dfrac{dy}{dx}\\) تساوي:',
 o:['\\(\\dfrac{1-y^2}{2xy-1}\\)','\\(\\dfrac{y^2-1}{2xy+1}\\)','\\(\\dfrac{1+y^2}{2xy+1}\\)','\\(\\dfrac{y^2}{2xy}\\)'],
 a:0, e:'\\(y^2+2xyy\'=1+y\'\\to y\'(2xy-1)=1-y^2\\to y\'=\\dfrac{1-y^2}{2xy-1}\\).'},

// ===== أسئلة إضافية — بارامتري =====
{q:'إذا \\(x=\\sin t, y=\\cos t\\)، فإن \\(\\dfrac{dy}{dx}\\) تساوي:',
 o:['\\(-\\tan t\\)','\\(\\tan t\\)','\\(-\\cot t\\)','\\(\\dfrac{\\cos t}{\\sin t}\\)'],
 a:0, e:'\\((dy/dt)/(dx/dt)=-\\sin t/\\cos t=-\\tan t\\).'},

{q:'إذا \\(x=\\cos t, y=\\sin t\\)، فإن \\(\\dfrac{dy}{dx}\\) تساوي:',
 o:['\\(-\\cot t\\)','\\(\\cot t\\)','\\(-\\tan t\\)','\\(\\tan t\\)'],
 a:0, e:'\\((\\cos t)/(-\\sin t)=-\\cot t\\).'},

{q:'إذا \\(x=e^t, y=e^{2t}\\)، فإن \\(\\dfrac{dy}{dx}\\) تساوي:',
 o:['\\(2e^t\\)','\\(e^t\\)','\\(2e^{2t}\\)','\\(e^{2t}\\)'],
 a:0, e:'\\((2e^{2t})/(e^t)=2e^t\\).'},

{q:'إذا \\(x=\\ln t, y=t^2\\)، فإن \\(\\dfrac{dy}{dx}\\) تساوي:',
 o:['\\(2t^2\\)','\\(2t\\)','\\(t^2\\)','\\(2/t\\)'],
 a:0, e:'\\((2t)/(1/t)=2t^2\\).'},

{q:'إذا \\(x=t^2, y=t^3+t\\)، فإن \\(\\dfrac{dy}{dx}\\) تساوي:',
 o:['\\(\\dfrac{3t^2+1}{2t}\\)','\\(\\dfrac{3t+1}{2}\\)','\\(\\dfrac{3t^2}{2t}\\)','\\(\\dfrac{t^3}{t^2}\\)'],
 a:0, e:'\\((3t^2+1)/(2t)\\).'},

{q:'إذا \\(x=2\\sin t, y=2\\cos t\\)، فإن \\(\\dfrac{dy}{dx}\\) تساوي:',
 o:['\\(-\\tan t\\)','\\(\\tan t\\)','\\(-\\cot t\\)','\\(\\cot t\\)'],
 a:0, e:'\\((dy/dt)/(dx/dt)=(-2\\sin t)/(2\\cos t)=-\\tan t\\).'},

{q:'إذا \\(x=\\sec t, y=\\tan t\\)، فإن \\(\\dfrac{dy}{dx}\\) تساوي:',
 o:['\\(\\csc t\\)','\\(\\sin t\\)','\\(\\cos t\\)','\\(\\sec t\\)'],
 a:0, e:'\\((\\sec^2 t)/(\\sec t\\tan t)=\\sec t/\\tan t=\\csc t\\).'},

{q:'لإيجاد المشتقة الثانية في الدوال البارامترية:',
 o:['نشتق (dy/dx) بالنسبة إلى t ثم نقسم على (dx/dt)','نشتق (dy/dx) مباشرة','نشتق y و x مرتين','نربّع (dy/dx)'],
 a:0, e:'\\(\\dfrac{d^2y}{dx^2}=\\dfrac{d(dy/dx)/dt}{dx/dt}\\).'},

// ===== أسئلة إضافية — لوغاريتمي =====
{q:'لاستخدام الاشتقاق اللوغاريتمي في \\(y=x^x\\)، أول خطوة هي:',
 o:['أخذ ln للطرفين','رفع الطرفين لأس','اشتقاق x مباشرة','تعويض x=1'],
 a:0, e:'\\(\\ln y=x\\ln x\\)، ثم نشتق ضمنيًا.'},

{q:'إذا \\(y=x^{\\sin x}\\)، فإن أول خطوة صحيحة هي:',
 o:['\\(\\ln y=\\sin x\\cdot\\ln x\\)','\\(y=\\sin x\\cdot x\\)','\\(y\'=x^{\\sin x}\\)','\\(\\ln y=x\\sin x\\)'],
 a:0, e:'نأخذ ln للطرفين ثم نستخدم خواص اللوغاريتم.'},

{q:'إذا \\(y=(\\sin x)^x\\)، فإن أول خطوة صحيحة هي:',
 o:['\\(\\ln y=x\\ln(\\sin x)\\)','\\(y\'=x(\\sin x)^{x-1}\\)','\\(\\ln y=\\sin(x\\ln x)\\)','\\(y=\\sin(x^x)\\)'],
 a:0, e:'نأخذ ln للطرفين.'},

{q:'الاشتقاق اللوغاريتمي يُستخدم عند:',
 o:['وجود متغير في الأس أو حاصل ضرب وقوى معقدة','فقط كثيرات الحدود','فقط الدوال المثلثية','فقط الجذور'],
 a:0, e:'عندما يصعب اشتقاق الدالة مباشرة.'},

// ===== أسئلة إضافية — لوبيتال =====
{q:'\\(\\lim_{x\\to 0}\\dfrac{e^x-1}{x}\\) تساوي:',
 o:['\\(1\\)','\\(0\\)','\\(e\\)','\\(\\infty\\)'],
 a:0, e:'صورة 0/0؛ لوبيتال: \\(e^x/1\\to 1\\).'},

{q:'\\(\\lim_{x\\to\\infty}\\dfrac{\\ln x}{x}\\) تساوي:',
 o:['\\(0\\)','\\(1\\)','\\(\\infty\\)','\\(e\\)'],
 a:0, e:'صورة ∞/∞؛ لوبيتال: \\((1/x)/1\\to 0\\).'},

{q:'\\(\\lim_{x\\to 0}\\dfrac{1-\\cos x}{x^2}\\) تساوي:',
 o:['\\(\\dfrac{1}{2}\\)','\\(1\\)','\\(0\\)','\\(2\\)'],
 a:0, e:'0/0؛ لوبيتال مرتين: \\(\\sin x/(2x)\\to 1/2\\).'},

{q:'\\(\\lim_{x\\to\\infty}\\dfrac{e^x}{x}\\) تساوي:',
 o:['\\(\\infty\\)','\\(0\\)','\\(1\\)','\\(e\\)'],
 a:0, e:'∞/∞؛ لوبيتال: \\(e^x/1\\to\\infty\\).'},

{q:'\\(\\lim_{x\\to 1}\\dfrac{\\ln x}{x-1}\\) تساوي:',
 o:['\\(1\\)','\\(0\\)','\\(\\infty\\)','\\(e\\)'],
 a:0, e:'0/0؛ لوبيتال: \\((1/x)/1\\to 1\\).'},

{q:'\\(\\lim_{x\\to 0^+}x\\ln x\\) تساوي:',
 o:['\\(0\\)','\\(1\\)','\\(-\\infty\\)','\\(\\infty\\)'],
 a:0, e:'صورة \\(0\\cdot\\infty\\) → نحوّلها إلى \\(\\dfrac{\\ln x}{1/x}\\) ثم لوبيتال → 0.'},

{q:'\\(\\lim_{x\\to 0}\\dfrac{x-\\sin x}{x^3}\\) تساوي:',
 o:['\\(\\dfrac{1}{6}\\)','\\(\\dfrac{1}{3}\\)','\\(\\dfrac{1}{2}\\)','\\(1\\)'],
 a:0, e:'0/0؛ لوبيتال ثلاث مرات: \\((1-\\cos x)/(3x^2)\\to \\sin x/(6x)\\to 1/6\\).'},

{q:'\\(\\lim_{x\\to 0}\\dfrac{\\tan x}{x}\\) تساوي:',
 o:['\\(1\\)','\\(0\\)','\\(\\infty\\)','\\(\\pi\\)'],
 a:0, e:'0/0؛ لوبيتال: \\(\\sec^2 x/1\\to 1\\).'},

// ===== أسئلة إضافية — متسلسلات =====
{q:'مفكوك \\(\\cos x\\) في ماكلورين:',
 o:['\\(1-\\dfrac{x^2}{2!}+\\dfrac{x^4}{4!}-\\cdots\\)','\\(x-\\dfrac{x^3}{3!}+\\cdots\\)','\\(1+x+\\dfrac{x^2}{2!}+\\cdots\\)','\\(x+\\dfrac{x^2}{2}+\\cdots\\)'],
 a:0, e:'\\(\\cos\\) دالة زوجية؛ حدودها الزوجية فقط بإشارات متبادلة.'},

{q:'مفكوك \\(\\ln(1+x)\\) في ماكلورين:',
 o:['\\(x-\\dfrac{x^2}{2}+\\dfrac{x^3}{3}-\\cdots\\)','\\(x+\\dfrac{x^2}{2}+\\dfrac{x^3}{3}+\\cdots\\)','\\(1+x+x^2+\\cdots\\)','\\(x-\\dfrac{x^3}{3!}+\\cdots\\)'],
 a:0, e:'\\(\\ln(1+x)=\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n+1}x^n}{n}\\).'},

{q:'مفكوك \\(\\dfrac{1}{1-x}\\) في ماكلورين:',
 o:['\\(1+x+x^2+x^3+\\cdots\\)','\\(1-x+x^2-x^3+\\cdots\\)','\\(x+x^2+x^3+\\cdots\\)','\\(1+x+x^2/2+\\cdots\\)'],
 a:0, e:'متسلسلة هندسية بنسبة x.'},

{q:'مفكوك \\(e^{-x}\\) في ماكلورين:',
 o:['\\(1-x+\\dfrac{x^2}{2!}-\\dfrac{x^3}{3!}+\\cdots\\)','\\(1+x+\\dfrac{x^2}{2!}+\\cdots\\)','\\(x-\\dfrac{x^2}{2}+\\cdots\\)','\\(-1+x-\\dfrac{x^2}{2}+\\cdots\\)'],
 a:0, e:'نعوّض \\(-x\\) في مفكوك \\(e^x\\).'},

{q:'مفكوك \\(\\sinh x\\) في ماكلورين:',
 o:['\\(x+\\dfrac{x^3}{3!}+\\dfrac{x^5}{5!}+\\cdots\\)','\\(x-\\dfrac{x^3}{3!}+\\cdots\\)','\\(1+\\dfrac{x^2}{2!}+\\cdots\\)','\\(x+\\dfrac{x^2}{2}+\\cdots\\)'],
 a:0, e:'\\(\\sinh\\) دالة فردية بحدود موجبة (بلا تبادل إشارة).'},

{q:'مفكوك \\(\\cosh x\\) في ماكلورين:',
 o:['\\(1+\\dfrac{x^2}{2!}+\\dfrac{x^4}{4!}+\\cdots\\)','\\(1-\\dfrac{x^2}{2!}+\\cdots\\)','\\(x+\\dfrac{x^3}{3!}+\\cdots\\)','\\(x+\\dfrac{x^2}{2}+\\cdots\\)'],
 a:0, e:'\\(\\cosh\\) دالة زوجية بحدود موجبة.'},

// ===== أسئلة إضافية — تايلور =====
{q:'متسلسلة تايلور حول \\(a=1\\) تستخدم القوى:',
 o:['\\((x-1)^n\\)','\\(x^n\\)','\\((x+1)^n\\)','\\(1^n\\)'],
 a:0, e:'الحد العام \\((x-a)^n\\)، مع \\(a=1\\).'},

{q:'متسلسلة تايلور حول \\(a=2\\) تستخدم القوى:',
 o:['\\((x-2)^n\\)','\\(x^n\\)','\\((x+2)^n\\)','\\(2^n\\)'],
 a:0, e:'\\((x-a)^n\\) مع \\(a=2\\).'},

{q:'مفكوك \\(\\ln x\\) حول \\(a=1\\) يبدأ بـ:',
 o:['\\((x-1)-\\dfrac{(x-1)^2}{2}+\\cdots\\)','\\(x-\\dfrac{x^2}{2}+\\cdots\\)','\\(1+(x-1)+\\cdots\\)','\\((x-1)+\\dfrac{(x-1)^2}{2}+\\cdots\\)'],
 a:0, e:'\\(\\ln x=\\ln(1+(x-1))\\) → نستخدم مفكوك \\(\\ln(1+u)\\) مع \\(u=x-1\\).'},

{q:'مفكوك \\(e^x\\) حول \\(a=1\\) يبدأ بـ:',
 o:['\\(e\\left[1+(x-1)+\\dfrac{(x-1)^2}{2!}+\\cdots\\right]\\)','\\(1+x+x^2/2+\\cdots\\)','\\(e(1+x+x^2+\\cdots)\\)','\\((x-1)+\\cdots\\)'],
 a:0, e:'\\(f^{(n)}(1)=e\\) لكل n → المعاملات \\(e/n!\\).'},

// ===== أسئلة التكامل =====
{q:'\\(\\int x^5\\,dx\\) تساوي:',
 o:['\\(\\dfrac{x^6}{6}+C\\)','\\(5x^4+C\\)','\\(\\dfrac{x^5}{5}+C\\)','\\(x^6+C\\)'],
 a:0, e:'قاعدة القوة: نزيد الأس بواحد ثم نقسم على الأس الجديد.'},

{q:'\\(\\int \\dfrac{1}{x}\\,dx\\) تساوي:',
 o:['\\(\\ln|x|+C\\)','\\(\\dfrac{x^0}{0}+C\\)','\\(-\\dfrac{1}{x^2}+C\\)','\\(e^x+C\\)'],
 a:0, e:'حالة \\(n=-1\\) لا تنطبق عليها قاعدة القوة، والناتج \\(\\ln|x|\\).'},

{q:'\\(\\int 3^x\\,dx\\) تساوي:',
 o:['\\(\\dfrac{3^x}{\\ln 3}+C\\)','\\(3^x+C\\)','\\(3^x\\ln 3+C\\)','\\(\\dfrac{3^{x+1}}{x+1}+C\\)'],
 a:0, e:'\\(\\int a^x dx=\\dfrac{a^x}{\\ln a}+C\\) مع \\(a=3\\).'},

{q:'\\(\\int \\sin x\\,dx\\) تساوي:',
 o:['\\(-\\cos x+C\\)','\\(\\cos x+C\\)','\\(\\sin x+C\\)','\\(-\\sin x+C\\)'],
 a:0, e:'مشتقة \\(-\\cos x\\) هي \\(\\sin x\\).'},

{q:'\\(\\int \\tan x\\,dx\\) تساوي:',
 o:['\\(\\ln|\\sec x|+C\\)','\\(\\sec^2 x+C\\)','\\(\\ln|\\sin x|+C\\)','\\(\\sec x\\tan x+C\\)'],
 a:0, e:'\\(\\int\\tan x\\,dx=\\ln|\\sec x|+C=-\\ln|\\cos x|+C\\).'},

{q:'\\(\\int \\sec^2 x\\,dx\\) تساوي:',
 o:['\\(\\tan x+C\\)','\\(\\sec x+C\\)','\\(-\\cot x+C\\)','\\(\\sec x\\tan x+C\\)'],
 a:0, e:'مشتقة \\(\\tan x\\) هي \\(\\sec^2 x\\).'},

{q:'\\(\\int \\csc x\\cot x\\,dx\\) تساوي:',
 o:['\\(-\\csc x+C\\)','\\(\\csc x+C\\)','\\(-\\cot x+C\\)','\\(\\csc^2 x+C\\)'],
 a:0, e:'مشتقة \\(\\csc x\\) هي \\(-\\csc x\\cot x\\)، فالتكامل \\(-\\csc x\\).'},

{q:'\\(\\int 6x^2\\,dx\\) تساوي:',
 o:['\\(2x^3+C\\)','\\(12x+C\\)','\\(6x^3+C\\)','\\(\\dfrac{6x^3}{2}+C\\)'],
 a:0, e:'نُخرج الثابت: \\(6\\cdot\\dfrac{x^3}{3}=2x^3\\).'},

{q:'\\(\\int 2x\\cos(x^2)\\,dx\\) تساوي:',
 o:['\\(\\sin(x^2)+C\\)','\\(-\\sin(x^2)+C\\)','\\(2x\\sin(x^2)+C\\)','\\(\\cos(x^2)+C\\)'],
 a:0, e:'نضع \\(u=x^2\\) فيكون \\(du=2x\\,dx\\)، والتكامل \\(\\int\\cos u\\,du=\\sin u\\).'},

{q:'\\(\\int e^{3x}\\,dx\\) تساوي:',
 o:['\\(\\dfrac{1}{3}e^{3x}+C\\)','\\(3e^{3x}+C\\)','\\(e^{3x}+C\\)','\\(\\dfrac{e^{3x+1}}{3x+1}+C\\)'],
 a:0, e:'نضع \\(u=3x\\) فيكون \\(dx=du/3\\)، والناتج \\(\\dfrac{1}{3}e^{3x}\\).'},

{q:'\\(\\int 5\\,dx\\) تساوي:',
 o:['\\(5x+C\\)','\\(5+C\\)','\\(0\\)','\\(\\dfrac{5x^2}{2}+C\\)'],
 a:0, e:'قاعدة الثابت: \\(\\int c\\,dx=cx+C\\).'},

// ===== أسئلة المصفوفات =====
{q:'محدد المصفوفة \\(\\begin{bmatrix}2&1\\\\4&3\\end{bmatrix}\\) يساوي:',
 o:['\\(2\\)','\\(10\\)','\\(-2\\)','\\(6\\)'],
 a:0, e:'\\(ad-bc=2\\cdot3-1\\cdot4=2\\).'},

{q:'معكوس المصفوفة \\(\\begin{bmatrix}2&1\\\\4&3\\end{bmatrix}\\) هو:',
 o:['\\(\\dfrac12\\begin{bmatrix}3&-1\\\\-4&2\\end{bmatrix}\\)','\\(\\dfrac12\\begin{bmatrix}2&-1\\\\-4&3\\end{bmatrix}\\)','\\(\\begin{bmatrix}3&1\\\\4&2\\end{bmatrix}\\)','\\(2\\begin{bmatrix}3&-1\\\\-4&2\\end{bmatrix}\\)'],
 a:0, e:'نبدّل \\(a\\) و\\(d\\) ونغيّر إشارتي \\(b\\) و\\(c\\) ثم نقسم على المحدد 2.'},

{q:'أي مصفوفة لا يوجد لها معكوس؟',
 o:['\\(\\begin{bmatrix}1&2\\\\2&4\\end{bmatrix}\\)','\\(\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}\\)','\\(\\begin{bmatrix}2&0\\\\0&3\\end{bmatrix}\\)','\\(\\begin{bmatrix}0&1\\\\1&0\\end{bmatrix}\\)'],
 a:0, e:'محددها \\(1\\cdot4-2\\cdot2=0\\)، والمعكوس يتطلب محددًا لا يساوي صفرًا.'},

{q:'إذا كانت \\(A\\) و\\(B\\) مصفوفتين مربعتين قابلتين للعكس فإن \\((AB)^{-1}\\) تساوي:',
 o:['\\(B^{-1}A^{-1}\\)','\\(A^{-1}B^{-1}\\)','\\(A^{-1}+B^{-1}\\)','\\(\\dfrac{1}{AB}\\)'],
 a:0, e:'معكوس حاصل الضرب يعكس الترتيب.'},

{q:'إذا كان \\(|A|=3\\) و\\(|B|=-2\\) فإن \\(|AB|\\) تساوي:',
 o:['\\(-6\\)','\\(1\\)','\\(6\\)','\\(-1\\)'],
 a:0, e:'\\(|AB|=|A||B|=3\\cdot(-2)=-6\\).'},

{q:'حل النظام \\(2x+y=5,\\ x+3y=10\\) بقاعدة كرامر هو:',
 o:['\\(x=1,\\ y=3\\)','\\(x=3,\\ y=1\\)','\\(x=2,\\ y=1\\)','\\(x=5,\\ y=0\\)'],
 a:0, e:'\\(|A|=5\\)، \\(x=5/5=1\\)، \\(y=15/5=3\\).'},

{q:'القيم الذاتية للمصفوفة \\(\\begin{bmatrix}4&1\\\\2&3\\end{bmatrix}\\) هي:',
 o:['\\(2,\\ 5\\)','\\(1,\\ 6\\)','\\(4,\\ 3\\)','\\(-2,\\ 5\\)'],
 a:0, e:'\\(\\lambda^2-7\\lambda+10=0\\Rightarrow\\lambda=2,5\\). والتحقق: المجموع 7 = الأثر.'},

{q:'المتجه الذاتي للمصفوفة \\(\\begin{bmatrix}4&1\\\\2&3\\end{bmatrix}\\) المقابل لـ \\(\\lambda=5\\) هو:',
 o:['\\(c\\begin{bmatrix}1\\\\1\\end{bmatrix}\\)','\\(c\\begin{bmatrix}1\\\\-2\\end{bmatrix}\\)','\\(c\\begin{bmatrix}2\\\\1\\end{bmatrix}\\)','\\(c\\begin{bmatrix}0\\\\1\\end{bmatrix}\\)'],
 a:0, e:'\\((A-5I)v=0\\) يعطي \\(-x+y=0\\) أي \\(x=y\\).'},

{q:'مصفوفة \\(A\\) أثرها 1 ومحددها \\(-2\\). بحسب كيلي-هاملتون \\(A^2\\) تساوي:',
 o:['\\(A+2I\\)','\\(A-2I\\)','\\(2I-A\\)','\\(-A-2I\\)'],
 a:0, e:'\\(A^2-(\\operatorname{tr}A)A+|A|I=0\\Rightarrow A^2=A+2I\\).'},

{q:'حاصل ضرب \\(\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}\\begin{bmatrix}5&6\\\\7&8\\end{bmatrix}\\) يساوي:',
 o:['\\(\\begin{bmatrix}19&22\\\\43&50\\end{bmatrix}\\)','\\(\\begin{bmatrix}5&12\\\\21&32\\end{bmatrix}\\)','\\(\\begin{bmatrix}23&34\\\\31&46\\end{bmatrix}\\)','\\(\\begin{bmatrix}19&43\\\\22&50\\end{bmatrix}\\)'],
 a:0, e:'صف × عمود: \\(1\\cdot5+2\\cdot7=19\\)، \\(1\\cdot6+2\\cdot8=22\\)، \\(3\\cdot5+4\\cdot7=43\\)، \\(3\\cdot6+4\\cdot8=50\\).'}

];

/* ============================================================
   فهرس السؤال حسب موضوعه — لبناء الاختبارات
   ============================================================ */
const Q = {
  // أساسي
  power:0, inv_x:1, sqrt:2, cbrt:3, product_xsin:4, quotient_simple:5, quotient_2x:6, product_rule:7,
  // سلسلة
  chain_3x1:8, chain_desc:9, chain_sin_x2:10, chain_e_sin:11, chain_pow10:12,
  // مثلثي
  sin_d:13, cos_d:14, tan_d:15, cot_d:16, sec_d:17, csc_d:18, cos3x:19, sin_cubed:20, tan2x:21,
  // مثلثي عكسي
  asin:22, acos:23, atan:24, acot:25, asec:26, acsc:27, atan_x2:28, asin_3x:29, atan_5x:30,
  // أسّي ولوغاريتمي
  e_x:31, e_2x:32, a_x:33, ln_x:34, ln_5x:35, ln_x2p1:36, log10:37, x3_lnx:38,
  // زائدي
  sinh_d:39, cosh_d:40, tanh_d:41, sinh_4x:42, tanh_2x:43,
  // مشتقات عليا
  y2_x4:44, y3_e:45, y4_sin:46, yn_e3x:47,
  // ضمني وبارامتري
  implicit_y2:48, implicit_xy:49, param_2t:50, param_t2t3:51,
  // نهايات ومتسلسلات
  lhopital:52, lim_sinx_x:53, maclaurin_a0:54, taylor_general:55, sin_series:56, e_series:57
  ,
  // زائدية إضافية
  new_sech:58, new_coth:59, new_csch:60, new_inv_sinh:61, new_inv_cosh:62,
  // مشتقات عليا إضافية
  new_y3_poly:63, new_y2_sin:64, new_y2_cos:65, new_y2_ln:66, new_yn_sin:67, new_yn_cos:68,
  // ضمني إضافي
  new_implicit_x2y2:69, new_implicit_siny:70, new_implicit_cosy:71,
  new_implicit_e_xy:72, new_implicit_ln_xy:73, new_implicit_tany:74,
  new_implicit_x3y:75, new_implicit_xy2:76,
  // بارامتري إضافي
  new_param_sin:77, new_param_cos:78, new_param_e:79, new_param_ln:80,
  new_param_t_sq:81, new_param_2_sin:82, new_param_sec:83, new_param_2nd:84,
  // لوغاريتمي إضافي
  new_logdiff_x_x:85, new_logdiff_x_sinx:86, new_logdiff_sinx_x:87, new_logdiff_xx:88,
  // لوبيتال إضافي
  new_lhopital_0_0:89, new_lhopital_inf:90, new_lhopital_1_cos:91,
  new_lhopital_e:92, new_lhopital_ln:93, new_lhopital_x_lnx:94,
  new_lhopital_x_sinx:95, new_lhopital_tan:96,
  // ماكلورين إضافي
  new_maclaurin_cos:97, new_maclaurin_ln:98, new_maclaurin_1_1x:99,
  new_maclaurin_e_neg:100, new_maclaurin_sinh:101, new_maclaurin_cosh:102,
  // تايلور إضافي
  new_taylor_a1:103, new_taylor_a2:104, new_taylor_ln_a1:105, new_taylor_e_a1:106,
  // تكامل
  int_power:107, int_inv_x:108, int_ax:109, int_sin:110, int_tan:111, int_sec2:112, int_csc_cot:113, int_const_mult:114, int_subst_cos:115, int_subst_e3x:116, int_const:117,
  // مصفوفات
  mx_det2:118, mx_inv2:119, mx_singular:120, mx_inv_prod:121, mx_det_prod:122, mx_cramer:123, mx_eigval:124, mx_eigvec:125, mx_cayley:126, mx_mult:127
};

const lessonQuizzes = {
  basic: [
    Q.power, Q.inv_x, Q.sqrt, Q.cbrt, Q.product_xsin,
    Q.quotient_simple, Q.quotient_2x, Q.product_rule, Q.e_x, Q.ln_x
  ],
  trig: [
    Q.sin_d, Q.cos_d, Q.tan_d, Q.cot_d, Q.sec_d,
    Q.csc_d, Q.cos3x, Q.sin_cubed, Q.tan2x, Q.chain_sin_x2
  ],
  inverse: [
    Q.asin, Q.acos, Q.atan, Q.acot, Q.asec,
    Q.acsc, Q.atan_x2, Q.asin_3x, Q.atan_5x, Q.chain_3x1
  ],
  chain: [
    Q.chain_3x1, Q.chain_desc, Q.chain_sin_x2, Q.chain_e_sin,
    Q.chain_pow10, Q.sin_cubed, Q.tan2x, Q.cos3x, Q.ln_x2p1, Q.sinh_4x
  ],
  logexp: [
    Q.e_x, Q.e_2x, Q.a_x, Q.ln_x, Q.ln_5x,
    Q.ln_x2p1, Q.log10, Q.x3_lnx, Q.chain_e_sin, Q.e_series
  ],
  hyper: [
    Q.sinh_d, Q.cosh_d, Q.tanh_d, Q.sinh_4x, Q.tanh_2x,
    Q.new_sech, Q.new_coth, Q.new_csch, Q.new_inv_sinh, Q.new_inv_cosh
  ],
  second: [
    Q.y2_x4, Q.y3_e, Q.y4_sin, Q.yn_e3x,
    Q.new_y3_poly, Q.new_y2_sin, Q.new_y2_cos, Q.new_y2_ln,
    Q.new_yn_sin, Q.new_yn_cos
  ],
  proof: [
    Q.power, Q.product_rule, Q.quotient_simple, Q.chain_desc,
    Q.chain_pow10, Q.product_xsin, Q.quotient_2x, Q.inv_x, Q.sqrt, Q.cbrt
  ],
  implicit: [
    Q.implicit_y2, Q.implicit_xy,
    Q.new_implicit_x2y2, Q.new_implicit_siny, Q.new_implicit_cosy,
    Q.new_implicit_e_xy, Q.new_implicit_ln_xy, Q.new_implicit_tany,
    Q.new_implicit_x3y, Q.new_implicit_xy2
  ],
  parametric: [
    Q.param_2t, Q.param_t2t3,
    Q.new_param_sin, Q.new_param_cos, Q.new_param_e, Q.new_param_ln,
    Q.new_param_t_sq, Q.new_param_2_sin, Q.new_param_sec, Q.new_param_2nd
  ],
  logdiff: [
    Q.ln_x, Q.ln_5x, Q.ln_x2p1, Q.log10, Q.x3_lnx,
    Q.chain_e_sin, Q.new_logdiff_x_x, Q.new_logdiff_x_sinx,
    Q.new_logdiff_sinx_x, Q.new_logdiff_xx
  ],
  higher: [
    Q.y2_x4, Q.y3_e, Q.y4_sin, Q.yn_e3x,
    Q.new_y3_poly, Q.new_y2_sin, Q.new_y2_cos, Q.new_y2_ln,
    Q.new_yn_sin, Q.new_yn_cos
  ],
  integration: [
    Q.int_power, Q.int_inv_x, Q.int_ax, Q.int_sin, Q.int_tan, Q.int_sec2, Q.int_csc_cot, Q.int_const_mult, Q.int_subst_cos, Q.int_subst_e3x
  ],
  matrices: [
    Q.mx_det2, Q.mx_inv2, Q.mx_singular, Q.mx_inv_prod, Q.mx_det_prod, Q.mx_cramer, Q.mx_eigval, Q.mx_eigvec, Q.mx_cayley, Q.mx_mult
  ],
  lhopital: [
    Q.lhopital, Q.lim_sinx_x,
    Q.new_lhopital_0_0, Q.new_lhopital_inf, Q.new_lhopital_1_cos,
    Q.new_lhopital_e, Q.new_lhopital_ln, Q.new_lhopital_x_lnx,
    Q.new_lhopital_x_sinx, Q.new_lhopital_tan
  ],
  maclaurin: [
    Q.maclaurin_a0, Q.sin_series, Q.e_series, Q.taylor_general,
    Q.new_maclaurin_cos, Q.new_maclaurin_ln, Q.new_maclaurin_1_1x,
    Q.new_maclaurin_e_neg, Q.new_maclaurin_sinh, Q.new_maclaurin_cosh
  ],
  taylor: [
    Q.taylor_general, Q.maclaurin_a0, Q.sin_series, Q.e_series,
    Q.new_taylor_a1, Q.new_taylor_a2, Q.new_taylor_ln_a1,
    Q.new_taylor_e_a1, Q.new_maclaurin_cos, Q.new_maclaurin_ln
  ]
};
const playlistId = 'PLYvBQARQqTs0xz4oojhdpYwoPEhmJujmM';

const videos = [
  {
    id: 1,
    title: 'قاعدة التفاضل الأساسية',
    desc: 'مقدمة في التفاضل: قاعدة الثابت، قاعدة القوة، وقواعد الجمع والطرح الأساسية.',
    type: 'basic',
    ytId: 'piwOyMxeLDg'
  },
  {
    id: 2,
    title: 'قاعدة قوس مرفوع لأس',
    desc: 'اشتقاق دالة داخل قوس مرفوع لقوة، مع تطبيق قاعدة السلسلة على القوس.',
    type: 'chain',
    ytId: 'W98a11u4dzg'
  },
  {
    id: 3,
    title: 'قاعدة حاصل ضرب دالتين',
    desc: 'تطبيق قاعدة الضرب (u·v)′ = u′v + uv′ على دوال مختلفة.',
    type: 'basic',
    ytId: 'STCiIeY8TZg'
  },
  {
    id: 4,
    title: 'قاعدة خارج قسمة دالتين',
    desc: 'تطبيق قاعدة القسمة (u/v)′ = (u′v − uv′)/v² خطوة بخطوة.',
    type: 'basic',
    ytId: 'j3SvrF67n1c'
  },
  {
    id: 5,
    title: 'قاعدة الجذر التربيعي',
    desc: 'اشتقاق الجذور التربيعية بتحويلها إلى أسس كسرية ثم تطبيق قاعدة القوة.',
    type: 'basic',
    ytId: '_1iwWcV_IWY'
  },
  {
    id: 6,
    title: 'قاعدة أي جذر غير الجذر التربيعي',
    desc: 'اشتقاق الجذور من الرتب الأعلى (التكعيبية والرابعة...) بصيغة الأسس الكسرية.',
    type: 'basic',
    ytId: 'zLlr81BPDug'
  },
  {
    id: 7,
    title: 'قاعدة السلسلة',
    desc: 'شرح قاعدة السلسلة dy/dx = (dy/du)·(du/dx) مع أمثلة متنوعة.',
    type: 'chain',
    ytId: 'DQZV4p36fgU'
  },
  {
    id: 8,
    title: 'حل مسائل على قواعد الدوال الأساسية',
    desc: 'تطبيقات وأمثلة محلولة تجمع بين القواعد الأساسية (القوة والضرب والقسمة والسلسلة).',
    type: 'basic',
    ytId: 'kGv-inVZEvk'
  },
  {
    id: 9,
    title: 'التفاضل الضمني',
    desc: 'اشتقاق المعادلات التي تحتوي x وy معًا، واعتبار y دالة في x.',
    type: 'implicit',
    ytId: '1EGFaOqU328'
  },
  {
    id: 10,
    title: 'قاعدة تفاضل الدوال المثلثية',
    desc: 'مشتقات sin وcos وtan وcot وsec وcsc مع تطبيق قاعدة السلسلة.',
    type: 'trig',
    ytId: 'gj1zZiH0ofE'
  },
  {
    id: 11,
    title: 'قاعدة تفاضل الدوال المثلثية العكسية',
    desc: 'مشتقات الدوال العكسية الست (sin⁻¹, cos⁻¹, tan⁻¹...) وقواعد المقامات والإشارات.',
    type: 'inverse',
    ytId: 'ioC1e77GsXk'
  },
  {
    id: 12,
    title: 'حل مسائل على تفاضل الدوال المثلثية',
    desc: 'تطبيقات محلولة على مشتقات الدوال المثلثية مع السلسلة والضرب.',
    type: 'trig',
    ytId: 'R5rAApGGLwM'
  },
  {
    id: 13,
    title: 'حل مسائل على قواعد الدوال المثلثية العكسية',
    desc: 'أمثلة محلولة على مشتقات الدوال المثلثية العكسية بأنواع مختلفة.',
    type: 'inverse',
    ytId: 'QxcrD1giFEg'
  },
  {
    id: 14,
    title: 'تفاضل الدوال الأسية',
    desc: 'مشتقة e^x والدوال الأسية ذات الأساس a، مع تطبيق قاعدة السلسلة.',
    type: 'logexp',
    ytId: 'FuqoRm6Guag'
  },
  {
    id: 15,
    title: 'تفاضل الدوال اللوغاريتمية',
    desc: 'مشتقة ln(x) وlog_a(x) وتطبيقات قاعدة السلسلة على اللوغاريتمات.',
    type: 'logexp',
    ytId: 'grxzw7H7BWA'
  },
  {
    id: 16,
    title: 'مفكوك تايلور وماكلورين',
    desc: 'شرح متسلسلة تايلور وماكلورين وطريقة بناء المفكوك مع أمثلة.',
    type: 'series',
    ytId: '9usPhNSQihE'
  },
  {
    id: 17,
    title: 'العلاقة بين التفاضل والتكامل',
    desc: 'شرح العلاقة بين التفاضل والتكامل (3:02 دقيقة).',
    type: 'integration',
    ytId: 'bdqRUxFJtUU'
  },
  {
    id: 18,
    title: 'أهم تطبيقات التكامل',
    desc: 'أهم تطبيقات التكامل (3:55 دقيقة).',
    type: 'integration',
    ytId: 'lpz29sPqyTI'
  },
  {
    id: 19,
    title: 'أنواع التكامل (غير المحدد والمحدد)',
    desc: 'الفرق بين التكامل غير المحدد والتكامل المحدد (5:17 دقيقة).',
    type: 'integration',
    ytId: 'fcyptsxcaBc'
  },
  {
    id: 20,
    title: 'قواعد التكامل الأساسية',
    desc: 'شرح قواعد التكامل الأساسية مع أمثلة (15:13 دقيقة).',
    type: 'integration',
    ytId: 'XJW4TD-HPXA'
  },
  {
    id: 21,
    title: 'قاعدة تكامل قوس مرفوع لأس',
    desc: 'تكامل قوس مرفوع لأس (قاعدة القوة العامة).',
    type: 'integration',
    ytId: 'YL_ihJEsJoA'
  },
  {
    id: 22,
    title: 'قاعدة تكامل الدالة الكسرية',
    desc: 'تكامل الدوال الكسرية (36:41 دقيقة).',
    type: 'integration',
    ytId: 'Otyokwo_Ij8'
  },
  {
    id: 23,
    title: 'تكامل الدالة الكسرية التي مقامها جذر تربيعي',
    desc: 'تكامل الدالة الكسرية التي مقامها جذر تربيعي (8:57 دقيقة).',
    type: 'integration',
    ytId: 'ryaw32ePVsc'
  },
  {
    id: 24,
    title: 'حل مسائل التكامل بالآلة الحاسبة',
    desc: 'حل مسائل التكامل باستخدام الآلة الحاسبة (7:47 دقيقة).',
    type: 'integration',
    ytId: 'mb3YjOkSTMA'
  }
];

/* أسماء الأنواع للعرض */
const videoTypeLabels = {
  all:'كل الأنواع', basic:'تفاضل أساسي', trig:'مثلثي', inverse:'مثلثي عكسي',
  chain:'قاعدة السلسلة', logexp:'أسّي ولوغاريتمي', hyper:'زائدي',
  implicit:'ضمني', parametric:'بارامتري', higher:'مشتقات عليا',
  series:'متسلسلات', limits:'نهايات ولوبيتال', integration:'تكامل'
};
