@@ مبادئ تطبيقات الشبكة
**💡 الفكرة:** تطبيق الشبكة برنامج يشتغل على **end systems** ويتواصل عبر الشبكة. ما تكتب أي كود للـ routers، لأنها ما تشغّل تطبيقات المستخدم. وهذا اللي خلى التطبيقات تنتشر بسرعة.

### طريقتين لبناء التطبيق
| | Client-server | Peer-to-peer (P2P) |
|---|---|---|
| الـ server | شغال دايم وله **permanent IP** | ما فيه server دايم |
| مين يكلم مين؟ | الـ client يكلم الـ server فقط | الأجهزة تكلم بعض مباشرة |
| عناوين الأجهزة | الـ client ممكن يتغير الـ IP حقه | تتغير، والأجهزة تدخل وتطلع |
| ميزته | سهل الإدارة | **self scalability** |
| مثال | HTTP, IMAP, FTP | BitTorrent |

**Self scalability** (توسع ذاتي): كل peer جديد يجيب معه **طلبات** جديدة، ويجيب معه **طاقة** جديدة. بس إدارته معقدة.

### Processes و Sockets
- **Process** (عملية): برنامج شغال داخل host.
- **Client process:** اللي **يبدأ** التواصل. **Server process:** اللي **ينتظر** أحد يكلمه.
- حتى الـ P2P فيه client process وserver process.
- **Socket** (المقبس): مثل الباب. الـ process ترمي الرسالة من الباب، والـ transport layer يوصلها لباب الـ process الثانية.

### كيف نوصل للـ process الصحيحة؟
الـ IP لحاله **ما يكفي**، لأن الجهاز الواحد عليه processes كثيرة. نحتاج:

`IP address + port number`

مثال: `128.119.245.12` مع port `80`. والـ mail server على port `25`.

### الـ application-layer protocol وش يحدد؟
1. **Types:** أنواع الرسائل (request, response).
2. **Syntax:** الخانات اللي في الرسالة.
3. **Semantics:** معنى كل خانة.
4. **Rules:** متى وكيف نرسل ونرد.

- **Open protocols:** مكتوبة في RFC والكل يقدر يستخدمها، مثل HTTP وSMTP.
- **Proprietary:** ملك شركة، مثل Skype وZoom.

**⚠️ فخ الاختبار:**
- "In client-server, clients communicate directly with each other" جوابها **False**.
- مسار الـ datagram بين الـ routers **ما يحدده** الـ application protocol. هذا شغل الـ network layer.

**📝 بالإنجليزي:**

Client process: the process that **initiates** communication. Server process: the process that **waits to be contacted**.

**الترجمة:** عملية العميل هي اللي **تبدأ** التواصل، وعملية الخادم هي اللي **تنتظر** أحد يتواصل معها.

@@ خدمات النقل التي يحتاجها التطبيق
**💡 الفكرة:** كل تطبيق له احتياجات مختلفة من الـ transport layer. قبل ما تختار TCP أو UDP، اسأل: وش يهم التطبيق؟

### أربع احتياجات
| الاحتياج | معناه | مين يحتاجه |
|---|---|---|
| Data integrity | البيانات توصل 100% | نقل الملفات، الإيميل، الويب |
| Timing | تأخير قليل | المكالمات، الألعاب |
| Throughput | حد أدنى من السرعة | الفيديو والصوت |
| Security | تشفير وسلامة بيانات | أي شي حساس |

- **Loss-tolerant:** يتحمل ضياع شوي، مثل الصوت والفيديو.
- **Elastic apps** (مرنة): تمشي بأي سرعة متوفرة، مثل نقل الملفات والإيميل.

### تطبيقات على الجدول
| التطبيق | يتحمل loss؟ | حساس للوقت؟ |
|---|---|---|
| File transfer, email, Web | لا | لا |
| Real-time audio/video | نعم | نعم، عشرات الـ ms |
| Streaming | نعم | نعم، ثواني قليلة |
| Interactive games | نعم | نعم، عشرات الـ ms |
| Text messaging | لا | نعم ولا |

### TCP أو UDP؟
| | TCP | UDP |
|---|---|---|
| Reliability | ✅ | ❌ |
| Flow control, congestion control | ✅ | ❌ |
| Connection setup | ✅ | ❌ |
| Timing, throughput guarantee | ❌ | ❌ |
| Security | ❌ | ❌ |

الويب والإيميل ونقل الملفات على **TCP**. المكالمات والألعاب ممكن على **UDP** أو TCP.

