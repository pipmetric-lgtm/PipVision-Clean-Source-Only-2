# PipVision Agent — Master Engineering Roadmap
## Autonomous Cognitive & Visual Execution System
الإصدار: 1.1 | 2026-12-12 | الحالة: خريطة تنفيذ من المصدر الأصلي، وليست تقرير اكتمال.

## 0 — المهمة والحدود
بناء وكيل عام مستقل قابل للدمج مع أي تطبيق بواسطة عقد Host Adapter، مع نموذج حقيقي واحد في الجلسة وSDK واحد، ومحركات قابلة للتوسع. لا سيناريوهات محفوظة، لا مسارات حركة ثابتة، لا ردود أو أسعار أو أدوات وهمية. المثال البصري ليس المنتج. النموذج يختار الهدف والأداة، والمحركات تحسب الهندسة والحركة وتنفذ وتتحقق. لا تدريب جديد مطلوب لمجرد إضافة أداة مسجلة؛ لا ادعاء أن الوكيل يستطيع استخدام أداة لم توفر عقد تنفيذ صالحًا. الحفاظ على واجهة PipVision الأصلية (floating conversation bar, docked panel, folded icon) وعلى محرك الشارت الأصلي. مصدر الحقيقة: `pipmetric-pipvision-obsidian-official-defaults(3).html`؛ قاعدة التطوير: `work/PipVision-Working.html` المطابقة للأصل عند بدء هذه الحزمة. لا قبول سابق موروث. HTML أولًا؛ WPF منفذ ثانٍ عبر عقد مشترك لا محرك شارت جديد. لا تنفيذ تداول مالي حي ضمن هذه الخطة دون نطاق وصلاحيات منفصلة صريحة.

## 1 — نقطة البداية الجديدة
- المصدر الأصلي محفوظ دون تعديل؛ نسخة العمل مطابقة له بالبايت عند التسليم.
- لا تُورّث نتائج قبول المراحل السابقة. جرد المصدر التاريخي مرجع مساعد فقط.
- اختيار مزود الذكاء الاصطناعي مفتوح، دون إلزام بمزود أو نموذج معين. لا يُطلب اتصال خارجي قبل P04، ولا تُعتمد P04 دون استدلال وتنفيذ أدوات حقيقيين.
- الفيديو مرجع للسلوك البصري، وليس إثباتًا للتقنية الأصلية أو استقلالية النموذج؛ الأمثلة الحية توضيحية فقط.

## 2 — المعمارية المستهدفة
User/UI → Real Model ↔ Cognitive Runtime ↔ Capability Registry → Permission & Schema Validation → Scheduler → Host Adapter → Native Execution (Perception / Analysis / Motor / Visual / Geometry / Interaction) → Verify / Commit or Rollback → Event Bus / Feedback → Replan or Complete.
الذاكرة والمعرفة والسجل والأداء والأمان خدمات عرضية. فصل قرار النموذج عن التوقيت والرسم على مستوى الإطارات. مسار الاستدلال الداخلي الخاص ليس مطلوبًا؛ تعرض فقط ملخصات المزود المتاحة والأحداث التنفيذية المثبتة.

## 3 — خريطة التنفيذ بالتبعيات

### P00 — Baseline & preservation
- تثبيت SHA-256 للملف الأصلي ونسخة العمل، جرد السكربتات وواجهات API وCSS والأيقونات والحركات والمخازن.
- حفظ نسخة قبل كل مرحلة؛ مقارنة السلوك الأصلي؛ لا تعديل الأصل.
- القبول: إعادة تشغيل baseline وتوثيق الفشل والنجاح، وإمكان العودة للنسخة الأصلية.

### P01 — Engine audit & traceability (P00)
- جرد كل محرك وأداة وطريقة dispatch، وربط كل قدرة بحثية بالتنفيذ الفعلي: Existing / Partial / Missing / Blocked / Not applicable.
- تحديد التبعيات، التداخل، حدود البيانات، الصلاحيات، الاختبارات؛ لا تضخيم عدد المحركات.
- القبول: مصفوفة engine → tool → implementation → permission → test → evidence لكل سجل حالي؛ كشف الأسماء بلا تنفيذ، وعدم عدّها منجزة.

### P02 — Core contracts & Universal Capability Registry (P01)
- Capability Discovery, Dynamic Tool Selection, Function Calling, Extension Engine, Dependency Resolver, Integration Engine.
- عقد موحد: id/version, description, input/output schema, permission, supported hosts, target types, dependencies, side effects, visual contract, execute, verify, cancel, rollback, timeout, lifecycle.
- تسجيل/إزالة/تحديث قدرات أثناء التشغيل؛ فهرسة metadata واكتشاف الأدوات المناسبة دون إرسال كامل القائمة كل مرة؛ تعامل مع تعارض المعرفات والإصدارات.
- القبول: إضافة أداة حقيقية غير معروفة سابقًا واكتشافها واستدعاؤها والتحقق منها دون تعديل core؛ رفض schema خاطئ أو أداة غير مسجلة أو غير مصرح بها.

