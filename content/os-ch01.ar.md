@@ ما هو نظام التشغيل (Operating System)؟
**💡 الفكرة:** نظام التشغيل هو **الوسيط** بينك وبين العتاد. أنت تقول "احفظ الملف"، وهو يتعامل مع القرص.

**❓ وش كان يصير بدونه؟** كل مبرمج لازم يعرف كيف يشتغل القرص والشاشة والذاكرة عشان يكتب أبسط برنامج. الـ OS **يخفي** هذا التعقيد.

### وجهتا النظر
| الوجهة | وش يهمها؟ |
|---|---|
| User view | الراحة وسهولة الاستخدام والأداء |
| System view | إدارة الموارد والتحكم بالبرامج |

ومن وجهة نظر النظام له دورين:
- **Resource allocator:** يوزع الـ CPU والذاكرة وأجهزة I/O، ويفصل بين الطلبات المتعارضة.
- **Control program:** يراقب تنفيذ البرامج عشان يمنع الأخطاء وسوء الاستخدام.

**✏️ مثال محلول:** أي دور؟
1. برنامجين يبون الطابعة بنفس الوقت، والنظام رتبهم: **resource allocator**.
2. برنامج حاول يكتب في ذاكرة برنامج ثاني، والنظام وقفه: **control program**.

### الـ Kernel
"البرنامج الوحيد اللي شغال **طول الوقت**" هو الـ **kernel**. الباقي إما **system program** (يجي مع النظام وما هو من الـ kernel)، أو **application program**.

**⚠️ فخ الاختبار:** مستخدم الجهاز الشخصي ما يهمه resource utilization. اللي يهمه هذا الشي هو النظام **المشترك** مثل الـ mainframe.

**📝 بالإنجليزي:**

An operating system is a program that acts as an **intermediary** between a user of a computer and the computer hardware.

**الترجمة:** نظام التشغيل برنامج يعمل وسيطاً بين مستخدم الحاسب والعتاد.

@@ تنظيم نظام الحاسب
**💡 الفكرة:** الـ CPU سريع جداً والأجهزة بطيئة. كل هذا القسم عن سؤال واحد: كيف نخلي الـ CPU ما يضيع وقته وهو ينتظرها؟

### Device controller وDevice driver
| | Device controller | Device driver |
|---|---|---|
| وش هو؟ | **عتاد** | **برنامج** داخل الـ OS |
| شغله | ينقل البيانات بين الجهاز والـ local buffer | يعطي النظام واجهة موحدة للجهاز |

### المقاطعات (Interrupts)
**✏️ تتبع قراءة من القرص:**
1. الـ driver يطلب من الـ controller يبدأ القراءة.
2. الـ CPU يروح **يكمل شغل ثاني**.
3. الـ controller يخلص، ويرسل **interrupt**.
4. الـ CPU يوقف، ويحفظ الـ registers والـ **program counter**.
5. ياخذ رقم المقاطعة، ويدور عليه في الـ **interrupt vector**. الجدول فيه عناوين الروتينات.
6. ينفذ الـ **ISR**.
7. يسترجع اللي حفظه، ويكمل من نفس المكان.

شبّه الـ interrupt vector بمصفوفة في Java: `vector[21]` يعطيك عنوان الروتين رقم 21 مباشرة، بدون بحث.

والـ **trap** مقاطعة سببها **البرنامج**: يا خطأ (قسمة على صفر)، أو طلب خدمة (system call).

### الـ DMA
**✏️ مثال محسوب:** نقل 8 KB:
- مقاطعة لكل بايت: `8 × 1024 = 8192` مقاطعة.
- مع DMA والـ block حجمه 4 KB: `8 / 4 = 2` مقاطعة فقط.

### هرمية التخزين
كل ما قربت من الـ CPU: **أسرع، وأصغر، وأغلى**. والـ **caching** يعني ننسخ اللي نستخدمه لمكان أسرع، ونبحث فيه أول.

وانتبه للوحدات: `1 KB = 1024` بايت، والشبكات تقاس بالـ **bit**.

