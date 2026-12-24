@@ خدمات طبقة النقل
**💡 الفكرة:** الـ Network layer توصّل البيانات من جهاز إلى جهاز. الـ Transport layer (طبقة النقل) تكمّل المشوار: توصّلها إلى **البرنامج الصحيح** داخل الجهاز.

**❓ ليش نحتاجها؟** جهازك فيه متصفح وNetflix وبرنامج مكالمات، وكلهم على نفس الـ IP address. الـ IP لحاله يوصل للجهاز، وما يعرف أي process (عملية) تنتظر البيانات.

### كيف تشتغل
1. **Sender (المرسل):** يأخذ الـ message من التطبيق، ويقسمها إلى **segments** (مقاطع)، ويضيف لكل segment header، ثم يسلمها للـ IP.
2. **Receiver (المستقبل):** يفحص الـ header، ويجمع الـ segments، ويسلم الـ message للتطبيق عن طريق الـ socket.

الـ routers في الطريق ما تتدخل في هذا الشغل. طبقة النقل موجودة في **end systems** (الأجهزة الطرفية) فقط.

### TCP أو UDP؟
| الخدمة | TCP | UDP |
|---|---|---|
| Reliable, in-order delivery (توصيل موثوق ومرتب) | ✅ | ❌ |
| Flow control (التحكم في التدفق) | ✅ | ❌ |
| Congestion control (التحكم في الازدحام) | ✅ | ❌ |
| Connection setup (إعداد اتصال) | ✅ | ❌ |
| Delay guarantee (ضمان التأخير) | ❌ | ❌ |
| Bandwidth guarantee (ضمان عرض النطاق) | ❌ | ❌ |

**⚠️ فخ الاختبار:** يجيك "TCP guarantees bandwidth" والجواب **False**. لا TCP ولا UDP يضمن الـ delay أو الـ bandwidth.

**📝 بالإنجليزي:**

The transport layer provides logical communication between application **processes** running on different hosts.

**الترجمة:** طبقة النقل توفر اتصالاً منطقياً بين **عمليات** التطبيقات اللي تشتغل على أجهزة مختلفة.

@@ التعدد وفك التعدد
**💡 الفكرة:** الـ Multiplexing (التعدد) يجمع البيانات من عدة sockets عند المرسل ويرسلها. الـ Demultiplexing (فك التعدد) يوزع اللي وصل على الـ socket الصحيح عند المستقبل.

**❓ ليش نحتاجها؟** كل البرامج تستخدم نفس الشبكة. لازم شي في الـ header يحدد صاحب كل segment، وهذا الشي هو الـ **port number** (رقم المنفذ).

### الفرق المهم: كيف يختار الجهاز الـ socket؟
| | UDP | TCP |
|---|---|---|
| يطالع | **dest port فقط** | الـ **4-tuple** كاملة |
| يعني | منفذ الوجهة | source IP, source port, dest IP, dest port |
| عميلين يرسلون لنفس المنفذ | نفس الـ socket | كل عميل له socket |

### ✏️ مثال محلول
وصلت للـ server (عنوانه B) ثلاث segments، كلها على port 80:

| source IP | source port | dest IP | dest port |
|---|---|---|---|
| A | 9157 | B | 80 |
| C | 5775 | B | 80 |
| C | 9157 | B | 80 |

**السؤال:** كم socket تستقبلها؟

1. قارن الأولى والثالثة: نفس الـ source port، بس الـ IP مختلف (A و C). إذاً مختلفتين.
2. قارن الثانية والثالثة: نفس الـ IP، بس الـ source port مختلف. إذاً مختلفتين.
3. مع **TCP**: عندنا 3 تركيبات مختلفة، فالجواب **3 sockets**.
4. لو كانت **UDP**: كلها على نفس الـ dest port، فالجواب **socket واحد**.

**⚠️ فخ الاختبار:** "Multiplexing and demultiplexing happen only at the transport layer" جوابها **False**. تصير في كل الطبقات.

**📝 بالإنجليزي:**

A TCP socket is identified by a **4-tuple**. UDP demultiplexing uses the **destination port number only**.