### P03 — Host decoupling & adapter contracts (P02)
- Host Abstraction, Host Chart Adapter, Universal Host Adapter, Native Drawing API, application identity, chart/tab/workspace identity, coordinate APIs, event subscriptions.
- إزالة ارتباط core المباشر بـDOM أو canvas أو globals؛ adapter للـHTML، ثم adapter مستقل آخر؛ لا chart replacement ولا hidden overlays تُستخدم لإخفاء فشل الفصل.
- القبول: عقد واحد يمر على مضيفين فعليين مختلفين؛ نفس SDK يدير القدرات المتاحة فقط؛ عدم تسرب حالة مضيف لآخر.

### P04 — Model connection & cognitive runtime (P02,P03)
- Real Model Provider, Authentication, Model Routing, Model Selector, Reasoning Effort Selector, Model Information Popover, SSE Streaming, connection status, retry, timeout, cancel, consent.
- Agentic AI, Autonomous Agent, Cognitive Core, Reasoning Engine, Intent Engine, Planning Engine, Decision Engine, Tool Selection Engine, Context Engine, Adaptive Planning Engine, Error Reasoning Engine, Task Decomposition Engine, Goal Management Engine.
- Dynamic Task Planning, Runtime Adaptation, Reactive Execution, Environment Grounding, ReAct, Agent Orchestration؛ نموذج يقرأ نتائج الأدوات ثم يختار التالي.
- القبول: اتصال مزود حقيقي بإذن المستخدم؛ طلب غير معد مسبقًا، tool call حقيقي ونتيجة راجعة للنموذج؛ لا fallback وهمي؛ فشل الاتصال يعلن BLOCKED؛ لا مفاتيح في السجلات.

### P05 — Perception & spatial awareness (P03)
- Perception System, Chart Perception, Chart Awareness, Chart Context Awareness, Candle Reading/Inspection, Reading Engine, Region Scanning, Chart Scanning, Viewport Awareness, Coordinate Mapping/Transformation, Spatial Awareness/Computing, Scene Understanding, Semantic Awareness, State Observation, Object Recognition, Hit Testing, Attention, Focus, Vision.
- إحداثيات semantic (time/price/object ID) بدل بكسلات ثابتة؛ تحويل ذهابًا وإيابًا؛ DPR/zoom/pan/resize؛ metadata قبل pixel inference؛ رصد تغيّر viewport ونسخة البيانات.
- القبول: فحص شموع وعناصر غير محددة مسبقًا، أصناف شارت متعددة، نقاط خارج viewport، بيانات ناقصة؛ مقارنة القيم بالمرجع وعدم تلفيق شيء.

### P06 — Data & market intelligence (P05)
- Market Data Engine, OHLC validation, Candle Reading, Swing Detection, Market Structure/BOS/MSS/CHoCH, Liquidity Analysis, Liquidity Sweep/BSL Sweep, Buyside/Sellside Liquidity, Imbalance/FVG, Supply & Demand, Pattern Recognition, Multi-Timeframe, Temporal, Volatility, Volume, Trading Session, Economic Events, Research, Strategy, Calculation, Risk Calculation, Backtesting, Monitoring, Simulation, Evidence Verification, Confidence.
- Bullish/Bearish FVG, Entry/SL/TP, Long/Short Position, Position Geometry, Projected Price Path/Scenario Analysis كفرضيات لا توقعات مؤكدة. ليست قائمة أدوات حصرية ولا برنامج تحليل إلزامي.
- احترام نوع المصدر: OHLC ≠ executed trades ≠ order book؛ volume/delta لا توصف حقيقية بدون بياناتها؛ بيانات الأخبار بمصدر وتوقيت؛ لا lookahead أو تسرب بيانات في backtest.
- القبول: fixtures معلومة النتائج وحالات edge وحساب مستقل وبيانات جديدة؛ توضيح حدود كل أداة ورفض البيانات غير الكافية.

