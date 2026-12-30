// Summary lines, cards and terms for points the question bank asks about that chapters 1-6 did not cover.
// sum: [number of the ## section, Arabic line, English line]. card: [slide, q ar, q en, a ar, a en]. term: [slide, ar, en, def ar, def en].
module.exports = {
ch01: {
sum: [
[2, 'في المشروع، **مشكلة العميل (Customer problem)** هي اللي تولّد المتطلبات (الشكل 1.1).', 'In project-based work, the **problem owned by the customer** generates the requirements (Figure 1.1).'],
[7, 'مدير المنتج يتواصل بانتظام مع العملاء ليفهم **ماذا يريدون** و**أنواع المستخدمين** و**طرق استخدام** المنتج.', 'PMs keep regular contact with customers to understand **what they look for**, the **types of users** and **how the product may be used**.'],
],
card: [
[3, 'ما الذي يولّد المتطلبات في الهندسة القائمة على المشروع؟', 'What generates the requirements in project-based software engineering?', 'المشكلة التي يملكها العميل.', 'The problem owned by the customer.'],
[22, 'لماذا يتواصل مدير المنتج بانتظام مع العملاء؟', 'Why should PMs be in regular contact with customers?', 'ليفهم ما يريدونه في المنتج، وأنواع المستخدمين، وطرق الاستخدام.', 'To understand what they look for in a product, the types of users and how it may be used.'],
],
term: []},
ch02: {
sum: [
[5, '**أشرك العميل**: يقدّم المتطلبات الجديدة ويرتبها ويقيّم كل زيادة. **تقبّل التغيير**: توقّع تغيّر الميزات وكيّف البرنامج.', '**Involve the customer**: they provide and prioritize new requirements and evaluate each increment. **Embrace change**: expect features to change and adapt the software.'],
[5, '**حافظ على البساطة**: أزل التعقيد من النظام ومن العملية. **ركّز على الناس**: ثق بالفريق ودعه يطوّر طريقة عمله.', '**Maintain simplicity**: eliminate complexity from the system and the process. **Focus on people**: trust the team and let members develop their own ways of working.'],
[6, '**البرمجة الثنائية (Pair programming)**: مطوّران يعملان معاً على جهاز واحد.', '**Pair programming**: two developers work together at one workstation.'],
[7, 'المديرون يحتاجون معرفة **التكلفة** و**المدة** و**موعد وصول المنتج للسوق**؛ التطوير المخطط يقدّمها بخطط طويلة تحدد المخرجات.', 'Managers need to know the **cost**, **how long** it takes and **when it can reach the market**; plan-driven development answers with long-term plans that identify deliverables.'],
[7, 'مسؤولية **Product Owner** الأساسية: إبقاء الفريق مركّزاً على المنتج لا على أعمال ممتعة تقنياً وقليلة الفائدة.', 'The **Product Owner** keeps the team focused on the product rather than on technically interesting but less relevant work.'],
[10, 'التواصل الخارجي المتعلق **بالفريق** يذهب إلى **ScrumMaster**، والمتعلق **بالمنتج** إلى **Product Owner**.', '**Team-focused** external interactions go to the **ScrumMaster**; **product-focused** ones go to the **Product Owner**.'],
],
card: [
[15, 'ما البرمجة الثنائية؟', 'What is pair programming?', 'مطوّران يعملان معاً على جهاز واحد.', 'Two developers working together at one workstation.'],
[18, 'ماذا يحتاج مديرو الشركة من عملية التطوير؟', 'What information do company managers need from a development process?', 'التكلفة، والمدة، وموعد وصول المنتج للسوق.', 'The cost, how long it takes and when the product can reach the market.'],
[11, 'ما دور العميل في التطوير الرشيق؟', 'What is the role of the customer in agile development?', 'يقدّم المتطلبات الجديدة ويرتبها ويقيّم كل زيادة.', 'To provide and prioritize new requirements and evaluate each increment.'],
[12, 'ما معنى مبدأ «ركّز على الناس لا الأشياء»؟', 'What does "focus on people, not things" mean?', 'ثق بالفريق ودع أعضاءه يطوّرون طرق عملهم.', 'Trust the team and let members develop their own ways of working.'],
[53, 'من يستقبل التواصل الخارجي في Scrum؟', 'Where do team-focused and product-focused interactions go in Scrum?', 'المتعلق بالفريق إلى ScrumMaster، وبالمنتج إلى Product Owner.', 'Team-focused to the ScrumMaster; product-focused to the Product Owner.'],
],
term: [[15, 'البرمجة الثنائية', 'Pair programming', 'ممارسة في XP يعمل فيها مطوّران معاً على جهاز واحد.', 'An XP practice where two developers work together at one workstation.']]},
ch03: {
sum: [
[4, 'للشخصية **اسم وظروف شخصية** لأنها تمثّل **فرداً** لا مجرد **دور**.', 'A persona has a **name and personal circumstances** because it represents an **individual** rather than just a role.'],
[6, 'قصة **النسخ الاحتياطي** التي تغطي جوانب كثيرة **تُقسَّم** إلى قصص أبسط، كل واحدة لجانب واحد.', 'A **backup** story covering many aspects should be **broken down** into simpler stories, each focusing on a single aspect.'],
[7, 'عناصر **وصف الميزة (Feature description)**: **المدخلات**، و**التفعيل (Activation)** أي كيف يشغّلها المستخدم، و**العملية**، و**المخرجات**. التكلفة ليست منها.', 'A **feature description** covers **input**, **activation** (how the user activates it), **action** and **output**. Cost is not part of it.'],
],
card: [
[7, 'ماذا يعني التفعيل (Activation) في وصف الميزة؟', 'In a feature description, what does activation describe?', 'كيف يشغّل المستخدم الميزة.', 'How the feature is activated by the user.'],
[14, 'لماذا يكون للشخصية اسم وظروف شخصية؟', 'Why should a persona have a name and personal circumstances?', 'لأنها تمثّل فرداً لا مجرد دور.', 'Because it represents an individual rather than just a role.'],
],
term: [[7, 'التفعيل', 'Activation', 'الجزء من وصف الميزة الذي يبيّن كيف يشغّلها المستخدم.', 'The part of a feature description saying how the user activates the feature.']]},
ch04: {
sum: [
[1, 'خدمات المكوّن يُوصَل إليها عبر **واجهته البرمجية (Component API)** (الشكل 4.1). و**كتابة دليل المستخدم** ليست من التصميم المعماري.', 'The services of a component are accessed through its **component API** (Figure 4.1). **Writing the user manual** is not part of architectural design.'],
],
card: [
[6, 'كيف يُوصَل إلى خدمات المكوّن؟', 'How are the services of a component accessed?', 'عبر الواجهة البرمجية للمكوّن (Component API).', 'Through the component API.'],
],
term: [[6, 'واجهة المكوّن البرمجية', 'Component API', 'الواجهة التي يصل بها الآخرون إلى خدمات المكوّن.', 'The interface through which the services of a component are accessed.']]},
ch05: {sum: [], card: [], term: []},
ch06: {
sum: [
[8, 'التنظيم **الهرمي** للـ URI (طريق / موقع / اتجاه / رقم) يعطي كل حادثة **عنواناً خاصاً** بها.', 'The **hierarchical** URI (road / location / direction / number) gives each incident its **own URI**.'],
[8, '**نموذج المعالجة**: يدخل الخدمة **HTTP request** ويخرج منها **HTTP response**.', '**Processing model**: an **HTTP request** goes into the microservice and an **HTTP response** comes out.'],
[9, 'سبب التعقيد: خدمات كثيرة منفصلة يجب **نشرها ومراقبتها وتحديثها**، وقد تستخدم لغات وقواعد بيانات مختلفة.', 'It is more complex because many separate services must be **deployed, monitored and updated**, possibly using different languages and databases.'],
],
card: [
[30, 'في نموذج معالجة HTTP، ماذا يدخل الخدمة وماذا يخرج؟', 'In the HTTP processing model, what goes into the microservice and what comes out?', 'يدخل HTTP request ويخرج HTTP response.', 'An HTTP request goes in and an HTTP response comes out.'],
[27, 'لماذا تُنظَّم الحوادث هرمياً في URI؟', 'Why are incidents organized hierarchically in the URI?', 'ليكون لكل حادثة عنوان خاص منظم.', 'So that each incident can be accessed through its own structured URI.'],
],
term: []}};