**الترجمة:** الـ TCP socket يتحدد بأربع قيم. وفك التعدد في UDP يعتمد على رقم منفذ الوجهة فقط.

@@ UDP
**💡 الفكرة:** الـ UDP يرسل ويمشي: "send and hope for the best". ما يفتح اتصال، وما يتأكد إن البيانات وصلت.

**❓ ليش نستخدمه وهو ما يضمن شي؟**
- **أسرع في البداية:** ما فيه handshake (مصافحة)، فما تنتظر RTT قبل الإرسال.
- **أبسط:** ما يحفظ connection state (حالة الاتصال) عند أي طرف.
- **الـ header صغير:** أربع خانات فقط.
- **ما فيه congestion control:** يرسل بالسرعة اللي يبيها التطبيق.

**مين يستخدمه؟** Streaming multimedia (البث) وDNS وSNMP وHTTP/3. ولو احتاج التطبيق reliability وcongestion control فوق UDP، يضيفهم بنفسه في الـ application layer مثل HTTP/3.

### الـ header
`source port | dest port | length | checksum`

الـ **length** هو طول الـ segment كامل بالـ bytes، **ومعه الـ header**.

### الـ Checksum (المجموع الاختباري)
هدفه يكشف الـ bit errors: بت انقلبت من 0 إلى 1 أو العكس في الطريق. ويحسبونه على محتوى الـ segment مع الـ UDP header والـ IP addresses.

**✏️ مثال محلول:** احسب الـ checksum لرقمين كل واحد 16 بت.

```
    1110011001100110
  + 1101010101010101
  ------------------
  1 1011101110111011   <- 17 bits: there is a carry
  +                1   <- wraparound: add the carry back
  ------------------
    1011101110111100   <- sum
    0100010001000011   <- checksum (flip every bit)
```

1. اجمع الرقمين جمع binary عادي.
2. إذا طلع carry (بت زايدة على اليسار)، رجّعه واجمعه من اليمين. هذا اسمه **wraparound**.
3. اقلب كل بت: الـ 0 يصير 1 والـ 1 يصير 0. هذا هو الـ **checksum**.

إذا عندك ثلاثة أرقام: اجمع أول اثنين وسوّ الـ wraparound، ثم اجمع الثالث وسوّ الـ wraparound مرة ثانية، والقلب يكون **مرة وحدة في الأخير**.

**⚠️ فخ الاختبار:**
- الـ checksum تطابق؟ هذا **ما يضمن** إن البيانات سليمة. ممكن تنقلب بتّين ويبقى المجموع نفسه.
- أكثر غلطة في الحساب: تنسى الـ wraparound، أو تنسى تقلب البتات في الأخير.

**📝 بالإنجليزي:**

The checksum **detects** errors (flipped bits) in the transmitted segment.

**الترجمة:** الـ checksum **يكشف** الأخطاء (البتات المقلوبة) في الـ segment المرسل. يكشفها وما يصلحها.

@@ النقل الموثوق للبيانات
**💡 الفكرة:** القناة تحتنا ممكن تخرب البيانات أو تضيّعها. نبي نبني فوقها توصيل موثوق، واسمه **rdt** (reliable data transfer).

**❓ ليش فيه إصدارات كثيرة؟** كل إصدار يحل مشكلة ظهرت في اللي قبله. افهم المشكلة، وبيسهل عليك حفظ الحل.

| الإصدار | المشكلة الجديدة | الحل اللي أضافه |
|---|---|---|
| rdt1.0 | ما فيه مشكلة، القناة مثالية | ولا شي |
| rdt2.0 | البتات تنقلب | checksum + ACK/NAK + إعادة إرسال |
| rdt2.1 | الـ ACK/NAK نفسه يخرب | sequence number (0 أو 1) |
| rdt2.2 | نبي نستغني عن NAK | ACK برقم آخر packet سليمة، والـ duplicate ACK يعامل مثل NAK |
| rdt3.0 | الـ packet تضيع بالكامل | countdown timer (مؤقت تنازلي) |