### P07 — Universal motor & procedural motion (P03,P05)
- Independent Agent Cursor, Agent Cursor Engine, Motor System, Procedural Motion/Animation, Steering Behaviors, Seek & Navigate, Seek Behavior, Arrival Behavior/Smooth Arrival, Target Navigation, Target Tracking, Dynamic Retargeting, Region Sweep, Focus & Dwell, Focus Dwell, Target Lock, Point-to-Point Navigation, Path Generation, Path Interpolation, Motion Path, Bézier Path, Easing, Velocity-Based Motion, Velocity & Acceleration, Cursor Orientation/Orientation Control, Motion Blending, Motion Synchronization, Interruptible Motion, Frame-Rate Independent Motion, Frame Loop.
- runtime motion controller: target resolver, velocity/acceleration bounds, local integration, cancellation token; tracking عند zoom/pan دون مسار محفوظ؛ تعارض المستخدم وفق سياسة واضحة.
- القبول: أهداف عشوائية ومتحركة، تغيير الهدف في منتصف الحركة، خارج النطاق، وقف فوري، resize/DPR، معدلات إطارات مختلفة، لا حركة لمؤشر المستخدم، لا قفزات غير مبررة.

### P08 — Visual effects & real-time rendering (P07)
- Luminous Cursor Head, Cursor Glow, Outer Glow, Bloom, Emissive Light, Motion Blur (اختياري للتحقق من المطابقة), Motion Trail, Ghost Trail, Afterimage Effect, Ring Particle Trail, Particle System, Particle Emitter, Particle Lifetime, Velocity-Based Emission, Opacity Decay, Dissipation, Gaussian Blur, Glow Intensity Modulation, Target Focus Ring, Highlight, Pulse, Focus, Leading Edge Glow, Completion Fade, Object Pooling, Alpha Compositing/Blending, Additive Blending, Masking, Overlay Rendering, Z-Order Management, Scene Graph.
- فصل المؤثرات المؤقتة عن native objects؛ ميزانية للجسيمات؛ respect reduced-motion؛ lifecycle cleanup.
- القبول: المؤثر مرتبط بالموقع الفعلي والسرعة، لا آثار معلقة، لا تسرب ذاكرة، لا تدخل pointer، مقارنة لقطات الفيديو الأصلية دون ادعاء مطابقة قبل القياس.

### P09 — Materials & optical composition (P08)
- Material Engine, Liquid Glass, Frosted Glass, Reflection, Refraction-like (ليس ray tracing ما لم يثبت), Specular Highlights, Metallic, Matte, Gradients, Neon, Translucent Fill, Ripple, Dissolve, Reveal, Fade, dynamic composition.
- معلمات قابلة للضبط، تركيب متعدد الطبقات، تحديث عند تحرير الرسم، تخزين material metadata؛ قدرات حسب دعم المضيف.
- القبول: تطبيق/تعديل/حذف المواد على فئات هندسية مختلفة؛ بقاء الخصائص بعد reload؛ لا تشويه hit-testing أو الرسم الأصلي؛ تمييز تقريب بصري من محاكاة فيزيائية.

### P10 — Universal geometry & progressive drawing (P02,P05,P07,P08)
- Programmatic Chart Manipulation, Programmatic/Parametric Geometry, Point, Line, Polyline, Polygon, Curve, Range, Text, Compound Geometry, Anchor Management, Geometry Transformation, Geometry Validation, Object Editing.
- Progressive Line Drawing, Progressive Stroke/Stroke Reveal, Path Drawing Animation, Animated Path Drawing, Clip-Path Reveal, Mask Animation, Geometry Interpolation, Progressive Area Reveal, Progressive Fill, Animated Annotation, Text Reveal, Sequential Animation, Sequential Object Creation, Compound Object Animation, Animation Synchronization, Persistent Drawing Commit, Leading Edge Glow.
- عقد visual semantics لكل أداة: نقاط، مسار، أجزاء، مراحل، ترتيبها من هندستها الأصلية لا من سيناريو تداول. Clip reveal fallback موثق فقط عندما تكون دلالة الأداة مناسبة؛ لا اعتبار fallback مطابقًا لكل الأدوات.
- القبول: كل أداة أصلية تُختبر ON/OFF، نفس النتيجة الهندسية النهائية مع/بدون حركة، دعم التحرير بعد commit، مسارات منحنيات ومركبات ونصوص، cancellation أثناء كل مرحلة وrollback، تحقق المعرف والخصائص والملكية.

### P11 — Application interaction & UI fidelity (P03,P07,P10)
- Navigation, Selection, Drag & Move, Resize, Zoom & Pan, Properties Control, Object Lifecycle, Multi-Chart Control, Workspace Control, Undo & Redo, Input Arbitration, Gesture Engine, Application Control Engine.
- Floating bar, docked panel, folded icon, drag/fold/pin, model/effort/settings, live execution timeline, attachments, skills, permissions, conversation history, / and @ discovery, RTL/LTR mixed text and code, streaming.
- القبول: تشغيل جميع الأوضاع الأصلية، click/double-click/drag/wheel/pinch حيث يدعم المضيف، تعديل خصائص per-tool، منع تعارض المستخدم والوكيل، حفظ هوية الشارت، مقارنة UI/animations مع المصدر لا تصميم جديد.