### Multiprogramming وMultitasking
| | Multiprogramming | Multitasking (Timesharing) |
|---|---|---|
| متى يبدّل؟ | لما المهمة **تنتظر** I/O | باستمرار وبسرعة |
| الهدف | الـ CPU ما يفضى | المستخدم **يتفاعل** (أقل من ثانية) |

**⚠️ فخ الاختبار:** الـ DMA فيه **مقاطعة وحدة لكل block**، مو لكل بايت ولا "بدون مقاطعات".

**📝 بالإنجليزي:**

With DMA, only **one interrupt is generated per block**, to tell the device driver that the operation has completed.

**الترجمة:** مع الـ DMA تتولد مقاطعة وحدة فقط لكل كتلة، تخبر مشغّل الجهاز إن العملية اكتملت.

@@ عمليات نظام التشغيل
**💡 الفكرة:** الـ OS أغلب الوقت **ساكت وينتظر حدث**. الحدث يجي على شكل interrupt، ووقتها يستلم التحكم.

### الإقلاع
**✏️ تتبع:** ضغطت زر التشغيل:
1. يشتغل الـ **bootstrap program** من الـ ROM (firmware).
2. يهيئ الـ registers والأجهزة والذاكرة.
3. يحمّل الـ **kernel** ويشغله.
4. الـ kernel يشغل الـ **daemons**.
5. النظام جاهز، وينتظر حدث.

### Dual-mode
**❓ ليش نحتاج وضعين؟** عشان برنامج خربان أو خبيث ما يقدر يطفي النظام أو يمسح القرص بنفسه.

| | Mode bit | مين يشتغل؟ |
|---|---|---|
| Kernel mode | **0** | نظام التشغيل |
| User mode | **1** | برنامجك |

**✏️ تتبع الـ mode bit:**

| الحدث | القيمة |
|---|---|
| الجهاز أقلع | 0 |
| النظام شغّل برنامجك | 1 |
| برنامجك نادى `read()` | 0 |
| رجع من `read()` | 1 |
| وصلت مقاطعة من المؤقت | 0 |

الـ **privileged instructions** تتنفذ في kernel mode بس. لو برنامجك جربها في user mode، يصير trap.

### الـ Timer
النظام يحط عداد قبل ما يسلم الـ CPU لبرنامجك، والعداد ينقص مع الساعة. وصل صفر؟ **interrupt**، ويرجع التحكم للنظام. كذا `while(true)` ما يعلق الجهاز كله.

ولازم ضبط العداد يكون privileged، وإلا أي برنامج يحط رقم ضخم ويحتكر الـ CPU.

**⚠️ فخ الاختبار:** `0` للـ **kernel** و`1` للـ **user**. كثير يعكسونها. والجهاز يقلع في **kernel mode**.

**📝 بالإنجليزي:**

Whenever a **trap or interrupt** occurs, the hardware switches from **user mode to kernel mode**.

**الترجمة:** كل ما صار trap أو مقاطعة، العتاد يحوّل من وضع المستخدم إلى وضع النواة.

@@ خدمات نظام التشغيل (الفصل 2)
**💡 الفكرة:** خدمات النظام نوعين: نوع يخدمك **أنت**، ونوع يخلي **النظام نفسه** يشتغل بكفاءة.

| يخدم المستخدم | يخدم كفاءة النظام |
|---|---|
| User interface | Resource allocation |
| Program execution | Logging |
| I/O operations | Protection and security |
| File-system manipulation | |
| Communications | |
| Error detection | |

**✏️ مثال محلول:** صنّف:
1. النظام سجل كم دقيقة CPU استخدم كل طالب في الخادم: **logging**، كفاءة النظام.
2. برنامجين تبادلوا بيانات عن طريق shared memory: **communications**، للمستخدم.
3. الطابعة خلص ورقها وطلع تنبيه: **error detection**، للمستخدم.

### Protection أو Security؟
- **Protection:** تنظيم الوصول **داخل** النظام. مين يفتح أي ملف؟
- **Security:** الدفاع ضد اللي **برا**، ويبدأ من تسجيل الدخول.

