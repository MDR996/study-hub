@@ مقدمة
**💡 الفكرة:** الفصل الرابع شرح الـ data plane: كيف الـ router يقرأ الجدول. هذا الفصل عن الـ **control plane** (مستوى التحكم): **مين يعبّي الجدول؟**

### طريقتين
| | Per-router control | SDN |
|---|---|---|
| وين الحساب؟ | في كل router | في **remote controller** |
| كيف؟ | الـ routers تتبادل المعلومات | الـ controller يحسب الجداول ويركّبها |
| الوصف | traditional (تقليدي) | logically centralized (مركزي منطقياً) |

مثال يقرّبها: في الأولى كل سواق يخطط طريقه بعد ما يسأل اللي حوله. في الثانية غرفة عمليات تشوف المدينة كلها وتوجه الكل.

**⚠️ فخ الاختبار:** "logically centralized" ما تعني جهاز واحد. الـ controller غالباً موزع على عدة أجهزة، بس يتصرف كأنه واحد.

**📝 بالإنجليزي:**

Two approaches to the control plane: **per-router control** (traditional) and **logically centralized control** (SDN).

**الترجمة:** طريقتين لمستوى التحكم: تحكم **في كل router** (تقليدي)، وتحكم **مركزي منطقياً** (SDN).

@@ بروتوكولات التوجيه
**💡 الفكرة:** نبي نلقى "أفضل" طريق من المصدر للوجهة. والأفضل ممكن يكون الأقل تكلفة، أو الأسرع، أو الأقل ازدحاماً.

### نحول الشبكة إلى graph
- الـ **nodes** هي الـ routers، والـ **edges** هي الـ links.
- `c(a,b)` هي تكلفة الـ link المباشر بين a و b.
- إذا مو جيران، التكلفة `∞`.

**مين يحدد التكلفة؟** الـ **network operator**. ممكن يخليها دايم 1، أو عكسية مع الـ bandwidth (الأسرع أرخص)، أو مرتبطة بالازدحام.

### تصنيف الخوارزميات
| | Link state (LS) | Distance vector (DV) |
|---|---|---|
| المعلومات | **global**: الكل يعرف الخريطة كاملة | **decentralized**: تعرف جيرانك فقط |
| الخوارزمية | Dijkstra | Bellman-Ford |
| كيف تتعلم؟ | broadcast للكل | تتبادل مع الجيران على مراحل |

وفيه تصنيف ثاني:
- **Static:** الطرق تتغير ببطء.
- **Dynamic:** تتغير بسرعة، بتحديث دوري أو لما تتغير تكلفة link.

**⚠️ فخ الاختبار:** كلمة "complete topology" تعني **link state**. وكلمة "neighbors" و"iterative" تعني **distance vector**.

**📝 بالإنجليزي:**

Link state: all routers have **complete topology** and link cost info.

**الترجمة:** حالة الوصلة: كل الـ routers عندها **الخريطة كاملة** وتكاليف الوصلات.

@@ خوارزمية Dijkstra
**💡 الفكرة:** كل router يعرف الخريطة كاملة، ويحسب أقصر طريق منه لكل الباقي. وفي كل خطوة **يثبّت أقرب node** ما ثبتناها.

### الرموز
| الرمز | معناه |
|---|---|
| `N'` | الـ nodes اللي **ثبتنا** أقصر طريق لها |
| `D(v)` | أقل تكلفة نعرفها **الحين** إلى v |
| `p(v)` | الـ node اللي **قبل** v في الطريق |

### الخطوات
1. حط المصدر في `N'`. واكتب تكلفة جيرانه، والباقي `∞`.
2. اختر أصغر `D` من اللي مو في `N'`، وضمه.
3. حدّث جيرانه: `D(b) = min( D(b), D(a) + c(a,b) )`
4. كرر 2 و3 لين يدخل الكل.

### ✏️ مثال محلول
المصدر **u**. الـ links: `u-v=2, u-x=1, u-w=5, v-x=2, v-w=3, x-w=3, x-y=1, w-y=1, w-z=5, y-z=2`