### P12 — Memory, knowledge, skills & integrations (P02,P04)
- Working Memory, Conversation Memory, Persistent Memory, Knowledge Engine, Skills Engine, Attachment Engine, MCP Integration, Extension/Integration Engine, Execution History, Learning Engine (approved lessons, no model retraining), local/external retrieval مع provenance.
- موافقة المستخدم على التخزين، حذف واستعادة حسب السياسة، عدم حفظ أسرار، التعامل مع أحجام الملفات وحقن التعليمات داخل المحتوى، تمييز أدوات remote من local.
- القبول: حفظ/استرجاع/حذف، retrieval بمصادر، إضافة مهارة/أداة MCP حقيقية مسموحة، انقطاع الاتصال، لا اختلاق تكاملات ولا تنفيذ نص غير موثوق كتعليمات.

### P13 — Closed-loop orchestration (P04,P05,P10,P11,P12)
- Observe → Reason/Plan → Select Tool → Validate → Execute → Verify → Update State → Replan/Complete.
- Action Planning Engine, Agent Orchestration, Animation Sequencer, Action Scheduler, Execution Queue, Dependency Resolver, Event-Driven Architecture, Closed-Loop Control, Dynamic Planning, Runtime Adaptation, Reactive Execution, Reflection, Task progress, actual feedback.
- dependency graph optional; parallelize safe reads only; serialize conflicting writes; bounded iterations/time/resources; plan model-reported منفصل عن verified result؛ checkpoint/retry idempotent؛ فشل أداة يعود كحقيقة للنموذج.
- القبول: طلب غير معد مسبقًا يجمع أدوات متعددة؛ تغيير البيانات أثناء العمل؛ خطأ أداة ثم تعديل الخطة؛ كشف stale result؛ لا نهاية ناجحة دون verification.

### P14 — Safety, reliability & transactions (P02,P03,P13)
- Permission Engine, Security, Authentication, Execution Preview, Cancellation Engine, Timeout Engine, Transaction Engine, Rollback Engine, Checkpoint Engine, Verification Engine, Recovery Engine, Execution Verification.
- fail-closed، صلاحيات read/write/cursor منفصلة، revoke mid-flight، تأكيد العمليات الحساسة، تصديق المدخلات، object ownership، undo scoped، retry bounded، لا arbitrary code execution؛ safe state عند disconnect/crash.
- القبول: invalid geometry, unauthorized calls, revoke أثناء الرسم، stop/undo/new request mid-queue، فشل متعمد، rollback scoped، no fail-open، صفر side effects بعد رفض الطلب.

### P15 — Persistence, sync & recovery (P10,P12,P14)
- Persistence Engine, Serialization, Drawing Ownership, Chart State Synchronization, Cross-Device Synchronization (مشروط بbackend موثوق ومصرح), native objects, memory/chats/materials/skills/settings, schema version/migration, corruption detection/quarantine/salvage, concurrent tabs/workspaces.
- HTML IndexedDB/localStorage حسب العقد؛ WPF storage adapter؛ revision/conflict resolution؛ no silent loss. فصل in-memory harness عن التخزين الفعلي.
- القبول: reload, browser restart, multiple tabs/windows, duplicate chart IDs, storage quota/denied, corrupted state, migration, crash during commit؛ إثبات read-back مستقل. لا ادعاء مزامنة أجهزة من فيديو فقط.

### P16 — Extensibility & future tools (P02,P03,P10,P13)
- Universal Capability Registry, runtime discovery, versioning, plugin/skill adapters, new geometry, external tools, future hosts. لا hardcoded allowlist داخل العقل؛ السماح عبر سجل وصلاحيات موثقة وليس صلاحية مفتوحة.
- القبول: أداة جديدة لم تكن موجودة وقت بناء core، أداة مركبة جديدة، إزالة أداة أثناء التنفيذ، مضيف ثانٍ؛ النموذج الحقيقي يكتشف ويستخدم بناءً على metadata؛ نتائج موثقة.

### P17 — Performance, diagnostics & test infrastructure (من P00 بالتوازي، بوابة بعد P16)
- Performance Engine, Diagnostics Engine, Testing Engine, Resource Engine, Event Engine, execution telemetry, measured durations, frame pacing, heap/resource budget, Object Pooling, bounded particles.
- unit, integration, contract, regression, randomized/property-based, fault injection, security, soak, accessibility, visual regression؛ no mock acceptance. baseline budgets measured ثم تثبت حدود مناسبة؛ لا فرض رقم FPS غير مقاس. هدف تصميم 60 FPS على جهاز مرجعي موثق، ويقاس p50/p95/p99/max frame time وذاكرة واستجابة الإلغاء.
- القبول: كل الاختبارات الإلزامية تمر؛ قياسات قبل/بعد؛ لا regression في الوظائف غير المعدلة؛ no unbounded growth؛ تقرير failures كامل.

