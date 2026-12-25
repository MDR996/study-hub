@@ لماذا القوائم المترابطة
**💡 الفكرة:** الـ static array تحتاج تعرف الحجم **قبل**، وعناصرها **جنب بعض** في الذاكرة. الـ **linked list** ما تحتاج لا هذا ولا هذا.

الـ linked list سلسلة من الـ **nodes** (عقد)، كل node في أي مكان بالذاكرة، وكل وحدة تعرف عنوان اللي بعدها.

**تشبيه:** لعبة البحث عن الكنز: كل ورقة فيها معلومة، وعنوان الورقة اللي بعدها.

| الحالة | استخدم |
|---|---|
| المستخدم بيدخل 20 رقم بالضبط | static array |
| ما نعرف كم رقم | `ArrayList` أو linked list |

**الأنواع الثلاثة:** Singly (مفردة)، Circular (دائرية)، Doubly (مزدوجة).

**⚠️ فخ الاختبار:** "Nodes are stored at **contiguous** locations" جوابها **False**. هذا وصف الـ array.

@@ القائمة المفردة
**💡 الفكرة:** كل node فيها شيئين: **element** و**next**. والقائمة تحفظ **head** (الأول) و**tail** (الأخير)، وآخر `next` هو `null`.

المشي باتجاه **واحد** فقط، لأن الـ node ما تعرف اللي قبلها.

ونحفظ `size` كمتغير، عشان ما نعد العقد كل مرة.

### addFirst: إضافة في البداية
1. `newest.next = head`
2. `head = newest`
3. لو كانت فاضية: `tail = head`
4. `size++`

**ليش الترتيب مهم؟** لو سويت الخطوة 2 قبل 1، يضيع عنوان القائمة القديمة، والـ node الجديدة تأشر على نفسها.

### addLast: إضافة في النهاية
1. `newest.next = null`
2. لو فاضية: `head = newest`، وإلا: `tail.next = newest`
3. `tail = newest`
4. `size++`

### removeFirst: حذف الأول
1. `head = head.next`
2. `size--`
3. لو صار `size = 0`: `tail = null`

والـ **garbage collector** ياخذ الـ node القديمة، لأن ما أحد يأشر عليها.

### removeLast: ليش بطيء؟
نحتاج الـ node اللي **قبل** الأخيرة عشان تصير هي الـ tail. وما فيه طريق للرجوع، فلازم نمشي من الـ head، يعني **`O(n)`**. حتى لو عندنا `tail`.

**✏️ تتبع كامل** من قائمة فاضية:

| العملية | القائمة | head | tail |
|---|---|---|---|
| `addFirst(4)` | 4 | 4 | 4 |
| `addLast(9)` | 4 → 9 | 4 | 9 |
| `addFirst(2)` | 2 → 4 → 9 | 2 | 9 |
| `removeFirst()` | 4 → 9 | 4 | 9 |
| `removeLast()` | 4 | 4 | 4 |

### الإضافة والحذف في النص
- **إضافة:** `c` يوقف على اللي **قبل** المكان، ثم `newest.next = c.next`، ثم `c.next = newest`.
- **حذف:** `c` يوقف على اللي **قبل** المحذوف، ثم `c.next = c.next.next`.

**✏️ مثال:** `2 → 6 → 8 → 9` ونضيف 7 بالترتيب. `c` يوقف عند **6**، لأن اللي بعده (8) أكبر من 7.

### مميزات وعيوب
| ✅ | ❌ |
|---|---|
| ما نحدد الحجم قبل | ذاكرة زيادة للـ pointers |
| ما فيه shifting عند الإضافة والحذف | الوصول للعنصر رقم i هو `O(n)` |
| نقل السجلات الكبيرة سهل: نغير pointers بس | |

**⚠️ فخ الاختبار:** "الحذف ما يحتاج shifting" صحيح، لكن **الوصول** للمكان نفسه `O(n)`.

**📝 بالإنجليزي:**

Removing at the tail of a singly linked list is not efficient: there is no constant-time way to update the tail to point to the previous node.

**الترجمة:** الحذف من نهاية القائمة المفردة غير فعّال، لأنه ما فيه طريقة بوقت ثابت نخلي الـ tail يأشر على العقدة السابقة.

@@ القائمة الدائرية
**💡 الفكرة:** آخر node تأشر على **الأولى** بدل `null`. ما لها بداية ولا نهاية.

**حركة ذكية:** نحفظ **tail** بس، والـ head نجيبه من `tail.next`. وكذا الإضافة في البداية وفي النهاية كلها `O(1)`.

