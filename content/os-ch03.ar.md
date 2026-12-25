@@ الدافع (Motivation)
**💡 الفكرة:** عملية بخيط واحد تسوي شي واحد في الوقت. برنامج الكتابة مثلاً يحتاج يستقبل كتابتك **و**يدقق الإملاء **و**يحفظ، كلها مع بعض. الحل: أكثر من **thread** داخل نفس العملية.

**❓ ليش ما نسوي أكثر من process؟** لأن إنشاء العملية **ثقيل**: ذاكرة جديدة وموارد جديدة. والـ thread **خفيف**، لأنه يستخدم ذاكرة العملية الموجودة.

**✏️ مثال:** متصفح:

| الـ Thread | شغله |
|---|---|
| 1 | يرسم الصفحة |
| 2 | يحمّل الصور من الشبكة |
| 3 | يستجيب لضغطاتك |

الشبكة بطت؟ الـ thread 2 ينتظر لحاله، وتقدر تسوي scroll. لو كان خيط واحد، المتصفح كله يجمد.

**⚠️ فخ الاختبار:** Process creation هي الـ **heavy-weight**، وthread creation هي الـ **light-weight**. والـ kernels نفسها عادة multithreaded.

**📝 بالإنجليزي:**

Process creation is **heavy-weight** while thread creation is **light-weight**.

**الترجمة:** إنشاء العملية ثقيل، بينما إنشاء الخيط خفيف.

@@ مفهوم الخيط (Thread)
**💡 الفكرة:** الـ thread هو **الوحدة الأساسية لاستخدام الـ CPU**. كل خيط يمشي في الكود بمساره، فيحتاج أشياء خاصة فيه، ويتشارك الباقي.

| خاص بكل thread | مشترك بين الـ threads |
|---|---|
| Thread ID | Code |
| Program counter | Data (المتغيرات العامة) |
| Register set | الملفات المفتوحة |
| **Stack** | |

**❓ ليش الـ stack خاص؟** لأن كل خيط ينادي دواله الخاصة، وله متغيراته المحلية. لو تشاركوه، خيط يخرب على الثاني.

**✏️ مثال تتبع في Java:**

```java
class Counter implements Runnable {
    static int shared = 0;        // one copy for all threads
    public void run() {
        int local = 0;            // one copy per thread
        local++;
        shared++;
    }
}
```

شغلت 3 خيوط **ورا بعض** (كل واحد يخلص ثم يبدأ الثاني): كل `local` صارت 1، و`shared` صارت 3. ولو اشتغلوا بنفس الوقت، `shared++` ممكن يصير فيها race condition.

**✏️ حساب:** عملية فيها 5 خيوط: 5 program counters، و5 stacks، ونسخة **وحدة** من الكود والبيانات.

### الخادم متعدد الخيوط
1. يوصل طلب من العميل.
2. الخادم ينشئ thread جديد يخدمه.
3. الخادم يرجع **يستمع** لطلبات ثانية على طول.

### الفوائد الأربع
**Responsiveness**، و**resource sharing**، و**economy** (أرخص من process)، و**scalability** (يستفيد من تعدد الأنوية).

**⚠️ فخ الاختبار:** سؤال "NOT private to each thread" جوابه غالباً code أو data أو open files. والـ registers **خاصة**.

**📝 بالإنجليزي:**

A thread **shares** with other threads belonging to the same process its **code section, data section, and other OS resources** such as open files.

**الترجمة:** الخيط يتشارك مع بقية خيوط نفس العملية في قسم الكود وقسم البيانات وموارد النظام الأخرى مثل الملفات المفتوحة.

@@ البرمجة متعددة الأنوية (Multicore Programming)
**💡 الفكرة:** عندك أكثر من core. كيف تقسم الشغل عليها صح؟