### P18 — Video parity & visual verification (P07,P08,P09,P10,P11,P17)
- استخراج reference frames وتوقيت الحركة: focus/seek/arrival, capsule head, rings/afterimage, line reveal, zone reveal, labels, compound position/path, completion fade. مقارنة مسارات وألوان وشدة الضوء وتوقيت ومسافة التأخر والسرعة؛ السلوك المرئي لا يثبت الخوارزمية الأصلية.
- تشغيل نفس العمليات من native SDK بأهداف غير ثابتة، وتغيير الشموع والهدف. المقارنة مع الفيديو ليست سيناريو في المنتج؛ فيديو الاختبار الخارجي يجوز تثبيت شروطه للقياس فقط.
- القبول: صور وفيديو جنبًا إلى جنب وفرق مقاس، توثيق أي mismatch؛ لا إعلان parity قبل اعتماد المرجع ومعايير القياس.

### P19 — Native Windows WPF host (P03,P16، بعد استقرار العقد)
- نقل الدلالات لا نسخ واجهة تخمينية: HTML/JS requestAnimationFrame → WPF CompositionTarget.Rendering؛ SVG/Canvas → DrawingVisual/Geometry؛ AnimationClock/EasingFunction أو محرك حركة مخصص؛ Clip/PathGeometry؛ Particles عبر DrawingVisual أو SkiaSharp حسب قياس الأداء؛ BlurEffect/ShaderEffect؛ Visual Tree؛ CancellationToken؛ C# Events/Channels؛ SQLite أو تخزين محلي عبر adapter.
- لا WebView كبديل عن native port، ولا نقل/استبدال محرك الشارت الأصلي خارج النطاق؛ اختبار chart adapter حقيقي. نفس عقود SDK، وإن احتاج التنفيذ C# port يثبت contract parity.
- القبول: نفس semantics للأدوات والحركة والصلاحيات والحفظ على المضيفين؛ مقارنة الشكل/الحركة؛ build وruntime واختبارات على Windows فعلي. هذه المرحلة غير مختبرة في تقارير HTML الحالية.

### P20 — Production acceptance & handover (كل المراحل)
- real provider end-to-end، طلبات غير مألوفة، بيانات غير مألوفة، إضافة أداة جديدة، multiple hosts، إلغاء/تراجع/تعافي، تخزين حقيقي، parity/performance، أمن، RTL، حفظ أصل الملف.
- تسليم source + build/runtime instructions + manifest + compatibility matrix + tests + evidence + known limitations + migration and rollback instructions.
- القبول: كل gate إلزامي PASS على بيئته الفعلية؛ أي BLOCKED/PARTIAL يبقى معلنًا؛ لا تسليم على أنه كامل قبل تحقق المعايير.

## 4 — نطاق الأدوات: غير حصري
كل الأدوات الأصلية تدخل عبر اكتشاف الكتالوج، بما فيها الخطوط، القنوات، أشكال هندسية، Text/Annotations، Fibonacci (retracement/extension/channel/fan/arcs/wedge)، Gann (box/square/fan/periods)، Pitchfork variants/Pitchfan، Regression، Elliott waves، Harmonic/Chart Patterns، Long/Short Position، Forecast، Measure/Date/Price ranges، Anchored VWAP، Volume Profile/Order Flow حيث توجد بيانات وأدوات فعلية، Bars Pattern/Ghost Feed، Arc/Ellipse/Circle/Rotated Rectangle/Polyline/Curve، Cyclic Lines/Time Cycles/Sine/Sector، Indicators، Chart Types، Layouts، App Controls، external tools، وكل أداة مستقبلية مسجلة. لا إضافة أداة غير موجودة بمجرد ورود اسمها هنا؛ يتم جردها وتحديد gap في P01. لا invent native geometry. كل الأشكال والخيارات والتفاعلات الأصلية تُحفظ.

## 5 — شكل عقد القدرة المقترح (ليس API موجودًا بالضرورة)
```ts
interface Capability {
  id: string; version: string; description: string;
  inputSchema: object; outputSchema: object;
  permissions: string[]; hosts: string[]; dependencies: string[];
  sideEffects: 'none' | 'read' | 'write';
  visual?: { targetKinds: string[]; geometryKinds: string[]; reveal: string[] };
  execute(ctx: ExecutionContext, input: unknown): Promise<ExecutionResult>;
  verify(ctx: ExecutionContext, result: ExecutionResult): Promise<VerificationResult>;
  rollback?(ctx: ExecutionContext, checkpoint: unknown): Promise<void>;
}
```
ExecutionContext: requestId, hostId, chartId, workspaceId, revision, cancellation signal, permissions, deadline, event sink. النتيجة تشمل actual values, native object IDs, evidence, status, error and retryability. لا fake success. المحرك الحركي يستقبل target semantic + intent، لا قوائم بكسلات من النموذج.