| N' | v | w | x | y | z |
|---|---|---|---|---|---|
| u | 2,u | 5,u | **1,u** | ∞ | ∞ |
| ux | 2,u | 4,x | ✓ | **2,x** | ∞ |
| uxy | **2,u** | 3,y | ✓ | ✓ | 4,y |
| uxyv | ✓ | **3,y** | ✓ | ✓ | 4,y |
| uxyvw | ✓ | ✓ | ✓ | ✓ | **4,y** |
| uxyvwz | ✓ | ✓ | ✓ | ✓ | ✓ |

**كيف حسبنا السطر الثاني؟** ثبتنا x وتكلفته 1:
- `D(v) = min(2, 1+2) = 2` ما تغير
- `D(w) = min(5, 1+3) = 4` تحسن عن طريق x
- `D(y) = min(∞, 1+1) = 2` جديد

في السطر الثاني v و y متساوين (2)، فاختر أي واحد. التعادل عادي.

**كيف نطلع الطريق إلى z؟** نرجع بالـ predecessor: z قبله y، وy قبله x، وx قبله u. فالطريق `u-x-y-z` وتكلفته **4**.

**الـ forwarding table عند u:**

| الوجهة | المخرج |
|---|---|
| v | (u,v) |
| x, y, w, z | (u,x) |

الجدول يحفظ **أول خطوة** فقط، مو الطريق كامل.

### التعقيد
- الحساب: `n(n+1)/2` مقارنة، يعني `O(n²)`. وفيه تنفيذ أسرع `O(n log n)`.
- الرسائل: `O(n²)`، لأن كل router يبلّغ الكل.

### مشكلة: Oscillations (تذبذب)
إذا التكلفة تعتمد على **حجم الـ traffic**: الكل يهرب للطريق الفاضي، فينزحم، فيرجعون للأول، وهكذا.

**⚠️ فخ الاختبار:**
- في كل خطوة قارن مع **القيمة القديمة**، لا تكتب الجديدة على طول.
- الـ `p(v)` هو اللي قبل v **مباشرة**، مو المصدر.

**📝 بالإنجليزي:**

Dijkstra: after k iterations, we know the least-cost path to **k destinations**.

**الترجمة:** في Dijkstra، بعد k تكرارات نعرف أقل طريق تكلفة إلى **k وجهات**.

@@ متجه المسافة
**💡 الفكرة:** أنا ما أعرف الخريطة. بس كل جار يقول لي "أنا أبعد عن z كذا"، فأضيف تكلفتي له وأختار الأقل.

### معادلة Bellman-Ford
`Dx(y) = min over neighbors v { c(x,v) + Dv(y) }`

يعني: تكلفتي للجار + تكلفة الجار للوجهة، وخذ الأقل.

### ✏️ مثال محلول 1
u جيرانه v و x و w. والوجهة z.

| الجار | تكلفتي له | تكلفته إلى z | المجموع |
|---|---|---|---|
| v | 2 | 5 | 7 |
| x | 1 | 3 | **4** |
| w | 5 | 3 | 8 |

الأقل 4 عن طريق x. إذاً `Du(z) = 4` والـ **next hop** هو x.

### ✏️ مثال محلول 2 (من السلايدات)
b جيرانه a (تكلفته 8) و c (تكلفته 1) و e (تكلفته 1). والوجهة d، وعندنا `Da(d)=1` و `Dc(d)=∞` و `De(d)=1`:

`Db(d) = min{ 8+1, 1+∞, 1+1 } = min{ 9, ∞, 2 } = 2` عن طريق e.

### كيف تشتغل؟
1. **انتظر:** تغير في link عندي، أو رسالة من جار.
2. **احسب** الـ DV من جديد.
3. **إذا تغير** بلّغ الجيران. إذا ما تغير، اسكت.

لهذا اسمها **distributed** و**asynchronous** و**self-stopping** (توقف لحالها). والمعلومة تنتشر hop واحد كل دورة.

### Good news travels fast, bad news travels slow
- **نقصت** التكلفة؟ الخبر ينتشر بسرعة: y يكتشف ويبلّغ z، ثم z يحدّث ويبلّغ y، وخلاص استقروا.
- **زادت**؟ ممكن تصير **count-to-infinity**.