### واجهات المستخدم
**CLI** تكتب أوامر، و**GUI** أيقونات وفأرة، و**touchscreen** إيماءات.

والـ shell عنده طريقتين للأوامر:
- الكود **مدمج** داخله. تبي أمر جديد؟ لازم تعدل الـ shell.
- الأمر مجرد **اسم برنامج**. تبي أمر جديد؟ ضيف ملف وخلاص.

**⚠️ فخ الاختبار:** يعطيك قائمة ويسأل "أي وحدة هدفها كفاءة النظام؟". الجواب واحد من: resource allocation أو logging أو protection and security.

**📝 بالإنجليزي:**

Communications may be via **shared memory** or through **message passing**.

**الترجمة:** الاتصالات ممكن تكون عبر الذاكرة المشتركة أو عبر تمرير الرسائل.

@@ استدعاءات النظام (System Calls)
**💡 الفكرة:** برنامجك ما يقدر يلمس العتاد. فيطلب من الـ kernel عن طريق **system call**.

**✏️ تتبع نسخ ملف إلى ملف:**
1. تطلب اسم الملفين من المستخدم: `write` ثم `read`.
2. تفتح الأول: `open`.
3. تنشئ الثاني: `create`.
4. حلقة: `read` من الأول و`write` في الثاني، لين يخلص.
5. تقفل الاثنين: `close` مرتين.
6. تنهي البرنامج: `exit`.

برنامج بسيط، ومع ذلك استخدم system calls كثيرة. لو الملف يحتاج 100 دورة قراءة وكتابة، الحلقة لحالها `100 × 2 = 200` استدعاء.

### ليش نستخدم API؟
مثل ما تستخدم `Files.copy()` في Java. السبب: **portability** (نفس الكود يشتغل على أنظمة ثانية)، و**السهولة**.

أشهر ثلاث: **Win32** لـ Windows، و**POSIX** لـ UNIX وLinux وMac، و**Java API** للـ JVM.

### كيف يعرف النظام أي استدعاء؟
كل system call له **رقم**، وفيه جدول مفهرس بالأرقام. نفس فكرة الـ interrupt vector.

### تمرير المعاملات
| الطريقة | حد لعدد المعاملات؟ |
|---|---|
| Registers (الأبسط) | **نعم**، حسب عدد الـ registers |
| Block في الذاكرة، وعنوانه في register | لا (Linux وSolaris) |
| Stack | لا |

### الأنواع الستة
Process control، وfile management، وdevice management، وinformation maintenance، وcommunications، وprotection.

**✏️ صنّف:** `fork` من process control. و`get time` من information maintenance. و`set permissions` من protection.

**⚠️ فخ الاختبار:** `printf()` هي **library call**، وهي بنفسها تنادي `write()` اللي هي الـ system call.

**📝 بالإنجليزي:**

System calls provide a **programming interface** to the services provided by the OS.

**الترجمة:** استدعاءات النظام توفر واجهة برمجية للخدمات اللي يقدمها نظام التشغيل.

@@ خدمات النظام (برامج النظام)
**💡 الفكرة:** بين الـ kernel وتطبيقاتك فيه طبقة برامج جاهزة تجي مع النظام: مدير الملفات، والمترجم، والـ daemons.

الترتيب من تحت: **Hardware**، ثم **Operating system**، ثم **System programs**، ثم **Application programs**، ثم **Users**.

| النوع | مثال |
|---|---|
| File management | نسخ وحذف وإعادة تسمية |
| Status information | الوقت والذاكرة المتاحة، والـ registry |
| File modification | محرر نصوص |
| Programming-language support | compiler وdebugger |
| Program loading and execution | loader |
| Communications | البريد والدخول عن بعد |
| Background services | daemons |

**✏️ مثال محلول:** system program أو application؟
1. الأداة اللي تعرض المساحة المتاحة في القرص: **system program**.
2. لعبة نزلتها: **application**.
3. خدمة الطباعة اللي تشتغل من الإقلاع: **system program** (background service).

