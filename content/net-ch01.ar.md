@@ ما هو الإنترنت؟
**💡 الفكرة:** الإنترنت هو "network of networks" (شبكة من الشبكات): شبكات كثيرة مربوطة ببعض، وكلها تتكلم بنفس الـ protocols.

السلايدات تشرحه من زاويتين:

### 1. من وش يتكون؟ (nuts and bolts view)
| الجزء | وش هو |
|---|---|
| Hosts | نفسها end systems (الأجهزة الطرفية): جوالك واللابتوب والـ servers. تشغّل التطبيقات على **edge** (حافة) الشبكة |
| Packet switches | أجهزة تمرر الـ packets: الـ routers والـ switches |
| Links | الوصلات: fiber, copper, radio, satellite. سرعة إرسالها اسمها **bandwidth** |
| Networks | مجموعة أجهزة وrouters ووصلات تديرها جهة وحدة |

### 2. وش يقدم؟ (services view)
بنية تحتية تخدم التطبيقات مثل الويب والإيميل والألعاب. وتعطي المبرمج **programming interface** (واجهة برمجية) يرسل ويستقبل عن طريقها، مثل خدمة البريد: تعطيهم الظرف وهم يوصلونه.

### مين يكتب القوانين؟
- **IETF** (Internet Engineering Task Force): الجهة اللي تطور المعايير.
- **RFC** (Request for Comments): الوثيقة اللي ينكتب فيها المعيار.

**⚠️ فخ الاختبار:** الـ hosts على الـ **edge**، والـ routers في الـ **core**. و"Internet standards are published as" جوابها **RFC** مو IETF.

**📝 بالإنجليزي:**

The Internet is a "network of networks": interconnected ISPs.

**الترجمة:** الإنترنت "شبكة من الشبكات": مزودو خدمة (ISPs) مربوطين ببعض.

@@ ما هو البروتوكول؟
**💡 الفكرة:** الـ Protocol (البروتوكول) قواعد متفق عليها بين جهازين عشان يفهمون بعض.

**مثال من حياتنا:** تقول "السلام عليكم"، تنتظر الرد، ثم تسأل "كم الساعة؟". لو ما رد عليك، ما تكمل. فيه ترتيب، وفيه ردة فعل لكل رسالة.

**نفس الشي في الشبكة:** المتصفح يطلب TCP connection، ينتظر الرد، ثم يرسل `GET`، ثم يستلم الملف.

### البروتوكول يحدد ثلاث أشياء
1. **Format:** شكل الرسالة.
2. **Order:** ترتيب الرسائل.
3. **Actions:** وش نسوي لما نرسل رسالة أو نستقبلها.

**⚠️ فخ الاختبار:** تعريف ناقص يذكر الـ format فقط. التعريف الصحيح فيه الثلاثة: format وorder وactions.

**📝 بالإنجليزي:**

Protocols define the **format** and **order** of messages sent and received among network entities, and the **actions** taken on message transmission and receipt.

**الترجمة:** البروتوكولات تحدد **صيغة** و**ترتيب** الرسائل بين كيانات الشبكة، و**الإجراءات** اللي تصير عند الإرسال والاستقبال.

@@ حافة الشبكة
**💡 الفكرة:** الـ Network edge (حافة الشبكة) هي مكان الـ hosts: الـ clients والـ servers. والـ **access network** (شبكة الوصول) هي اللي تربط جهازك بأول router.

### الكيبل أو DSL؟
| | Cable (HFC) | DSL |
|---|---|---|
| السلك | كيبل التلفزيون | خط الهاتف الموجود |
| الخط | **shared** بين البيوت لين الـ cable headend | **dedicated** لك لين الـ central office |
| الجهاز في الطرف الثاني | CMTS | DSLAM |
| Downstream (تنزيل) | 40 Mbps إلى 1.2 Gbps | 24 إلى 52 Mbps |
| Upstream (رفع) | 30 إلى 100 Mbps | 3.5 إلى 16 Mbps |

الاثنين **asymmetric** (غير متماثل): التنزيل أسرع من الرفع. والاثنين يمررون أكثر من شي على نفس السلك بترددات مختلفة: التلفزيون والبيانات في الكيبل، والصوت والبيانات في DSL. تقسيم الترددات هذا اسمه **FDM**.