### TLS: نأمّن الـ TCP
الـ TCP والـ UDP العاديين **ما فيهم تشفير**. لو أرسلت password، يمشي في الإنترنت مكشوف (cleartext).

الـ **TLS** (Transport Layer Security) يعطيك:
1. encryption (تشفير)
2. data integrity (سلامة البيانات)
3. end-point authentication (التحقق من الطرف الثاني)

**وين ينفذ؟** في الـ **application layer**. التطبيق يستخدم TLS library، والمكتبة تستخدم TCP.

**⚠️ فخ الاختبار:**
- الـ TLS اسمه "Transport" بس مكانه الـ **application layer**.
- لا TCP ولا UDP يعطي timing أو security.

**📝 بالإنجليزي:**

TCP does **not** provide timing, minimum throughput guarantee, or security.

**الترجمة:** الـ TCP **ما يوفر** ضمان التوقيت، ولا حد أدنى للإنتاجية، ولا الأمن.

@@ الويب وHTTP
**💡 الفكرة:** صفحة الويب ملف HTML أساسي (base file)، وفيه روابط لـ **objects** ثانية مثل الصور. وكل object له URL. والـ **HTTP** هو البروتوكول اللي نطلب فيه هذي الـ objects.

- الـ client هو المتصفح، والـ server هو الـ Web server.
- يستخدم **TCP** على port **80**.
- **Stateless** (بلا حالة): الـ server ما يتذكر طلباتك السابقة. ليش؟ لأن حفظ الحالة معقد، ولو تعطل طرف لازم توفّق بين الاثنين.

### Persistent أو Non-persistent؟
**RTT** هو وقت packet صغيرة تروح للـ server وترجع.

| | Non-persistent | Persistent (HTTP/1.1) |
|---|---|---|
| الاتصال | اتصال جديد لكل object | اتصال واحد لعدة objects |
| وقت الـ object الواحد | `2 RTT + transmission` | أول واحد `2 RTT`، والباقي أقل |

**ليش 2 RTT؟** واحد نفتح فيه الـ TCP connection، وواحد نطلب فيه الملف ويبدأ يوصل.

**✏️ مثال محلول:** صفحة فيها base HTML و10 صور صغيرة، ونتجاهل وقت الـ transmission.

1. **Non-persistent** بدون اتصالات متوازية: عندنا 11 object، فالجواب `11 × 2 = 22 RTT`
2. **Persistent** ونرسل الطلبات أول ما نشوف الروابط: `2 RTT` للـ base file، ثم `1 RTT` لكل الصور مع بعض، فالجواب `3 RTT`

### شكل الـ request
```
GET /index.html HTTP/1.1\r\n      <- request line
Host: www-net.cs.umass.edu\r\n    <- header lines
Connection: keep-alive\r\n
\r\n                              <- end of header lines
```

### الـ methods
| Method | وش تسوي |
|---|---|
| GET | تطلب object. وتقدر ترسل بيانات في الـ URL بعد علامة `?` |
| POST | ترسل بيانات الـ form في الـ **body** |
| HEAD | تطلب الـ **headers فقط** بدون الملف |
| PUT | ترفع ملف و**يستبدل** الموجود بالكامل |

### الـ status codes
| Code | معناه |
|---|---|
| 200 OK | تمام، والملف في الرد |
| 301 Moved Permanently | انتقل، والعنوان الجديد في `Location:` |
| 304 Not Modified | النسخة اللي عندك لسه صالحة |
| 400 Bad Request | الـ server ما فهم الطلب |
| 404 Not Found | الملف مو موجود |
| 505 HTTP Version Not Supported | نسخة HTTP غير مدعومة |

### Cookies: نعطي HTTP ذاكرة
الـ HTTP ما يتذكرك، فكيف يعرف Amazon سلتك؟ بالـ cookies. ولها **4 أجزاء**:

1. سطر `Set-cookie` في الـ **response**
2. سطر `cookie` في الـ **request** الجاي
3. ملف cookies عند **المتصفح**
4. **Database** عند الموقع

**كيف تمشي:** أول زيارة، الموقع يعطيك رقم مثل 1678 ويحفظه في الـ database. وفي كل زيارة بعدها المتصفح يرسل الرقم، فيعرفك.

**وش نستخدمها فيه؟** تسجيل الدخول (authorization)، وسلة المشتريات، والتوصيات، وحفظ الجلسة (session state).