**⚠️ فخ الاختبار:** الـ daemons تشتغل في **user context**، مو kernel context، مع إنها شغالة طول الوقت.

**📝 بالإنجليزي:**

Most users' view of the operating system is defined by **system programs**, not the actual **system calls**.

**الترجمة:** نظرة أغلب المستخدمين لنظام التشغيل تحددها برامج النظام، مو استدعاءات النظام الفعلية.

@@ التصميم والتنفيذ
**💡 الفكرة:** ما فيه تصميم واحد "صح" لنظام تشغيل. نبدأ بالأهداف، وهي نوعين.

| User goals | System goals |
|---|---|
| Convenient وeasy to learn | Easy to design وimplement وmaintain |
| Reliable وsafe وfast | Flexible وerror-free وefficient |

الحيلة: اسأل "مين يستفيد مباشرة؟". المستخدم يحس بالسرعة، وما يهمه لو الكود سهل الصيانة.

### اللغة
- أقل مستوى في الـ kernel: **assembly**.
- الجسم الرئيسي: **C**.
- برامج النظام: C وC++ وPython وshell scripts.

**✏️ مثال على المقايضة:** نظام كامل بـ assembly أسرع، لكن لو تنقله لمعالج ثاني **تعيد كتابته**. نظام أغلبه C تعيد ترجمته، وتعدل الجزء الصغير اللي بـ assembly.

**⚠️ فخ الاختبار:** لغة أعلى مستوى يعني **أسهل نقل** (port) لكن **أبطأ**. السؤال يعكسها.

**📝 بالإنجليزي:**

An OS written in a high-level language is **easier to port** to other hardware, but **slower**.

**الترجمة:** نظام التشغيل المكتوب بلغة عالية المستوى أسهل في النقل لعتاد آخر، لكنه أبطأ.

@@ هياكل نظام التشغيل
**💡 الفكرة:** السؤال: وش نحط **داخل** الـ kernel ووش نطلع برا؟ كل ما زاد اللي داخل زادت السرعة، وكل ما طلع برا زاد الأمان والمرونة.

| الهيكل | الفكرة | الميزة | العيب |
|---|---|---|---|
| Simple (MS-DOS) | بدون وحدات | أكثر وظائف بأقل مساحة | برنامج خبيث يطيح النظام |
| Monolithic (UNIX) | كل الـ kernel في ملف واحد وaddress space واحد | **سريع** | صعب التوسيع |
| Layered | طبقات، كل طبقة تستخدم اللي تحتها | debugging أسهل | |
| Microkernel (Mach) | نطلع غير الضروري لـ user space | توسيع ونقل وأمان وموثوقية | **بطء** التواصل |
| Modules (Linux) | أجزاء تتحمل وقت الحاجة | مرونة | |
| Hybrid | خليط | يجمع المزايا | |

**✏️ تتبع نفس الطلب:** تطبيق يبي يقرأ ملف.
- **Monolithic:** التطبيق إلى الـ kernel، ونظام الملفات موجود داخله، فيرجع الرد. دخول واحد للـ kernel.
- **Microkernel:** التطبيق يرسل رسالة للـ kernel، والـ kernel يوصلها لخادم الملفات في user space، والخادم يرد عن طريق الـ kernel، ثم توصل للتطبيق. رسايل أكثر، يعني أبطأ.

وبالمقابل: لو خادم الملفات طاح في الـ microkernel، الـ kernel نفسه باقي شغال.

**✏️ Layered:** layer 0 هو **العتاد**، وlayer N هو **واجهة المستخدم**. نختبر الطبقة 1 أول، وبعدين 2. لو طلع خطأ وأنت تختبر 2، فهو في 2، لأن اللي تحتها مختبر.

**⚠️ فخ الاختبار:** Windows وLinux وMac كلها **hybrid**. ما فيه نظام حديث "نقي". وعيب الـ microkernel هو **performance overhead**.

**📝 بالإنجليزي:**

Microkernels are **more reliable** because **less code is running in kernel mode**.

**الترجمة:** النوى المصغرة أكثر موثوقية لأن كود أقل يشتغل في وضع النواة.
