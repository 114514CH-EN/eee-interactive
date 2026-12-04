/* MSSE cards. [kind, question, answer] */
window.CARDS=window.CARDS||[];
(function(){const r=String.raw,N='https://app.notion.com/p/';
const D=(l,t,id,arr)=>arr.forEach((x,i)=>window.CARDS.push({id:l+'-'+(i+1),c:'SE',l,t,u:N+id,k:x[0],q:x[1],a:x[2]}));

D('SE1','模块概述与 Python 入门','3ea202737d7a8149bc8bfd8c41cfa6e8',[
['q',r`SDLC 的 10 个阶段？哪一个产出 Functional Requirements Document？`,r`Initiation → Concept Development → Planning → **Requirements Analysis（产出 FRD）** → Design → Development → Integration & Test → Implementation → O&M → Disposition`],
['q',r`V 模型左右四对是怎么对应的？`,r`- Operational Concepts ↔ Acceptance Testing
- Requirements ↔ System Testing
- Architecture ↔ Integration Testing
- Design ↔ Unit Testing
V 的底点是 Coding。`],
['q',r`Verification 和 Validation 的区别？举个例子。`,r`Verification：building the product **right**（符合规格）。Validation：building the **right** product（满足用户需求）。水壶 3 分钟烧开 = 验证通过；用户其实要 70 °C 泡茶 = 确认失败。`],
['q',r`Top-Down 和 Bottom-Up 的区别？`,r`Top-Down（decomposition）：从整体需求逐层拆成功能对象。Bottom-Up：把底层部件拼起来，涌现出更高层的系统。`],
['q',r`本模块考核由哪几部分组成？`,r`Lab Notebooks 30% · Weekly Quizzes 10% · Python Class Test 30% · SysML Report 30%`],
['q',r`编译型和解释型的区别？Python 为什么叫 glueing language？`,r`编译型先整体翻译（.java → .class）再运行；解释型直接执行源码。Python 容易和 C、各种系统对接，把不同语言写的组件粘成一个系统。`],
]);

D('SE2','Python 编程基础','3ea202737d7a8198b4e4d36a2616a394',[
['q',r`‹Print("Hi")› 和 ‹print("Hi"› 分别报什么错？`,r`前者 **NameError**（运行时找不到名字，区分大小写）；后者 **SyntaxError**（括号不配对，一行都不运行）。`],
['q',r`动态类型和强类型分别指什么？‹"a" + 1› 会怎样？`,r`动态：不用声明，运行时自动确定类型。强：不在不兼容类型之间隐式转换。‹"a" + 1› → TypeError，要 ‹"a" + str(1)›。`],
['q',r`Python 3 中 ‹7 // 2›、‹7 / 2›、‹'Python'[-1]›、‹'Python'[1:4]›？`,r`‹3›、‹3.5›、‹'n'›、‹'yth'›（切片左闭右开）`],
['q',r`‹2bob›、‹_2_bob_›、‹class›、‹Bob›、‹my-var› 哪些是合法变量名？`,r`合法：‹_2_bob_›、‹Bob›。不合法：‹2bob›（数字开头）、‹class›（保留字）、‹my-var›（被当成减法）。`],
['q',r`‹word[0] = "J"› 会怎样？怎样得到 "Jello"？`,r`TypeError：字符串不可变。新建一个：‹"J" + word[1:]› 或 ‹word.replace("H", "J")›。`],
['err',r`课件里哪些例子是按 Python 2 写的？`,r`- ‹5 / 2› 写成 2（Python 3 是 2.5，整除用 ‹//›）
- ‹'Hello'[1:2]› 写成 ‹'el'›（实际 ‹'e'›）
- ‹print x›、‹raw_input()›（Python 3：‹print(x)›、‹input()›）`],
]);

D('SE3','控制流与函数','3ea202737d7a81209a63caf40ccc3b70',[
['q',r`‹range(1, 10, 3)› 产生哪些数？Python 3 里 ‹range(10)› 返回什么？`,r`1, 4, 7（不含 10）。返回 range 对象，要看内容用 ‹list(range(10))›。`],
['q',r`循环后面的 else 什么时候执行？`,r`循环**正常结束、没有被 break 打断**时执行（no-break）。素数例子：找到因数就 break，找不到才打印 prime。else 和 for 对齐。`],
['q',r`parrot 的四个错误调用各错在哪？‹parrot()›、‹parrot(voltage=5.0, 'dead')›、‹parrot(110, voltage=220)›、‹parrot(actor='John')›`,r`- 缺必填参数 voltage
- 关键字参数后跟位置参数（SyntaxError）
- voltage 给了两次
- 没有叫 actor 的参数`],
['q',r`‹x = 10›；‹def g(): x = 5›；‹g()›；‹print(x)› 输出多少？怎样让 g 改外面的 x？`,r`10（函数里的 x 是新的局部变量）。在函数里先写 ‹global x›；更好的是 ‹return› 新值。`],
['q',r`‹f = make_incrementor(5)› 之后 ‹f(10)› 是多少？为什么？`,r`15。返回的 ‹lambda x: x + n› 记住了外层的 n = 5（闭包）。`],
['err',r`为什么不要写 ‹def f(x, L=[])›？`,r`默认值只在定义时算一次，同一个列表在多次调用间共享、越积越多。写 ‹L=None›，在函数里 ‹if L is None: L = []›。`],
['err',r`课件 Week 3 部分的 Python 2 写法有哪些？`,r`‹raw_input›、‹n/x›（应 ‹n // x›）、‹print(b),›（应 ‹end=' '›）、‹raise IOError, '...'›、弯引号 ’。`],
]);

D('SE4','序列、模块与异常','3ea202737d7a8120a8f0d3e1344dce5e',[
['q',r`list、tuple、str 哪些可以修改？‹('foo')› 和 ‹('foo',)› 是什么类型？`,r`只有 list 可改。‹('foo')› 是 str，‹('foo',)› 是 tuple——决定元组的是逗号。`],
['q',r`‹append› 和 ‹extend› 的区别？‹b = a.sort()› 得到什么？`,r`append 加一个元素（加列表会嵌套），extend 拆开加。‹sort()› 原地排序返回 None，要新列表用 ‹sorted(a)›。`],
['q',r`栈和队列分别怎么用列表实现？`,r`栈 LIFO：‹append› + ‹pop()›。队列 FIFO：‹append› + ‹pop(0)›（长列表建议 ‹collections.deque›）。课件把两者写反了。`],
['q',r`‹[x*y for x in [1, 2] for y in [10, 20]]› 的结果？`,r`[10, 20, 20, 40]——左边的 for 是外层。`],
['q',r`为什么列表不能当字典的键？`,r`字典靠键的哈希值定位；列表可变，改了哈希就对不上 → ‹TypeError: unhashable type: 'list'›。元组可以（元素也不可变时）。`],
['q',r`‹(1, 2) < (1, 2, -1)› 和 ‹'Pascal' < 'Python'›？规则是什么？`,r`都是 True。逐个比较，第一个不同的元素决定；全部相同时短的（前缀）更小；字符按编码比。`],
['q',r`‹import fibo› 和 ‹from fibo import fib› 的区别？`,r`前者要写 ‹fibo.fib()›，不会冲突；后者直接 ‹fib()›，但会覆盖当前同名的东西，且只导入了 fib。`],
['q',r`try / except 的执行流程？`,r`先执行 try → 没异常跳过 except → 有异常则 try 剩下的不执行，跳到匹配的 except → 没匹配就交给外层，最终未处理则程序终止。只捕获预料到的异常类型。`],
]);
D('SE5','面向对象与常见误区','3ea202737d7a81f2a6ceccc0045ede91',[
['q',r`类 class 和实例 instance 是什么关系？讲义用了什么比喻？`,r`类是模板（cookie cutter 饼干模具），实例是按模板造出来的对象（饼干）。每个实例有自己的数据；方法只在类里放一份，大家共用。`],
['q',r`‹__init__› 是做什么的？什么时候被调用？`,r`构造（初始化）方法。写 ‹student("Bob", 21)› 时 Python 先造一个空对象，再自动调用 ‹__init__(新对象, "Bob", 21)› 给它加属性。Python 没有 new 关键字。`],
['q',r`‹self› 是什么？为什么定义时要写、调用时不写？`,r`每个方法的第一个参数，指向调用这个方法的实例（类似 Java/C++ 的 this）。‹f.get_age()› 等价于 ‹student.get_age(f)›，Python 自动把 f 传给 self。`],
['q',r`方法定义漏了 self（‹def get_age():›）会怎样？`,r`调用 ‹s.get_age()› 时 Python 仍然传入 s，多出一个参数 → ‹TypeError: get_age() takes 0 positional arguments but 1 was given›（讲义第 30 页就漏了）。`],
['q',r`‹x = MyClass› 和 ‹x = MyClass()› 有什么区别？`,r`没括号：x 只是类本身的另一个名字；有括号：创建一个新实例。同理 ‹foo› 只是函数对象，‹foo()› 才是调用。`],
['q',r`类属性和实例属性有什么区别？‹x.i = 5› 之后 ‹MyClass.i› 是多少？`,r`类属性写在类体里，所有实例共享；实例属性用 ‹self.x = …› 或 ‹x.attr = …› 加在某个对象上。‹x.i = 5› 只给 x 自己加了 i，‹MyClass.i› 仍是 123。`],
['q',r`Python 查找名字的顺序？赋值写到哪一层？`,r`L → E → G → B：局部、外层函数、模块全局、内置。赋值默认只写最内层；改全局要 ‹global›，改外层函数的要 ‹nonlocal›。`],
['q',r`怎样定义子类？子类的 ‹__init__› 里通常先做什么？`,r`‹class Cs_student(student):›——父类写在括号里（没有 extends）。先调用父类初始化：‹super().__init__(n, a)›（或 ‹student.__init__(self, n, a)›），再加自己的属性。子类可重写（override）父类方法。`],
['q',r`Python 要不要手动释放对象？讲义说「没有析构函数」对吗？`,r`不用，引用全部消失后自动垃圾回收。但有 ‹__del__›（对象被回收前调用），只是时机不保证、很少用，所以讲义的说法不准确。`],
['q',r`讲义说的四种编程风格是什么？`,r`函数式（等式驱动，如 ‹functools.reduce›）、命令式（改变状态的语句）、面向对象（数据和方法打包在对象里）、过程式（步骤放进函数）。注意例子里 ‹sum = …› 会遮住内置函数 sum。`],
['q',r`下面哪些是语法错误（一行都不运行）？‹n-gon = 5› ‹123 = n› ‹if x = 0:› ‹setPenColor(blue)›`,r`前三个是 SyntaxError，编译时就报；‹setPenColor(blue)› 语法没问题，运行到那一行才 ‹NameError: name 'blue' is not defined›。`],
['q',r`‹x = 3; x =+ 2› 之后 x 是多少？‹a and b > 0› 的意思？`,r`x = 2（‹=+ 2› 是赋值为正 2，不报错）。‹a and b > 0› 是 ‹a and (b > 0)›，a 只要非零就算真；要写 ‹a > 0 and b > 0›。`],
['q',r`‹if x < 3 == True:› 在 x = 1 时为什么是 False？`,r`这是链式比较：‹(x < 3) and (3 == True)›，后半是 False。条件本身已是布尔值，不要再和 True 比。`],
['err',r`本讲最容易犯的错？`,r`- 方法漏写 self；方法里访问属性漏写 ‹self.›
- ‹MyClass› 和 ‹MyClass()› 混用
- 参数名、变量名遮住同名函数（‹left(90)› → 'str' object is not callable）
- ‹=+› / ‹=*› 写反，‹//› 当 ‹%› 用
- 拼错的名字只有运行到那一行才报错`],
['fix',r`讲义第 30 页的子类代码有哪些问题？`,r`- ‹Class› 首字母大写 → SyntaxError（第 14、29 页同）
- 父类定义成 ‹Student›，子类却写 ‹(student)›、‹student.__init__›
- ‹def get_age():› 漏了 self；用 print 而不是 return
- 弯引号 “ ” → invalid character`],
]);
D('SE6','Python 常见误区（纠错）','3ea202737d7a81f4bce0d36a0cd8a14d',[
['q',r`为什么文件最后一行有语法错误，第一行的 print 也不会执行？`,r`Python 运行一个文件前先分词、编译整个文件。语法错误（SyntaxError、IndentationError、TabError）在编译时就被发现，编译失败就不会生成可执行的字节码，所以一行都不运行。`],
['q',r`拼错的函数名 ‹pint(x)› 为什么有时报错、有时不报错？`,r`名字要到运行到那一行时才去查找。那一行在一个不成立的 if 里就永远不执行，也就永远不会 NameError，错误一直藏着；条件成立时才报 ‹NameError: name 'pint' is not defined›。`],
['q',r`看到一段 Traceback，先看哪里？`,r`先看最后一行（错误类型 + 说明），再看它上面最里面一层的文件名和行号，那是真正出错的地方。Traceback 从外到内排列，最后调用的在最下面。语法错误的 ^ 位置可能在真正错误的后面，比如括号没关。`],
['q',r`变量名必须遵守哪些规则？‹n-gon›、‹n!›、‹paint scene›、‹pass› 为什么都不行？`,r`只能用字母、数字、下划线，不能以数字开头，区分大小写，不能是关键字（Python 3.13 有 35 个，如 pass、class、for）。- 和 ! 是运算符，空格把它拆成两个名字，pass 是关键字。`],
['q',r`‹123 = n› 和 ‹(sqrt(p**2 - 4*q) - p) / 2 = x› 错在哪？`,r`= 是「把右边的值绑定到左边的名字」，左边必须是名字（或下标、属性），不能是数字或表达式。计算器习惯写成「算式 → x」，Python 要写 ‹x = (sqrt(p**2 - 4*q) - p) / 2›。`],
['q',r`为什么 ‹y = (x *= 2)› 不行？想在表达式里赋值怎么办？`,r`‹x *= 2› 是语句，没有值，不能放进表达式。分两行写 ‹x *= 2›、‹y = x›。补充：Python 3.8 起可以用海象运算符 ‹y = (x := x * 2)›。`],
['q',r`‹def foo(2*x, y/2):› 错在哪？`,r`形参（parameter）只能是名字，是函数里用来接值的「空位」；要传 2*x 应该在调用时写实参（argument）：定义 ‹def foo(a, b):›，调用 ‹foo(2*x, y/2)›。`],
['q',r`‹deffoo():› 和 ‹if x = = 0:› 在 Python 眼里是什么？`,r`空格决定怎么分词。‹deffoo› 是一个名字，Python 以为你在调用函数 deffoo()，读到冒号才报 invalid syntax；‹= =› 是两个单独的赋值号，不是比较运算符 ==。`],
['q',r`‹if a and b > 0:› 在 a = −5、b = 3 时为什么成立？`,r`比较运算比 and 优先，所以是 ‹a and (b > 0)›。−5 非零，当作 True，整个条件成立。要写 ‹a > 0 and b > 0›。另外 and 返回的是操作数本身：‹2 and 3› 是 3，‹0 and 3› 是 0。`],
['q',r`判断奇偶为什么不能用 ‹x // 2 == 0›？`,r`// 是整除（商）：只有 x = 0、1 时商为 0，所以 1 被判成偶数、2 被判成奇数。奇偶看余数：‹x % 2 == 0›。% 是取余，不是百分号。`],
['err',r`哪些误区不报错但结果错？`,r`- ‹x =+ 2›：等于 x = +2
- ‹a and b > 0›：a 没和 0 比
- ‹x // 2 == 0›：该用 %
- ‹-3 <= x < -12›：永远 False
- ‹x < 3 == True›：链式比较，永远 False
- ‹foo› 忘了括号：什么都不做
- ‹X = 2 * x›：大小写不同，x 不变`],
['q',r`‹x < 3 == True› 为什么在 x = 1 时是 False？`,r`链式比较：‹a < b == c› 等于 ‹a < b and b == c›，即 ‹(x < 3) and (3 == True)›，后半句 False。条件本身已经是布尔值，直接写 ‹if x < 3:›。`],
['q',r`什么是 shadowing？讲义 ‹def move(left): … left(90)› 为什么 TypeError？`,r`同一个名字在内层被重新绑定，遮住了外层的同名对象。找名字按 Local → Enclosing → Global → Built-in，参数 left = "Yes" 在 Local 里先被找到，‹"Yes"(90)› → ‹'str' object is not callable›。参数改名 turn_left；也别用 sum、list 当变量名。`],
['err',r`break、return 后面的代码会执行吗？`,r`不会。break 跳出最近的循环，return 离开函数，它们后面同一块里的语句永远执行不到。break 只能写在循环里，写在函数体里是 ‹SyntaxError: 'break' outside loop›。`],
['fix',r`讲义第 44 页说「Python 是解释型，括号没关时程序会继续运行」，对吗？`,r`运行 .py 文件时不对：Python 先编译整个文件，括号没关直接 ‹SyntaxError: '(' was never closed›，一行都不跑。只有在交互式 Shell 里，它显示 ... 等你继续输入，看起来像「还在继续」。`],
]);
D('SE7','SysML 概览','3ea202737d7a816b82d6d467df8104fa',[
['q',r`SysML 和 UML 是什么关系？为什么系统工程用 SysML？`,r`SysML 基于 UML 2：复用其中一部分（UML4SysML），再加自己的扩展。建模单位从「类 class」换成「块 block」，一个 block 可以是软件、硬件、数据、流程、人员或设施，适合软硬件混合的团队。图从 UML 2 的 13 种减到 9 种。`],
['q',r`SysML 的 9 种图怎么分？本课 SysML-Lite 用哪 6 种？`,r`- 行为图：活动 act、序列 sd、状态机 stm、用例 uc
- 需求图 req
- 结构图：块定义 bdd、内部块 ibd、包 pkg，以及参数图 par
- SysML-Lite：包图、需求图、活动图、块定义图、内部块图、参数图`],
['q',r`7a 第 8 页的 ABS 防抱死例子：同一个系统的四个视角各用什么图？`,r`- **结构**：块定义图（Anti-Lock Controller 由 Traction Detector 和 Brake Modulator 组成）+ 内部块图（两者之间的连接）
- **行为**：序列图（激活顺序）、状态机（Gripping ⇄ Slipping）、活动图（检测打滑 → 调节刹车力）
- **需求**：需求图，Anti-Lock Performance «deriveReqt» 自 Stopping Distance
- **参数**：参数图，$f=t_f b_f(1-t_l)$、$f=ma$、$a=\mathrm{d}v/\mathrm{d}t$、$v=\mathrm{d}x/\mathrm{d}t$`],
['q',r`块定义图（bdd）和内部块图（ibd）有什么区别？`,r`- **bdd = definition**：定义有哪些类型的块、它们的层次（实心菱形 = 组成，空心三角 = 继承）
- **ibd = use**：画一个块内部，它的部件实例之间怎么连接、传递什么
- ABS 例子：bdd 说 Anti-Lock Controller 由 d1、m1 组成；ibd 画出 d1 和 m1 之间的连接 c2`],
['q',r`参数图有什么用？用 ABS 的 Stopping Distance（60 mph 在 150 ft 内停下）算一下需要的减速度`,r`参数图把需求里的数字和物理方程连起来，用来做工程分析。
匀减速：$a=\dfrac{v^2}{2d}$，$v=60$ mph $=26.82$ m/s，$d=150$ ft $=45.72$ m
- $a=26.82^2/(2\times45.72)=$ **7.87 m/s²**（约 0.80 g），刹车时间 3.41 s
- 1500 kg 的车需要平均刹车力 $f=ma\approx$ **11.8 kN**`],
['fix',r`7a（SysML Overview）讲义有哪些要注意的地方？`,r`- 第 4 页说 UML 在 2000 年成为 ISO 标准：查到的是 **ISO/IEC 19501:2005**
- 第 6 页说 SysML-Lite 是「four diagrams」，第 7 页却列了 6 种：理解成四个视角（结构、行为、需求、参数）共 6 种图
- 第 6 页说 UML 2 有 13 种图：从 UML 2.2 起是 14 种
- PDF 属性标题写的是「SysML: Requirements」，内容其实是 SysML Overview`]
]);

D('SE8','需求工程与 SysML 需求图','3ea202737d7a811ea1c5fc782a9dbb4c',[
['q',r`什么是需求工程？系统需求是什么？`,r`需求工程：确定客户要系统提供哪些服务、系统在什么约束下运行和开发的过程。系统需求：这个过程中产出的、对系统服务和约束的描述。`],
['q',r`需求为什么要写「what 不写 how」？举讲义的例子。`,r`需求说要什么，怎么做留给设计。What：「中心办公室和每个售票亭之间要有安全的通信链路」。How：「用 Cisco 路由器的 802.11n MIMO 无线局域网」。过早写 how 会锁死设计选择；但客户或法规强制的技术是约束，可以写。`],
['q',r`功能需求、非功能需求、领域需求分别是什么？`,r`- 功能：系统提供什么服务、对输入怎么反应、特定情况下怎么表现
- 非功能：对服务的约束，比如时间、开发过程、标准
- 领域：来自应用领域本身的特点（医疗、汽车、法规等）`],
['q',r`讲义里需求分解的四类 directives 是什么？`,r`客户（使命、法律、标准、资金、专利）、功能（功能与性能需求、运行和维护概念）、质量（可靠、可用、灵活、可扩展、鲁棒、适应）、技术（约束、环境、架构和软件设计规定）。客户影响功能和质量，功能和质量再影响技术。`],
['q',r`非功能需求怎么写成可测量的？各举一个指标。`,r`- 速度：每秒处理事务数、响应时间
- 大小：MB
- 易用：培训时间
- 可靠：平均无故障时间 MTTF、可用率
- 鲁棒：故障后重启时间
- 可移植：依赖目标平台的语句比例`],
['q',r`需求工程的四个通用活动？为什么叫迭代过程？`,r`获取 elicitation、分析 analysis、确认 validation、管理 management。实际中交错进行：螺旋模型里每一圈都经过获取 → 规格说明 → 确认，从业务需求到用户需求再到系统需求越转越细。`],
['q',r`需求充分性的五条检查标准？`,r`- 完整：内部没有待定内容，外部没有遗漏信息
- 一致：需求之间不冲突
- 可追溯、可测试：每条都有具体的测试
- 无歧义：客观中立
- 原子：不用连词把几条需求塞进一句`],
['q',r`场景 scenario 应该包含哪五部分？`,r`起始状态、正常事件流程、可能出错的地方、同时进行的其他活动、结束时的状态。场景是结构化的用户故事。`],
['q',r`SysML 需求块必须包含什么？需求之间的箭头怎么画？`,r`‹«requirement»› 加名字，必须有 id 和 text。关系用虚线箭头，从依赖的下层元素（client）指向被依赖的上层元素（supplier）；containment 用 ⊕，画在父需求那头。`],
['q',r`deriveReqt 和 refine 有什么区别？`,r`deriveReqt：需求到需求，由分析源需求得出，一定加了新约束（Engine Power 从 Max Acceleration 推出）。refine：澄清意思、补充上下文，不一定加约束，可以连到用例、状态机等其他元素（Detection Scenario refine All Weather Operation）。`],
['q',r`satisfy 和 verify 有什么区别？`,r`satisfy：设计元素（block）断言自己满足某条需求，不证明。verify：测试用例、检查、演示或分析说明怎么验证；测试通过才证明 satisfy 成立。箭头都从设计 / 测试指向需求。`],
['err',r`containment、copy、trace 各在什么时候用？`,r`- containment：把复杂需求拆成几条简单的，意思不增不减
- copy：跨项目复用一条需求，副本只读，箭头从副本指向原件
- trace：通用弱关联，上面几种都不合适时用`],
['fix',r`7b 讲义里 SysML 关系名字有哪些笔误？`,r`- 第 30 页写 ‹«derive»›、第 33 页写 ‹«deriveReq»›：正确名字是 ‹«deriveReqt»›
- 第 37 页 Kettle 练习：两个 Step 2（第三个应为 Step 3），‹SySML› 拼错；「Define、Composite」关系在 SysML 里对应 deriveReqt 和 containment`]
]);
D('SE9','结构建模：BDD 与 IBD','3ea202737d7a8117ac8ed444f2130a2c',[
['q',r`自顶向下分解（top-down）和自底向上（bottom-up）各是什么？各有什么优缺点？`,r`- 自顶向下：先看整个系统，再一层层拆成子系统（divide and rule）。优点：理解全局、可以分给不同的人、并行设计实现、方便维护。缺点：拆出来的子系统可能拼不回原来设想的系统；理解不清的系统很难拆
- 自底向上：先把底层部件定得很细，再拼成高层系统，系统「长出来」。优点：适合一开始理解不清的系统，能复用现成部件。缺点：bloat，底层部件不一定为整体需求优化
- 讲义：最好两种结合用`],
['q',r`讲义说哪四类问题不适合分解？`,r`理解不清的系统、非常复杂的问题、不可能的问题（如传送）、「原子」问题（如 1 + 1，没法再拆）。`],
['q',r`分解有哪两种类型？好的分解看什么指标？`,r`- 部件 / 物理分解：按硬件拆
- 逻辑 / 功能分解：按软件模块、功能、状态、信号拆
- 好的分解要让部件之间的依赖最少：耦合（coupling，部件之间连得多紧）低，内聚（cohesion，部件内部的东西多属于一起）高`],
['err',r`把所有功能放进一个模块，耦合是 0，为什么不算好分解？`,r`耦合低了，但内聚很低：一个「上帝模块」里什么都有，没法分给不同的人并行开发，改一处可能牵动全部，自顶向下的优点全没了。两个指标要一起看：低耦合 + 高内聚。`],
['q',r`结构模型和行为（动态）模型的区别是什么？`,r`结构模型是静态的：系统由哪些部件组成、部件之间什么关系、信号和数据从哪流到哪。它不描述「什么时候、按什么顺序」发生，那是活动图、序列图、状态机图这些行为模型的事。BDD、IBD 可以把行为分配给某个块，但不建模行为本身。`],
['q',r`UML 的 class 和 SysML 的 block 各包含哪三样东西？`,r`- 属性（properties / attributes）：内部状态，例如 Wheel 的 pressure : psi
- 操作（operations / methods）：和别的对象交互时可能的行为
- 端口（ports）：交互点，块从这里收发数据、能量、物质`],
['q',r`怎么从一段文字描述里找出块（block）？`,r`做语法分析：把名词和名词短语划出来，它们是候选块。实现系统需要的块进设计，只用来描述系统的进需求。块不能用动词（动作）命名。常见类型：外部实体、事物、事件、角色、组织单位、地点、结构（传感器、车辆、计算机）。`],
['q',r`BDD 和 IBD 分别画什么？`,r`- BDD（块定义图）：定义系统里有哪些块、它们的组成（is-part）和分类（is-a）、块之间的关联。像「零件清单 + 家族树」
- IBD（内部块图）：一个块内部，它的部件在使用时怎样通过端口连接，什么东西（空气、力矩、控制信号）在它们之间流动。像「接线图」
- 例：空气压缩机的 BDD 列出 Motor、Pump、Tank、Motor Controller；IBD 画出 torque、air、pressure、control 怎样在它们之间流`],
['q',r`组合（composite）、共享（shared）、引用（reference）关联怎么画，什么意思？`,r`- 组合：黑菱形 ◆ 在整体一端，is-part，整体拥有部件（Camera ◆— Mount Assembly）
- 共享：白菱形 ◇ 在整体一端，部件也可能属于别的整体（配电线束）
- 引用：没有菱形，is-part 以外的关系（插头连插座）
- 两端可以写角色名和多重性，例如 1..*、0..1`],
['q',r`泛化（generalisation）和依赖（dependency）怎么画？`,r`- 泛化：实线 + 空心三角 △，三角在一般的一方，is-a。特殊的继承一般的全部特征再加自己的（Wired Camera → Camera；Coherent Light → Polarized Light → Light）。块、信号、参与者都能用
- 依赖：虚线箭头，从依赖方指向被依赖方（supplier）；supplier 改了，另一端可能要改`],
['q',r`SysML 里流（flow）分哪几类？端口有什么用？`,r`- 物理流：物质和能量，例如水、气、力、力矩
- 电气流：数据 / 信息和控制信号
- 可量化的属性，例如温度
- 端口（proxy port）把块的某个特征（属性或操作）暴露到外面，让别的块连上来；可以定义接口（interface block）统一管理访问，例如 3 针插头接口有 live、neutral、ground 三个端口`],
['q',r`BDD / IBD 和其他 SysML 模型是什么关系？`,r`- 用 ‹«satisfy»› 实现需求模型里的需求（Week 8）
- 定义高层的数据类型和数据 / 信号流
- 指出动作在哪里执行，但不指出什么时候执行（那由行为模型决定）
- 定义部件之间的协作`],
['err',r`IBD 里写 ‹: Motor›、‹torque out if›，冒号和 if 是什么意思？`,r`‹: Motor› 是 Motor 块在这个上下文里的一个部件（实例，名字省略）。‹if› 是 interface（接口）的缩写，‹torque out if› 是输出力矩的端口，不是编程里的 if。`],
['fix',r`Lecture 8 讲义有哪些笔误？`,r`- 总结页写「Block Design Diagram」：应为 Block Definition Diagram（BDD）；「The are static」应为 They are
- 「Bottoms-up」一般写 bottom-up；第 5 页「subsystems to specified」语法不通（to be specified）
- 第 33 页「marshall access」应为 marshal
- 课堂版 PDF 36 页，幻灯片编号到 43：少了 13–18 和 36`]
]);
D('SE10','行为建模：活动图、序列图、状态机、用例','3ea202737d7a81dba333f0ed7bc5cc89',[
['q',r`行为模型和结构模型有什么区别？讲义说系统和环境的交互分哪三类？`,r`- 结构模型（BDD、IBD）是静态的：由什么组成、怎么连
- 行为模型是动态的：系统和环境交互时发生什么、按什么顺序
- 三类交互：对象（物质、能量、数据进来被过程变换）、事件（事件触发过程）、消息（一个过程发消息，另一个过程收到后行动）`],
['q',r`四种行为建模策略分别用哪种 SysML 图？什么时候选它？`,r`- 基于流（flow）→ 活动图：大量控制逻辑、输入输出流、变换数据的算法
- 基于消息（message）→ 序列图：场景主要是参与者和子系统之间互发消息
- 基于事件（event）→ 状态机：交互是异步的，不容易写成一串有序事件
- 用例（use case）→ 用例图：在高层描述用户要的功能`],
['q',r`活动图里 object flow 和 control flow 有什么区别？`,r`- object flow（实线）：通过动作的 pin 传递物质、能量或信息令牌，回答「传什么」
- control flow（虚线）：只表示动作的先后顺序，回答「什么时候做」
- 两种流都可以用 fork、join、decision、merge 分合`],
['err',r`fork 和 decision、join 和 merge 怎么区分？`,r`- fork（粗线，一进多出）：令牌复制到每一条路，并行
- decision（菱形，一进多出）：按守卫条件只走一条路
- join（粗线，多进一出）：每条输入都到了才放行，用来同步
- merge（菱形，多进一出）：来一个放一个，不等别人。两个令牌同时到 merge，后面的动作会执行两次`],
['q',r`initial node、activity final、flow final 各是什么？`,r`- initial ●：活动开始时在这里放一个控制令牌
- activity final ◉：任何令牌到这里，整个活动结束，其他令牌全部作废
- flow final ⊗：只吃掉到达的这个令牌，结束这一条路，活动继续`],
['q',r`什么是 activity frame、parameter、pin？`,r`- activity frame：活动的外框，表示一层活动；上层的调用动作调用下层的动作，形成层次
- parameter：活动的输入输出，画在边框上，例如 {direction = in}、{stream}
- pin：动作上的小方块，动作从输入 pin 消费令牌，从输出 pin 产出令牌；可以标多重性，如 [1]、[0..1]`],
['q',r`活动图里的事件和信号有哪三种动作？`,r`- accept event action（左边凹进去的五边形）：等一个事件到来
- accept time event（沙漏形）：到某个时间或过了一段时间触发
- send signal action（右边凸出的五边形）：发出一个信号`],
['q',r`序列图由哪些元素组成？同步和异步消息有什么区别？`,r`- lifeline（竖虚线）：参与者或子系统随时间的交互线；message（横箭头）在 lifeline 之间传递
- execution（lifeline 上的细长矩形）：收到消息后正在执行的行为
- 同步消息（实心箭头）：发送方等回复再继续；异步消息（开放箭头）：发完就继续执行
- 弱顺序：后发的消息可能先到，可以用来表示延迟`],
['q',r`序列图里的 alt、opt、loop、par 是什么意思？`,r`组合片段（combined fragment），讲义第 26 页的例子用到了：
- alt：几个分支选一个（像 if / else），用 [条件] 分开
- opt：条件成立才执行（只有 if）
- loop：重复
- par：里面几段并行发生`],
['q',r`状态机由什么组成？转换的完整写法是什么？`,r`- 状态、事件、转换；还有初始伪状态 ●
- 转换写成「事件 [守卫] / 动作」，例如「按 Start [水够] / 继电器开」
- 状态里可以写 entry / （进入时做）、do / （停留期间一直做）、exit / （离开时做）
- 时间事件：after(60 s)`],
['err',r`状态机发生一次转换时，exit、转换动作、entry 的执行顺序是什么？`,r`先旧状态的 exit，再转换上的动作，最后新状态的 entry。当前状态下没有对应转换的事件会被忽略。`],
['q',r`什么时候用状态机？讲义举的是什么例子？`,r`- 实时系统常常是事件驱动、几乎不处理数据：按一下按钮 → 做一件事
- 只用于能列出有限个状态、由事件引起状态转换的那部分行为
- 讲义第 28 页例子：监控系统 stm，有 idle、initializing、operating、diagnosing、shutting down 等状态`],
['q',r`用例图里 include 和 extend 有什么区别？`,r`- «include»：一个用例必定包含另一个用例的功能（例：Monitor Environment 包含 Initialize System）
- «extend»：在某些条件下额外插入的行为，不是主用例的必要部分（例：Handle Camera Fault 在「camera fault detected」时扩展 Monitor Environment）
- 用例描述功能需求，不描述非功能需求`],
['fix',r`Lecture 9 讲义有哪些笔误？`,r`- 第 10 页「Call Action Noes」应为 Nodes
- 第 28 页「SysML wit notational variations」应为 with
- 第 32 页总结「User case models」应为 Use case
- 第 2 页学习目标说 Flow、Message、Event、Function，总结里第四种是 Use case
- 第 19 页「Simplified Activity Diagram」在 PDF 里是空白页；课堂版少了编号 11、28、29、32、36–38 的幻灯片`]
]);
})();