## 6 — بروتوكول العمل والإثبات
لكل مرحلة: baseline → مراجعة التنفيذ الفعلي → تحديد gap → تغييرات محدودة → syntax/build → unit → integration → failure cases → regression → visual/performance إن لزم → سجل النتائج → gate. لا اعتبار وجود اسم المحرك أو screenshot أو mock إثباتًا. مراحل مستقلة غير محجوبة يمكن استكمالها إذا تعذر مزود/Windows، لكن لا يتم تجاوز بوابة القبول النهائي. سجل الحالة: NOT_STARTED, IN_PROGRESS, PARTIAL, BLOCKED, PASS, FAIL. كل PASS يرتبط بملف/اختبار/بيئة/نسخة/وقت ونتيجة فعلية. لا أسرار في الأدلة.

## 7 — مراجع البحث السابق
- Anthropic, Building Effective Agents: https://www.anthropic.com/research/building-effective-agents
- OpenAI Agents guide: https://developers.openai.com/api/docs/guides/agents
- ReAct: https://arxiv.org/abs/2210.03629
- Craig Reynolds, Steering Behaviors: https://www.red3d.com/cwr/steer/
- GSAP MotionPath: https://gsap.com/docs/v3/Plugins/MotionPathPlugin/
- GSAP DrawSVG: https://gsap.com/docs/v3/Plugins/DrawSVGPlugin/
- PixiJS Filters: https://pixijs.io/filters/docs/
- TradingView Drawings API (مرجع نمط API لا استبدال المحرك): https://www.tradingview.com/charting-library-docs/latest/ui_elements/drawings/drawings-api/
- Microsoft WPF Animation: https://learn.microsoft.com/en-us/dotnet/desktop/wpf/graphics-multimedia/animation-overview
- MDN requestAnimationFrame: https://developer.mozilla.org/en-US/docs/Web/API/window/requestAnimationFrame
هذه مراجع الدراسة السابقة؛ لم تتم إعادة مراجعة صفحاتها أثناء إعداد الخريطة.

## Appendix A — سجل المحركات الفعلي المستخرج من نسخة العمل
عدد الصفوف: 72؛ الوصف والحالة هنا من المصدر نفسه، لا من اختبار تنفيذ جديد.