**ACK** يعني "وصلت سليمة"، و**NAK** يعني "وصلت خربانة". وفي rdt2.2 لو وصل الـ sender **duplicate ACK**، يعيد إرسال الـ packet الحالية كأنه NAK. والـ TCP يمشي على نفس الفكرة.

### الدوال الأربع في السلايدات
| الدالة | مين يناديها | وش تسوي |
|---|---|---|
| `rdt_send()` | التطبيق | يعطي البيانات للـ rdt |
| `udt_send()` | الـ rdt | يرسل الـ packet على القناة غير الموثوقة |
| `rdt_rcv()` | لما توصل packet | الـ receiver يستلمها |
| `deliver_data()` | الـ rdt | يسلم البيانات للتطبيق |

والسلايدات ترسم كل إصدار بـ **FSM** (آلة الحالات المنتهية): دوائر للحالات، وأسهم مكتوب فوقها الحدث وتحته الـ actions.

### ليش احتجنا sequence number؟
1. الـ receiver استلم الـ packet سليمة وأرسل ACK.
2. الـ ACK خرب في الطريق، والـ sender ما يدري وش صار.
3. الـ sender يعيد إرسال نفس الـ packet احتياطاً.
4. بدون رقم، الـ receiver يحسبها بيانات جديدة. ومع الرقم يعرف إنها **duplicate** (مكررة) فيتجاهلها، ويرسل ACK مرة ثانية.

ويكفي رقمين (0 و 1) لأن الـ sender يرسل packet وحدة وينتظر. هذا اسمه **stop-and-wait** (توقف وانتظر).

### مشكلة stop-and-wait: بطيء
الـ **Utilization** (الاستغلال) هي نسبة الوقت اللي يكون فيه الـ sender يرسل فعلاً:

`U = (L/R) / (RTT + L/R)`

**✏️ مثال محلول:** link سرعته 1 Gbps، والـ propagation delay = 15 ms، والـ packet = 8000 bits.

1. `RTT = 2 × 15 = 30 ms`
2. `L/R = 8000 / 10^9 = 8 µs = 0.008 ms` (وحّد الوحدات قبل ما تقسم)
3. `U = 0.008 / (30 + 0.008) = 0.008 / 30.008`
4. `U ≈ 0.00027` يعني حوالي 0.027% فقط. الـ link فاضي تقريباً طول الوقت.

### الحل: Pipelining (خط الأنابيب)
نرسل عدة packets قبل ما يوصل أول ACK. لو أرسلنا 3:

`U = 3 × 0.008 / 30.008 ≈ 0.0008` يعني 3 أضعاف.

ونحتاج شيئين: أرقام sequence أكثر، وbuffering (تخزين مؤقت) عند المرسل أو المستقبل أو كلهم.

### Go-Back-N أو Selective Repeat؟
| | Go-Back-N (GBN) | Selective Repeat (SR) |
|---|---|---|
| الـ ACK | cumulative (تراكمي): كل شي إلى n وصل | فردي: الـ packet رقم n فقط |
| الـ timer | واحد لأقدم packet | لكل packet timer |
| عند الـ timeout | يعيد n وكل اللي بعدها في الـ window | يعيد n فقط |
| packet وصلت قبل دورها | يرميها أو يخزنها (قرار المبرمج)، والسلايدات ترميها | يخزنها |

**✏️ مثال محلول:** الـ window N = 4، وضاعت pkt2:

| الحدث عند الـ receiver | GBN | SR |
|---|---|---|
| وصلت pkt0 | ack0 | ack0 |
| وصلت pkt1 | ack1 | ack1 |
| pkt2 ضاعت | لا شي | لا شي |
| وصلت pkt3 | يرميها ويرسل ack1 | يخزنها ويرسل ack3 |
| وصلت pkt4 | يرميها ويرسل ack1 | يخزنها ويرسل ack4 |
| وصلت pkt5 | يرميها ويرسل ack1 | يخزنها ويرسل ack5 |
| **بعد timeout، الـ sender يعيد** | **pkt2, pkt3, pkt4, pkt5** | **pkt2 فقط** |