- **First-party cookie:** من الموقع اللي اخترت تزوره.
- **Third-party cookie:** من موقع **ما اخترته**، مثل شركة إعلانات. تقدر تتبعك بين مواقع كثيرة. وFirefox وSafari يقفلونها تلقائياً.

### Web cache (proxy server)
نسخة قريبة منك من الملفات. إذا الملف موجود في الـ cache يرد عليك مباشرة، وإذا مو موجود يجيبه من الـ **origin server** (الأصلي) ويحفظه.

يشتغل بدورين: **server** لك، و**client** للـ origin server.

**فايدته:** يقلل وقت الرد، ويقلل الضغط على الـ access link، ويساعد المواقع الصغيرة توصل محتواها بكفاءة.

**✏️ مثال محلول:** الـ access link سرعته 1.54 Mbps. الطلبات 15 في الثانية، وكل object حجمه 100 Kbits. والتأخير من الـ origin هو 2.01 ثانية.

1. الحمل: `15 × 100 Kbits = 1.50 Mbps`
2. **بدون cache:** `1.50 / 1.54 = 0.97`. قريب من 1، فالانتظار طويل جداً.
3. **مع cache** و `hit rate = 0.4`: يعني 60% فقط تروح للـ origin: `0.6 × 1.50 = 0.9 Mbps`
4. الـ utilization الجديد: `0.9 / 1.54 = 0.58`
5. متوسط التأخير: `0.6 × 2.01 + 0.4 × 0 ≈ 1.2 s`

**لو الـ hit rate صار 0.6؟** يروح للـ link فقط 40%: `0.4 × 1.50 = 0.6 Mbps`، والـ utilization يصير `0.6 / 1.54 = 0.39`.

**الحل الثاني:** تشتري link سرعته 154 Mbps، فينزل الـ utilization إلى `0.0097`. بس غالي، والـ cache أرخص ومتوسط تأخيره هنا أقل.

### Conditional GET
المتصفح عنده نسخة، ويبي يعرف هل هي جديدة. يرسل `If-modified-since: <date>`:
- ما تغير الملف: يرد **304 Not Modified** **بدون** الملف.
- تغير: يرد **200 OK** مع الملف الجديد.

### HTTP/1.1 ثم HTTP/2 ثم HTTP/3
| النسخة | المشكلة أو الحل |
|---|---|
| HTTP/1.1 | يرد بالترتيب (FCFS)، فالملف الصغير ينتظر خلف الكبير. هذا **HOL blocking** |
| HTTP/2 | يقسم الـ objects إلى **frames** ويخلطها، فالصغير يوصل بسرعة. بس على اتصال TCP واحد، فلو ضاعت packet توقف الكل |
| HTTP/3 | يشتغل فوق **UDP**، وفيه security، وerror وcongestion control لكل object لحاله |

والـ HTTP/2 يقدر بعد يرسل حسب أولوية يحددها الـ client، ويرسل (push) أشياء ما طلبتها.

**⚠️ فخ الاختبار:**
- لا تنسى تعد الـ **base file** مع الصور: 10 صور يعني 11 object.
- الـ hit rate هو اللي **يلقاه** في الـ cache. اللي يروح للـ link هو `1 - hit rate`.
- الـ cookie ما تنحفظ في الـ DNS server.

**📝 بالإنجليزي:**

HTTP is **stateless**: the server maintains no information about past client requests.

**الترجمة:** الـ HTTP **بلا حالة**: الـ server ما يحفظ أي معلومات عن طلبات العميل السابقة.

@@ البريد الإلكتروني
**💡 الفكرة:** الإيميل ما يروح من جهازك لجهاز صاحبك مباشرة. يمر على mail server حقك، ثم mail server حقه.

### ثلاث مكونات
1. **User agent:** البرنامج اللي تكتب وتقرأ فيه، مثل Outlook.
2. **Mail server:** فيه **mailbox** (الرسائل الواردة) و**message queue** (الصادرة اللي تنتظر الإرسال).
3. **SMTP:** بروتوكول الإرسال.

### ✏️ رحلة الإيميل من Alice إلى Bob
1. Alice تكتب الرسالة في الـ user agent.
2. الـ user agent يرسلها لـ mail server حق Alice عن طريق **SMTP**، وتنتظر في الـ message queue.
3. الـ mail server حق Alice (كـ SMTP client) يفتح **TCP connection** مع mail server حق Bob.
4. يرسل الرسالة على هذا الاتصال.
5. الـ mail server حق Bob يحطها في الـ mailbox.
6. Bob يفتح برنامجه ويقراها، وهنا نستخدم **IMAP** أو HTTP.