| العملية | كيف |
|---|---|
| Traverse | نبدأ من `tail.next`، ونوقف لما نرجع له |
| `addFirst(e)` | `newest.next = tail.next` ثم `tail.next = newest` |
| `addLast(e)` | `addFirst(e)` ثم `tail = tail.next` |
| `removeFirst()` | `tail.next = head.next` |
| `rotate()` | `tail = tail.next` |

**ليش addLast تشتغل كذا؟** في الدائرة، المكان "بعد الـ tail" هو نفسه "قبل الـ head". فنضيفها هناك، ثم نسمي الجديدة tail.

**✏️ تتبع:** من فاضية: `addLast(5)`، `addLast(8)`، `addFirst(1)`، `rotate()`

| العملية | القائمة من tail.next | tail |
|---|---|---|
| `addLast(5)` | 5 | 5 |
| `addLast(8)` | 5, 8 | 8 |
| `addFirst(1)` | 1, 5, 8 | 8 |
| `rotate()` | 5, 8, 1 | 1 |

**وين تستخدم؟** نظام التشغيل يعطي كل برنامج وقت بالدور (**round-robin**)، والألعاب الجماعية اللي فيها أدوار.

**⚠️ فخ الاختبار:** الـ `rotate` **ما تنقل** أي بيانات، بس تحرك الـ `tail`. وفي الـ traverse نستخدم `do-while`، لأن نقطة البداية هي نفسها نقطة التوقف.

@@ القائمة المزدوجة
**💡 الفكرة:** كل node فيها **element** و**prev** و**next**. فنقدر نمشي قدام وورا، وحذف الأخير يصير **`O(1)`**.

### Sentinels (الحراس)
نحط node وهمية في البداية اسمها **header**، ووحدة في النهاية اسمها **trailer**. ما فيهم بيانات.

**ليش؟** عشان كل عنصر يكون له دايم جار من الجهتين. فما نحتاج `if` للحالات الخاصة (قائمة فاضية، أول عنصر، آخر عنصر).

- القائمة الفاضية: `header.next = trailer` و`trailer.prev = header`.
- أول عنصر: `header.next`. آخر عنصر: `trailer.prev`.

### الإضافة: addBetween
كل إضافة تصير بين node وnode، وتغير **أربع** روابط:
1. `newest.prev = predecessor`
2. `newest.next = successor`
3. `predecessor.next = newest`
4. `successor.prev = newest`

- `addFirst(e)` هي `addBetween(e, header, header.next)`
- `addLast(e)` هي `addBetween(e, trailer.prev, trailer)`

### الحذف: remove
رابطين بس، نخلي الجيران يأشرون على بعض:
1. `predecessor.next = successor`
2. `successor.prev = predecessor`

- `removeFirst()` هي `remove(header.next)`
- `removeLast()` هي `remove(trailer.prev)`

**✏️ مثال:** `header ⇄ A ⇄ B ⇄ C ⇄ trailer` ونحذف B:
1. `A.next = C`
2. `C.prev = A`
3. الناتج: `header ⇄ A ⇄ C ⇄ trailer`

**⚠️ فخ الاختبار:** القائمة الفاضية فيها **2 nodes** (الـ sentinels)، لكن `size = 0`.

**📝 بالإنجليزي:**

**Sentinels:** dummy nodes (header and trailer) that do not store elements of the primary sequence.

**الترجمة:** **الحراس:** عقد وهمية (البداية والنهاية) ما تخزن عناصر من القائمة الأساسية.

@@ ملخص التعقيد
| العملية | SLL | DLL | Array |
|---|---|---|---|
| addFirst | `O(1)` | `O(1)` | `O(n)` |
| addLast | `O(1)` | `O(1)` | `O(1)` لو فيه مكان |
| removeFirst | `O(1)` | `O(1)` | `O(n)` |
| removeLast | **`O(n)`** | **`O(1)`** | `O(1)` |
| الوصول للعنصر i | `O(n)` | `O(n)` | **`O(1)`** |

**كيف تتذكر:**
- **Array** قوية في الوصول، وضعيفة في البداية بسبب الـ shifting.
- **SLL** قوية في البداية، وضعيفة في حذف الأخير.
- **DLL** قوية في الطرفين، وتدفع ذاكرة زيادة للـ `prev`.

**✏️ أي واحد تختار؟**
1. تقرأ العنصر رقم i كثير: **Array**.
2. تضيف وتحذف من البداية بس: **SLL**.
3. تحذف من الطرفين: **DLL**.

**⚠️ فخ الاختبار:** الـ `addLast` في SLL يكون `O(1)` لأننا نحفظ **tail**. لو ما فيه tail يصير `O(n)`.