الـ sender قدر يرسل pkt4 و pkt5 لأن ack0 و ack1 حركوا الـ window خطوتين.

### معضلة الـ SR
الأرقام 0 إلى 3 والـ window = 3. لو ضاعت كل الـ ACKs، يعيد الـ sender إرسال pkt0 القديمة. والـ receiver ينتظر pkt0 **جديدة** لأن الأرقام لفّت، فيقبل القديمة بالغلط.

**الحل:** `window size ≤ (sequence number space) / 2`. مع 4 أرقام، أكبر window هو 2.

**⚠️ فخ الاختبار:**
- الـ timer جاء في **rdt3.0** مو قبله. والـ checksum جاء في rdt2.0.
- في GBN لو وصلت pkt3 بعد ضياع pkt2، الرد **ack1** مو ack3.
- في الـ premature timeout (مؤقت انتهى بدري)، الـ receiver يتجاهل المكررة **ويرسل ACK لها**.

**📝 بالإنجليزي:**

Pipelining: the sender allows multiple "in-flight", yet-to-be-acknowledged packets.

**الترجمة:** الـ pipelining يعني إن المرسل يسمح بعدة packets في الطريق وما وصل تأكيدها بعد.

@@ TCP
**💡 الفكرة:** الـ TCP يطبق أفكار rdt في الواقع: sequence numbers وACKs وtimer وpipelining، ويزيد عليها اتصال وflow control.

**صفاته:**
- **Point-to-point:** مرسل واحد ومستقبل واحد.
- **Reliable, in-order byte stream:** سيل bytes مرتب، بدون حدود بين الـ messages.
- **Full duplex:** البيانات تمشي في الاتجاهين في نفس الاتصال.
- **MSS** (maximum segment size): أكبر حجم للـ segment.

### 1. الـ Seq والـ ACK
- **Sequence number:** رقم **أول byte** في الـ segment.
- **ACK number:** رقم **الـ byte الجاي** اللي أنتظره.

القاعدة: `ACK = Seq + number of data bytes`، بشرط إن **كل اللي قبله وصل**. إذا فيه segment ناقص قبله، الـ ACK يبقى على رقم الـ byte الناقص.

**✏️ مثال 1:** A أرسل `Seq=92` ومعه 8 bytes. يعني أرسل الـ bytes من 92 إلى 99، فيرد B بـ `ACK=100`.

**✏️ مثال 2 (Telnet):** المستخدم كتب حرف C، والـ server يرجّع له نفس الحرف.

| من | Seq | ACK | البيانات | ليش؟ |
|---|---|---|---|---|
| Client | 42 | 79 | 'C' | يرسل byte رقم 42 وينتظر 79 |
| Server | 79 | 43 | 'C' | استلم 42 فينتظر 43 |
| Client | 43 | 80 | لا شي | استلم 79 فينتظر 80 |

لاحظ: الـ Seq حق أي طرف هو نفس الـ ACK اللي وصله من الطرف الثاني.

**الـ flags في الـ header:** `SYN` و`FIN` و`RST` لإدارة الاتصال، و`A` يعني إن هذا ACK، و`C` و`E` للازدحام.

### 2. كم ننتظر قبل الـ timeout؟
قصير مرة: نعيد إرسال أشياء ما ضاعت. طويل مرة: نتأخر في اكتشاف الضياع. والـ RTT يتغير، فنحسب له متوسط:

- `EstimatedRTT = (1 - 0.125) × EstimatedRTT + 0.125 × SampleRTT`
- `DevRTT = (1 - 0.25) × DevRTT + 0.25 × |SampleRTT - EstimatedRTT|`
- `TimeoutInterval = EstimatedRTT + 4 × DevRTT`

الـ `4 × DevRTT` هامش أمان (safety margin): كل ما زاد تذبذب الـ RTT، زاد الهامش.

**✏️ مثال محلول:** الـ EstimatedRTT القديم = 100 ms، والـ SampleRTT الجديد = 120 ms، والـ DevRTT بعد التحديث = 5 ms.