**✏️ مثال محلول 3:** `x-y = 4` و `y-z = 1` و `x-z = 50`. والـ z يوصل إلى x بتكلفة 5 **عن طريق y**. فجأة صار `x-y = 60`:

| الخطوة | مين يحسب | الحساب |
|---|---|---|
| 1 | y | `min(60, 1+5) = 6` عن طريق z |
| 2 | z | `min(50, 1+6) = 7` عن طريق y |
| 3 | y | `min(60, 1+7) = 8` عن طريق z |
| 4 | z | `min(50, 1+8) = 9` عن طريق y |

**وين الغلط؟** الـ y صدّق إن z عنده طريق، وما يدري إن طريق z يمر عليه هو! فصاروا يرمون على بعض (**routing loop**) والرقم يزيد شوي شوي.

### LS ضد DV
| | LS | DV |
|---|---|---|
| الرسائل | `O(n²)` | بين الجيران فقط |
| سرعة الاستقرار | `O(n²)`، وممكن oscillations | تختلف، وممكن loops وcount-to-infinity |
| لو router خربان | يعلن تكلفة **link** غلط، بس كل واحد يحسب جدوله | يعلن تكلفة **طريق** غلط، والخطأ **ينتشر** |

**Black-holing:** router يقول "عندي طريق رخيص لكل مكان"، فالكل يرسل له والبيانات تضيع.

**⚠️ فخ الاختبار:** بعد ما تغير التكلفة، الـ y يستخدم رقم z **القديم** (5). لا تصححه من عندك، احسب مثل ما الخوارزمية تشوف.

**📝 بالإنجليزي:**

Each node notifies neighbors **only when its DV changes**.

**الترجمة:** كل node تبلّغ جيرانها **فقط لما يتغير** متجه المسافة حقها.

@@ التوجيه القابل للتوسع
**💡 الفكرة:** ما نقدر نشغل خوارزمية وحدة على الإنترنت كله، لسببين:

1. **Scale (الحجم):** بلايين الوجهات. الجدول ما يكفيها، وتبادل الجداول يخنق الشبكة.
2. **Administrative autonomy (استقلال الإدارة):** كل شبكة تبي تتحكم في نفسها.

### الحل: Autonomous Systems (AS)
نقسم الـ routers إلى مناطق. كل منطقة اسمها **AS** (نظام مستقل) أو domain، وتديرها جهة وحدة.

| | Intra-AS | Inter-AS |
|---|---|---|
| وين؟ | **داخل** الـ AS | **بين** الـ ASes |
| القاعدة | كل الـ routers فيه تستخدم **نفس** البروتوكول | بروتوكول واحد للكل |
| أمثلة | RIP, EIGRP, OSPF, IS-IS | **BGP** |

- كل AS يقدر يختار بروتوكول داخلي **مختلف** عن غيره.
- **Gateway router:** على حافة الـ AS، ويتصل بـ AS ثاني. ويشغل الاثنين.

### الجدول من وين يتعبى؟
- وجهة **داخل** الـ AS: من الـ intra-AS فقط.
- وجهة **خارج** الـ AS: من **الاثنين** مع بعض.

### بروتوكولات الـ intra-AS
| البروتوكول | النوع | معلومة |
|---|---|---|
| RIP | distance vector | يتبادل كل **30 ثانية**، وقل استخدامه |
| EIGRP | distance vector | كان حق Cisco، وانفتح في 2013 |
| OSPF | link state | معيار مفتوح |
| IS-IS | link state | معيار ISO، تقريباً نفس OSPF |

**⚠️ فخ الاختبار:** "All ASes must run the same intra-domain protocol" جوابها **False**. نفس البروتوكول داخل الـ AS **الواحد** فقط.

**📝 بالإنجليزي:**

Gateway router: at the **edge** of its own AS, has links to routers in other ASes.

**الترجمة:** الـ gateway router: على **حافة** الـ AS حقه، وعنده وصلات مع routers في أنظمة ثانية.

@@ OSPF
**💡 الفكرة:** الـ **OSPF** (Open Shortest Path First) هو تطبيق Dijkstra داخل الـ AS. و"open" تعني إنه متاح للكل.