### التحديات الخمسة
| التحدي | السؤال |
|---|---|
| Dividing activities | وش الأجزاء اللي تتنفذ مع بعض؟ |
| Balance | هل الشغل متساوي؟ |
| Data splitting | كيف نقسم البيانات؟ |
| Data dependency | هل جزء يحتاج نتيجة جزء ثاني؟ |
| Testing and debugging | المسارات كثيرة، كيف نختبر؟ |

### Concurrency أو Parallelism؟
**✏️ رسم على الزمن:** أربع مهام، كل وحدة تحتاج وحدتين زمن:

```text
1 core  (concurrency):  T1 T2 T3 T4 T1 T2 T3 T4      finishes at 8
2 cores (parallelism):  core 1: T1 T3 T1 T3          finishes at 4
                        core 2: T2 T4 T2 T4
```

- **Concurrency:** كلهم **يتقدمون**، بس في أي لحظة واحد شغال.
- **Parallelism:** أكثر من واحد شغال **في نفس اللحظة**. لازم أكثر من core.

### Data أو Task parallelism؟
الحيلة: هل الكل يسوي **نفس العملية**؟

**✏️ مثال محلول:** عندك مليون درجة و4 أنوية:
- كل core يجمع ربع الدرجات: نفس العملية (جمع) على بيانات مختلفة، فهو **data parallelism**.
- core يحسب المتوسط، والثاني الأعلى، والثالث يرتب: عمليات مختلفة، فهو **task parallelism**.

في الأول كل core عنده `1000000 / 4 = 250000` درجة، ولازم خطوة أخيرة تجمع النتائج الأربع.

**⚠️ فخ الاختبار:** ممكن concurrency **بدون** parallelism (core واحد). ونواة وحدة ما تقدر تعطيك parallelism.

**📝 بالإنجليزي:**

**Parallelism** implies a system can perform more than one task **simultaneously**; **concurrency** supports more than one task **making progress**.

**الترجمة:** التوازي يعني إن النظام يقدر ينفذ أكثر من مهمة في نفس اللحظة، والتزامن يعني إن أكثر من مهمة تتقدم.

@@ خيوط المستخدم وخيوط النواة
**💡 الفكرة:** السؤال: **مين يدير الـ thread؟** مكتبة في برنامجك، أو الـ kernel نفسه؟

| | User thread | Kernel thread (LWP) |
|---|---|---|
| مين يديره؟ | مكتبة في user space | الـ **kernel** |
| الـ kernel يدري عنه؟ | **لا** | نعم |
| تكلفة الإنشاء | رخيص | **أغلى** |

المكتبات الثلاث: **POSIX Pthreads**، و**Windows threads**، و**Java threads**.

**❓ لازم نربطهم؟** إيه. الـ OS scheduler ما يعرف إلا الـ kernel threads. فالـ user thread ما يوصل للـ CPU إلا إذا **انربط** بـ kernel thread.

**✏️ مثال تتبع:** برنامج فيه 3 user threads، كلها على kernel thread واحد:
1. الـ kernel يشوف وحدة تنفيذ **وحدة**.
2. الـ thread الأول طلب قراءة ملف، فالـ kernel وقف الـ kernel thread.
3. الاثنين الباقين جاهزين، لكن الـ kernel **ما يدري** عنهم. فالكل ينتظر.

وهذا بالضبط عيب نموذج many-to-one في القسم الجاي.

**⚠️ فخ الاختبار:** اسم **Lightweight Process (LWP)** يخص الـ **kernel** thread، مو الـ user thread. ومع اسمه "خفيف" هو أغلى من الـ user thread.

**📝 بالإنجليزي:**

The kernel is **unaware** of user-level threads.

**الترجمة:** النواة ما تدري عن الخيوط اللي في مستوى المستخدم.

@@ نماذج تعدد الخيوط (Multithreading Models)
**💡 الفكرة:** كم kernel thread نعطي الـ user threads؟ واحد للكل، أو واحد لكل واحد، أو مجموعة لمجموعة؟