1. `EstimatedRTT = 0.875 × 100 + 0.125 × 120`
2. `= 87.5 + 15 = 102.5 ms`
3. `TimeoutInterval = 102.5 + 4 × 5 = 122.5 ms`

الـ segments المعادة **ما نحسب** لها SampleRTT، لأنك ما تدري الـ ACK جاء للأولى أو للمعادة.

### وش يسوي الـ sender؟
عنده **timer واحد** لأقدم segment ما وصل تأكيده:
- **جاته بيانات من التطبيق:** يسوي segment ويشغل الـ timer إذا كان واقف.
- **صار timeout:** يعيد الـ segment اللي سبّبه فقط، ويعيد تشغيل الـ timer.
- **وصل ACK جديد:** يحدّث اللي تأكد، ويشغل الـ timer إذا باقي شي ما تأكد.

**✏️ مثال على ACK ضايع:** A أرسل `Seq=92` (8 bytes) ثم `Seq=100` (20 bytes). ضاع `ACK=100` ووصل `ACK=120`. هل يعيد الأولى؟ **لا**، لأن الـ ACK **cumulative** (تراكمي): `ACK=120` يعني كل شي قبل 120 وصل.

### 3. متى يرسل الـ receiver ACK؟
| وش وصل | الرد |
|---|---|
| segment مرتب وكل اللي قبله مؤكد | **Delayed ACK:** ينتظر لين 500 ms |
| segment مرتب، وقبله واحد ينتظر الـ ACK | ACK واحد فوراً للاثنين |
| segment وصل قبل دوره (فيه gap) | **Duplicate ACK** فوراً برقم الـ byte الناقص |
| segment يسد أول الـ gap | ACK فوراً |

### 4. Fast retransmit (إعادة الإرسال السريعة)
**✏️ مثال:** A أرسل `Seq=100` ومعه 20 bytes وضاع. اللي بعده وصل، فيرد B بـ `ACK=100` كل مرة.

لما يوصل A **3 duplicate ACKs** يعيد `Seq=100` فوراً وما ينتظر الـ timeout. ليش؟ لأن كل duplicate ACK معناه إن segment بعد الناقص وصل. إذاً الشبكة شغالة، والغالب إن هذا بس اللي ضاع.

### 5. Flow control (التحكم في التدفق)
**المشكلة:** التطبيق عند المستقبل يقرأ ببطء، والـ buffer حقه بيمتلي.
**الحل:** المستقبل يكتب المساحة الفاضية في خانة **rwnd** (receive window). والمرسل ما يخلي البيانات غير المؤكدة تتعدى الـ rwnd.

### 6. فتح الاتصال: 3-way handshake
**ليش ما تكفي رسالتين؟** لأن الرسائل تتأخر وتتكرر. طلب قديم يوصل متأخر فيفتح الـ server اتصال مع عميل راح (**half-open connection**)، أو يقبل بيانات مكررة.

**✏️ مثال محلول:** الـ client اختار `x = 500` والـ server اختار `y = 900`.

| الخطوة | الرسالة | الأرقام | حالة المرسل |
|---|---|---|---|
| 1 | SYN من الـ client | `Seq=500` | SYNSENT |
| 2 | SYNACK من الـ server | `Seq=900, ACKnum=501` | SYN RCVD |
| 3 | ACK من الـ client | `ACKnum=901` | ESTAB |

ليش `ACKnum=501` والـ SYN ما فيه بيانات؟ لأن الـ SYN نفسه ينحسب رقم واحد، فالـ ACK هو `x + 1`.

الخطوة الثالثة ممكن تحمل بيانات. والـ server يصير ESTAB لما توصله.

**الإغلاق:** كل طرف يرسل segment فيه `FIN=1`، والثاني يرد بـ ACK. وممكن يدمج الـ ACK مع الـ FIN حقه.

**⚠️ فخ الاختبار:**
- الـ Seq يعد **bytes** مو segments.
- في TCP الـ `ACK=100` يعني "أنتظر 100". بس في GBN الـ `ack1` يعني "وصلت 1". لا تخلط بينهم.
- الـ fast retransmit يحتاج 3 **duplicate** ACKs، يعني 4 ACKs متشابهة مع الأصلي.