### كيف يشتغل
1. كل router يرسل **link-state advertisement** لكل الـ routers في الـ AS. هذا اسمه **flooding** (إغراق).
2. كل واحد يجمعها ويبني **الخريطة كاملة**.
3. كل واحد يشغل **Dijkstra** ويطلع الـ forwarding table حقه.

### نقاط مهمة
- الرسائل تمشي **directly over IP**، بدون TCP ولا UDP.
- يدعم أكثر من نوع تكلفة: bandwidth أو delay.
- كل الرسائل **authenticated** (موثقة) عشان ما يدخل أحد معلومات مزورة.

### Hierarchical OSPF
لو الـ AS كبير، الـ flooding يصير ثقيل. فنقسمه **مستويين**: areas (مناطق) و**backbone** (عمود فقري) يربطها.

| الـ router | شغله |
|---|---|
| Local (internal) | يسوي flooding داخل منطقته فقط، ويعرف تفاصيلها فقط |
| Area border | **يلخص** المسافات في منطقته، ويعلنها في الـ backbone |
| Backbone | يشغل OSPF داخل الـ backbone |
| Boundary | يتصل بـ **ASes ثانية** |

**⚠️ فخ الاختبار:**
- **Area border** بين المناطق داخل نفس الـ AS. و**boundary** يطلعك لـ AS ثاني.
- الـ OSPF فوق **IP** مباشرة، والـ BGP فوق **TCP**.

**📝 بالإنجليزي:**

Each router floods OSPF link-state advertisements **directly over IP** to all other routers in the entire AS.

**الترجمة:** كل router يغرق إعلانات OSPF **فوق IP مباشرة** لكل الـ routers في الـ AS.

@@ BGP
**💡 الفكرة:** الـ **BGP** (Border Gateway Protocol) هو اللي يربط كل الـ ASes، ويسمونه "the glue that holds the Internet together". كل شبكة تقول فيه: "أنا هنا، وهذي الوجهات اللي أقدر أوصلها، وهذا طريقي".

### نوعين
| | eBGP | iBGP |
|---|---|---|
| بين مين؟ | gateways في ASes **مختلفة** | routers داخل **نفس** الـ AS |
| الشغل | يجيب معلومات من الجيران | ينشرها لكل الـ routers الداخلية |

### الـ session والرسائل
كل اثنين **peers** بينهم **semi-permanent TCP connection**.

| الرسالة | فايدتها |
|---|---|
| OPEN | تفتح الاتصال وتوثق الطرف الثاني |
| UPDATE | تعلن طريق جديد، أو **تسحب** القديم |
| KEEPALIVE | تبقي الاتصال حي، وتأكد الـ OPEN |
| NOTIFICATION | تبلغ عن خطأ، أو تقفل الاتصال |

### الإعلان: prefix + attributes
- **Prefix:** الوجهة.
- **AS-PATH:** قائمة الـ ASes اللي **مر عليها** الإعلان.
- **NEXT-HOP:** الـ router المحدد اللي يوديك للـ AS الجاي.

لأنه يعلن الطريق كامل اسمه **path vector** protocol.

### ✏️ مثال: كيف ينتشر الطريق إلى X؟
X موجود داخل AS3:

1. AS3 (router 3a) يعلن لـ AS2 (router 2c) عن طريق **eBGP**: `AS3, X`. وهذا **وعد** إنه بيوصل البيانات.
2. 2c يقبله حسب الـ policy، وينشره داخل AS2 عن طريق **iBGP**.
3. 2a يعلن لـ AS1 (router 1c) عن طريق **eBGP**: `AS2, AS3, X`. لاحظ إن AS2 أضاف نفسه.
4. لو 1c سمع بعد عن طريق مباشر من 3a: `AS3, X`، يقدر يختاره حسب الـ policy.
5. داخل AS1، الـ router 1d يعرف من iBGP إن X عن طريق 1c، ويعرف من **OSPF** كيف يوصل إلى 1c. فيكتب الـ interface في جدوله.

