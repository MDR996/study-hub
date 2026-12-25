@@ نمط الاستدعاء الذاتي
**💡 الفكرة:** الـ **recursion** (الاستدعاء الذاتي) يعني الـ method تنادي **نفسها** على نسخة **أصغر** من نفس المشكلة، لين توصل حالة بسيطة تعرف جوابها.

**تشبيه:** واقف في طابور وتبي تعرف رقمك. تسأل اللي قدامك "كم رقمك؟" وهو يسأل اللي قدامه، لين يوصل السؤال للأول ويقول "1". بعدها كل واحد يزيد 1 ويرد على اللي وراه.

- الأول اللي يعرف جوابه: **base case**.
- السؤال للي قدامك: **recursive call**.

**ليش نستخدمها؟** بعض المشاكل صعبة بالـ loops وسهلة بالـ recursion، مثل المرور على شجرة.

**📝 بالإنجليزي:**

**Recursion:** a technique by which a method makes one or more calls to itself during execution.

**الترجمة:** **الاستدعاء الذاتي:** أسلوب تنادي فيه الـ method نفسها مرة أو أكثر أثناء التنفيذ.

@@ مكدس الاستدعاءات
**💡 الفكرة:** الـ JVM تتابع الـ methods في **Call Stack**. كل نداء ينحط **فوق** (push)، ولما يخلص ينشال (pop).

الترتيب **FILO** (First-In, Last-Out): أول واحد دخل، آخر واحد يطلع.

**النقطة المهمة:** الـ method اللي نادت غيرها **توقف وتنتظر** لين يرجع اللي نادته. ما يشتغلون بنفس الوقت.

**✏️ مثال:** `A()` تنادي `B()`، و`B()` تنادي `C()`.

| الخطوة | الـ stack (الأعلى يمين) |
|---|---|
| نادينا A | A |
| A نادت B | A, B |
| B نادت C | A, B, C |
| C خلصت | A, B |
| B خلصت | A |
| A خلصت | فاضي |

### StackOverflowError
لو الـ method تنادي نفسها بدون توقف، الـ stack يمتلي والـ JVM ترمي **StackOverflowError**. الحل: **base case**.

**⚠️ فخ الاختبار:** "the calling method continues running in parallel" جوابها **False**، هي suspended (موقوفة).

@@ محتوى الدالة
**💡 كل recursive method فيها جزئين:**

1. **Base case:** حالة جوابها جاهز، **بدون** نداء. لازم وحدة على الأقل.
2. **Recursive call:** نداء لنفسها، ولازم **يقرّب** من الـ base case.

```text
Algorithm Recursive(N):
  IF base_case: RETURN c
  ELSE: RETURN some_operations Recursive(N-1)
```

**✏️ وين الغلط؟**
```java
static int sum(int n) {
    if (n == 0) return 0;
    return n + sum(n + 1);   // moves away from 0
}
```
الـ base case موجودة، بس `n + 1` **يبعد** عنها. النتيجة StackOverflowError. الصحيح `n - 1`.

**⚠️ فخ الاختبار:** وجود base case لحاله **ما يكفي**. لازم كل نداء يقرب منها. وممكن يكون فيه أكثر من base case وأكثر من recursive call.

@@ المضروب
**💡 الفكرة:** `5! = 5 × 4!`، يعني المشكلة جواها نفس المشكلة أصغر.

```java
public static int factorial(int n) {
    if (n == 0 || n == 1) return 1;   // base case
    return n * factorial(n - 1);      // recursive call
}
```

**✏️ تتبع `factorial(5)`:**

| النزول (push) | الرجوع (pop) |
|---|---|
| fact(5) = 5 × fact(4) | fact(1) = 1 |
| fact(4) = 4 × fact(3) | fact(2) = 2 × 1 = 2 |
| fact(3) = 3 × fact(2) | fact(3) = 3 × 2 = 6 |
| fact(2) = 2 × fact(1) | fact(4) = 4 × 6 = 24 |
| fact(1) = 1 وقفنا | fact(5) = 5 × 24 = **120** |

- عدد النداءات: 5، وهو أيضاً أقصى عدد في الـ stack.
- الضرب ما يصير وقت النزول، يصير وقت **الرجوع**.

**⚠️ فخ الاختبار:** "وش يرجع fact(3) لـ fact(4)؟" الجواب **6**، مو 24.

@@ البحث الثنائي
**💡 الفكرة:** القائمة **مرتبة**، فتشوف النص، وترمي نصف القائمة كل مرة.

1. `target == data[mid]`: لقيته.
2. `target < data[mid]`: كمّل في النصف **الأول** (`high = mid - 1`).
3. `target > data[mid]`: كمّل في النصف **الثاني** (`low = mid + 1`).
4. `low > high`: ما بقى شي، يعني غير موجود.

```java
static boolean binarySearch(int[] data, int target, int low, int high) {
    if (low > high) return false;
    int mid = (low + high) / 2;
    if (target == data[mid]) return true;
    else if (target < data[mid]) return binarySearch(data, target, low, mid - 1);
    else return binarySearch(data, target, mid + 1, high);
}
```

**✏️ تتبع:** `data = [3, 8, 12, 20, 27, 31, 45]` ونبي **27**.

| low | high | mid | data[mid] | القرار |
|---|---|---|---|---|
| 0 | 6 | 3 | 20 | 27 أكبر، يمين |
| 4 | 6 | 5 | 31 | 27 أصغر، يسار |
| 4 | 4 | 4 | 27 | لقيناه |

ثلاث مقارنات بدل خمس في البحث العادي.

**⚠️ فخ الاختبار:** ما يشتغل على قائمة **غير مرتبة**. وانتبه: `mid` قسمة صحيحة، فـ `(4 + 7) / 2 = 5`.