**📝 بالإنجليزي:**

The acknowledgement number is the sequence number of the **next byte expected** from the other side.

**الترجمة:** رقم الـ ACK هو رقم الـ byte **الجاي** اللي ينتظره المستقبل من الطرف الثاني.

@@ مبادئ الازدحام
**💡 الفكرة:** الـ Congestion (الازدحام) يصير لما مصادر كثيرة ترسل أكثر وأسرع من اللي تتحمله **الشبكة**.

**علاماته:** تأخير طويل (الـ packets تنتظر في queue الـ router)، وpacket loss (الـ buffer امتلأ).

### لا تخلط بينهم
| | Flow control | Congestion control |
|---|---|---|
| مين المضغوط؟ | **المستقبل** | **الشبكة** |
| السبب | مرسل واحد أسرع من مستقبل واحد | مرسلين كثير |
| المتغير | `rwnd` | `cwnd` |

### وش نخسر من الازدحام؟
السلايدات تشرحها بثلاث سيناريوهات، وكل واحد أقرب للواقع:

1. **Router بـ buffer لا نهائي:** ما يضيع شي، بس الـ delay يكبر كثير كل ما قربنا من سعة الـ link. وأقصى throughput لكل اتصال هو `R/2` لأنهم اثنين يتقاسمون `R`.
2. **Buffer محدود:** الـ packets تضيع ونعيد إرسالها، فجزء من السعة يروح على الإعادة. والأسوأ إن الـ timeout ينتهي بدري فنرسل نسخ **ما لها داعي**.
3. **أكثر من router في الطريق:** لو ضاعت الـ packet عند آخر router، كل الشغل اللي سوته الـ routers قبله راح على الفاضي.

### كيف يعرف المرسل إن فيه ازدحام؟
| | End-end | Network-assisted |
|---|---|---|
| الشبكة تبلغه؟ | لا، **يستنتج** من الـ loss والـ delay | نعم، الـ routers تعطيه إشارة |
| أمثلة | TCP التقليدي | TCP ECN, ATM, DECbit |

**⚠️ فخ الاختبار:** يعطيك وصف ويسألك flow أو congestion. دوّر على الكلمة: "receiver buffer" يعني flow، و"network" أو "too many senders" يعني congestion.

**📝 بالإنجليزي:**

Congestion: too many sources sending too much data too fast for the **network** to handle.

**الترجمة:** الازدحام: مصادر كثيرة ترسل بيانات كثيرة بسرعة ما تتحملها **الشبكة**.

@@ الازدحام في TCP
**💡 الفكرة:** الـ TCP ما يعرف سعة الشبكة، فيجرب: يزيد السرعة شوي شوي، ولما يصير loss ينزلها. وهذا يطلع شكل **sawtooth** (سن المنشار).

المتغير اللي يتحكم هو **cwnd** (congestion window): كم byte أقدر أرسل قبل ما يوصلني ACK.

- الشرط: `LastByteSent - LastByteAcked ≤ cwnd`
- السرعة تقريباً: `rate ≈ cwnd / RTT`

### AIMD
- **Additive Increase (زيادة جمعية):** زيد 1 MSS كل RTT.
- **Multiplicative Decrease (نقصان ضربي):** عند الـ loss انزل إلى النصف.

### المراحل
1. **Slow start (البدء البطيء):** يبدأ بـ `cwnd = 1 MSS` و**يتضاعف** كل RTT: 1 ثم 2 ثم 4 ثم 8. الاسم يخدع: البداية صغيرة، بس النمو سريع (exponential).
2. **Congestion avoidance (تجنب الازدحام):** لما يوصل `ssthresh` يصير حذر ويزيد 1 MSS كل RTT (linear).
3. **عند الـ loss:** ردة الفعل تعتمد على نوعه.

### ليش فيه ردتين فعل؟
| | Timeout | 3 duplicate ACKs |
|---|---|---|
| وش يعني | ما يوصل شي، الوضع سيئ | ضاع واحد، والباقي يوصل |
| `ssthresh` | `cwnd / 2` | `cwnd / 2` |
| `cwnd` | `1 MSS` | `ssthresh + 3` |
| يروح إلى | slow start | fast recovery |