### كيف يختار بين عدة طرق؟ (بالترتيب)
1. **Local preference:** قرار policy.
2. **Shortest AS-PATH:** أقل عدد ASes.
3. **Closest NEXT-HOP:** وهذا **hot potato routing**.
4. معايير إضافية.

**Hot potato** (البطاطا الحارة): تخلص منها بسرعة! اختر أقرب gateway **داخل شبكتك**، حتى لو الطريق بعده أطول.

**✏️ مثال:** 2d يقدر يوصل X عن طريق:
- 2a، والتكلفة الداخلية 2، والـ AS-PATH أطول
- 2c، والتكلفة الداخلية 3، والـ AS-PATH أقصر

الـ hot potato يختار **2a**، لأنه يطالع التكلفة الداخلية فقط.

### Policy: ليش ما أعلن كل شي؟
الـ ISP يبي ينقل traffic من وإلى **عملائه** فقط، لأنه ما يستفيد من غيرهم.

**✏️ مثال:** A و B و C شبكات provider، و w عميل عند A.
- A يعلن `Aw` لـ B و C.
- B **ما يعلن** `BAw` لـ C. ليش؟ لأن لا C ولا A ولا w من عملاء B، فما يكسب شي.
- C يستخدم `CAw`.

**Dual-homed:** عميل x مربوط بشبكتين B و C. ما يبي يصير طريق بينهم، فما يعلن لـ B إن عنده طريق إلى C.

### ليش intra غير inter؟
| | Intra-AS | Inter-AS |
|---|---|---|
| Policy | مدير واحد، فمو مهمة | **الأهم** |
| Performance | **الأهم** | تجي بعد الـ policy |

والتقسيم الهرمي يصغر الجداول ويقلل التحديثات (scale).

**⚠️ فخ الاختبار:**
- الـ local preference يجي **قبل** طول الـ AS-PATH، والـ hot potato يجي **بعده**.
- بين الـ ASes: **policy** تغلب الـ performance.

**📝 بالإنجليزي:**

AS-PATH: the list of ASes through which the prefix advertisement has **passed**.

**الترجمة:** الـ AS-PATH: قائمة الـ ASes اللي **مر عليها** إعلان الـ prefix.

@@ مستوى التحكم في SDN
**💡 الفكرة:** بدل ما كل router يفكر لحاله، نخلي الـ switches بسيطة وسريعة، ونحط التفكير في **controller** مركزي.

**❓ ليش؟**
- إدارة أسهل وأخطاء أقل في الإعدادات.
- **برمجة** الشبكة من مكان واحد أسهل من خوارزمية موزعة.
- تنفيذ مفتوح (open) مو ملك شركة، وهذا يشجع الابتكار.

### مشكلة الطريقة التقليدية: Traffic engineering
تبي تتحكم في مسار الـ traffic؟ عندك أداة وحدة فقط: **link weights**.

| اللي تبيه | تقدر بالتقليدي؟ |
|---|---|
| تغيّر مسار u إلى z | لازم تغير الـ weights أو الخوارزمية |
| تقسم الـ traffic على طريقين | لا |
| تفصل نوعين traffic لنفس الوجهة | لا، لأن الـ forwarding حسب الوجهة فقط |

الـ SDN مع الـ **generalized forwarding** يحل الثلاث.

### ثلاث طبقات
| الطبقة | شغلها |
|---|---|
| Network-control apps | "**العقل**": routing, access control, load balancing |
| SDN controller | الـ **network OS**: يحفظ حالة الشبكة |
| Data-plane switches | تنفذ الـ flow tables بسرعة في الـ hardware |

والواجهات بينها:
- **Northbound API:** بين الـ controller والـ **apps** اللي فوقه.
- **Southbound API:** بين الـ controller والـ **switches** اللي تحته، مثل OpenFlow.

الـ apps ممكن تجي من طرف ثالث (unbundled)، مو لازم من شركة الـ router.

**داخل الـ controller:** طبقة تواصل مع الأجهزة، وطبقة حالة الشبكة (**distributed database**)، وطبقة واجهة للـ apps.

### OpenFlow
بروتوكول بين الـ controller والـ switch، ويمشي على **TCP** والتشفير اختياري.