### باقي أنواع الوصول
- **البيت:** modem مع router (فيه firewall وNAT) مع WiFi access point، وغالباً كلها في صندوق واحد.
- **WLAN (WiFi):** داخل المبنى، حوالي 100 قدم. سرعات 802.11b/g/n هي 11 و54 و450 Mbps.
- **Cellular (4G/5G):** يغطي عشرات الكيلومترات، بعشرات الـ Mbps.
- **الشركات والجامعات:** خليط سلكي ولاسلكي، والـ Ethernet فيها 100 Mbps و1 Gbps و10 Gbps.
- **Data centers:** وصلات من عشرات إلى مئات الـ Gbps تربط آلاف الـ servers.

### وش يسوي الـ host لما يرسل؟
يقسم الرسالة إلى **packets**، طول كل وحدة `L` bits، ويرسلها على link سرعته `R`:

`transmission delay = L / R`

**⚠️ فخ الاختبار:** "In DSL, homes share the access network" جوابها **False**. اللي يتقاسم هو الكيبل، والـ DSL خطه dedicated.

**📝 بالإنجليزي:**

HFC is asymmetric: the downstream rate is higher than the upstream rate.

**الترجمة:** الـ HFC غير متماثل: سرعة التنزيل أعلى من سرعة الرفع.

@@ الوسائط الفيزيائية
**💡 الفكرة:** الـ physical link هو الشي اللي يمشي فيه الـ bit بين المرسل والمستقبل. ونقسمه نوعين:

- **Guided media** (وسائط موجهة): الإشارة تمشي داخل شي صلب: نحاس أو fiber أو coax.
- **Unguided media** (غير موجهة): الإشارة تنتشر في الهواء، مثل الراديو.

### الأنواع السلكية
| النوع | وش هو | أهم معلومة |
|---|---|---|
| Twisted pair | سلكين نحاس معزولين | Cat 5: لين 1 Gbps. وCat 6: لين 10 Gbps |
| Coaxial | موصلين نحاس بنفس المركز | bidirectional، وفيه عدة قنوات ترددية |
| Fiber optic | زجاج يحمل نبضات ضوء، كل نبضة bit | الأسرع، والـ error rate قليل، و**immune to electromagnetic noise** |

ليش الـ fiber ما يتأثر بالتشويش؟ لأنه ينقل **ضوء** مو كهرباء، فالتشويش الكهرومغناطيسي ما يأثر عليه.

### الراديو (لاسلكي)
الإشارة **broadcast** (تنتشر للكل) و**half-duplex**. وتتأثر بثلاث أشياء: reflection (انعكاس) وobstruction (عوائق) وinterference (تداخل).

أنواعه: WiFi، وcellular، وBluetooth (مسافات قصيرة)، وterrestrial microwave، وsatellite.

الـ satellite الثابت (geostationary) تأخيره حوالي **270 ms**، لأنه بعيد جداً عن الأرض.

**⚠️ فخ الاختبار:** "Radio is an example of guided media" جوابها **False**.

**📝 بالإنجليزي:**

Fiber has a low error rate and is **immune to electromagnetic noise**.

**الترجمة:** الـ fiber أخطاؤه قليلة، و**ما يتأثر بالتشويش الكهرومغناطيسي**.

@@ قلب الشبكة
**💡 الفكرة:** الـ Network core (قلب الشبكة) هو routers مربوطة ببعض، شغلها توصل الـ packets من المصدر للوجهة.

### وظيفتين لا تخلط بينهم
| | Forwarding (التمرير) | Routing (التوجيه) |
|---|---|---|
| النطاق | **local**: داخل router واحد | **global**: الشبكة كلها |
| السؤال | من أي مخرج أطلّع هذي الـ packet؟ | وش أفضل طريق من البداية للنهاية؟ |
| الأداة | forwarding table | routing algorithms |

الـ routing يعبّي الجدول، والـ forwarding يقرأ منه.

### Store-and-forward (خزّن ثم مرّر)
الـ router لازم يستلم الـ packet **كاملة** قبل ما يرسل أول bit منها.

**✏️ مثال محلول:** `L = 10 Kbits` و `R = 100 Mbps`

1. وصلة وحدة: `L/R = 10,000 / 100,000,000 = 0.0001 s = 0.1 ms`
2. لو فيه router في النص، صاروا وصلتين: `2 × 0.1 = 0.2 ms`