| النموذج | واحد انحجب | Parallelism | عيبه |
|---|---|---|---|
| Many-to-One | **الكل ينحجب** | لا | نادر الاستخدام |
| One-to-One | الباقي يكمل | نعم | كثرة الـ kernel threads **عبء** |
| Many-to-Many | الباقي يكمل | نعم | تنفيذه أعقد (إضافة خارج السلايدات) |

**✏️ مثال محسوب:** عملية فيها 6 user threads، والجهاز 4 cores، وكلها جاهزة:

| النموذج | Kernel threads | يشتغل فعلاً بنفس اللحظة |
|---|---|---|
| Many-to-One | 1 | **1** |
| One-to-One | 6 | **4** (حد الأنوية) |
| Many-to-Many مع 3 kernel threads | 3 | **3** |

القاعدة: اللي يشتغل بنفس اللحظة هو الأصغر بين عدد الـ kernel threads وعدد الأنوية.

الحين واحد منها طلب I/O وانحجب:
- Many-to-One: الباقي **0** يشتغلون.
- One-to-One: يبقى 5 جاهزين، و4 يشتغلون.
- Many-to-Many: الباقي يشتغلون على 2 من الـ kernel threads.

### الأمثلة للحفظ
- Many-to-One: **Solaris Green Threads** و**GNU Portable Threads**.
- One-to-One: **Windows** و**Linux**.
- Many-to-Many: **Windows ThreadFiber**.

**⚠️ فخ الاختبار:** Windows العادي **one-to-one**. الـ many-to-many هو Windows **مع ThreadFiber package**.

**📝 بالإنجليزي:**

In the many-to-one model, **one thread blocking causes all to block**.

**الترجمة:** في نموذج متعدد إلى واحد، انحجاب خيط واحد يسبب انحجاب الكل.

@@ مكتبات الخيوط (Thread Libraries)
**💡 الفكرة:** المكتبة تعطيك دوال جاهزة تنشئ وتدير الخيوط. والفرق: وين كودها موجود؟

| | في user space | في kernel space |
|---|---|---|
| تنادي دالة منها | **Local function call** | **System call** |
| دعم الـ kernel | بدون | نعم |

**Pthreads** ممكن تكون من النوعين. و**Windows** على مستوى الـ kernel. و**Java** تستخدم مكتبة النظام اللي تحتها.

### خيوط Java
طريقتين: `extends Thread` أو `implements Runnable`. المعتاد **Runnable**، ومن أسبابه إن Java ما تسمح بأكثر من `extends` (السبب من معلوماتك في Java، مو من السلايدات).

**✏️ تتبع:**

```java
class Sum implements Runnable {
    int total = 0;
    public void run() { for (int i = 1; i <= 4; i++) total += i; }
}
Sum s = new Sum();
Thread t = new Thread(s);
t.start();
t.join();
System.out.println(s.total);
```

1. `new Thread(s)`: كائن بس، وما فيه خيط شغال للحين.
2. `t.start()`: **الحين** انشأ الخيط ونادى `run()`.
3. `t.join()`: الـ `main` يوقف وينتظر.
4. الخيط يحسب `1 + 2 + 3 + 4 = 10`.
5. ينطبع **10**.

**❓ لو حذفنا `join()`؟** ممكن ينطبع 0 أو 10، أو حتى رقم في النص. ما نقدر نضمن، لأن `main` ما انتظر.

**❓ لو كتبنا `t.run()` بدل `t.start()`؟** ينطبع 10، بس **ما انشأ خيط جديد**. الكود اشتغل في `main` نفسه مثل أي دالة عادية.

**⚠️ فخ الاختبار:** `start()` ينشئ الخيط، مو `new Thread()` ولا `run()`. و`join()` ترمي `InterruptedException`، ولازم تعالجها.

**📝 بالإنجليزي:**

Invoking a function in a library that exists entirely in **user space** results in a **local function call** and **not a system call**.

**الترجمة:** استدعاء دالة في مكتبة موجودة بالكامل في فضاء المستخدم ينتج عنه استدعاء دالة محلي، مو استدعاء نظام.