@@ أنواع الاستدعاء الذاتي
**💡 القاعدة:** عد كم نداء ممكن تسوي الـ method في **التنفيذ الواحد**.

| النوع | عدد النداءات | أمثلة |
|---|---|---|
| **Linear** | واحد كحد أقصى | factorial, GCD, linearSum, reverseArray |
| **Binary** | اثنين | BinarySum |
| **Multiple** | أكثر من اثنين | |

### linearSum
مجموع أول `n` عناصر = مجموع أول `n-1` + العنصر الأخير.

**✏️ تتبع** `linearSum(A, 3)` على `A = [4, 3, 6, 2, 8]`:
1. `linearSum(A, 0) = 0`
2. `linearSum(A, 1) = 0 + 4 = 4`
3. `linearSum(A, 2) = 4 + 3 = 7`
4. `linearSum(A, 3) = 7 + 6 = 13`

عدد النداءات `n + 1`، لأن `n = 0` نداء بعد.

### reverseArray
نبدل الطرفين، وندخل للداخل، ونوقف لما `i >= j`.

**✏️ تتبع** `reverseArray(A, 0, 4)` على `[1, 2, 3, 4, 5]`:
1. نبدل 0 و4: `[5, 2, 3, 4, 1]`
2. نبدل 1 و3: `[5, 4, 3, 2, 1]`
3. `i = 2` و`j = 2`: نوقف.

### BinarySum
نقسم الـ array نصين، ونجمع كل نص لحاله، ثم نجمع الناتجين.

**✏️ مثال:** 8 عناصر.
- المستويات: 1 ثم 2 ثم 4 ثم 8 نداءات.
- المجموع: `1 + 2 + 4 + 8 = 15`، يعني `2n - 1`.
- لكن العمق تقريباً `log n`، فالـ stack فيه **4** نداءات كحد أقصى، مو 15.

**⚠️ فخ الاختبار:** الـ recursive **binary search** مكتوب فيه ندائين، لكن ينفذ **واحد** بس كل مرة (if/else). فهو **linear** recursion، مو binary.

@@ متى نستخدمه
**💡 الفكرة:** نستخدمه لما المشكلة نفسها متداخلة:

1. **Tree-like structure:** شكلها شجرة، مثل المجلدات داخل مجلدات.
2. **Backtracking:** تجرب طريق، ولو غلط ترجع وتجرب غيره، مثل المتاهة وSudoku.

وإذا المشكلة تكرار بسيط، الـ loop أوفر، لأن كل نداء ياخذ مكان في الـ stack.

**📝 بالإنجليزي:**

Recursion is useful when the problem has a tree-like structure or requires backtracking.

**الترجمة:** الاستدعاء الذاتي مفيد إذا المشكلة لها بنية شجرية أو تحتاج تراجع وتجربة مسارات أخرى.

@@ تصميم خوارزمية
**💡 أربع خطوات:**

1. **Test for base cases:** ابدأ بالحالات اللي جوابها جاهز. ومعالجتها **ما فيها recursion**.
2. **Recur:** ناد نفسك، وكل نداء يقرب من الـ base case.
3. **Break into subproblems:** نفس المشكلة بس أصغر. لو ما وضحت لك، جرب أمثلة بأرقام.
4. **Re-parameterize:** زد parameters عشان تقدر توصف الجزء الأصغر.

**ليش الخطوة 4؟** `reverseArray(A)` ما فيها مكان تقول "من هنا لهنا". لكن `reverseArray(A, i, j)` فيها. ونفس الشي `binarySearch(data, target, low, high)`.

**✏️ مثال:** طباعة رسالة `n` مرات = اطبعها **مرة**، ثم اطبعها `n - 1` مرات. والـ base case `n = 0`.

```java
static void nPrintln(String msg, int n) {
    if (n > 0) {
        System.out.println(msg);
        nPrintln(msg, n - 1);
    }
}
```

### الطباعة قبل النداء أو بعده؟
هذا أشهر سؤال تتبع:
- **قبل** النداء: يطبع وقت النزول، بالترتيب `3 2 1`.
- **بعد** النداء: يطبع وقت الرجوع، بالعكس `1 2 3`.

**📝 بالإنجليزي:**

**Re-parameterization:** redefining the method signature with extra parameters to get similar-looking subproblems.

**الترجمة:** **إعادة تحديد المعاملات:** إعادة تعريف الـ method بمعاملات إضافية عشان تطلع مسائل فرعية متشابهة.

@@ المباشر وغير المباشر
| | Direct (مباشر) | Indirect (غير مباشر) |
|---|---|---|
| المعنى | الـ method تنادي نفسها | تنادي غيرها، وغيرها يرجع يناديها |
| مثال | A تنادي A | A تنادي B، وB تنادي A |

وممكن تكون السلسلة أطول: A ثم B ثم C ثم A.

**⚠️ فخ الاختبار:** حتى الـ indirect تحتاج **base case** في مكان ما بالسلسلة، وإلا يصير StackOverflowError.

@@ الأخطاء الشائعة
1. **Infinite recursion:** النداءات ما توصل الـ base case أبداً. يا إنها ناقصة، يا إن النداء يبعد عنها.
2. **Inefficient recursion:** يوصل للجواب بس بطيء جداً.

**✏️ مثال على البطيء:** Fibonacci بندائين. `fib(5)` ينادي `fib(4)` و`fib(3)`، و`fib(4)` ينادي `fib(3)` مرة ثانية. نفس الحسابات تتكرر، والوقت يصير `O(2^n)`.

**⚠️ فخ الاختبار:** الـ infinite recursion في Java ما تعلّق للأبد مثل الـ infinite loop. تنتهي بـ **StackOverflowError**.