**من وين جت الـ +3؟** الثلاث duplicate ACKs معناها إن 3 segments طلعت من الشبكة ووصلت المستقبل، فنعوض مكانها. ولما يوصل ACK جديد يرجع `cwnd = ssthresh` ويكمل congestion avoidance.

وبأسماء السلايدات: النزول للنصف عند 3 duplicate ACKs هو **TCP Reno**، والرجوع إلى 1 MSS عند الـ timeout هو **TCP Tahoe**.

### ✏️ مثال محلول 1: كم الـ cwnd؟
البداية `cwnd = 1` و `ssthresh = 8`، وما فيه loss:

| RTT | cwnd (MSS) | المرحلة |
|---|---|---|
| 1 | 1 | slow start |
| 2 | 2 | slow start |
| 3 | 4 | slow start |
| 4 | 8 | وصل ssthresh |
| 5 | 9 | congestion avoidance |
| 6 | 10 | congestion avoidance |

### ✏️ مثال محلول 2: صار loss و cwnd = 16
- **Timeout:** `ssthresh = 16/2 = 8` و `cwnd = 1`
- **3 duplicate ACKs:** `ssthresh = 16/2 = 8` و `cwnd = 8 + 3 = 11`

### TCP CUBIC
الفكرة: `Wmax` هي السرعة اللي صار عندها الـ loss، والغالب إن وضع الشبكة ما تغير كثير. فيرجع **بسرعة** لين يقرب منها، ثم يزيد **بحذر**. الزيادة تعتمد على مكعب المسافة عن الوقت K، وهو الوقت اللي نوصل فيه `Wmax`. وهو الـ default في Linux.

### Delay-based (يعتمد على التأخير)
بدل ما ننتظر الـ loss، نراقب الـ delay. الهدف: "keep the pipe just full, but not fuller" (خلّ الأنبوب مليان بالضبط، مو أكثر).

1. أحسن throughput ممكن: `cwnd / RTTmin`
2. إذا المقاس **قريب** منه: الطريق فاضي، زيد `cwnd` خطياً.
3. إذا المقاس **أقل بكثير**: فيه ازدحام، نقّص `cwnd` خطياً.

مثاله: BBR من Google.

### ECN: الشبكة تساعد
1. الـ router المزدحم يعلّم بتّين في الـ **IP header**.
2. الـ destination يشوف العلامة، فيحط بت **ECE** في الـ **TCP ACK**.
3. الـ sender يعرف إن فيه ازدحام.

### Fairness (العدالة)
الهدف: إذا K اتصالات تتقاسم bottleneck link (وصلة عنق الزجاجة) سعته R، كل واحد يأخذ `R/K`. والـ TCP عادل بشروط مثالية: نفس الـ RTT، وعدد اتصالات ثابت، وكلهم في congestion avoidance.

**✏️ مثال محلول 3:** link عليه 9 اتصالات، وجاء تطبيق جديد:
- فتح اتصال **واحد:** المجموع 10، فيأخذ `R/10`.
- فتح **11** اتصال: المجموع 20، فيأخذ `11R/20 ≈ R/2`.

يعني اللي يفتح اتصالات أكثر يأخذ حصة أكبر. والـ UDP ما ينزل سرعته أصلاً.

**⚠️ فخ الاختبار:**
- الـ `ssthresh` ينزل إلى نص الـ `cwnd` **وقت الـ loss**، مو نص الـ ssthresh القديم.
- اقرأ السؤال زين: timeout يعني 1، و3 duplicate ACKs يعني `ssthresh + 3`.
- ECN فيها الاثنين: IP header (علامة الـ router) وTCP header (بت ECE).

**📝 بالإنجليزي:**

Slow start: the initial rate is slow, but it ramps up **exponentially** fast.

**الترجمة:** البدء البطيء: السرعة في البداية قليلة، لكنها تزيد زيادة **أسية** سريعة.