| ID | Name | Declared status | Scope as declared in code |
|---|---|---|---|
| reasoning | Reasoning Engine | ready | Provider-reported reasoning events with agent.reasoning read-back of the current run and persisted history; no private reasoning transcript. |
| scan | Scanning Engine | ready | Reads and scans authorized historical candles. |
| reading | Reading Engine | ready | Reads actual native chart candles. |
| cursor | Cursor Engine | ready | Independent cursor on exact native candle. |
| drawing | Drawing Engine | ready | Registered native drawings; mutations require the chart-agent drawing permission, while undo requires explicit approval. |
| writing | Writing Engine | ready | Native persistent text annotations. |
| material | Material Engine | ready | Native SVG material composition supports bounded gradients and optical effect layers on existing drawings. |
| animation | Animation Engine | ready | Cancellable progressive reveal of an actual visible native drawing. |
| memory | Memory Engine | ready | User-managed notes with lexical ranking, capacity counters and IndexedDB durability. |
| planning | Planning Engine | ready | Validated model-reported task plan; not execution proof. |
| tool | Tool Engine | ready | Existing SDK permission dispatcher. |
| verification | Verification Engine | ready | Native drawing existence and properties verification. |
| interactive | Interactive UI Engine | ready | Safe existing blocks: calculators, tables, checklists and supported response components. |
| recovery | Recovery Engine | ready | Explicit continuation plus corrupt-state salvage, quarantine metadata and storage-failure surfacing; no unsafe automatic replay. |
| orchestration | Orchestration Engine | ready | Single agent dispatch and bounded tool batches. |
| intent | Intent Engine | ready | Explicit request, selected mode, chart selection, attachments and skills, plus lexical tool-name candidates for the message; semantic interpretation stays with the model. |
| decision | Decision Engine | ready | Deterministic comparison of user/model-provided numerical options, not autonomous trade advice. |
| context | Context Engine | ready | Native chart context and bounded conversation window. |
| learning | Learning Engine | ready | Approved, deduplicated lessons linked to a recorded failure; no model retraining. |
| task | Task Engine | ready | Reads actual execution outcomes separately from declared plan. |
| research | Research Engine | ready | Two-period OHLC comparison with explicit deltas and volatility ratio; no external connector. |
| perception | Perception Engine | ready | Native chart state and viewport. |
| motor | Motor Engine | ready | Native cursor/viewport interactions. |
| geometry | Geometry Engine | ready | Native geometry and FVG compound drawing. |
| creative | Creative Engine | ready | Native compound geometry and text through approved drawing tools; no unconstrained generation. |
| focus | Focus Engine | ready | Uses independent cursor and actual candle coordinates. |
| vision | Vision Engine | ready | Raster image attachments forwarded to the selected vision-capable provider with recorded vision engine events; video and semantic inference require live provider verification. |
| interaction | Interaction Engine | ready | Permission-scoped native chart controls. |
| market | Market Analysis Engine | ready | Deterministic OHLC statistics and swing structure on historical data. |
| liquidity | Liquidity Engine | ready | Clustered equal-level swing proxies with touch counts; cannot see real resting orders. |
| pattern | Pattern Engine | ready | Three-candle FVG and candle patterns on actual data. |
| calculation | Calculation Engine | ready | Validated bounded arithmetic. |
| risk | Risk Engine | ready | Hypothetical position sizing with explicit value-per-price-unit assumptions. |
| backtest | Backtesting Engine | ready | One bounded SMA strategy, next-bar execution, explicit costs. |
| monitor | Monitoring Engine | ready | One-shot condition evaluation with hit share, streaks and crossings; no live feed or background watch. |
| simulation | Simulation Engine | ready | Hypothetical payoff scenarios; no order execution. |
| integration | Integration Engine | ready | Registered tools with permission class and declared arguments, selected text skills, engine route counts and the single in-page transport; no plugin or remote transport is opened. |
| security | Security Engine | ready | Actual runtime authorization and operation preview. |
| auth | Authentication Engine | ready | Official Sign in with ChatGPT PKCE flow through the local bridge plus API-key adapters, with agent.checkConnection read-back; live account entitlement requires user credentials. |
| persistence | Persistence Engine | ready | Commit plus read-back verification of the IndexedDB stores and native drawing state. |
| performance | Performance Engine | ready | Measured request/tool durations and browser timing samples. |
| diagnostics | Diagnostics Engine | ready | Returns recorded tool failures and current execution outcomes. |
| events | Event Engine | ready | Actual SDK event history and timeline dispatch. |
| routing | Model Routing Engine | ready | Selected provider route with agent.routing per-request endpoint, model and round trace read-back; no automatic provider switching. |
| checkpoint | Checkpoint Engine | ready | Native single-chart mutation snapshots when supported. |
| preview | Execution Preview Engine | ready | Actual mutation confirmation; no execution before approval. |
| hit-testing | Hit Testing Engine | ready | Hit testing rendered native candle body or wick for candle chart types. |
| spatial | Spatial Awareness Engine | ready | Native candle geometry mapped through the live viewport transform. |
| gesture | Gesture Engine | ready | Native pointer listeners recognize click, candle double-click, drag, wheel, long-press and two-pointer pinch with event history tallies; no general gesture system. |
| attention | Attention Engine | ready | Five weighted local candle signals scored over the returned window; no prediction. |
| recognition | Object Recognition Engine | ready | Native chart object metadata from the local scene graph; no pixel image recognition. |
| application-control | Application Control Engine | ready | Native Symbol settings double-click plus allowlisted app.control actions for panels, dialogs, layouts, focus and connection state; no generic application mutation. |
| reflection | Reflection Engine | ready | Counts the tool outcomes recorded in this request, including repeated failures; no semantic verification. |
| dependency | Dependency Engine | ready | Validated ordering, parallel levels, critical path and dependents; not a scheduler. |
| confidence | Confidence Engine | ready | Local candle coverage ratio and gap accounting; not calibrated prediction confidence. |
| knowledge | Knowledge Engine | ready | User-approved local documents and local text files; chunked BM25 ranking, digest dedupe, no remote source. |
| temporal | Temporal Engine | ready | Timestamp order, interval spacing, gap scaling and duplicate stamps over local candles. |
| conversation | Conversation Engine | ready | Counters for the context actually sent plus local store totals; no user inference. |
| market-structure | Market Structure Engine | ready | Confirmed 3-bar swings with close-based BOS/CHoCH counts and swing pattern. |
| multi-timeframe | Multi-Timeframe Engine | ready | Complete higher timeframe buckets built from native bars; incomplete buckets are counted and excluded. |
| volatility | Volatility Engine | ready | Historical ATR, log-return deviation, return percentiles and worst close drawdown. |
| volume | Volume Engine | ready | Quoted-size sum, median, extremes and up-bar share; not executed trade volume. |
| trading-session | Trading Session Engine | ready | Per-zone clock windows with measured overlap and unclassified coverage; not an exchange holiday calendar. |
| economic-events | Economic Events Engine | ready | User-recorded local registry with per-event source and candle alignment; no external calendar feed. |
| strategy | Strategy Engine | ready | SMA crossover ledger with win rate, expectancy, exposure and equity curve. |
| market-data | Market Data Engine | ready | OHLC containment, timestamp order, spacing, duplicates, flat bars and three-sigma outliers on local candles. |
| extension | Extension Engine | ready | Registered tools, permission classes, skills and engines; no executable plugins. |
| host-adapter | Host Adapter Engine | ready | Chart identity, capability list, data kind, granted permission flags and tool counts read from the adapter attached to this session; a second host is never connected here. |
| component | Component Engine | ready | Existing safe component renderer for whitelisted blocks. |
| testing | Testing Engine | ready | Seven named suites (chart, analysis, knowledge, events, agent, sdk, storage) execute read-only cases against the live runtime and report per-case pass, duration and failure reason; provider inference and chart mutations are outside its boundary. |
| transaction | Transaction Engine | ready | Key-level diff of locally captured layout checkpoints; no restore or replay. |
| resource | Resource Engine | ready | Recorded per-tool timings, state counts and browser heap estimate for this request. |