| من الـ controller إلى الـ switch | فايدتها |
|---|---|
| features | يسأل عن قدرات الـ switch |
| configure | يقرأ أو يضبط الإعدادات |
| modify-state | يضيف أو يحذف أو يعدل flow entries |
| packet-out | يقول له أرسل هذي الـ packet من هذا الـ port |

| من الـ switch إلى الـ controller | فايدتها |
|---|---|
| packet-in | يرسل له packet ويسأله وش أسوي فيها |
| flow-removed | انحذف entry من الجدول |
| port status | تغير شي في port |

وفيه نوع ثالث اسمه symmetric.

### ✏️ مثال: انقطع link عند S1
1. S1 يرسل **port status** للـ controller.
2. الـ controller يحدّث حالة الـ links.
3. تطبيق Dijkstra مسجل إنه يتنبه لأي تغيير، فيشتغل.
4. يقرأ الخريطة من الـ controller ويحسب طرق جديدة.
5. جزء حساب الـ flow tables يطلع الجداول الجديدة.
6. الـ controller يركّبها في الـ switches عن طريق **OpenFlow**.

لاحظ: Dijkstra هنا يشتغل في **تطبيق** فوق الـ controller، مو في الـ switches.

### أمثلة controllers
- **ORION:** حق Google، لشبكة الـ data center والـ WAN حقتها.
- **OpenDaylight (ODL):** فيه Service Abstraction Layer يربط التطبيقات والخدمات.
- **ONOS:** يركز على الـ **intent**: قل **وش** تبي، مو **كيف**.

**⚠️ فخ الاختبار:**
- **North** = apps فوق. **South** = switches تحت.
- **packet-in** يدخل **على الـ controller**. و**packet-out** يطلع منه.

**📝 بالإنجليزي:**

The SDN controller interacts with apps "above" via the **northbound API** and with switches "below" via the **southbound API**.

**الترجمة:** الـ controller يتعامل مع التطبيقات "فوقه" عن طريق **northbound API**، ومع الـ switches "تحته" عن طريق **southbound API**.

@@ ICMP
**💡 الفكرة:** الـ **ICMP** (Internet Control Message Protocol) هو طريقة الـ hosts والـ routers يبلغون بعض عن المشاكل، مثل "ما قدرت أوصل". ويستخدمه **ping** بعد.

- هو في الـ network layer بس "**فوق**" الـ IP: رسائله تمشي **داخل IP datagrams**.
- كل رسالة فيها: **type** و**code** وأول **8 bytes** من الـ datagram اللي سبّب الخطأ.

### أهم الأنواع
| Type | Code | معناه |
|---|---|---|
| 0 | 0 | echo reply (رد الـ ping) |
| 8 | 0 | echo request (طلب الـ ping) |
| 3 | 0 | destination network unreachable |
| 3 | 1 | destination host unreachable |
| 3 | 2 | destination protocol unreachable |
| 3 | 3 | destination **port** unreachable |
| 11 | 0 | **TTL expired** |
| 12 | 0 | bad IP header |

### ✏️ كيف يشتغل traceroute؟
1. يرسل 3 UDP segments وفيها `TTL = 1`. أول router ينقصه إلى 0، فيرميها ويرد بـ ICMP **type 11, code 0**.
2. يرسل 3 بـ `TTL = 2`، فيرد الـ router الثاني. وهكذا.
3. كل رد يحسب منه الـ **RTT**.
4. لما توصل للوجهة، الـ port المطلوب غير مستخدم، فترد بـ **type 3, code 3** (port unreachable).
5. هنا يعرف إنه وصل، و**يوقف**.

**⚠️ فخ الاختبار:**
- الـ routers في الطريق ترد بـ **11/0**. والوجهة ترد بـ **3/3**.
- "ICMP messages are carried directly in link-layer frames" جوابها **False**. داخل IP datagram.

**📝 بالإنجليزي:**

ICMP is used by hosts and routers to communicate **network-level information**, such as error reporting.

**الترجمة:** الـ ICMP تستخدمه الـ hosts والـ routers لتبادل **معلومات على مستوى الشبكة**، مثل التبليغ عن الأخطاء.