كل وصلة تزيد `L/R` مرة، لأن كل router ينتظر الـ packet كاملة.

### الانتظار والضياع
- وصلت الـ packets أسرع من سرعة المخرج؟ تنتظر في الـ **queue**.
- امتلأ الـ **buffer** (المخزن المؤقت)؟ الـ packet الجديدة **تضيع** (loss).

### Packet switching أو Circuit switching؟
| | Circuit switching | Packet switching |
|---|---|---|
| الموارد | محجوزة لك وحدك | الكل يتقاسمها |
| الأداء | مضمون | ممكن تأخير وضياع |
| لو ما أرسلت | الحصة تضيع فاضية | غيرك يستخدمها |
| Call setup | يحتاج | ما يحتاج |
| مثال | شبكة الهاتف التقليدية | الإنترنت |

الـ circuit switching يقسم الـ link بطريقتين:
- **FDM:** كل واحد له **تردد** خاص طول الوقت.
- **TDM:** كل واحد له **slot زمني** يتكرر، ويأخذ فيه التردد كامل.

### ✏️ مثال محلول: كم مستخدم؟
الـ link سرعته 1 Gbps. كل مستخدم يحتاج 100 Mbps وهو نشط، ونشط 10% من الوقت فقط.

1. **Circuit:** لازم نحجز لكل واحد: `1000 / 100 = 10` مستخدمين فقط.
2. **Packet:** نقدر نحط **35** مستخدم. المشكلة تصير فقط لو أكثر من 10 نشطوا بنفس اللحظة، واحتمالها تقريباً `0.0004`، يعني نادر جداً. (السلايد يكتبها less than .0004)

لهذا الـ packet switching أفضل للـ **bursty data** (بيانات تجي دفعات وتوقف). بس ممكن يصير ازدحام، فنحتاج protocols للـ reliability والـ congestion control.

**⚠️ فخ الاختبار:** لا تنسى تضرب `L/R` في عدد **الوصلات** مو عدد الـ routers. مع router واحد عندك وصلتين.

**📝 بالإنجليزي:**

Store-and-forward: the **entire packet** must arrive at the router before it can be transmitted on the next link.

**الترجمة:** خزّن ثم مرّر: لازم توصل **الـ packet كاملة** للـ router قبل ما يرسلها على الوصلة الجاية.

@@ بنية الإنترنت
**💡 الفكرة:** فيه ملايين الـ access ISPs، ولازم أي جهازين في العالم يقدرون يتواصلون. كيف نربطهم؟

السلايدات تبنيها خطوة خطوة، وكل خطوة تحل مشكلة:

1. **نربط كل ISP بكل ISP:** ما ينفع، نحتاج `O(N²)` وصلة. يعني doesn't scale.
2. **نربطهم كلهم بـ global ISP واحد:** أفضل. بس إذا كان مربح، بيجي منافسين.
3. **عدة global ISPs:** ولازم يرتبطون ببعض عن طريق:
   - **IXP** (Internet Exchange Point): مكان يلتقي فيه عدة ISPs.
   - **Peering link:** وصلة مباشرة بين اثنين.
4. **Regional ISPs:** شبكات إقليمية في النص تربط الـ access ISPs بالكبار.
5. **Content provider networks:** مثل Google وMicrosoft وAkamai. تبني شبكتها الخاصة عشان تقرّب المحتوى من المستخدم.

### مين في المركز؟
- **Tier-1 ISPs:** عدد قليل من الشبكات الضخمة مثل AT&T وNTT، تغطيتها وطنية ودولية.
- **Content providers:** شبكة خاصة تربط الـ data centers حقتهم بالإنترنت، وكثير **تتخطى** (bypass) الـ tier-1 والـ regional.

**⚠️ فخ الاختبار:** ليش ما نربط الـ access ISPs مباشرة ببعض؟ الجواب **O(N²) doesn't scale**، مو لأنها غالية فقط.

**📝 بالإنجليزي:**

Connecting each access ISP to each other directly doesn't scale: O(N²) connections.

**الترجمة:** ربط كل ISP بكل ISP مباشرة ما ينفع مع الكبر، لأنه يحتاج عدد وصلات بحجم مربع عدد الـ ISPs.

@@ التأخير والفقد والإنتاجية
**💡 الفكرة:** الـ packet تتأخر عند كل router لأربع أسباب، ونجمعها:

`d_nodal = d_proc + d_queue + d_trans + d_prop`

| التأخير | وش يصير فيه | من وش يعتمد |
|---|---|---|
| Processing | فحص الأخطاء واختيار المخرج | الـ router، وعادة أقل من microsecond |
| Queueing | انتظار الدور | **الازدحام** |
| Transmission | دفع كل الـ bits على السلك | `L/R` |
| Propagation | الـ bit يمشي في السلك | `d/s` |

### أهم فرق: Transmission ضد Propagation
- **Transmission** `L/R`: كم آخذ وقت عشان **أدفع** الـ packet كاملة على السلك. ما له علاقة بطول السلك.
- **Propagation** `d/s`: كم يأخذ الـ bit عشان **يقطع المسافة**. ما له علاقة بحجم الـ packet.

### ✏️ مثال محلول 1: القافلة
10 سيارات، وبوابة الرسوم تأخذ 12 ثانية لكل سيارة. البوابة الثانية بعد 100 كم، والسرعة 100 كم/ساعة. متى تتجمع القافلة كلها عند البوابة الثانية؟

1. دفع القافلة (transmission): `10 × 12 = 120 s = 2 min`
2. آخر سيارة تمشي الطريق (propagation): `100 / 100 = 1 hour = 60 min`
3. المجموع: `62 min`

السيارة هي الـ bit، والقافلة هي الـ packet، والبوابة هي الـ router.

**لو السرعة 1000 كم/ساعة والبوابة تأخذ دقيقة لكل سيارة؟** الطريق صار 6 دقايق، فأول سيارة توصل بعد 7 دقايق، ولسه 3 سيارات عند البوابة الأولى. يعني أول bit ممكن يوصل قبل ما نخلص إرسال الـ packet.

### ✏️ مثال محلول 2: Propagation
طول الـ link هو 2000 km والسرعة `2 × 10^8 m/s`:

1. حوّل للمتر: `2000 km = 2 × 10^6 m`
2. `d/s = (2 × 10^6) / (2 × 10^8) = 0.01 s = 10 ms`

### Traffic intensity (شدة المرور)
`La/R` حيث `a` هو عدد الـ packets الواصلة في الثانية.

| القيمة | معناها |
|---|---|
| قريبة من 0 | الانتظار قليل |
| تقترب من 1 | الانتظار يكبر كثير |
| أكبر من 1 | الشغل الواصل أكثر من الطاقة، فالتأخير **infinite** |

**✏️ مثال محلول 3:** `L = 1500 bytes` و `a = 100 packets/s` و `R = 1.5 Mbps`

1. حوّل إلى bits: `1500 × 8 = 12,000 bits`
2. `La/R = (12,000 × 100) / 1,500,000 = 0.8`
3. قريبة من 1، فالـ queueing delay كبير.

### لو ضاعت الـ packet؟
ثلاث احتمالات: يعيدها الجهاز اللي قبل، أو يعيدها المصدر نفسه، أو **ما أحد يعيدها**.

### Traceroute
برنامج يقيس التأخير لكل router في الطريق. يرسل **3 probes** لكل router رقم `i`، ويخلي قيمة الـ TTL فيها `i`. الـ router يرد، والمرسل يحسب الوقت. و `* * *` معناها **ما فيه رد**.

### Throughput (الإنتاجية)
سرعة وصول الـ bits فعلياً للمستقبل. نقيسها **instantaneous** (في لحظة معينة) أو **average** (متوسط على فترة أطول). وأبطأ وصلة في الطريق هي اللي تحكم، واسمها **bottleneck** (عنق الزجاجة).

**✏️ مثال محلول 4:** 10 اتصالات تتقاسم link سعته `R = 5 Mbps`، و `Rs = 2 Mbps`، و `Rc = 1 Mbps`.

1. حصة الاتصال من المشترك: `R/10 = 0.5 Mbps`
2. `throughput = min(Rs, Rc, R/10) = min(2, 1, 0.5) = 0.5 Mbps`

في الواقع، غالباً الـ bottleneck هو `Rs` أو `Rc` مو الـ link المشترك.

**⚠️ فخ الاختبار:**
- حوّل الـ bytes إلى bits (اضرب في 8) قبل أي حساب.
- الـ throughput هو **الأقل** مو المتوسط.
- الـ packet تضيع لما توصل والـ buffer **مليان**.