## Appendix B — توجيه الأدوات إلى المحركات في المصدر
عدد مفاتيح التوجيه: 83 (هذا ليس بالضرورة عدد الأدوات المتاحة في جلسة حية).

| Tool route | Engine ID |
|---|---|
| `chart.settingsUpdate` | application-control |
| `chart.hitTest` | hit-testing |
| `chart.spatial` | spatial |
| `chart.objects` | recognition |
| `chart.gestures` | gesture |
| `chart.settingsState` | application-control |
| `app.control` | application-control |
| `agent.routing` | routing |
| `agent.reasoning` | reasoning |
| `analysis.attention` | attention |
| `analysis.temporal` | temporal |
| `analysis.volatility` | volatility |
| `analysis.volume` | volume |
| `analysis.structure` | market-structure |
| `analysis.multiTimeframe` | multi-timeframe |
| `analysis.session` | trading-session |
| `analysis.dataQuality` | market-data |
| `analysis.strategy` | strategy |
| `analysis.coverage` | confidence |
| `agent.testing` | testing |
| `agent.reflect` | reflection |
| `agent.dependencies` | dependency |
| `agent.conversation` | conversation |
| `agent.extensions` | extension |
| `agent.adapter` | host-adapter |
| `agent.component` | component |
| `agent.transactions` | transaction |
| `agent.resources` | resource |
| `chart.state` | perception |
| `chart.bars` | reading |
| `chart.inspect` | reading |
| `chart.events` | events |
| `chart.scan` | scan |
| `chart.focus` | focus |
| `chart.timeframe` | interaction |
| `chart.type` | interaction |
| `chart.quoteSide` | interaction |
| `chart.indicators` | interaction |
| `chart.zoom` | motor |
| `chart.pan` | motor |
| `chart.reset` | motor |
| `drawing.catalog` | integration |
| `drawing.create` | drawing |
| `drawing.undo` | drawing |
| `drawing.anchorEdit` | drawing |
| `drawing.style` | drawing |
| `drawing.material` | material |
| `drawing.remove` | drawing |
| `drawing.write` | writing |
| `drawing.fvg` | geometry |
| `drawing.compose` | creative |
| `drawing.animate` | animation |
| `drawing.verify` | verification |
| `drawing.plan` | planning |
| `drawing.sequence` | animation |
| `cursor.sweep` | scan |
| `cursor.inspect` | cursor |
| `cursor.clear` | cursor |
| `analysis.market` | market |
| `analysis.liquidity` | liquidity |
| `analysis.patterns` | pattern |
| `analysis.research` | research |
| `analysis.backtest` | backtest |
| `analysis.monitor` | monitor |
| `analysis.risk` | risk |
| `analysis.simulate` | simulation |
| `analysis.calculate` | calculation |
| `analysis.compare` | decision |
| `agent.knowledge` | knowledge |
| `analysis.economicEvents` | economic-events |
| `agent.memorySearch` | memory |
| `agent.storageCheck` | persistence |
| `agent.plan` | planning |
| `agent.ui` | interactive |
| `agent.memory` | memory |
| `agent.discover` | integration |
| `agent.engines` | integration |
| `agent.intent` | intent |
| `agent.task` | task |
| `agent.diagnostics` | diagnostics |
| `agent.performance` | performance |
| `agent.learn` | learning |
| `agent.checkConnection` | auth |