### SMTP ضد IMAP
| | SMTP | IMAP |
|---|---|---|
| الشغل | **إرسال** وتوصيل لسيرفر المستقبل | **قراءة** من السيرفر |
| الرسائل | تنتقل بين السيرفرات | تبقى على السيرفر، مع folders وحذف |

- الـ SMTP يستخدم **TCP** على port **25**، ومراحله ثلاث: handshaking ثم transfer ثم closure.
- أوامره نص ASCII، والرد status code وphrase، مثل HTTP.
- Gmail وأمثاله يعطونك واجهة **HTTP**، وتحتها SMTP للإرسال وIMAP أو POP للقراءة.

**⚠️ فخ الاختبار:** مين يفتح الاتصال مع سيرفر Bob؟ **سيرفر Alice**، مو جهاز Alice. وBob ما يقرأ إيميله بـ SMTP.

**📝 بالإنجليزي:**

SMTP: delivery/storage of e-mail messages to the receiver's server. IMAP: retrieval from the server.

**الترجمة:** الـ SMTP يوصل الرسائل لسيرفر المستقبل ويخزنها فيه. والـ IMAP يسترجعها من السيرفر.

@@ نظام أسماء النطاقات DNS
**💡 الفكرة:** الناس تحفظ أسماء مثل `www.amazon.com`، والأجهزة تستخدم IP. الـ **DNS** (Domain Name System) هو اللي يحوّل الاسم إلى IP.

هو **distributed database** (قاعدة بيانات موزعة) مرتبة هرمياً، وينفذ في الـ **application layer**.

### خدماته
- تحويل hostname إلى IP.
- **Host aliasing:** اسم مستعار لاسم أصلي (canonical).
- **Mail server aliasing.**
- **Load distribution:** اسم واحد له عدة IPs، فيتوزع الضغط على سيرفرات مكررة.

### ليش ما نحطه في سيرفر واحد؟
1. Single point of failure: يطيح فيطيح الكل.
2. Traffic volume: ضغط هائل.
3. بعيد عن أغلب الناس.
4. صيانته صعبة.

### الهرم
| السيرفر | وش يعرف |
|---|---|
| Root | مين المسؤول عن `.com` و`.org` و`.edu`. وهو **contact of last resort**. فيه 13 logical servers وتديرها ICANN |
| TLD | السيرفرات المسؤولة عن كل domain تحت `.com` مثلاً، ومعها نطاقات الدول |
| Authoritative | الجواب **الرسمي** لأجهزة منظمة معينة |
| Local DNS | أول واحد تسأله، عند الـ ISP. **مو جزء من الهرم** رسمياً |

### ✏️ رحلة السؤال عن gaia.cs.umass.edu (iterated)
1. جهازك يسأل الـ **local DNS**.
2. الـ local يسأل الـ **root**، ويقول له: اسأل سيرفر `.edu`.
3. الـ local يسأل الـ **TLD**، ويقول له: اسأل `dns.cs.umass.edu`.
4. الـ local يسأل الـ **authoritative**، ويعطيه الـ IP.
5. الـ local يعطي جهازك الجواب ويحفظه في الـ cache.

### Iterated أو Recursive؟
- **Iterated:** السيرفر يقول "ما أعرف، بس **اسأل هذا**". والشغل على اللي يسأل.
- **Recursive:** السيرفر يقول "**أنا أجيبه لك**". والضغط يصير على السيرفرات العليا.

### Caching
أي سيرفر يعرف جواب يحفظه مدة اسمها **TTL**. هذا يسرّع الرد، بس الجواب ممكن يكون **قديم**: لو غيّرت الـ IP حقك، ممكن ما يعرف الإنترنت كله إلا بعد ما تنتهي كل الـ TTLs.

وفيه **DNSSEC** يضيف للـ DNS أمان: authentication وmessage integrity.

### الـ records
الشكل: `(name, value, type, ttl)`

| Type | الـ name | الـ value |
|---|---|---|
| A | hostname | عنوان IPv4 |
| NS | domain | اسم الـ authoritative server |
| CNAME | اسم مستعار | الاسم الأصلي (canonical) |
| MX | domain | اسم الـ mail server |

**✏️ مثال: سجلت networkutopia.com.** الـ registrar يضيف سجلين في الـ `.com` TLD:

```
(networkutopia.com, dns1.networkutopia.com, NS)
(dns1.networkutopia.com, 212.212.212.1, A)
```

الأول يقول **مين** السيرفر المسؤول، والثاني يقول **وين** مكانه. وبعدها أنت تضيف في سيرفرك سجل A للموقع، وسجل MX للإيميل.

### شكل الرسالة
الـ query والـ reply لهم **نفس الشكل**. وفيها **identification** بطول 16 bit، والرد يحمل نفس رقم السؤال. وفيها flags مثل: query أو reply، وrecursion desired، وauthoritative.

**⚠️ فخ الاختبار:**
- **A** يعطيك IP، و**NS** يعطيك **اسم** سيرفر مو IP.
- في الـ iterated، السيرفر يرد **باسم السيرفر الجاي**.

**📝 بالإنجليزي:**

DNS: a **distributed database** implemented in a **hierarchy** of many name servers.

**الترجمة:** الـ DNS **قاعدة بيانات موزعة** منفذة على شكل **هرم** من سيرفرات أسماء كثيرة.

@@ تطبيقات P2P
**💡 الفكرة:** نبي نوزع ملف على ناس كثير. بدل ما السيرفر يرفعه لكل واحد، نخلي الناس يرفعون لبعض.

### الرموز
- `F` حجم الملف، و `N` عدد الـ peers
- `us` سرعة رفع السيرفر، و `ui` سرعة رفع الـ peer
- `dmin` سرعة تنزيل **أبطأ** واحد

### القانونين
**Client-server:** `D ≥ max( N×F/us , F/dmin )`
- `N×F/us`: السيرفر يرفع N نسخة لحاله.
- `F/dmin`: أبطأ واحد ينزل نسخته.

**P2P:** `D ≥ max( F/us , F/dmin , N×F/(us + sum of ui) )`
- `F/us`: السيرفر يرفع نسخة وحدة على الأقل.
- `F/dmin`: أبطأ واحد ينزل نسخته.
- الأخير: كل النسخ مقسومة على سرعة رفع **الكل مع بعض**.

### ✏️ مثال محلول
`F/u = 1 hour` و `us = 10u` و `N = 30` و `dmin ≥ us`

**Client-server:**
1. `N×F/us = 30F/10u = 3 × (F/u) = 3 hours`
2. `F/dmin ≤ F/10u = 0.1 hour`
3. الأكبر: **3 ساعات**

**P2P:**
1. `F/us = 0.1 hour`
2. `N×F/(us + N×u) = 30F/(10u + 30u) = 30/40 = 0.75 hour`
3. الأكبر: **0.75 ساعة**، يعني 45 دقيقة

**ليش الفرق كبير؟** في الـ client-server الوقت يزيد **خطياً** مع N. في P2P كل واحد جديد يزيد الحمل، بس يزيد الطاقة معه.

### BitTorrent
- **Torrent:** مجموعة peers يتبادلون نفس الملف.
- **Tracker:** يعرف مين موجود في الـ torrent. تسجل عنده ويعطيك قائمة peers.
- الملف مقسم **chunks** حجم الواحد 256 Kb.
- **Churn:** الناس تدخل وتطلع. وبعد ما تخلص، تقدر تطلع (selfish) أو تبقى تساعد (altruistic).

**أي chunk أطلب أول؟** **Rarest first** (الأندر أول). عشان ما تختفي القطعة النادرة لو طلع صاحبها.

**لمين أرسل؟** **Tit-for-tat** (واحدة بواحدة):
1. أرسل لأفضل **4** يعطوني أعلى سرعة، وأراجع القائمة كل **10 ثواني**.
2. كل **30 ثانية** أختار واحد عشوائي وأرسل له. اسمه **optimistically unchoke**.
3. إذا عجبه أدائي يصير يرسل لي، وممكن يدخل أفضل 4 عندي.

ليش العشوائي؟ عشان الجديد اللي ما عنده شي يلقى فرصة، وعشان ألقى شريك أسرع.

**⚠️ فخ الاختبار:**
- **Rarest first** للطلب، و**tit-for-tat** للإرسال. لا تخلط بينهم.
- في القانون نأخذ **max** مو المجموع.

**📝 بالإنجليزي:**

Self scalability: new peers bring new service **capacity**, as well as new service **demands**.

**الترجمة:** التوسع الذاتي: الـ peers الجدد يجيبون **طاقة** خدمة جديدة، ومعها **طلبات** جديدة.