**📝 بالإنجليزي:**

Throughput: the rate at which bits are being sent from sender to receiver. The **bottleneck link** constrains end-end throughput.

**الترجمة:** الإنتاجية: معدل نقل البتات من المرسل للمستقبل. و**وصلة عنق الزجاجة** هي اللي تحدها.

@@ الأمن
**💡 الفكرة:** الإنترنت انبنى لناس يثقون ببعض، وما كان الأمن في الحسبان. فصار المصممين يلحقون على المشاكل، ونحتاج الأمن في **كل الطبقات**.

### الهجمات
| الهجوم | وش يسوي |
|---|---|
| Packet sniffing | يتنصت ويقرأ كل الـ packets اللي تمر جنبه، حتى الـ passwords |
| IP spoofing | يرسل packet بـ **source address مزور** |
| DoS (Denial of Service) | يغرق الـ server بطلبات وهمية فما يقدر يخدم الناس |

- الـ **sniffing** يصير في الـ broadcast media مثل WiFi وshared Ethernet. وبرنامج Wireshark مثال على packet sniffer.
- الـ **DoS** خطواته: يختار الهدف، ثم يخترق أجهزة كثيرة (**botnet**)، ثم يرسل منها كلها على الهدف.

### الدفاعات
| الدفاع | وش يضمن |
|---|---|
| Authentication | إنك فعلاً الشخص اللي تقول إنك هو، مثل شريحة الـ SIM في الجوال |
| Confidentiality | محد يقرأ البيانات، عن طريق **encryption** |
| Integrity | محد عدّل البيانات، عن طريق **digital signatures** |
| Access restrictions | VPN بكلمة سر |
| Firewall | يفلتر الـ packets الداخلة، والأصل إنه يمنع (off-by-default) |

**⚠️ فخ الاختبار:** لا تخلط: sniffing يعني **قراءة**، وspoofing يعني **تزوير العنوان**.

**📝 بالإنجليزي:**

IP spoofing: injection of a packet with a **false source address**.

**الترجمة:** انتحال الـ IP: إرسال packet بعنوان مصدر **مزور**.

@@ طبقات البروتوكولات
**💡 الفكرة:** الشبكة معقدة، فقسمناها **layers** (طبقات). كل طبقة لها شغل واحد، وتستخدم خدمة الطبقة اللي تحتها.

**❓ ليش الطبقات؟** لو غيرت طريقة تنفيذ طبقة، الباقي ما يحس. مثل interface في Java: تغيّر الـ implementation والكود اللي يستخدمه ما يتغير. هذا اسمه **modularization**.

### الطبقات الخمس
| الطبقة | شغلها | أمثلة | اسم البيانات |
|---|---|---|---|
| Application | تخدم تطبيقات الشبكة | HTTP, SMTP, IMAP, DNS | **message** |
| Transport | من process إلى process | TCP, UDP | **segment** |
| Network | من host إلى host | IP, routing protocols | **datagram** |
| Link | بين جهازين متجاورين | Ethernet, WiFi (802.11), PPP | **frame** |
| Physical | الـ bits على السلك | | bits |

### Encapsulation (التغليف)
كل طبقة تضيف header فوق اللي جاها، مثل دمى روسية داخل بعض:

```
Application :                M      message
Transport   :           Ht | M      segment
Network     :      Hn | Ht | M      datagram
Link        : Hl | Hn | Ht | M      frame
```

عند المستقبل يصير العكس: كل طبقة تشيل الـ header حقها.

### نموذج ISO/OSI
فيه **7 طبقات**، يعني زيادة طبقتين ما هي موجودة في الإنترنت:
- **Presentation:** تفسر معنى البيانات: encryption وcompression.
- **Session:** synchronization وcheckpointing واسترجاع التبادل لو انقطع.

لو احتجت خدماتهم في الإنترنت، **التطبيق** نفسه يسويها.

**⚠️ فخ الاختبار:**
- الـ Transport بين **processes**، والـ Network بين **hosts**، والـ Link بين **جيران**.
- احفظ الترتيب: message ثم segment ثم datagram ثم frame.

**📝 بالإنجليزي:**

Layering: a change in a layer's service implementation is **transparent** to the rest of the system.

**الترجمة:** الطبقات: تغيير طريقة تنفيذ طبقة **ما يأثر** على باقي النظام.
