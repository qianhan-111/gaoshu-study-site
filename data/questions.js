window.QUESTION_META = {
  "sourceName": "天大课程资源",
  "sourceUrl": "https://82.157.137.114:5174/",
  "sourceCourse": "微积分I（S106）",
  "fetchedAt": "2026-11-28",
  "total": 319,
  "chapters": [
    {
      "num": "01",
      "title": "函数与极限",
      "count": 65,
      "startPage": 14,
      "endPage": 83
    },
    {
      "num": "02",
      "title": "导数与微分",
      "count": 41,
      "startPage": 84,
      "endPage": 113
    },
    {
      "num": "03",
      "title": "微分中值定理与导数应用",
      "count": 54,
      "startPage": 114,
      "endPage": 163
    },
    {
      "num": "04",
      "title": "不定积分",
      "count": 31,
      "startPage": 164,
      "endPage": 197
    },
    {
      "num": "05",
      "title": "定积分及其应用",
      "count": 81,
      "startPage": 198,
      "endPage": 269
    },
    {
      "num": "06",
      "title": "微分方程",
      "count": 47,
      "startPage": 270,
      "endPage": 325
    }
  ]
};

window.QUESTION_DATA = [
  {
    "id": "Q-27b06c2f84cc8ddd877fe6c7",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-1",
    "sectionId": "1-1",
    "number": "1",
    "title": "映射类型",
    "stemMd": "设 $X=[0,1]$，由 $f(x)=\\sin x$、$g(x)=\\sin(\\pi x)$、$h(x)=\\sin(\\frac{\\pi x}{2})$ 确定的 $X$ 到 $X$ 的映射，判断各映射是单射、满射还是双射。",
    "answerMd": "$f$ 是单射而非满射；$g$ 是满射而非单射；$h$ 是双射。",
    "analysisMd": "在 $[0,1]$ 上，$\\sin x$ 严格增但值域为 $[0,\\sin1]\\ne[0,1]$；$\\sin(\\pi x)$ 在中点前增、后减，值域为 $[0,1]$且非单射；$\\sin(\\pi x/2)$ 在区间上严格增并把端点映到0、1，故双射。",
    "knowledgePoints": [
      "单射",
      "满射",
      "双射"
    ],
    "difficulty": "基础",
    "type": "综合",
    "sourcePages": [
      23
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-df646acbada6df087ce46410",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-1",
    "sectionId": "1-1",
    "number": "2",
    "title": "定义域",
    "stemMd": "求：(1) $y=\\frac{x+2}{x^2-4}$；(2) $y=\\arcsin\\frac{2x-1}{7}$；(3) $y=\\sqrt{\\lg(x^2-3)}$；(4) $y=\\sqrt{x+1}+\\frac1{\\lg(1-x)}$ 的定义域。",
    "answerMd": "(1) $(-\\infty,-2)\\cup(-2,2)\\cup(2,+\\infty)$；(2) $[-3,4]$；(3) $(-\\infty,-2]\\cup[2,+\\infty)$；(4) $[-1,0)\\cup(0,1)$。",
    "analysisMd": "分别排除分母为0；令反正弦自变量属于$[-1,1]$；根式与对数同时要求$x^2-3\\ge1$；最后要求$x+1\\ge0$、$1-x>0$且$\\lg(1-x)\\ne0$，即排除$x=0$。",
    "knowledgePoints": [
      "函数定义域",
      "反三角函数",
      "根式与对数"
    ],
    "difficulty": "基础",
    "type": "计算",
    "sourcePages": [
      24
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-ac14700693f01d0e6b78c0b4",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-1",
    "sectionId": "1-1",
    "number": "3",
    "title": "函数复原",
    "stemMd": "设 $f(\\sin\\frac x2)=\\cos x+1$，求 $f(x)$ 及 $f(\\cos\\frac x2)$。",
    "answerMd": "$f(x)=2(1-x^2)$（$x\\in[-1,1]$）；$f(\\cos\\frac x2)=2\\sin^2\\frac x2=1-\\cos x$。",
    "analysisMd": "令$t=\\sin(x/2)$，则$\\cos x=1-2t^2$，所以$f(t)=2(1-t^2)$。再令$t=\\cos(x/2)$即可得到第二式。",
    "knowledgePoints": [
      "换元",
      "三角恒等式"
    ],
    "difficulty": "基础",
    "type": "计算",
    "sourcePages": [
      24
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-4e93bda36735db6335f3cd93",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-1",
    "sectionId": "1-1",
    "number": "4",
    "title": "分段函数求值",
    "stemMd": "若 $f(x)=\\begin{cases}1+x,&-\\infty<x\\le0,\\\\2^x,&0<x<+\\infty,\\end{cases}$，求 $f(-2),f(0),f(5),f(x-1)$。",
    "answerMd": "$f(-2)=-1$，$f(0)=1$，$f(5)=2^5$；$f(x-1)=\\begin{cases}x,&-\\infty<x\\le1,\\\\2^{x-1},&1<x<+\\infty.\\end{cases}$",
    "analysisMd": "前3项按所在分支直接代入。对$f(x-1)$，当$x-1\\le0$即$x\\le1$取$1+(x-1)=x$，否则取$2^{x-1}$。",
    "knowledgePoints": [
      "分段函数",
      "定义域"
    ],
    "difficulty": "基础",
    "type": "计算",
    "sourcePages": [
      24
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-a5d3e2a750a6cc6bedb4474b",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-1",
    "sectionId": "1-1",
    "number": "5",
    "title": "函数关系式",
    "stemMd": "设初等函数$f(x)$满足$f^2(\\lg u)-2u f(\\lg u)+u^2\\lg u=0$，$u\\in(0,10]$，且$f(0)=0$，求$f(x)$。",
    "answerMd": "$f(x)=10^x(1-\\sqrt{1-x})$，$x\\le1$。",
    "analysisMd": "令 $t=\\lg u$，则 $u=10^t$ 且 $t\\le1$。二次公式给 $f(t)=10^t[1\\pm\\sqrt{1-t}]$。$t=0$ 时正号得到2、负号得到0，故选负号。两个根在 $t<1$ 始终不同，初等函数在整个定义区间上连续，不能跳到另一根；在 $t=1$ 两根汇合。因此得到所列式及定义范围。",
    "knowledgePoints": [
      "二次方程",
      "函数换元"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      24
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-cbe31b2fc485f00a4c7980ad",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-1",
    "sectionId": "1-1",
    "number": "6",
    "title": "函数确定",
    "stemMd": "设 $y=\\frac x2f(t-x)$，且当$x=1$时$y=\\frac12t^2-t+\\frac12$，求$f(x)$。",
    "answerMd": "$f(x)=x^2$。",
    "analysisMd": "令$x=1$，得到$\\frac12f(t-1)=\\frac12t^2-t+\\frac12=\\frac12(t-1)^2$，所以$f(t-1)=(t-1)^2$。令变量$t-1$遍历实数即得$f(x)=x^2$。",
    "knowledgePoints": [
      "函数恒等变换"
    ],
    "difficulty": "基础",
    "type": "计算",
    "sourcePages": [
      24
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-9a8de6f7330a652b05a24b15",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-1",
    "sectionId": "1-1",
    "number": "7",
    "title": "有界函数判定",
    "stemMd": "证明函数$f(x)$在区间$(a,b)$内有界的充分必要条件是$f(x)$在$(a,b)$内既有上界又有下界。",
    "answerMd": "成立。",
    "analysisMd": "若有界则存在$M>0$使$|f(x)|\\le M$，故有上下界。反之有$f(x)\\le L$且$f(x)\\ge l$时取$M=1+\\max(|L|,|l|)>0$，即得$|f(x)|\\le M$。",
    "knowledgePoints": [
      "有界性",
      "充分必要条件"
    ],
    "difficulty": "基础",
    "type": "证明",
    "sourcePages": [
      24
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-87a8c6b989649e0ff42fb010",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-1",
    "sectionId": "1-1",
    "number": "8",
    "title": "反函数",
    "stemMd": "求函数$y=f(x)=\\begin{cases}1+x^2,&x>0,\\\\0,&x=0,\\\\-1-x^2,&x<0\\end{cases}$的反函数。",
    "answerMd": "$y=f^{-1}(x)=\\begin{cases}\\sqrt{x-1},&x>1,\\\\0,&x=0,\\\\-\\sqrt{-x-1},&x<-1.\\end{cases}$",
    "analysisMd": "函数在正、负半轴分别严格增，值域为$(-\\infty,-1)\\cup\\{0\\}\\cup(1,+\\infty)$。对$y=1+x^2$取正根，对$y=-1-x^2$取负根，并保留$x=0\\mapsto0$。",
    "knowledgePoints": [
      "反函数",
      "分段函数"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      24
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-097ac6387969f8a1c0d86f5d",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-1",
    "sectionId": "1-1",
    "number": "9",
    "title": "复合函数单调性",
    "stemMd": "设$f(x)$和$g(x)$分别是$(-\\infty,+\\infty)$上的单调增函数和单调减函数，判断$f(g(x)),g(f(x)),f(f(x)),g(g(x))$的单调性。",
    "answerMd": "依次为单调减、单调减、单调增、单调增。",
    "analysisMd": "复合单调性由方向相乘：增∘减为减，减∘增为减，增∘增为增，减∘减为增。",
    "knowledgePoints": [
      "复合函数",
      "单调性"
    ],
    "difficulty": "基础",
    "type": "证明",
    "sourcePages": [
      24
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-fd5a206a7aa0e396bb0aa0a6",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-2",
    "sectionId": "1-2",
    "number": "1",
    "title": "数列前四项",
    "stemMd": "写出数列前4项：(1)$\\{1/10^n\\}$；(2)$\\{(1/n)\\cos(\\pi/n)\\}$；(3)$\\{(1+1/n)^n\\}$；(4)$\\{(-1)^n/\\sqrt{n^2+1}\\}$。",
    "answerMd": "(1)$1/10,1/10^2,1/10^3,1/10^4$；(2)$-1,0,1/6,\\sqrt2/8$；(3)$2,9/4,64/27,625/256$；(4)$-1/\\sqrt2,1/\\sqrt5,-1/\\sqrt{10},1/\\sqrt{17}$。",
    "analysisMd": "分别将$n=1,2,3,4$代入通项；第二项利用$\\cos(\\pi/2)=0$等特殊角值。",
    "knowledgePoints": [
      "数列通项"
    ],
    "difficulty": "基础",
    "type": "计算",
    "sourcePages": [
      36
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-50bf3250b0f74f622424a13b",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-2",
    "sectionId": "1-2",
    "number": "2",
    "title": "数列极限判定",
    "stemMd": "判断下列数列极限是否存在并求极限：(1)$\\frac{n-1}{2n+1}$；(2)$\\frac{1+(-1)^n}{n}$；(3)$\\frac{1+(-1)^n}{2}$；(4)$1/3^n$；(5)$(-1)^n n$；(6)$2+1/n^2$。",
    "answerMd": "(1)$1/2$；(2)$0$；(3)极限不存在；(4)$0$；(5)极限不存在；(6)$2$。",
    "analysisMd": "有理式除以最高次幂；有界振荡量除以$n$趋0；(3)在0和1间振荡；指数衰减趋0；(5)绝对值无界；最后$1/n^2\\to0$。",
    "knowledgePoints": [
      "数列极限",
      "振荡与无界"
    ],
    "difficulty": "基础",
    "type": "计算",
    "sourcePages": [
      36
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-94fe2ba49d4eb578bd832ff3",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-2",
    "sectionId": "1-2",
    "number": "3",
    "title": "ε-N证明",
    "stemMd": "根据数列极限定义证明：(1)$\\lim c=c$；(2)$\\lim(1-1/(3n))=1$；(3)$\\lim(3n+1)/(2n+1)=3/2$；(4)$\\lim(\\sin n)/n=0$。",
    "answerMd": "四式分别为$c,1,3/2,0$。",
    "analysisMd": "(1)恒等于极限；(2)取$N>1/(3\\varepsilon)$；(3)差值为$1/[2(2n+1)]<1/(4n)$，取$N>1/(4\\varepsilon)$；(4)用$|\\sin n|\\le1$，取$N>1/\\varepsilon$。",
    "knowledgePoints": [
      "ε-N定义",
      "数列极限证明"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      36
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-a0ad97d48db44b1248ee3127",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-2",
    "sectionId": "1-2",
    "number": "4",
    "title": "极限证明",
    "stemMd": "证明：(1)$\\lim n!/n^n=0$；(2)$\\lim(2n^2-3n+1)/(6n^2)=1/3$。",
    "answerMd": "两极限分别为$0$和$1/3$。",
    "analysisMd": "(1)对$n\\ge2$，$n!/n^n=\\prod_{k=1}^n(k/n)\\le(1/2)^{\\lfloor n/2\\rfloor}\\to0$；(2)除以$n^2$得$(2-3/n+1/n^2)/6\\to1/3$。",
    "knowledgePoints": [
      "极限估计",
      "有理式极限"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      36
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-b23dfef4b7f8aec357fa26e8",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-2",
    "sectionId": "1-2",
    "number": "5",
    "title": "绝对值极限",
    "stemMd": "证明若$\\lim u_n=a$，则$\\lim|u_n|=|a|$；举例说明逆命题未必成立。",
    "answerMd": "成立；逆命题不成立，例如$u_n=(-1)^n$时$|u_n|\\to1$而$u_n$不收敛。",
    "analysisMd": "由反三角不等式$||u_n|-|a||\\le|u_n-a|$，左侧趋0。反例的偶、奇子列分别为1、−1。",
    "knowledgePoints": [
      "绝对值连续性",
      "反例"
    ],
    "difficulty": "基础",
    "type": "证明",
    "sourcePages": [
      36
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-c91fc76b13006d3cc4cc13d1",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-2",
    "sectionId": "1-2",
    "number": "6",
    "title": "保号性",
    "stemMd": "设$\\lim u_n=a$且$a>b$，证明存在$N$使$n>N$时$u_n>b$。",
    "answerMd": "存在这样的$N$。",
    "analysisMd": "取$\\varepsilon=(a-b)/2$。当$n>N$时，$|u_n-a|<\\varepsilon$，从而$u_n>a-\\varepsilon=(a+b)/2>b$。",
    "knowledgePoints": [
      "极限保号性",
      "ε-N证明"
    ],
    "difficulty": "基础",
    "type": "证明",
    "sourcePages": [
      36
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-ed709e0e546e8fe0892174df",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-2",
    "sectionId": "1-2",
    "number": "7",
    "title": "极限计算",
    "stemMd": "求下列极限：(1) $\\lim_{n\\to\\infty}\\frac{n^3+3n^2+1}{4n^3+2n+3}$；(2) $\\lim_{n\\to\\infty}\\frac{20+9n}{n^2}$；(3) $\\lim_{n\\to\\infty}\\frac{(-2)^n+3^n}{(-2)^{n+1}+3^{n+1}}$；(4) $\\lim_{n\\to\\infty}(\\frac1{2!}+\\frac2{3!}+\\cdots+\\frac n{(n+1)!})$；(5) $\\lim_{n\\to\\infty}\\frac{\\frac12+\\frac1{2^2}+\\cdots+\\frac1{2^n}}{\\frac13+\\frac1{3^2}+\\cdots+\\frac1{3^n}}$；(6) $\\lim_{n\\to\\infty}(\\frac1{1\\cdot2}+\\frac1{2\\cdot3}+\\cdots+\\frac1{n(n+1)})$。",
    "answerMd": "依次为$1/4,0,1/3,1,2,1$。",
    "analysisMd": "(1)同阶最高次项比；(2)分子线性除以$n^2$；(3)以$3^n$提取主项；(4)裂项$n/(n+1)!=1/n!-1/(n+1)!$；(5)有限几何和取比值；(6)裂项$1/[n(n+1)]=1/n-1/(n+1)$。",
    "knowledgePoints": [
      "数列极限运算",
      "裂项",
      "几何级数"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      36,
      37
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-5a0b3950f97ac646c8aa4be8",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-2",
    "sectionId": "1-2",
    "number": "8",
    "title": "含参数极限函数",
    "stemMd": "求：(1)$f(x)=\\lim_{n\\to\\infty}(2^n-x^n)/(2^n+x^n)$；(2)$f(x)=\\lim_{n\\to\\infty}(x^{2n-1}+x)/(x^{2n}+1)$。",
    "answerMd": "(1) $f(x)=\\begin{cases}1,&|x|<2,\\\\0,&x=2,\\\\-1,&|x|>2,\\end{cases}$，$x=-2$时原式无定义；(2) $f(x)=\\begin{cases}x,&|x|\\le1,\\\\1/x,&|x|>1.\\end{cases}$",
    "analysisMd": "(1)除以$2^n$按$|x|<2$、$|x|>2$比较主导项；$x=2$时分子为0，$x=-2$时所有奇数项的分母为0，不能组成一个最终处处有定义的数列。(2)按$|x|<1$、$|x|>1$分别除以$1$或$x^{2n}$；边界$x=1,-1$直接代入，分别得到1和−1，均符合第一段。",
    "knowledgePoints": [
      "函数极限",
      "分情况讨论"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      37
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-ce7c4c64869c665ed305d96b",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-2",
    "sectionId": "1-2",
    "number": "9",
    "title": "发散判定",
    "stemMd": "证明以下数列发散：(1)$(-1)^n n/(2n+1)$；(2)$n^{(-1)^n}$；(3)$(n^2+30n+100)/(99n-88)$；(4)$\\cos(n\\pi/4)$。",
    "answerMd": "四列均发散。",
    "analysisMd": "(1)偶奇子列极限相反；(2)偶数项为$n$、奇数项为$1/n$；(3)趋于无穷；(4)以8为周期振荡，存在不同子列值。",
    "knowledgePoints": [
      "发散",
      "子列"
    ],
    "difficulty": "基础",
    "type": "证明",
    "sourcePages": [
      37
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-421f89e51df12f5fc2327481",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-2",
    "sectionId": "1-2",
    "number": "10",
    "title": "有界乘积",
    "stemMd": "设数列$\\{x_n\\}$有界，又$\\lim y_n=0$，证明$\\lim x_ny_n=0$。",
    "answerMd": "$\\lim x_ny_n=0$。",
    "analysisMd": "由有界性取$|x_n|\\le M$，则$|x_ny_n|\\le M|y_n|\\to0$，由夹逼定理结论成立。",
    "knowledgePoints": [
      "夹逼定理",
      "有界数列"
    ],
    "difficulty": "基础",
    "type": "证明",
    "sourcePages": [
      37
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-562a1d1333f0589fcb0b6317",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-3",
    "sectionId": "1-3",
    "number": "1",
    "title": "图像读极限",
    "stemMd": "根据图1-14中曲线$y=f(x)$，确定：(1)$\\lim_{x\\to0}f(x)$；(2)$\\lim_{x\\to1}f(x)$；(3)$\\lim_{x\\to2^-}f(x)$；(4)$\\lim_{x\\to2^+}f(x)$；(5)$\\lim_{x\\to3^-}f(x)$；(6)$\\lim_{x\\to3^+}f(x)$。",
    "answerMd": "依次为$1,1,2,-1,1,2$。",
    "analysisMd": "逐点读取曲线从左右趋近时的开圆点或实心点高度；函数在点处的实心值不影响极限。",
    "knowledgePoints": [
      "图像极限",
      "左右极限"
    ],
    "difficulty": "基础",
    "type": "读图",
    "sourcePages": [
      53
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-21cde1a7260eebdd7e4812cd",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-3",
    "sectionId": "1-3",
    "number": "2",
    "title": "ε-δ证明",
    "stemMd": "用定义证明：(1)$\\lim_{x\\to3}(3x-4)=5$；(2)$\\lim_{x\\to-2}\\frac{x^2-4}{x+2}=-4$；(3)$\\lim_{x\\to x_0}c=c$；(4)$\\lim_{x\\to x_0}x=x_0$；(5)$\\lim_{x\\to x_0}\\cos x=\\cos x_0$；(6)$\\lim_{x\\to x_0}\\sqrt{x}=\\sqrt{x_0}$（$x_0>0$）。",
    "answerMd": "六个极限均成立。",
    "analysisMd": "任给 $\\varepsilon>0$，下面分别选取 $\\delta>0$。在 $0<|x-x_0|<\\delta$ 的相应邻域，验证误差小于 $\\varepsilon$。\n\n(1) 中心是3，$|(3x-4)-5|=3|x-3|$，取 $\\delta=\\varepsilon/3$。\n\n(2) 中心是 $-2$；去心邻域内约分得 $(x^2-4)/(x+2)=x-2$，与 $-4$ 的误差是 $|x+2|$，取 $\\delta=\\varepsilon$。\n\n(3) 常数函数误差恒0，取任意正数，如 $\\delta=1$ 即可。\n\n(4) 恒等函数误差 $|x-x_0|$，取 $\\delta=\\varepsilon$。\n\n(5) 用和差化积及 $|\\sin u|\\le|u|$：$|\\cos x-\\cos x_0|=2|\\sin((x+x_0)/2)\\sin((x-x_0)/2)|\\le|x-x_0|$，取 $\\delta=\\varepsilon$。\n\n(6) 取 $\\delta=\\min(x_0/2,\\varepsilon\\sqrt{x_0})$，则邻域内 $x>0$，且 $|\\sqrt{x}-\\sqrt{x_0}|=|x-x_0|/(\\sqrt{x}+\\sqrt{x_0})\\le |x-x_0|/\\sqrt{x_0}<\\varepsilon$。",
    "knowledgePoints": [
      "ε-δ定义",
      "连续函数极限"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      53,
      54
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-a096ea7fd935071a25b8cb63",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-3",
    "sectionId": "1-3",
    "number": "3",
    "title": "左右极限判定",
    "stemMd": "证明$\\lim_{x\\to x_0}f(x)=A$的充分必要条件是$\\lim_{x\\to x_0^-}f(x)=\\lim_{x\\to x_0^+}f(x)=A$。",
    "answerMd": "结论成立。",
    "analysisMd": "若双侧极限为$A$，则限制到左右去心邻域立即得到两侧极限。反之若左右极限都为$A$，给定$\\varepsilon$分别取左右$\\delta$，取两者最小值即可覆盖整个去心邻域。",
    "knowledgePoints": [
      "左右极限",
      "充分必要条件"
    ],
    "difficulty": "基础",
    "type": "证明",
    "sourcePages": [
      54
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-b050fc4ea4a06c535465121b",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-3",
    "sectionId": "1-3",
    "number": "4",
    "title": "无穷远极限",
    "stemMd": "根据函数图像确定：(1)$\\lim_{x\\to+\\infty}\\operatorname{arccot}x$；(2)$\\lim_{x\\to-\\infty}\\operatorname{arccot}x$；(3)$\\lim_{x\\to+\\infty}(1/2)^x$；(4)$\\lim_{x\\to-\\infty}2^x$。",
    "answerMd": "依次为$0,\\pi,0,0$。",
    "analysisMd": "由反余切主值范围和水平渐近线得前两项；底数分别为$1/2$与$2$的指数函数在对应无穷方向趋于0。",
    "knowledgePoints": [
      "无穷远极限",
      "反三角函数"
    ],
    "difficulty": "基础",
    "type": "计算",
    "sourcePages": [
      54
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-aec865c64c74f5bb6afc1be4",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-3",
    "sectionId": "1-3",
    "number": "5",
    "title": "定义证明无穷远极限",
    "stemMd": "用定义证明：(1)$\\lim_{x\\to\\infty}\\frac{6x+5}{x}=6$；(2)$\\lim_{x\\to+\\infty}\\frac{\\sin x}{\\sqrt{x}}=0$；(3)$\\lim_{x\\to+\\infty}\\arctan x=\\frac\\pi2$；(4)$\\lim_{x\\to0}\\frac{1+x}{x}=\\infty$。",
    "answerMd": "四个极限均成立，其中第(4)为无符号无穷大。",
    "analysisMd": "(1) 任给 $\\varepsilon>0$，取 $X=5/\\varepsilon$。当 $|x|>X$，误差 $|(6x+5)/x-6|=5/|x|<\\varepsilon$，同时涵盖正负两个无穷方向。\n\n(2) 取 $X=1/\\varepsilon^2$，当 $x>X$，$|\\sin x/\\sqrt{x}|\\le1/\\sqrt{x}<\\varepsilon$。\n\n(3) 在 $x>0$，$0<\\pi/2-\\arctan x=\\arctan(1/x)\\le1/x$。最后一个不等式可由 $\\tan t\\ge t$（$0\\le t<\\pi/2$）得到。取 $X=1/\\varepsilon$ 即可。\n\n(4) 任给 $M>0$，取 $\\delta=1/(M+1)$。当 $0<|x|<\\delta$，$|(1+x)/x|=|1+1/x|\\ge1/|x|-1>M$。这是绝对值趋向正无穷的定义；左侧函数趋 $-\\infty$、右侧趋 $+\\infty$，因此书中的结论使用无符号 $\\infty$，不能写成双侧 $+\\infty$。",
    "knowledgePoints": [
      "无穷远极限定义",
      "无穷大"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      54
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-9704aee6e7b9e4aa2d759394",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-3",
    "sectionId": "1-3",
    "number": "6",
    "title": "极限四则运算条件",
    "stemMd": "若$\\lim_{x\\to x_0}f(x)$存在而$\\lim_{x\\to x_0}g(x)$不存在，判断$\\lim[f(x)\\pm g(x)]$与$\\lim[f(x)g(x)]$是否存在。",
    "answerMd": "和与差必不存在；积可能存在，也可能不存在。",
    "analysisMd": "若和或差存在，则减去已存在的$f$可推出$g$存在，矛盾。积无统一结论：取$f\\equiv0$时积存在，取$f\\equiv1$时积与$g$同样不存在。",
    "knowledgePoints": [
      "极限运算",
      "反证"
    ],
    "difficulty": "基础",
    "type": "判断证明",
    "sourcePages": [
      54
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-059055ca825f911d48208eeb",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-3",
    "sectionId": "1-3",
    "number": "7",
    "title": "不存在极限的和差",
    "stemMd": "若$\\lim_{x\\to x_0}f(x)$与$\\lim_{x\\to x_0}g(x)$均不存在，判断$\\lim[f(x)\\pm g(x)]$是否存在。",
    "answerMd": "可能存在，也可能不存在。",
    "analysisMd": "取$f=\\sin(1/(x-x_0))$、$g=2f$，则两者极限都不存在且和差仍不存在；取$g=-f$时和恒为0、取$g=f$时差恒为0，说明在两者均不存在前提下，和或差也可能存在。",
    "knowledgePoints": [
      "极限存在性",
      "反例"
    ],
    "difficulty": "基础",
    "type": "判断",
    "sourcePages": [
      54
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-b86c4711d53b50de6c159565",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-3",
    "sectionId": "1-3",
    "number": "8",
    "title": "极限计算",
    "stemMd": "求题中10个极限：(1)$\\lim_{x\\to2}\\frac{x^2+4}{3-x}$；(2)$\\lim_{x\\to\\pi/6}(2\\sin x+4\\cos^2x)$；(3)$\\lim_{x\\to\\infty}\\frac{3x^2+2x}{4x^2-2x+1}$；(4)$\\lim_{x\\to\\infty}x^2(\\frac1{x+1}-\\frac1{x-1})$；(5)$\\lim_{x\\to\\infty}\\frac{(2x-3)^2(3x+1)^3}{(2x+1)^5}$；(6)$\\lim_{x\\to\\infty}(1-\\frac1{x-1}+\\frac1{x+1})$；(7)$\\lim_{x\\to1}\\frac{x^2-2x+1}{x^2-1}$；(8)$\\lim_{x\\to1}(\\frac1{1-x}-\\frac3{1-x^3})$；(9)$\\lim_{x\\to-\\infty}\\frac1x\\arctan x$；(10)$\\lim_{h\\to0}\\frac{(x+h)^2-x^2}{h}$。",
    "answerMd": "依次为$8,4,\\frac34,-2,\\frac{27}{8},1,0,-1,0,2x$。",
    "analysisMd": "(1) 分母在2不为0，直接代入得 $(4+4)/(3-2)=8$。\n\n(2) 由 $\\sin(\\pi/6)=1/2,\\cos^2(\\pi/6)=3/4$，得 $1+3=4$。\n\n(3) 分子分母除以 $x^2$，得 $(3+2/x)/(4-2/x+1/x^2)\\to3/4$。\n\n(4) 通分得 $-2x^2/(x^2-1)$，除以 $x^2$ 后趋 $-2$。\n\n(5) 分子分母都是5次多项式，最高次系数之比 $2^2\\cdot3^3/2^5=27/8$。\n\n(6) 后两项通分为 $-2/(x^2-1)$，趋0，原式趋1。\n\n(7) 去心邻域内约去一个 $x-1$，变成 $(x-1)/(x+1)$，极限为0。\n\n(8) $1-x^3=(1-x)(1+x+x^2)$，通分分子为 $x^2+x-2=(x-1)(x+2)$，故原式 $=-(x+2)/(x^2+x+1)\\to-1$。\n\n(9) $\\arctan x$ 有界且 $1/x\\to0$，故积趋0。\n\n(10) 展开平方并约去 $h$ 得 $2x+h$，其中 $x$ 是固定参数，令 $h\\to0$ 得 $2x$。",
    "knowledgePoints": [
      "极限运算",
      "无穷远极限",
      "因式分解"
    ],
    "difficulty": "基础",
    "type": "计算",
    "sourcePages": [
      54
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-2bcf534964798aece1c2b758",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-3",
    "sectionId": "1-3",
    "number": "9",
    "title": "复合极限",
    "stemMd": "求：(1)$\\lim_{x\\to+\\infty}\\sin(\\arctan x)$；(2)$\\lim_{x\\to0}\\cos(\\sin x)$；(3)$\\lim_{x\\to\\infty}\\cos((1-x^2)\\pi/x^2)$；(4)$\\lim_{x\\to-\\pi/4}(\\sin^5 2x+\\cos^4 3x)$。",
    "answerMd": "依次为$1,1,-1,-\\frac34$。",
    "analysisMd": "(1)令$\\theta=\\arctan x$，则$\\theta\\to\\pi/2$；(2)内层趋0；(3)括号趋$-\\pi$；(4)直接代入$2x=-\\pi/2,3x=-3\\pi/4$。",
    "knowledgePoints": [
      "复合函数极限",
      "三角函数极限"
    ],
    "difficulty": "基础",
    "type": "计算",
    "sourcePages": [
      54
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-0ef9e0d07bbd43d4b98c0c24",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-3",
    "sectionId": "1-3",
    "number": "10",
    "title": "待定参数",
    "stemMd": "已知$\\lim_{x\\to\\infty}(\\frac{x^2+1}{x+1}-\\alpha x-\\beta)=0$，试确定常数$\\alpha,\\beta$。",
    "answerMd": "$\\alpha=1,\\ \\beta=-1$。",
    "analysisMd": "多项式除法得$(x^2+1)/(x+1)=x-1+2/(x+1)$，故消去主项必须取$\\alpha=1,\\beta=-1$，余项趋0。",
    "knowledgePoints": [
      "无穷远极限",
      "待定参数"
    ],
    "difficulty": "基础",
    "type": "计算",
    "sourcePages": [
      54
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-085a9701842e313d1879d334",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-3",
    "sectionId": "1-3",
    "number": "11",
    "title": "极限不存在证明",
    "stemMd": "证明下列极限不存在：(1)$\\lim_{x\\to\\infty}\\operatorname{sgn}x$；(2)$\\lim_{x\\to+\\infty}\\cos x$。",
    "answerMd": "两极限均不存在。",
    "analysisMd": "无符号$x\\to\\infty$表示$x\\to+\\infty$和$x\\to-\\infty$两端都要有同一极限；$\\operatorname{sgn}x$在两端分别为1与−1，故不存在。第(2)取$x_n=2n\\pi$与$x_n=(2n+1)\\pi$，函数值分别为1与−1，故不存在。",
    "knowledgePoints": [
      "极限不存在",
      "序列判别法"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      54
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-0c941fc544abead7298a90b4",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-4",
    "sectionId": "1-4",
    "number": "1",
    "title": "连续区间与极限",
    "stemMd": "求连续区间和所列极限：(1) $f(x)=\\sqrt{x-4}+\\sqrt{6-x}$，$x\\to5$；(2) $f(x)=\\lg(2-x)$，$x\\to-8$；(3) $f(x)=2x/(x^2+x-2)$，$x\\to2$；(4) $f(x)=\\arcsin\\sqrt{1-x^2}$，$x\\to1/2$。",
    "answerMd": "(1) 在 $[4,6]$ 连续，极限2；(2) 在 $(-\\infty,2)$ 连续，极限1；(3) 连续区间为 $(-\\infty,-2),(-2,1),(1,+\\infty)$，极限1；(4) 在 $[-1,1]$ 连续，极限 $\\pi/3$。",
    "analysisMd": "(1) 根式要求 $x\\ge4,x\\le6$，代入5得 $1+1=2$。(2) 对数要求 $2-x>0$，代入 $-8$ 得 $\\lg10=1$。(3) 分母 $(x+2)(x-1)$ 仅在 $-2,1$ 为零；原题趋于 **正2**，直接代入得 $4/4=1$。(4) $1-x^2\\ge0$，且根式自然不超过1，故定义域 $[-1,1]$；在 $1/2$ 处得 $\\arcsin(\\sqrt3/2)=\\pi/3$。闭区间端点的连续按单侧理解。",
    "knowledgePoints": [
      "函数连续性",
      "函数极限"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      65
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-55b64cc8f882644710c73294",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-4",
    "sectionId": "1-4",
    "number": "2",
    "title": "连续性的判别",
    "stemMd": "证明：若 $f$ 在 $x_0$ 连续，则 $|f|$ 在 $x_0$ 连续。反之，若 $f$ 在 $x_0$ 不连续，是否能断定 $|f|$ 也不连续？举例。",
    "answerMd": "第一项成立；第二项不能断定。",
    "analysisMd": "由反三角不等式 $||f(x)|-|f(x_0)||\\le|f(x)-f(x_0)|\\to0$，得到 $|f|$ 连续。反例取 $f(x)=1$（$x\\ge0$）和 $f(x)=-1$（$x<0$）。它在0处左右极限分别为1和 $-1$，不连续，但 $|f(x)|\\equiv1$ 在0连续。必须明确0点取值，不能直接使用通常定义 $\\operatorname{sgn}(0)=0$ 的符号函数。",
    "knowledgePoints": [
      "函数连续性",
      "函数极限"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      65
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-edec1f88d5bfd67cfb6a79bc",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-4",
    "sectionId": "1-4",
    "number": "3",
    "title": "分段函数连续性",
    "stemMd": "讨论连续性：(1) $f(x)=\\begin{cases}2^{1/x}-1,&x\\ne0,\\\\1,&x=0;\\end{cases}$；(2) $f(x)=\\begin{cases}2-x,&x\\le1,\\\\x,&x>1.\\end{cases}$",
    "answerMd": "(1) 在两侧开区间连续，0为第二类间断点；(2) 在全实轴连续。",
    "analysisMd": "(1) 非零处为初等函数；$x\\to0^-$ 时 $2^{1/x}-1\\to-1$，$x\\to0^+$ 时趋于 $+\\infty$，因此0不连续且属第二类。(2) 在1处左极限 $2-1=1$，右极限1，点值也是1；其他点由各分支连续性成立。",
    "knowledgePoints": [
      "函数连续性",
      "函数极限"
    ],
    "difficulty": "进阶",
    "type": "判断",
    "sourcePages": [
      65
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-c4f2e00353d57857fc33d399",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-4",
    "sectionId": "1-4",
    "number": "4",
    "title": "参数连续性",
    "stemMd": "求 $a$ 使函数在全实轴连续：(1) $f(x)=\\begin{cases}2^x,&x<0,\\\\a+x,&x\\ge0;\\end{cases}$；(2) $f(x)=\\begin{cases}(x^2-4)/(x-2),&x\\ne2,\\\\a,&x=2.\\end{cases}$",
    "answerMd": "(1) $a=1$；(2) $a=4$。",
    "analysisMd": "(1) 只需检查0。左极限为1，右极限和点值均为 $a$，故 $a=1$。(2) 非2处约分为 $x+2$，在2处极限为4；补充值必须等于4。",
    "knowledgePoints": [
      "函数连续性",
      "函数极限"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      65
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-622a66fcc7bb52545a716ae1",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-4",
    "sectionId": "1-4",
    "number": "5",
    "title": "分段极限",
    "stemMd": "设 $f(x)=\\begin{cases}2+\\log_2(1+\\sqrt{1-x}),&x<1,\\\\0,&x=1,\\\\3^{\\sqrt{x-1}}-2x+3,&x>1.\\end{cases}$ 求 $\\lim_{x\\to1}f(x)$。",
    "answerMd": "$2$。",
    "analysisMd": "左极限为 $2+\\log_2(1+0)=2$；右极限为 $3^0-2+3=2$。两个单侧极限相等，所以极限2；与点值 $f(1)=0$ 无关，因此该函数在1处仍不连续。原式右支是指数 $3^{\\sqrt{x-1}}$，不是3倍根式。",
    "knowledgePoints": [
      "函数连续性",
      "函数极限"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      65
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-714a4277aa0f1bf504b8ff43",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-4",
    "sectionId": "1-4",
    "number": "6",
    "title": "极限计算",
    "stemMd": "计算下列极限：\n\n(1) $\\lim_{x\\to3}\\frac{\\sqrt{1+x}-2}{x-3}$。\n\n(2) $\\lim_{x\\to2}\\frac{x^2-4}{\\sqrt{x^2+x-3}-\\sqrt{x^2-1}}$。\n\n(3) $\\lim_{x\\to0}\\frac{\\sqrt{1+x}-1}{\\sqrt[3]{1+x}-1}$。\n\n(4) $\\lim_{x\\to1}\\frac{\\sqrt[3]{x^2}-2\\sqrt[3]x+1}{(x-1)^2}$。\n\n(5) $\\lim_{x\\to+\\infty}\\frac{x-1+\\sqrt{4x^2+x-1}}{\\sqrt{x^2+1}}$。\n\n(6) $\\lim_{x\\to-\\infty}(x+\\sqrt{x^2-x})$。\n\n(7) $\\lim_{x\\to0^+}[\\log_2(3x+4)+\\arctan(1/x)]$。\n\n(8) $\\lim_{x\\to0^-}[2^{1/x}-\\sin(3x-\\pi/4)]$。",
    "answerMd": "(1) $\\frac14$。\n\n(2) $8\\sqrt3$。\n\n(3) $\\frac32$。\n\n(4) $\\frac19$。\n\n(5) $3$。\n\n(6) $\\frac12$。\n\n(7) $2+\\frac\\pi2$。\n\n(8) $\\frac{\\sqrt2}2$。",
    "analysisMd": "**(1)** 乘以共轭后约去 $x-3$，得到 $1/(\\sqrt{1+x}+2)\\to1/4$。\n\n**(2)** 分母乘共轭后的平方差是 $x-2$。约分后原式等于 $(x+2)(\\sqrt{x^2+x-3}+\\sqrt{x^2-1})$，代入为 $4(2\\sqrt3)$。\n\n**(3)** 设 $t=(1+x)^{1/6}\\to1$，原式是 $(t^3-1)/(t^2-1)=(t^2+t+1)/(t+1)$，故极限 $3/2$。\n\n**(4)** 令 $t=\\sqrt[3]x$，分子 $(t-1)^2$，分母 $(t-1)^2(t^2+t+1)^2$，约分取 $t\\to1$。\n\n**(5)** 同除以正数 $x$ 得 $(1-1/x+\\sqrt{4+1/x-1/x^2})/\\sqrt{1+1/x^2}\\to3$。\n\n**(6)** 乘共轭得 $-x/(\\sqrt{x^2-x}-x)$。因为 $x<0$，根式为 $-x\\sqrt{1-1/x}$，故比值为 $1/(\\sqrt{1-1/x}+1)\\to1/2$。\n\n**(7)** 对数项趋于2；$1/x\\to+\\infty$，反正切项趋于 $\\pi/2$。\n\n**(8)** $1/x\\to-\\infty$，第一项趋0；正弦项趋于 $-\\sqrt2/2$，注意前面的减号。",
    "knowledgePoints": [
      "函数连续性",
      "函数极限"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      65
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-e7384853cd5277031eae2dfd",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-4",
    "sectionId": "1-4",
    "number": "7",
    "title": "间断点分类",
    "stemMd": "求间断点与类型：(1) $(1-x)/(1+x)^2$；(2) $\\sin x/(x^2-1)$；(3) $(x+1)/\\sin x$；(4) $(x^2-1)/(x^2+3x+2)$。",
    "answerMd": "(1) $-1$，无穷间断；(2) $\\pm1$，均无穷间断；(3) $k\\pi$（$k\\in\\mathbb Z$），均无穷间断；(4) $-1$ 可去间断，$-2$ 无穷间断。无穷间断均属第二类，可去间断属第一类。",
    "analysisMd": "(1) 在 $-1$ 分子趋2，分母正向趋0，故趋 $+\\infty$。(2) 在 $\\pm1$，分子 $\\sin(\\pm1)\\ne0$，分母有一阶零点，至少一侧无界。(3) 正弦零点 $k\\pi$ 处，分子 $k\\pi+1\\ne0$，故无穷间断；$x=-1$ 时分母非零，是普通零点。(4) 在 $x\\ne-1,-2$ 约分为 $(x-1)/(x+2)$，$x\\to-1$ 极限 $-2$ 有限，而 $x\\to-2$ 分母趋0、分子趋 $-3$。",
    "knowledgePoints": [
      "函数连续性",
      "函数极限"
    ],
    "difficulty": "进阶",
    "type": "判断",
    "sourcePages": [
      65,
      66
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-2126228f0b6a1c241963b89a",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-4",
    "sectionId": "1-4",
    "number": "8",
    "title": "极限函数与间断点",
    "stemMd": "设 $f(x)=\\lim_{n\\to\\infty}\\dfrac{x^{2n}-1}{x^{2n}+1}\\,x$，求间断点及类型。",
    "answerMd": "$f(x)=\\begin{cases}x,&|x|>1,\\\\0,&x=\\pm1,\\\\-x,&|x|<1.\\end{cases}$ 间断点为 $\\pm1$，均为第一类跳跃间断点。",
    "analysisMd": "$|x|>1$ 时分子分母同除以 $x^{2n}$，比值趋1；$|x|<1$ 时幂趋0，比值趋 $-1$；$x=\\pm1$ 时分子恒0。最后都要乘式外的 $x$。在 $-1$ 处，左极限 $-1$、右极限1；在1处，左极限 $-1$、右极限1。两点点值为0，左右极限有限而不等。",
    "knowledgePoints": [
      "函数连续性",
      "函数极限"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      66
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-25aea3c2fe36c60845739033",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-4",
    "sectionId": "1-4",
    "number": "9",
    "title": "参数间断点",
    "stemMd": "确定 $a,b$ 使 $f(x)=(x-b)/[(x-a)(x-1)]$：(1) 在0有无穷间断；(2) 在1有可去间断。",
    "answerMd": "(1) $a=0,b\\ne0$；(2) $a\\ne1,b=1$。",
    "analysisMd": "(1) 分母在0为零必须 $a=0$；若 $b=0$，零因子抵消后仅为可去间断，因此须 $b\\ne0$。(2) 要抵消 $x-1$，必须 $b=1$。此时约分为 $1/(x-a)$，在1极限有限要求 $a\\ne1$。",
    "knowledgePoints": [
      "函数连续性",
      "函数极限"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      66
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-3ebcebf73f1e542f6ca7cb81",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-4",
    "sectionId": "1-4",
    "number": "10",
    "title": "闭区间有界性",
    "stemMd": "设 $f$ 在 $[a,b)$ 连续，且 $\\lim_{x\\to b^-}f(x)=L$ 存在，证明它在 $[a,b)$ 有界。",
    "answerMd": "有界。这里极限存在指有限极限。",
    "analysisMd": "取 $\\varepsilon=1$，存在 $0<\\delta<b-a$ 使 $b-\\delta<x<b$ 时 $|f(x)-L|<1$，于是 $|f(x)|<|L|+1$。在闭区间 $[a,b-\\delta/2]$ 上，由连续性得 $|f|\\le M$。这两区间覆盖 $[a,b)$，所以全区间有界于 $\\max(M,|L|+1)$。",
    "knowledgePoints": [
      "函数连续性",
      "函数极限"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      66
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-3b76240c8375619900207c37",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-4",
    "sectionId": "1-4",
    "number": "11",
    "title": "无穷远有界性",
    "stemMd": "设 $f$ 在全实轴连续，且 $x\\to\\infty$ 时 $f(x)$ 的极限存在，证明全实轴有界。",
    "answerMd": "有界；原题无正负号的 $x\\to\\infty$ 按 $|x|\\to\\infty$ 理解，须同时控制两端。",
    "analysisMd": "设该有限极限为 $L$。取 $R>0$，使 $|x|>R$ 时 $|f(x)-L|<1$，从而 $|f(x)|<|L|+1$。闭区间 $[-R,R]$ 上连续，故 $|f|\\le M$。取两界的最大值即可。若只假设 $x\\to+\\infty$ 的极限存在，结论不一定成立，例如 $e^{-x}$。",
    "knowledgePoints": [
      "函数连续性",
      "函数极限"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      66
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-745c5b10e25a30628c8201c2",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-4",
    "sectionId": "1-4",
    "number": "12",
    "title": "介值定理",
    "stemMd": "设 $f$ 在 $[a,b]$ 连续，$f(a)<a,f(b)>b$，证明存在 $\\xi\\in(a,b)$ 使 $f(\\xi)=\\xi$。",
    "answerMd": "存在这样的 $\\xi$。",
    "analysisMd": "令 $g(x)=f(x)-x$，则 $g$ 连续，且 $g(a)<0,g(b)>0$。由零点定理存在开区间内 $g(\\xi)=0$，即 $f(\\xi)=\\xi$。",
    "knowledgePoints": [
      "函数连续性",
      "函数极限"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      66
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-67519342647318588d01ab38",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-4",
    "sectionId": "1-4",
    "number": "13",
    "title": "零点定理",
    "stemMd": "证明方程 $x=a\\sin x+b$（$a>0,b>0$）至少有一个不超过 $a+b$ 的正根。",
    "answerMd": "存在 $\\xi\\in(0,a+b]$ 满足方程。",
    "analysisMd": "令 $g(x)=x-a\\sin x-b$，在 $[0,a+b]$ 连续。$g(0)=-b<0$，$g(a+b)=a[1-\\sin(a+b)]\\ge0$。若后一值为0，端点就是所求正根；否则由零点定理在 $(0,a+b)$ 有根。",
    "knowledgePoints": [
      "函数连续性",
      "函数极限"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      66
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-7968438b02f479bea1af12bb",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-4",
    "sectionId": "1-4",
    "number": "14",
    "title": "连续可加函数",
    "stemMd": "若 $f$ 在0连续，$f(0)=0$，且任意实数 $x,y$ 满足 $f(x+y)=f(x)+f(y)$，证明 $f$ 在全实轴连续。",
    "answerMd": "$f$ 在每个实数点连续。",
    "analysisMd": "任取 $x_0$，由加法关系 $f(x_0+h)-f(x_0)=f(h)$。当 $h\\to0$，0处连续性给出 $f(h)\\to f(0)=0$，故 $\\lim_{x\\to x_0}f(x)=f(x_0)$。$x_0$ 任意，结论成立。题目要求证明连续性，不需要先证明线性。",
    "knowledgePoints": [
      "函数连续性",
      "函数极限"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      66
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-1d56452cc9c97da1298decba",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-5",
    "sectionId": "1-5",
    "number": "1",
    "title": "重要极限计算",
    "stemMd": "计算下列极限：\n\n(1) $\\lim_{x\\to0}\\frac{\\tan2x}{\\sin x}$。\n\n(2) $\\lim_{x\\to0}\\frac{\\sin5x}{\\sin2x}$。\n\n(3) $\\lim_{x\\to0}\\frac{\\arcsin x}{x}$。\n\n(4) $\\lim_{x\\to a}\\frac{\\sin x-\\sin a}{x-a}$。\n\n(5) $\\lim_{x\\to-2}\\frac{\\tan(\\pi x)}{x+2}$。\n\n(6) $\\lim_{x\\to0}\\frac{\\tan x-\\sin x}{x^3}$。\n\n(7) $\\lim_{x\\to0}\\frac{x-\\sin x}{x+\\sin3x}$。\n\n(8) $\\lim_{x\\to1}\\frac{1-x^2}{\\sin\\pi x}$。\n\n(9) $\\lim_{x\\to0}\\frac{1-\\sqrt{\\cos x}}{x^2}$。\n\n(10) $\\lim_{x\\to\\infty}\\left(\\frac{x}{1+x}\\right)^x$。\n\n(11) $\\lim_{x\\to\\infty}\\left(\\frac{2+x}{x-3}\\right)^x$。\n\n(12) $\\lim_{x\\to0}(1+x/2)^{1/x}$。\n\n(13) $\\lim_{n\\to\\infty}(1-x/n)^n$。\n\n(14) $\\lim_{x\\to1}x^{1/(1-x)}$。\n\n(15) $\\lim_{x\\to0}(\\cos2x)^{1/\\sin^2x}$。\n\n(16) $\\lim_{n\\to\\infty}\\left(\\frac{n+x}{n-1}\\right)^n$。\n\n(17) $\\lim_{x\\to0}(1-3x)^{2/\\sin x}$。\n\n(18) $\\lim_{n\\to\\infty}(1+1/n+1/n^2)^n$。",
    "answerMd": "(1) $2$。\n\n(2) $\\frac52$。\n\n(3) $1$。\n\n(4) $\\cos a$。\n\n(5) $\\pi$。\n\n(6) $\\frac12$。\n\n(7) $0$。\n\n(8) $\\frac2\\pi$。\n\n(9) $\\frac14$。\n\n(10) $e^{-1}$。\n\n(11) $e^5$。\n\n(12) $e^{1/2}$。\n\n(13) $e^{-x}$。\n\n(14) $e^{-1}$。\n\n(15) $e^{-2}$。\n\n(16) $e^{x+1}$。\n\n(17) $e^{-6}$。\n\n(18) $e$。",
    "analysisMd": "**(1)** 写成 $[\\tan2x/(2x)]\\,[x/\\sin x],2$，两个比值均趋1。\n\n**(2)** 补出 $5x,2x$，得到 $(\\sin5x/(5x))/ (\\sin2x/(2x))\\cdot5/2$。\n\n**(3)** 令 $t=\\arcsin x\\to0$，则 $x=\\sin t$，原式 $t/\\sin t\\to1$。\n\n**(4)** 和差化积后为 $\\cos((x+a)/2)\\,\\sin((x-a)/2)/((x-a)/2)$，取极限。\n\n**(5)** 令 $h=x+2$，$\\tan(\\pi x)=\\tan(\\pi h-2\\pi)=\\tan(\\pi h)$，故比值趋 $\\pi$。\n\n**(6)** 差化为 $\\tan x(1-\\cos x)$，再用 $1-\\cos x=2\\sin^2(x/2)$，极限为 $1\\cdot1/2$。\n\n**(7)** 上下同除以 $x$，分子趋 $1-1=0$，分母趋 $1+3=4$。\n\n**(8)** 令 $h=x-1$，原式为 $h(2+h)/\\sin(\\pi h)$，故趋 $2/\\pi$。\n\n**(9)** 有理化成 $(1-\\cos x)/[x^2(1+\\sqrt{\\cos x})]$，前一比值趋 $1/2$，后一因子趋2。\n\n**(10)** 取对数为 $-x\\ln(1+1/x)\\to-1$，再指数化；两端充分远处底数均为正。\n\n**(11)** 底数 $1+5/(x-3)$，对数 $x\\ln(1+5/(x-3))\\to5$。\n\n**(12)** 对数 $\\ln(1+x/2)/x=(1/2)\\ln(1+x/2)/(x/2)\\to1/2$。\n\n**(13)** $x$ 为固定参数。对数 $n\\ln(1-x/n)\\to-x$；充分大时底数正。\n\n**(14)** 对数为 $\\ln x/(1-x)=-\\ln(1+(x-1))/(x-1)\\to-1$。\n\n**(15)** 对数 $\\ln(1-2\\sin^2x)/\\sin^2x\\to-2$，应用 $\\ln(1+u)/u\\to1$。\n\n**(16)** 底数 $1+(x+1)/(n-1)$，对数 $n\\ln(1+(x+1)/(n-1))\\to x+1$。\n\n**(17)** 原书指数为 $2/\\sin x$，没有平方。对数 $2\\ln(1-3x)/\\sin x= -6[\\ln(1-3x)/(-3x)][x/\\sin x]\\to-6$。\n\n**(18)** 设 $u_n=1/n+1/n^2$，则对数为 $nu_n\\,[\\ln(1+u_n)/u_n]\\to1\\cdot1=1$。",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      75,
      76
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-793c23d8dfdfe9d3291dbb0d",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-5",
    "sectionId": "1-5",
    "number": "2",
    "title": "参数极限",
    "stemMd": "已知 $\\lim_{x\\to\\infty}[(x+2a)/(x-2a)]^x=8$，求 $a$。",
    "answerMd": "$a=3\\ln2/4$。",
    "analysisMd": "底数为 $1+4a/(x-2a)$，其幂的对数趋 $4a$（$a=0$ 时也成立）。于是 $e^{4a}=8$，解得 $a=\\ln8/4=3\\ln2/4$。",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      76
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-0bdbb033dd799b1130f30d40",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-5",
    "sectionId": "1-5",
    "number": "3",
    "title": "幂和极限",
    "stemMd": "设 $a>b>c>0$，求 $\\lim_{n\\to\\infty}(a^n+b^n+c^n)^{1/n}$。",
    "answerMd": "$a$。",
    "analysisMd": "由 $a^n<a^n+b^n+c^n<3a^n$ 得 $a<(a^n+b^n+c^n)^{1/n}<a3^{1/n}$。两侧均趋 $a$，夹逼得到结果。",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      76
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-a9a09ab07ce28dedca8fc1df",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-5",
    "sectionId": "1-5",
    "number": "4",
    "title": "夹逼收敛",
    "stemMd": "设 $u_n=\\sum_{k=1}^n1/(3^k+1)$，用极限存在准则证明收敛。",
    "answerMd": "数列收敛。",
    "analysisMd": "增量 $u_{n+1}-u_n=1/(3^{n+1}+1)>0$，故严格递增。又 $0<u_n<\\sum_{k=1}^n3^{-k}=(1-3^{-n})/2<1/2$，有上界。由单调有界准则收敛。本题无需求出精确极限。",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      76
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-0beb4e869759e66b26da9ce6",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-5",
    "sectionId": "1-5",
    "number": "5",
    "title": "变上限极限函数",
    "stemMd": "设 $f(x)=\\lim_{t\\to x}[(x-1)/(t-1)]^{1/(x-t)}$，求其表达式。",
    "answerMd": "$f(x)=e^{1/(x-1)}$，$x\\ne1$；$x=1$ 时原极限的实数幂不能在双侧邻域内定义。",
    "analysisMd": "固定 $x\\ne1$，令 $h=t-x\\to0$。在足够小邻域内底数正，其对数为 $(-1/h)\\ln[1/(1+h/(x-1))]=\\ln(1+h/(x-1))/h\\to1/(x-1)$。指数化即得。原草稿在此处漏了两个负号相消。",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      76
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-49be94ef45b4e136bb07e5fb",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-6",
    "sectionId": "1-6",
    "number": "1",
    "title": "无穷小与无穷大",
    "stemMd": "下列函数在什么趋近过程中是无穷小，什么过程中是无穷大？(1) $1/x^3$；(2) $1/(x+1)$；(3) $\\tan x$；(4) $\\ln x$。",
    "answerMd": "(1) $|x|\\to\\infty$ 时为无穷小，$x\\to0$ 时为无穷大；(2) $|x|\\to\\infty$ 时为无穷小，$x\\to-1$ 时为无穷大；(3) $x\\to k\\pi$ 时为无穷小，$x\\to k\\pi+\\pi/2$ 时为无穷大，$k\\in\\mathbb Z$；(4) $x\\to1$ 时为无穷小，$x\\to0^+$ 或 $x\\to+\\infty$ 时为无穷大。",
    "analysisMd": "无穷大按绝对值趋无穷理解。(1) $|1/x^3|=|x|^{-3}$，分别考查分母趋无穷和趋0。(2) 同理看 $|x+1|$。(3) 在 $k\\pi$ 正弦趋0、余弦趋 $(-1)^k\\ne0$；在 $k\\pi+\\pi/2$ 余弦趋0、正弦非零，正切左右可以异号，但绝对值趋无穷。(4) $\\ln1=0$；$x\\to0^+$ 时对数趋 $-\\infty$，$x\\to+\\infty$ 时趋 $+\\infty$。对数的实数定义域必须 $x>0$。",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "进阶",
    "type": "判断",
    "sourcePages": [
      80,
      81
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-3966b5b5f238dd4d89dbfb10",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-6",
    "sectionId": "1-6",
    "number": "2",
    "title": "无穷小比较",
    "stemMd": "验证：(1) $x\\to1$ 时 $1-\\sqrt x$ 与 $1-x$ 同阶；(2) $x\\to0$ 时 $(1-\\cos x)^2$ 比 $x^2$ 高阶；(3) $x\\to1$ 时 $(1-x^3)/(2+x)\\sim1-x$。",
    "answerMd": "三项关系成立；对应比值极限依次为 $1/2,0,1$。",
    "analysisMd": "(1) 有理化后 $(1-\\sqrt x)/(1-x)=1/(1+\\sqrt x)\\to1/2$，非零有限，所以同阶但不等价。(2) $(1-\\cos x)^2/x^2=4\\sin^4(x/2)/x^2=(x^2/4)[\\sin(x/2)/(x/2)]^4\\to0$。(3) 作比并约去 $1-x$ 后为 $(1+x+x^2)/(2+x)\\to3/3=1$。",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      81
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-389bee89340dcd9a7d3d7f00",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-6",
    "sectionId": "1-6",
    "number": "3",
    "title": "确定阶数",
    "stemMd": "求 $\\alpha$ 使下列函数在 $x\\to0$ 时与 $x^\\alpha$ 同阶：(1) $\\sin2x-2\\sin x$；(2) $1/(1+x)-(1-x)$；(3) $\\sqrt{1+\\tan x}-\\sqrt{1-\\sin x}$；(4) $\\sqrt[3]{3x^2-4x^3}$。",
    "answerMd": "依次为 $3,2,1,2/3$；对应非零比值极限为 $-1,1,1,\\sqrt[3]3$。",
    "analysisMd": "(1) 化为 $2\\sin x(\\cos x-1)\\sim2x(-x^2/2)=-x^3$。(2) 通分恰为 $x^2/(1+x)\\sim x^2$。(3) 有理化成 $(\\tan x+\\sin x)/(\\sqrt{1+\\tan x}+\\sqrt{1-\\sin x})\\sim2x/2=x$。(4) 按实数幂 $x^{2/3}=|x|^{2/3}$，比值是 $\\sqrt[3]{3-4x}\\to\\sqrt[3]3$。同阶允许非零负系数，不要求比值为1。",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      81
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-97d091b134eb44c238baa285",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-6",
    "sectionId": "1-6",
    "number": "4",
    "title": "等价无穷小和",
    "stemMd": "当 $x\\to x_0$，$\\alpha_1\\sim\\alpha_2,\\beta_1\\sim\\beta_2$，且 $L=\\lim\\alpha_2/\\beta_2$ 存在且不为 $-1$。证明 $\\alpha_1+\\beta_1\\sim\\alpha_2+\\beta_2$。",
    "answerMd": "在题设条件下等价关系成立。",
    "analysisMd": "把和的比值写成 $\\dfrac{(\\alpha_1/\\alpha_2)(\\alpha_2/\\beta_2)+\\beta_1/\\beta_2}{\\alpha_2/\\beta_2+1}$。分子趋 $L+1$，分母趋同一个非零数 $L+1$，所以商趋1。$L\\ne-1$ 防止两个主项抵消；没有这个条件不能随意将和中的各项作等价替换。",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      81
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-dee1b9de8c21f2cb1e505bfd",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-6",
    "sectionId": "1-6",
    "number": "5",
    "title": "等价替换极限",
    "stemMd": "计算下列极限：\n\n(1) $\\lim_{x\\to0}\\frac1x\\arcsin\\frac{x}{\\sqrt{1-x^2}}$。\n\n(2) $\\lim_{x\\to1}\\frac{\\ln x}{1-x}$。\n\n(3) $\\lim_{x\\to0}\\frac{\\cos x-\\cos2x}{1-\\cos x}$。\n\n(4) $\\lim_{x\\to0}\\frac{e^{2x}-1}{\\ln(1+x)}$。\n\n(5) $\\lim_{x\\to0}\\frac{x^2\\tan x}{\\sqrt{1-x^2}-1}$。\n\n(6) $\\lim_{x\\to0}\\frac{1-\\cos x}{(e^x-1)\\ln(1+x)}$。\n\n(7) $\\lim_{x\\to0}\\frac{\\ln\\cos(ax)}{\\ln\\cos(bx)}$。\n\n(8) $\\lim_{x\\to0}\\frac{\\sqrt{1+x\\sin x}-1}{e^{x^2}-1}$。\n\n(9) $\\lim_{n\\to\\infty}n^2(1-\\cos(\\pi/n))$。\n\n(10) $\\lim_{x\\to0}\\frac{e^x-e^{\\sin x}}{x-\\sin x}$。\n\n(11) $\\lim_{x\\to\\infty}\\frac{x\\arctan(1/x)}{x-\\cos x}$。\n\n(12) $\\lim_{x\\to+\\infty}(x-1)(e^{1/x}-1)$。",
    "answerMd": "(1) $1$。\n\n(2) $-1$。\n\n(3) $3$。\n\n(4) $2$。\n\n(5) $0$。\n\n(6) $\\frac12$。\n\n(7) $\\frac{a^2}{b^2}\\quad(b\\ne0)$。\n\n(8) $\\frac12$。\n\n(9) $\\frac{\\pi^2}2$。\n\n(10) $1$。\n\n(11) $0$。\n\n(12) $1$。",
    "analysisMd": "**(1)** 令 $u=x/\\sqrt{1-x^2}\\to0$。原式 $(\\arcsin u/u)(1/\\sqrt{1-x^2})\\to1$。\n\n**(2)** $\\ln x=\\ln(1+(x-1))\\sim x-1$，除以 $-(x-1)$ 得 $-1$。\n\n**(3)** 分子 $2\\sin(3x/2)\\sin(x/2)\\sim3x^2/2$，分母 $\\sim x^2/2$。\n\n**(4)** 分子 $\\sim2x$，分母 $\\sim x$，故比值趋2。\n\n**(5)** 分母 $\\sim-x^2/2$，分子 $\\sim x^3$，比值 $\\sim-2x\\to0$；也可有理化后直接约分。\n\n**(6)** 分子 $\\sim x^2/2$，分母为两个等价于 $x$ 的因子之积，故比值 $1/2$。\n\n**(7)** $\\ln\\cos(ax)=\\ln[1+(\\cos ax-1)]\\sim-a^2x^2/2$（$a=0$ 时分子恒0）。分母同理。原式有意义须 $b\\ne0$，并在0附近余弦为正。\n\n**(8)** 分子 $\\sim x\\sin x/2\\sim x^2/2$，分母 $\\sim x^2$。\n\n**(9)** $1-\\cos(\\pi/n)\\sim\\pi^2/(2n^2)$，乘回 $n^2$。\n\n**(10)** 提取 $e^{\\sin x}$，成为 $e^{\\sin x}[e^{x-\\sin x}-1]/(x-\\sin x)$。令 $u=x-\\sin x\\to0$，第二个比值趋1，第一因子也趋1。\n\n**(11)** 上下同除以 $x$，得 $\\arctan(1/x)/(1-\\cos x/x)$，分子趋0、分母趋1。\n\n**(12)** $e^{1/x}-1\\sim1/x$，故原式与 $(x-1)/x\\to1$ 有相同极限。",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      81
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-0960f88dffee7d083fadc366",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-6",
    "sectionId": "1-6",
    "number": "6",
    "title": "等价关系性质",
    "stemMd": "设 $\\alpha,\\beta,\\gamma$ 都是 $x\\to x_0$ 时的无穷小，证明等价关系的自反性、对称性、传递性。",
    "answerMd": "在相应比值有定义的去心邻域内，三种性质都成立。",
    "analysisMd": "自反性：$\\alpha/\\alpha=1$，故 $\\alpha\\sim\\alpha$。对称性：若 $\\alpha/\\beta\\to1$，取倒数得 $\\beta/\\alpha\\to1$。传递性：若 $\\alpha/\\beta\\to1,\\beta/\\gamma\\to1$，则 $\\alpha/\\gamma=(\\alpha/\\beta)(\\beta/\\gamma)\\to1$。这也是为什么等价无穷小可以连续替换。",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      81
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-857537b8ac5d1763504ba739",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "习题1-6",
    "sectionId": "1-6",
    "number": "7",
    "title": "阶的和",
    "stemMd": "设 $\\alpha=o((x-x_0)^n),\\beta=o((x-x_0)^m)$，$n,m\\in\\mathbb N^+,n\\le m$。证明 $\\alpha+\\beta=o((x-x_0)^n)$，并举例说明未必比 $(x-x_0)^m$ 高阶。",
    "answerMd": "和仍是相对 $(x-x_0)^n$ 的高阶无穷小；一般不能保证相对更高幂也高阶。",
    "analysisMd": "令 $h=x-x_0$，则 $(\\alpha+\\beta)/h^n=\\alpha/h^n+(\\beta/h^m)h^{m-n}\\to0+0=0$，因 $m-n\\ge0$。反例取 $n=1,m=2,\\alpha=h^2,\\beta=0$，满足原假设，但 $(\\alpha+\\beta)/h^2=1$，并非0。若 $n=m$，第一结论本身已经保证相对 $m$ 阶高阶，所以“未必”针对一般 $n<m$ 情形。",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      81
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-329fe9e0454f5c4834b26938",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "复习题一",
    "sectionId": "review-1",
    "number": "1",
    "title": "填空题",
    "stemMd": "填空：(1) $\\lim_{x\\to\\infty}(x^2+2x-\\sin x)/(2x^2+\\sin x)$；(2) $\\lim_{x\\to0}x^2\\sin(1/x)/\\sin x$；(3) $f(x)=(\\sqrt{1+x}-\\sqrt{1-x})/x$，为使0处连续应补充 $f(0)$ 为多少？(4) $f(x)=\\begin{cases}\\sin(bx)/x,&x<0,\\\\x^2-2x+2,&x\\ge0,\\end{cases}$ 为使0处连续求 $b$；(5) $y=1/\\ln|x|$ 有几个间断点？",
    "answerMd": "(1) $1/2$；(2) 0；(3) 1；(4) 2；(5) 3个：$-1,0,1$。",
    "analysisMd": "(1) 同除以 $x^2$，低次项及有界正弦项的比值趋0，得 $1/2$。(2) 写成 $(x/\\sin x)[x\\sin(1/x)]$，后项绝对值不超过 $|x|\\to0$，前项趋1。(3) 有理化后等于 $2/(\\sqrt{1+x}+\\sqrt{1-x})\\to1$。(4) 左极限为 $b$（$b=0$ 时也成立），右极限和点值为2，故 $b=2$。(5) 定义域排除0及 $\\ln|x|=0$ 的 $\\pm1$。在0处函数趋0，是可去间断；在 $\\pm1$ 附近分母趋0，为无穷间断。",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "基础",
    "type": "填空",
    "sourcePages": [
      81,
      82
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-fa1798159bbf133e2b4ad757",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "复习题一",
    "sectionId": "review-1",
    "number": "2",
    "title": "选择题",
    "stemMd": "(1) 设 $0<a<b$，$\\lim_{n\\to\\infty}\\sqrt[n]{a^n+b^n}$ 为：A. $a$；B. $b$；C. 1；D. $a+b$。\n\n(2) $\\lim_{x\\to0}(e^{|x|}-1)/x$：A. 等于1；B. 等于 $-1$；C. 等于0；D. 不存在。\n\n(3) $x\\to0$ 时哪项正确？A. $x^2+x^3=o(x^2)$；B. $x^2+x^3=o(x^3)$；C. $x^2+x^3=o(x)$；D. $x^2+x^3=o(x^4)$。\n\n(4) 当 $x\\to0$，$\\alpha=o(x^{n_1}),\\beta=o(x^{n_2}),n_1<n_2$，必有：A. $\\alpha+\\beta=o(x^{n_1})$；B. $o(x^{n_2})$；C. $o(x^{n_2-n_1})$；D. $o(x^{n_1+n_2})$。\n\n(5) $x\\to0$ 时 $\\frac23(\\cos x-\\cos2x)$ 是 $x^2$ 的：A. 高阶无穷小；B. 同阶但不等价；C. 低阶；D. 等价无穷小。\n\n(6) $\\lim_{x\\to1}5^{1/(x-1)}$：A. 0；B. $+\\infty$；C. 5；D. 不存在且不是无穷大。\n\n(7) 已知 $\\lim_{x\\to0}x/f(3x)=2$，则 $\\lim_{x\\to0}f(2x)/x$：A. $1/3$；B. $\\infty$；C. $1/2$；D. $1/6$。\n\n(8) 哪项正确？A. $\\lim_{x\\to\\infty}(1-1/x)^x=e$；B. $\\lim_{x\\to\\infty}(1+1/x)^{-x}=e$；C. $\\lim_{x\\to\\infty}(1-1/x)^{1-x}=e$；D. $\\lim_{x\\to\\infty}(1+1/x)^{2x}=e$。",
    "answerMd": "(1) B；(2) D；(3) C；(4) A；(5) D；(6) D；(7) A；(8) C。",
    "analysisMd": "(1) $b\\le\\sqrt[n]{a^n+b^n}\\le b2^{1/n}\\to b$，夹逼。\n\n(2) 右侧比值趋1，左侧 $|x|=-x$，比值趋 $-1$，双侧极限不存在。\n\n(3) 除以 $x$ 得 $x+x^2\\to0$；除以 $x^2$ 得 $1+x\\to1$；除以 $x^3$、$x^4$ 都不趋0，因此仅C。\n\n(4) 除以 $x^{n_1}$，得到趋0项加 $(\\beta/x^{n_2})x^{n_2-n_1}\\to0$，所以A成立。\n\n(5) $\\cos x-\\cos2x=2\\sin(3x/2)\\sin(x/2)\\sim3x^2/2$，乘 $2/3$ 后与 $x^2$ 比值趋1。\n\n(6) 左极限0、右极限 $+\\infty$；不仅双侧极限不存在，绝对值也不是双侧趋无穷。\n\n(7) 令 $t=3x$，得到 $f(t)/t\\to1/6$，故 $f(2x)/x=2[f(2x)/(2x)]\\to1/3$。\n\n(8) 四个表达式取对数的极限依次为 $-1,-1,1,2$，所以实际极限依次为 $e^{-1},e^{-1},e,e^2$，只有C正确。",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "基础",
    "type": "选择",
    "sourcePages": [
      82
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-325dd7b85299efdf7538a7b5",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "复习题一",
    "sectionId": "review-1",
    "number": "3",
    "title": "计算题",
    "stemMd": "计算下列极限：\n\n(1) $\\lim_{n\\to\\infty}\\frac{\\sqrt{2^n}+\\sqrt{3^n}}{\\sqrt{2^n}-\\sqrt{3^n}}$。\n\n(2) $\\lim_{n\\to\\infty}(\\sqrt{n^2+1}-\\sqrt{n^2-2n})$。\n\n(3) $\\lim_{x\\to0}\\frac{2-2\\cos x^2}{x^2\\sin x^2}$。\n\n(4) $\\lim_{x\\to0}(\\sec^2x)^{1/x^2}$。\n\n(5) $\\lim_{x\\to0}(1-\\cos x)\\cot x$。\n\n(6) $\\lim_{x\\to\\infty}\\left[\\tan(1/x)\\sin x+\\frac{2x^2+x+1}{x^2-1}\\right]$。\n\n(7) $\\lim_{x\\to\\infty}\\frac{\\sin(x^2)-x}{\\cos^2x-x}$。\n\n(8) $\\lim_{x\\to+\\infty}\\frac{3e^x-2e^{-x}}{2e^x+3e^{-x}}$。\n\n(9) $\\lim_{x\\to0}\\left(\\frac{2+e^{1/x}}{1+e^{4/x}}+\\frac{\\sin x}{|x|}\\right)$。\n\n(10) $\\lim_{x\\to\\infty}\\left(\\frac{x^2+a^2}{x^2-a^2}\\right)^{x^2}$。\n\n(11) $\\lim_{n\\to\\infty}(\\sqrt2\\,\\sqrt[4]2\\,\\sqrt[8]2\\cdots\\sqrt[2^n]2)$。\n\n(12) $\\lim_{n\\to\\infty}\\prod_{k=2}^{n}(1-1/k^2)$。\n\n(13) $\\lim_{n\\to\\infty}\\sum_{k=1}^{n}\\frac1{(2k-1)(2k+1)}$。\n\n(14) $\\lim_{n\\to\\infty}\\frac1n\\left[(x+a/n)+(x+2a/n)+\\cdots+(x+(n-1)a/n)\\right]$。\n\n(15) $\\lim_{n\\to\\infty}(a_1\\sqrt{n+1}+a_2\\sqrt{n+2}+a_3\\sqrt{n+3}),\\quad a_1+a_2+a_3=0$。\n\n(16) $\\lim_{n\\to\\infty}(1+x)(1+x^2)\\cdots(1+x^{2^n}),\\quad |x|<1$。",
    "answerMd": "(1) $-1$。\n\n(2) $1$。\n\n(3) $1$。\n\n(4) $e$。\n\n(5) $0$。\n\n(6) $2$。\n\n(7) $1$。\n\n(8) $\\frac32$。\n\n(9) $1$。\n\n(10) $e^{2a^2}$。\n\n(11) $2$。\n\n(12) $\\frac12$。\n\n(13) $\\frac12$。\n\n(14) $x+\\frac a2$。\n\n(15) $0$。\n\n(16) $\\frac1{1-x}$。",
    "analysisMd": "**(1)** 同除以 $3^{n/2}$，得到 $[(2/3)^{n/2}+1]/[(2/3)^{n/2}-1]\\to-1$。\n\n**(2)** 有理化为 $(2n+1)/(\\sqrt{n^2+1}+\\sqrt{n^2-2n})$，再同除以 $n$ 得极限 $2/2=1$。\n\n**(3)** 分子 $2(1-\\cos x^2)\\sim x^4$，分母 $x^2\\sin x^2\\sim x^4$，比值趋1。\n\n**(4)** 取对数 $-2\\ln(\\cos x)/x^2$；$\\ln\\cos x\\sim\\cos x-1\\sim-x^2/2$，所以对数趋1。\n\n**(5)** 原式为 $(1-\\cos x)\\cos x/\\sin x\\sim(x^2/2)/x=x/2\\to0$。\n\n**(6)** 第一项绝对值不超过 $|\\tan(1/x)|\\to0$；第二项同除以 $x^2$ 后趋2。\n\n**(7)** 上下同除以 $-x$，正弦和余弦平方有界，故分子、分母分别趋1。\n\n**(8)** 同除以 $e^x$，得到 $(3-2e^{-2x})/(2+3e^{-2x})\\to3/2$。\n\n**(9)** 原图两个指数分别为 **$1/x$ 和 $4/x$**。$x\\to0^+$ 时令 $u=e^{1/x}\\to\\infty$，分式 $(2+u)/(1+u^4)\\to0$，正弦项趋1；$x\\to0^-$ 时 $u\\to0$，分式趋2，正弦项趋 $-1$。两侧之和均趋1，所以双侧极限存在。原草稿将两个指数误写成同一个 $x/4$，现已据原图纠正。\n\n**(10)** 底数 $1+2a^2/(x^2-a^2)$，取对数并用 $\\ln(1+u)\\sim u$ 得极限 $2a^2$；$a=0$ 时原式恒1也符合。\n\n**(11)** 乘积是 $2^{1/2+1/4+\\cdots+1/2^n}=2^{1-2^{-n}}\\to2$。\n\n**(12)** 每项拆成 $(k-1)(k+1)/k^2$，连乘约分得 $(1/n)((n+1)/2)=(n+1)/(2n)\\to1/2$。\n\n**(13)** 裂项 $1/[(2k-1)(2k+1)]=\\frac12[1/(2k-1)-1/(2k+1)]$，和为 $\\frac12(1-1/(2n+1))$。\n\n**(14)** 注意一共 $n-1$ 项。和除以 $n$ 后为 $(n-1)x/n+a(n-1)n/(2n^2)\\to x+a/2$。\n\n**(15)** 利用系数和为0减去 $\\sqrt n\\sum a_k$，表达式为 $\\sum_{k=1}^3a_k(\\sqrt{n+k}-\\sqrt n)=\\sum_{k=1}^3ka_k/(\\sqrt{n+k}+\\sqrt n)$。每一项趋0，有限项之和趋0。\n\n**(16)** 用平方差反复相消：$(1-x)\\prod_{k=0}^n(1+x^{2^k})=1-x^{2^{n+1}}$。因为 $|x|<1$，右边趋1，且 $1-x\\ne0$。",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "综合",
    "type": "计算",
    "sourcePages": [
      82,
      83
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-b795d50f2abe5c52a36aa0e9",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "复习题一",
    "sectionId": "review-1",
    "number": "4",
    "title": "间断点",
    "stemMd": "确定 $f(x)=\\lim_{n\\to\\infty}(x^{2n+1}+1)/(x^{2n+1}-x^{n+1}+x)$ 的间断点及类型，并作出图像。",
    "answerMd": "$f(x)=\\begin{cases}1,&|x|>1,\\\\0,&x=-1,\\\\2,&x=1,\\\\1/x,&0<|x|<1.\\end{cases}$ $x=0$ 无定义。间断点：$-1$ 为跳跃间断，0为无穷间断，1为可去间断。",
    "analysisMd": "当 $|x|>1$，分子分母同除以 $x^{2n+1}$ 得比值趋1；当 $0<|x|<1$，幂项趋0，得到 $1/x$。$x=-1$ 时分子为0、分母为 $-2-(-1)^{n+1}\\ne0$，故值0；$x=1$ 时原比值恒2；$x=0$ 时分母恒0，不能定义。\n\n在 $-1$ 处左极限1、右极限 $-1$，是跳跃间断；在0处左右为 $-\\infty,+\\infty$，是无穷间断；在1处两侧极限均1，点值2，是可去间断。\n\n作图：在 $x<-1$ 和 $x>1$ 画水平直线 $y=1$；在 $(-1,0)$ 与 $(0,1)$ 画双曲线 $y=1/x$。$(-1,1),(-1,-1),(1,1)$ 用空心点，$(-1,0),(1,2)$ 用实心点；$x=0$ 为竖直渐近线。\n\n![复习题一第4题函数图像：空心点表示排除，实心点表示实际函数值](data:image/png;base64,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)",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      83
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-38add9f7b8f3a2ec4a34671b",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "复习题一",
    "sectionId": "review-1",
    "number": "5",
    "title": "连续参数",
    "stemMd": "设 $f(x)=\\begin{cases}a+\\arccos x,&-1<x<1,\\\\b,&x=-1,\\\\\\sqrt{x^2-1},&x<-1.\\end{cases}$ 求常数 $a,b$ 使它在 $x=-1$ 连续。",
    "answerMd": "$a=-\\pi,b=0$。",
    "analysisMd": "左极限为 $\\sqrt{(-1)^2-1}=0$；右极限为 $a+\\arccos(-1)=a+\\pi$。连续要求 $0=a+\\pi=b$，解得所列值。",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      83
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-f80840579d83a9e1d24a89bb",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "复习题一",
    "sectionId": "review-1",
    "number": "6",
    "title": "介值定理",
    "stemMd": "设 $a>0$，$f$ 在 $[0,2a]$ 连续，且 $f(0)=f(2a)$。证明 $(0,2a)$ 内至少存在一点 $\\xi$，使 $f(\\xi)=f(a+\\xi)$。",
    "answerMd": "可取 $\\xi\\in(0,a]$，从而满足题设范围且两个自变量都在定义域内。",
    "analysisMd": "令 $g(x)=f(x)-f(a+x)$，在 $[0,a]$ 连续。$g(0)=f(0)-f(a)$，$g(a)=f(a)-f(2a)=-g(0)$。若 $g(0)\\ne0$，两端异号，存在 $\\xi\\in(0,a)$ 使 $g(\\xi)=0$；若 $g(0)=0$，则 $g(a)=0$，可取 $\\xi=a$。这也避免直接取0而不满足原题开区间的疏漏。",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      83
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-6c7886a40da2a0b4c2f5a906",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "复习题一",
    "sectionId": "review-1",
    "number": "7",
    "title": "零点",
    "stemMd": "证明方程 $\\sin x+x+1=0$ 在 $(-\\pi/2,\\pi/2)$ 内至少有一个实根。",
    "answerMd": "至少有一个实根。",
    "analysisMd": "令 $g(x)=\\sin x+x+1$，它在 $[-\\pi/2,\\pi/2]$ 连续，$g(-\\pi/2)=-\\pi/2<0$，$g(\\pi/2)=2+\\pi/2>0$。由零点定理，根位于开区间内。",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      83
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-400a835a569bb47cabfde17f",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "复习题一",
    "sectionId": "review-1",
    "number": "8",
    "title": "连续非零",
    "stemMd": "若 $f$ 在 $x_0$ 连续且 $f(x_0)\\ne0$，证明存在邻域 $U(x_0;\\delta)$，使其中所有 $x$ 都满足 $f(x)\\ne0$。",
    "answerMd": "存在这样的 $\\delta>0$。",
    "analysisMd": "取 $\\varepsilon=|f(x_0)|/2>0$。由连续性，存在 $\\delta>0$，当 $|x-x_0|<\\delta$ 时 $|f(x)-f(x_0)|<|f(x_0)|/2$。由反三角不等式 $|f(x)|\\ge|f(x_0)|-|f(x)-f(x_0)|>|f(x_0)|/2>0$，得证。",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      83
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-718f23f7f246fde2b09c3650",
    "chapter": "01",
    "chapterTitle": "函数与极限",
    "section": "复习题一",
    "sectionId": "review-1",
    "number": "9",
    "title": "递推数列",
    "stemMd": "已知 $u_1=1$，$u_n=1+u_{n-1}/(1+u_{n-1})$（$n=2,3,\\ldots$）。证明收敛并求极限。",
    "answerMd": "$\\lim u_n=(1+\\sqrt5)/2$。",
    "analysisMd": "归纳可得 $u_n>0$，且递推右端在正数时属于 $(1,2)$，所以数列有上界2。$u_2=3/2>u_1$；函数 $T(t)=1+t/(1+t)$ 在正数上严格递增（若 $v>u>0$，则 $T(v)-T(u)=(v-u)/[(1+u)(1+v)]>0$），由归纳 $u_{n+1}>u_n$。单调有界所以存在极限 $L\\in[1,2]$。取极限得 $L=1+L/(1+L)$，即 $L^2-L-1=0$；排除负根得到结果。",
    "knowledgePoints": [
      "极限",
      "无穷小"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      83
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-52bc40dcf1eddd9f6263675f",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-1",
    "sectionId": "2-1",
    "number": "1",
    "title": "习题2-1 第",
    "stemMd": "按导数的定义，求下列函数的导数：(1) $y=ax+b$；(2) $y=\\cos x$；(3) $y=\\sqrt{x}$（$x>0$）。",
    "answerMd": "(1) $y'=a$；(2) $y'=-\\sin x$；(3) $y'=1/(2\\sqrt{x})$。",
    "analysisMd": "$(1)$ 对任意$x$，差商为 $\\frac{f(x+\\Delta x)-f(x)}{\\Delta x}=\\frac{a(x+\\Delta x)+b-(ax+b)}{\\Delta x}=a$，故取极限得 $y'=a$。$(2)$ 差商为 $\\frac{\\cos(x+\\Delta x)-\\cos x}{\\Delta x}=-2\\sin(x+\\Delta x/2)\\frac{\\sin(\\Delta x/2)}{\\Delta x}$；因 $\\lim_{u\\to0}\\sin u/u=1$，得 $y'=-\\sin x$。$(3)$ 当$x>0$时，差商有理化为 $\\frac{1}{\\sqrt{x+\\Delta x}+\\sqrt{x}}$，取 $\\Delta x\\to0$ 得 $y'=1/(2\\sqrt{x})$。",
    "knowledgePoints": [
      "导数定义",
      "可导性"
    ],
    "difficulty": "基础",
    "type": "计算或证明",
    "sourcePages": [
      90,
      91
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-4c4200bd0cf3ca23618b3527",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-1",
    "sectionId": "2-1",
    "number": "2",
    "title": "习题2-1 第",
    "stemMd": "求解：(1) $f(x)=g(a+bx)-g(a-bx)$，其中$g$在全实轴有定义且在$x=a$处可导，求$f'(0)$；(2) $f(x)=x|x|$，求$f'(0)$。",
    "answerMd": "(1) $f'(0)=2bg'(a)$；(2) $f'(0)=0$。",
    "analysisMd": "$(1)$按定义$f'(0)=\\lim_{h\\to0}[g(a+bh)-g(a-bh)]/h$。令$u=bh$，差商为$b[g(a+u)-g(a-u)]/u$，两项分别展开为$g'(a)$和$-g'(a)$，故得$2bg'(a)$；$b=0$时函数恒为零。$(2)$$f'(0)=\\lim_{h\\to0}h|h|/h=\\lim_{h\\to0}|h|=0$。",
    "knowledgePoints": [
      "导数定义",
      "可导性"
    ],
    "difficulty": "基础",
    "type": "计算或证明",
    "sourcePages": [
      90,
      91
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-61e4e697d911c25f57429ee5",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-1",
    "sectionId": "2-1",
    "number": "3",
    "title": "习题2-1 第",
    "stemMd": "物体直线运动规律为$s=3t^2$（m），求$t=2$（s）时的速度。",
    "answerMd": "$v=s'(t)=6t$，故$v(2)=12\\,\\mathrm{m/s}$。",
    "analysisMd": "瞬时速度是位移函数对时间的导数，代入$t=2$。",
    "knowledgePoints": [
      "导数定义",
      "可导性"
    ],
    "difficulty": "基础",
    "type": "计算或证明",
    "sourcePages": [
      90,
      91
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-846537a594bf173f59f87478",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-1",
    "sectionId": "2-1",
    "number": "4",
    "title": "习题2-1 第",
    "stemMd": "求曲线$y=\\sin x$在$x=\\pi/4$处的切线方程和法线方程。",
    "answerMd": "切线：$y-\\sqrt2/2=(\\sqrt2/2)(x-\\pi/4)$；法线：$y-\\sqrt2/2=-\\sqrt2(x-\\pi/4)$。",
    "analysisMd": "点为$(\\pi/4,\\sqrt2/2)$，斜率$y'=\\cos(\\pi/4)=\\sqrt2/2$，法线斜率为其负倒数。",
    "knowledgePoints": [
      "导数定义",
      "可导性"
    ],
    "difficulty": "基础",
    "type": "计算或证明",
    "sourcePages": [
      90,
      91
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-e8918856165e29fc373585ee",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-1",
    "sectionId": "2-1",
    "number": "5",
    "title": "习题2-1 第",
    "stemMd": "已知函数$f(x)$在点$x=0$可导。根据导数的定义，指出下列各题中的$A$表示什么：$(1)\\ A=\\lim_{\\Delta x\\to0}[f(x-\\Delta x)-f(x)]/\\Delta x$；$(2)\\ A=\\lim_{h\\to0}[f(x_0+h)-f(x_0-h)]/h$；$(3)\\ A=\\lim_{x\\to0}f(x)/x$，且已知$f(0)=0$。",
    "answerMd": "$(1)\\ A=-f'(x)$；$(2)\\ A=2f'(x_0)$；$(3)\\ A=f'(0)$。",
    "analysisMd": "$(1)$令$h=-\\Delta x$，则差商为$-[f(x+h)-f(x)]/h$，极限为$-f'(x)$。$(2)$分拆为$[f(x_0+h)-f(x_0)]/h+[f(x_0)-f(x_0-h)]/h$，两项均趋于$f'(x_0)$。$(3)$由$f(0)=0$，直接与导数定义$[f(x)-f(0)]/x$相同。\n\n原题总条件只写“在 $x=0$ 可导”，但前两式分别使用一般点 $x$ 和 $x_0$。所列前两项结论须分别在 $x$、$x_0$ 可导时使用；若严格只采用总条件，则只能确保 $x=0,x_0=0$ 的特例。不能从在0可导推断在任意点可导。",
    "knowledgePoints": [
      "导数定义",
      "可导性"
    ],
    "difficulty": "基础",
    "type": "计算或证明",
    "sourcePages": [
      90,
      91
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-418fcfb4d392e286a62c6ce7",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-1",
    "sectionId": "2-1",
    "number": "6",
    "title": "习题2-1 第",
    "stemMd": "设$f(x)=|x-a|\\varphi(x)$，其中$\\varphi$连续且$\\varphi(a)\\ne0$，求$f'_-(a)$和$f'_+(a)$。",
    "answerMd": "$f'_-(a)=-\\varphi(a)$，$f'_+(a)=\\varphi(a)$。",
    "analysisMd": "分别令$x\\to a^-$和$x\\to a^+$，将绝对值改写为$a-x$或$x-a$，连续性给出$\\varphi(x)\\to\\varphi(a)$。",
    "knowledgePoints": [
      "导数定义",
      "可导性"
    ],
    "difficulty": "基础",
    "type": "计算或证明",
    "sourcePages": [
      90,
      91
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-73652523dea26a65d6df30b5",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-1",
    "sectionId": "2-1",
    "number": "7",
    "title": "习题2-1 第",
    "stemMd": "设$f(x)=\\begin{cases}x^2,&x\\ge1,\\\\ ax+b,&x<1.\\end{cases}$，为使$f$在$x=1$处可导，确定$a,b$。",
    "answerMd": "$a=2,b=-1$。",
    "analysisMd": "连续性给$a+b=1$；左右导数相等给$a=2$，解得$b=-1$。",
    "knowledgePoints": [
      "导数定义",
      "可导性"
    ],
    "difficulty": "基础",
    "type": "计算或证明",
    "sourcePages": [
      90,
      91
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-e337ee1c6de68438b377e7f4",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-1",
    "sectionId": "2-1",
    "number": "8",
    "title": "习题2-1 第",
    "stemMd": "设$f(x)=\\begin{cases}\\dfrac{x}{1+e^{1/x}},&x\\ne0,\\\\0,&x=0,\\end{cases}$，求左导数$f'_-(0)$和右导数$f'_+(0)$，并判断$f'(0)$是否存在。",
    "answerMd": "$f'_-(0)=1$，$f'_+(0)=0$，故$f'(0)$不存在。",
    "analysisMd": "由单侧导数定义，右侧$x>0$时$[f(x)-f(0)]/x=1/(1+e^{1/x})\\to0$；左侧$x<0$时$e^{1/x}\\to0$，故差商$1/(1+e^{1/x})\\to1$。左右导数不等，因此不可导。",
    "knowledgePoints": [
      "导数定义",
      "可导性"
    ],
    "difficulty": "基础",
    "type": "计算或证明",
    "sourcePages": [
      90,
      91
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-c32e3994d8ba1b45089c5716",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-1",
    "sectionId": "2-1",
    "number": "9",
    "title": "习题2-1 第",
    "stemMd": "已知抛物线$y=ax^2$与曲线$y=\\ln x$相切，求参数$a$。",
    "answerMd": "$a=1/(2e)$。",
    "analysisMd": "相切点$x_0$满足$ax_0^2=\\ln x_0$且$2ax_0=1/x_0$，故$\\ln x_0=1/2$，$x_0=\\sqrt e$，$a=1/(2e)$。",
    "knowledgePoints": [
      "导数定义",
      "可导性"
    ],
    "difficulty": "基础",
    "type": "计算或证明",
    "sourcePages": [
      90,
      91
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-76802e2957d820d94b2e87df",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-2",
    "sectionId": "2-2",
    "number": "1",
    "title": "习题2-2 第1题",
    "stemMd": "求下列函数的一阶导数：\n\n(1) $y=\\frac\\pi{x^5}-7e+\\ln2$。\n\n(2) $y=3x^{2/3}-2^x+3e^x$。\n\n(3) $y=x^2\\ln x$。\n\n(4) $y=(1+x^2)\\arctan x-\\log_2x$。\n\n(5) $y=\\frac{2\\csc x}{1+x^2}$。\n\n(6) $y=\\frac{1+\\sin x}{1+\\cos x}$。\n\n(7) $y=a^xx^a\\quad(a>0,a\\ne1)$。\n\n(8) $y=(1-\\tan x)e^x$。",
    "answerMd": "(1) $-\\frac{5\\pi}{x^6}$。\n\n(2) $\\frac2{\\sqrt[3]x}-2^x\\ln2+3e^x\\quad(x\\ne0)$。\n\n(3) $2x\\ln x+x$。\n\n(4) $2x\\arctan x+1-\\frac1{x\\ln2}$。\n\n(5) $-\\frac{2\\csc x\\cot x}{1+x^2}-\\frac{4x\\csc x}{(1+x^2)^2}$。\n\n(6) $\\frac{1+\\sin x+\\cos x}{(1+\\cos x)^2}$。\n\n(7) $a^xx^a\\left(\\ln a+\\frac ax\\right)$。\n\n(8) $-e^x(\\tan x+\\tan^2x)$。",
    "analysisMd": "**(1)** $\\pi x^{-5}$ 用幂法则得 $-5\\pi x^{-6}$；$-7e$ 和 $\\ln2$ 都是常数，导数为0。$x\\ne0$。\n\n**(2)** 原题首项是 $3x^{2/3}$，不是 $3\\sqrt[3]x$。对其求导得 $3(2/3)x^{-1/3}=2/\\sqrt[3]x$；另外两项分别用指数导数公式。$x=0$ 时首项的差商为 $3h^{-1/3}$，无有限导数。\n\n**(3)** 乘积法则给出 $2x\\ln x+x^2(1/x)=2x\\ln x+x$，$x>0$。\n\n**(4)** 乘积求导：$2x\\arctan x+(1+x^2)/(1+x^2)$；对数项导数为 $1/(x\\ln2)$，带原式减号，$x>0$。\n\n**(5)** 视为 $2\\csc x(1+x^2)^{-1}$，两项分别为 $-2\\csc x\\cot x/(1+x^2)$ 和 $2\\csc x[-2x/(1+x^2)^2]$。避开 $\\sin x=0$。\n\n**(6)** 商法则分子为 $\\cos x(1+\\cos x)+(1+\\sin x)\\sin x=\\cos x+\\sin x+1$，分母平方；原式排除 $\\cos x=-1$。\n\n**(7)** 在通常实幂定义域 $x>0$ 上，乘积求导为 $a^x\\ln a\\,x^a+a^xax^{a-1}$，提取 $a^xx^a$。若固定特殊 $a$ 使原式可延拓到负数，应在相应区间另按实幂解释。\n\n**(8)** 乘积求导为 $e^x(1-\\tan x-\\sec^2x)$，用 $\\sec^2x=1+\\tan^2x$ 化简。",
    "knowledgePoints": [
      "求导法则",
      "高阶导数"
    ],
    "difficulty": "基础或进阶",
    "type": "综合",
    "sourcePages": [
      100
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-55e505cea37c2561e275d5dd",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-2",
    "sectionId": "2-2",
    "number": "2",
    "title": "习题2-2 第2题",
    "stemMd": "(1) $f(x)=3/(5-x)+x^2/5$，求 $f^{\\prime}(0),f^{\\prime}(2)$；(2) $x=\\theta\\sin\\theta+\\frac12\\cos\\theta$，求 $dx/d\\theta$ 在 $\\theta=\\pi/4$ 的值。",
    "answerMd": "(1) $3/25,17/15$；(2) $\\sqrt2(\\pi+2)/8$。",
    "analysisMd": "(1) $f^{\\prime}(x)=3/(5-x)^2+2x/5$，在0为 $3/25$；在2为 $1/3+4/5=17/15$。(2) 乘积法则给 $dx/d\\theta=\\sin\\theta+\\theta\\cos\\theta-\\sin\\theta/2=\\sin\\theta/2+\\theta\\cos\\theta$。代入得到 $\\sqrt2/4+\\pi\\sqrt2/8=\\sqrt2(\\pi+2)/8$。",
    "knowledgePoints": [
      "求导法则",
      "高阶导数"
    ],
    "difficulty": "基础或进阶",
    "type": "综合",
    "sourcePages": [
      100
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-e9aa5475b20e64ee3718dc55",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-2",
    "sectionId": "2-2",
    "number": "3",
    "title": "习题2-2 第3题",
    "stemMd": "求下列函数的一阶导数：\n\n(1) $y=(2x+5)^4$。\n\n(2) $y=\\frac1{(3x-1)^5}$。\n\n(3) $y=5\\tan(x/5+1)$。\n\n(4) $y=e^{\\sqrt{1-x^2}}$。\n\n(5) $y=(\\arcsin(x/2))^2$。\n\n(6) $y=\\sqrt{a^2-x^2}$。",
    "answerMd": "(1) $8(2x+5)^3$。\n\n(2) $-\\frac{15}{(3x-1)^6}$。\n\n(3) $\\sec^2(x/5+1)$。\n\n(4) $-\\frac{x e^{\\sqrt{1-x^2}}}{\\sqrt{1-x^2}}$。\n\n(5) $\\frac{2\\arcsin(x/2)}{\\sqrt{4-x^2}}$。\n\n(6) $-\\frac{x}{\\sqrt{a^2-x^2}}$。",
    "analysisMd": "**(1)** 外层四次幂求导后，乘内层导数2，得 $4(2x+5)^3\\cdot2$。\n\n**(2)** 写成 $(3x-1)^{-5}$，链式法则为 $-5(3x-1)^{-6}\\cdot3$，$x\\ne1/3$。\n\n**(3)** 外层正切求导并乘内层的 $1/5$，与式前5抵消。排除余弦为0的点。\n\n**(4)** 内层根式导数是 $-x/\\sqrt{1-x^2}$，再乘指数函数自身，适用于 $|x|<1$。\n\n**(5)** 依次求平方、反正弦和 $x/2$ 的导数，得到 $2\\arcsin(x/2)\\cdot[1/\\sqrt{1-x^2/4}]\\cdot(1/2)$，在 $|x|<2$ 化简。\n\n**(6)** 根式导数是 $(-2x)/(2\\sqrt{a^2-x^2})$，适用于 $a\\ne0,|x|<|a|$。当 $a=0$ 时实定义域只有一个点，不能讨论区间内导数。",
    "knowledgePoints": [
      "求导法则",
      "高阶导数"
    ],
    "difficulty": "基础或进阶",
    "type": "综合",
    "sourcePages": [
      100
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-8cf217a9db8bfdd0b035cf72",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-2",
    "sectionId": "2-2",
    "number": "4",
    "title": "习题2-2 第4题",
    "stemMd": "求下列函数的一阶导数：\n\n(1) $y=\\arctan\\frac{x+1}{x-1}$。\n\n(2) $y=\\tan^3(1-2x)$。\n\n(3) $y=\\ln\\frac{(x-1)^3(x-2)}{x-3}$。\n\n(4) $y=e^{\\arctan(1/x)}$。\n\n(5) $y=2^{x/\\ln x}$。\n\n(6) $y=x\\sqrt{a^2-x^2}+a^2\\arcsin(x/a),\\quad a>0$。",
    "answerMd": "(1) $-\\frac1{1+x^2}\\quad(x\\ne1)$。\n\n(2) $-6\\tan^2(1-2x)\\sec^2(1-2x)$。\n\n(3) $\\frac3{x-1}+\\frac1{x-2}-\\frac1{x-3}$。\n\n(4) $-\\frac{e^{\\arctan(1/x)}}{1+x^2}\\quad(x\\ne0)$。\n\n(5) $\\frac{(\\ln x-1)\\ln2}{(\\ln x)^2}\\,2^{x/\\ln x}$。\n\n(6) $2\\sqrt{a^2-x^2}$。",
    "analysisMd": "**(1)** 令 $u=(x+1)/(x-1)$，则 $u^{\\prime}=-2/(x-1)^2$，$1+u^2=2(x^2+1)/(x-1)^2$；相除得到结果。化简后仍须保留原定义域 $x\\ne1$。\n\n**(2)** 三层导数相乘：$3\\tan^2(1-2x)\\cdot\\sec^2(1-2x)\\cdot(-2)$。\n\n**(3)** 原式真数正的区间为 $(1,2)\\cup(3,+\\infty)$。在这些区间写作 $3\\ln|x-1|+\\ln|x-2|-\\ln|x-3|$ 后求导；通分也可写为 $(3x^2-16x+19)/[(x-1)(x-2)(x-3)]$。\n\n**(4)** 内层导数为 $(-1/x^2)/(1+1/x^2)=-1/(1+x^2)$，再乘外层指数函数自身。\n\n**(5)** 原图指数是 $x/\\ln x$，不是其倒数。令 $u=x/\\ln x$，有 $u^{\\prime}=(\\ln x-1)/(\\ln x)^2$，再用 $(2^u)^{\\prime}=2^u\\ln2\\,u^{\\prime}$。$x>0,x\\ne1$。\n\n**(6)** 乘积及链式法则得 $\\sqrt{a^2-x^2}-x^2/\\sqrt{a^2-x^2}+a^2/\\sqrt{a^2-x^2}$，后两项合为一个根式，故结果是其两倍。适用 $|x|<a$。",
    "knowledgePoints": [
      "求导法则",
      "高阶导数"
    ],
    "difficulty": "基础或进阶",
    "type": "综合",
    "sourcePages": [
      100
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-8a3e1fa6daf614374f94f5ca",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-2",
    "sectionId": "2-2",
    "number": "5",
    "title": "习题2-2 第5题",
    "stemMd": "设 $f$ 可导，求：(1) $y=f(x^2)$；(2) $y=f(e^x)e^{f(x)}$；(3) $y=f(\\cos x)\\cos(f(x))$ 的导数。",
    "answerMd": "(1) $2xf^{\\prime}(x^2)$。\n\n(2) $e^{f(x)}[e^xf^{\\prime}(e^x)+f(e^x)f^{\\prime}(x)]$。\n\n(3) $-\\sin x\\,f^{\\prime}(\\cos x)\\cos(f(x))-f(\\cos x)\\sin(f(x))f^{\\prime}(x)$。",
    "analysisMd": "(1) 对内层 $x^2$ 求导乘2x。(2) 两个因子求导分别为 $e^xf^{\\prime}(e^x)$ 和 $e^{f(x)}f^{\\prime}(x)$，用乘积法则相加后只可共同提取 $e^{f(x)}$；第二项没有额外 $e^x$。(3) 前因子导数为 $-\\sin x f^{\\prime}(\\cos x)$，后因子导数为 $-\\sin(f(x))f^{\\prime}(x)$，按乘积法则写出两项。",
    "knowledgePoints": [
      "求导法则",
      "高阶导数"
    ],
    "difficulty": "基础或进阶",
    "type": "综合",
    "sourcePages": [
      100
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-ced76f332df990bcca0d7207",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-2",
    "sectionId": "2-2",
    "number": "6",
    "title": "习题2-2 第6题",
    "stemMd": "设 $\\varphi(x),\\psi(x)$ 可导，$y=\\sqrt{\\varphi^2(x)+\\psi^2(x)}$，求 $dy/dx$。",
    "answerMd": "$y^{\\prime}=(\\varphi\\varphi^{\\prime}+\\psi\\psi^{\\prime})/\\sqrt{\\varphi^2+\\psi^2}$，在 $\\varphi^2+\\psi^2>0$ 的点成立；两者同时为0时须另判。",
    "analysisMd": "把 $u=\\varphi^2+\\psi^2$ 看成内层，$u^{\\prime}=2\\varphi\\varphi^{\\prime}+2\\psi\\psi^{\\prime}$，再乘外层导数 $1/(2\\sqrt u)$。若在 $x_0$ 两函数均为0，则 $y(x_0+h)=|h|\\sqrt{\\varphi^{\\prime}(x_0)^2+\\psi^{\\prime}(x_0)^2}+o(|h|)$；双侧可导当且仅当两个导数都为0，此时 $y^{\\prime}(x_0)=0$，否则左右导数相反。",
    "knowledgePoints": [
      "求导法则",
      "高阶导数"
    ],
    "difficulty": "基础或进阶",
    "type": "综合",
    "sourcePages": [
      100
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-75c84dcf874d898cb00137b0",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-2",
    "sectionId": "2-2",
    "number": "7",
    "title": "习题2-2 第7题",
    "stemMd": "证明：可导偶函数的导数是奇函数，可导奇函数的导数是偶函数。",
    "answerMd": "结论均成立，定义域须关于0对称。",
    "analysisMd": "若 $f(-x)=f(x)$，两侧对 $x$ 求导，链式法则给 $-f^{\\prime}(-x)=f^{\\prime}(x)$，所以导数为奇函数。若 $f(-x)=-f(x)$，同理 $-f^{\\prime}(-x)=-f^{\\prime}(x)$，故 $f^{\\prime}(-x)=f^{\\prime}(x)$，导数为偶函数。",
    "knowledgePoints": [
      "求导法则",
      "高阶导数"
    ],
    "difficulty": "基础或进阶",
    "type": "综合",
    "sourcePages": [
      101
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-e520b332c85625a085e30b1c",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-2",
    "sectionId": "2-2",
    "number": "8",
    "title": "习题2-2 第8题",
    "stemMd": "若 $f(x)=\\max\\{x,x^2\\}$，$0<x<2$，求 $f^{\\prime}(x)$。",
    "answerMd": "$f^{\\prime}(x)=1$（$0<x<1$），$f^{\\prime}(x)=2x$（$1<x<2$）；$f^{\\prime}(1)$ 不存在。",
    "analysisMd": "这里“max”是同一个 $x$ 下两个数的较大值。$0<x<1$ 时 $x>x^2$，所以 $f=x$；$1<x<2$ 时 $x^2>x$，所以 $f=x^2$。在1处两支点值都为1，但左导数1、右导数2，故不可导。原图范围为严格 $0<x<2$。",
    "knowledgePoints": [
      "求导法则",
      "高阶导数"
    ],
    "difficulty": "基础或进阶",
    "type": "综合",
    "sourcePages": [
      101
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-54e613845d5df759a499241e",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-2",
    "sectionId": "2-2",
    "number": "9",
    "title": "习题2-2 第9题",
    "stemMd": "求下列函数的二阶导数：\n\n(1) $y=x\\sqrt{1+x^2}$。\n\n(2) $y=\\ln(1-x^2)$。\n\n(3) $y=(1+x^2)\\arctan x$。\n\n(4) $y=e^{2x}\\sin3x$。",
    "answerMd": "(1) $\\frac{x(3+2x^2)}{(1+x^2)^{3/2}}$。\n\n(2) $-\\frac{2(1+x^2)}{(1-x^2)^2}$。\n\n(3) $2\\arctan x+\\frac{2x}{1+x^2}$。\n\n(4) $e^{2x}(-5\\sin3x+12\\cos3x)$。",
    "analysisMd": "**(1)** 先求 $y^{\\prime}=(1+2x^2)/\\sqrt{1+x^2}$。再求导得 $4x/\\sqrt{1+x^2}-x(1+2x^2)/(1+x^2)^{3/2}$，通分分子为 $3x+2x^3$。\n\n**(2)** $y^{\\prime}=-2x/(1-x^2)$，商法则分子 $-2(1-x^2)-4x^2=-2(1+x^2)$，原域 $|x|<1$。\n\n**(3)** 第一次乘积求导得到 $y^{\\prime}=2x\\arctan x+1$；第二次为 $2\\arctan x+2x/(1+x^2)$。\n\n**(4)** 先得 $y^{\\prime}=e^{2x}(2\\sin3x+3\\cos3x)$，再乘积求导，括号为 $4\\sin3x+6\\cos3x+6\\cos3x-9\\sin3x$，合并。",
    "knowledgePoints": [
      "求导法则",
      "高阶导数"
    ],
    "difficulty": "基础或进阶",
    "type": "综合",
    "sourcePages": [
      101
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-e988c52774854d4cec5ac155",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-2",
    "sectionId": "2-2",
    "number": "10",
    "title": "习题2-2 第10题",
    "stemMd": "设 $f$ 有二阶导数，求：(1) $f(x^2)$；(2) $f(e^x)$；(3) $f(\\ln x)$；(4) $f(f(x))$ 的二阶导数。",
    "answerMd": "(1) $4x^2f^{\\prime\\prime}(x^2)+2f^{\\prime}(x^2)$；(2) $e^{2x}f^{\\prime\\prime}(e^x)+e^xf^{\\prime}(e^x)$；(3) $[f^{\\prime\\prime}(\\ln x)-f^{\\prime}(\\ln x)]/x^2$；(4) $f^{\\prime\\prime}(f(x))[f^{\\prime}(x)]^2+f^{\\prime}(f(x))f^{\\prime\\prime}(x)$。",
    "analysisMd": "(1) 一阶式 $2xf^{\\prime}(x^2)$，再对两个因子分别求导。(2) 一阶式 $e^xf^{\\prime}(e^x)$，乘积求导后链式项再多出一个 $e^x$。(3) 一阶式 $f^{\\prime}(\\ln x)/x$，商求导给 $f^{\\prime\\prime}(\\ln x)/x^2-f^{\\prime}(\\ln x)/x^2$，$x>0$。(4) 一阶式 $f^{\\prime}(f(x))f^{\\prime}(x)$；对前因子链式求导得 $f^{\\prime\\prime}(f(x))f^{\\prime}(x)$，再用乘积法则，出现内层导数的平方。",
    "knowledgePoints": [
      "求导法则",
      "高阶导数"
    ],
    "difficulty": "基础或进阶",
    "type": "综合",
    "sourcePages": [
      101
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-ea1a4633f5f5c4f441b48047",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-2",
    "sectionId": "2-2",
    "number": "11",
    "title": "习题2-2 第11题",
    "stemMd": "验证 $y=c_1e^{\\lambda x}+c_2e^{-\\lambda x}$（$\\lambda,c_1,c_2$ 为常数）满足 $y^{\\prime\\prime}-\\lambda^2y=0$。",
    "answerMd": "满足所给关系式。",
    "analysisMd": "直接求导：$y^{\\prime}=\\lambda c_1e^{\\lambda x}-\\lambda c_2e^{-\\lambda x}$，$y^{\\prime\\prime}=\\lambda^2c_1e^{\\lambda x}+\\lambda^2c_2e^{-\\lambda x}=\\lambda^2y$。将其代入左侧得0。",
    "knowledgePoints": [
      "求导法则",
      "高阶导数"
    ],
    "difficulty": "基础或进阶",
    "type": "综合",
    "sourcePages": [
      101
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-7075d4a8e6305ee4508cbc69",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-2",
    "sectionId": "2-2",
    "number": "12",
    "title": "习题2-2 第12题",
    "stemMd": "求 $n$ 阶导数的一般式：(1) $(ax+b)^n$；(2) $x\\ln x$；(3) $xe^x$；(4) $1/[x(1-x)]$；(5) $\\sin^2x$；(6) $\\ln(3+7x-6x^2)$。取正整数 $n$。",
    "answerMd": "(1) $n!a^n$。\n\n(2) $n=1$ 时 $1+\\ln x$；$n\\ge2$ 时 $(-1)^n(n-2)!/x^{n-1}$。\n\n(3) $e^x(x+n)$。\n\n(4) $(-1)^nn!/x^{n+1}+n!/(1-x)^{n+1}$。\n\n(5) $-2^{n-1}\\cos(2x+n\\pi/2)$。\n\n(6) $(n-1)!\\left[\\dfrac{(-1)^{n-1}3^n}{(3x+1)^n}-\\dfrac{2^n}{(3-2x)^n}\\right]$。",
    "analysisMd": "(1) 每次降低一次幂并乘内层导数 $a$，累计系数 $n(n-1)\\cdots1\\,a^n$。\n\n(2) $y^{\\prime}=1+\\ln x,y^{\\prime\\prime}=1/x$。此后对 $x^{-1}$ 连续求 $n-2$ 次导数，得 $(-1)^{n-2}(n-2)!x^{-(n-1)}$；与所列符号相同，$x>0$。\n\n(3) 莱布尼茨公式中 $x$ 的二阶及以上导数为0，只保留 $xe^x+n e^x$。\n\n(4) 分解为 $1/x+1/(1-x)$。前项 $n$ 次求导产生 $(-1)^nn!$，后项因内层每次给 $-1$，与负幂的负号抵消，最终全为正。排除0、1。\n\n(5) 用 $\\sin^2x=(1-\\cos2x)/2$，常数在 $n\\ge1$ 时消失；余弦每次导数相位增加 $\\pi/2$，并乘2。\n\n(6) 对数真数中的多项式因式分解为 $(3x+1)(3-2x)$，不是 $(3-x)(2x+1)$。定义域 $-1/3<x<3/2$ 上两个因子都正，所以拆为 $\\ln(3x+1)+\\ln(3-2x)$。应用 $D^n\\ln(ax+b)=(-1)^{n-1}(n-1)!a^n/(ax+b)^n$，第二项总符号为负。",
    "knowledgePoints": [
      "求导法则",
      "高阶导数"
    ],
    "difficulty": "基础或进阶",
    "type": "综合",
    "sourcePages": [
      101
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-5dd4cfe2fbbb79b7e607ce7e",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-2",
    "sectionId": "2-2",
    "number": "13",
    "title": "习题2-2 第13题",
    "stemMd": "(1) $y=x^2\\sin ax$，求 $y^{(10)}$；(2) $y=x^2\\ln x$，求 $y^{(50)}$。",
    "answerMd": "(1) $-a^{10}x^2\\sin ax+20a^9x\\cos ax+90a^8\\sin ax$；(2) $-2\\cdot47!/x^{48}$，$x>0$。",
    "analysisMd": "(1) 莱布尼茨只保留 $x^2$ 的0、1、2阶导：$x^2D^{10}\\sin ax+10(2x)D^9\\sin ax+\\binom{10}2(2)D^8\\sin ax$。三个三角导数依次为 $-a^{10}\\sin ax,a^9\\cos ax,a^8\\sin ax$，代入合并。\n\n(2) $D(x^2\\ln x)=2x\\ln x+x$，$D^2=2\\ln x+3$，$D^3=2/x$。再求47阶导数：$2(-1)^{47}47!x^{-48}=-2\\cdot47!/x^{48}$。这一途径比展开50阶莱布尼茨更简洁，也便于核对符号。",
    "knowledgePoints": [
      "求导法则",
      "高阶导数"
    ],
    "difficulty": "基础或进阶",
    "type": "综合",
    "sourcePages": [
      101
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-7cfa3813340f883555a6dd45",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-2",
    "sectionId": "2-2",
    "number": "14",
    "title": "习题2-2 第14题",
    "stemMd": "从 $dx/dy=1/y^{\\prime}$ 导出：(1) $d^2x/dy^2=-y^{\\prime\\prime}/(y^{\\prime})^3$；(2) $d^3x/dy^3=[3(y^{\\prime\\prime})^2-y^{\\prime}y^{\\prime\\prime\\prime}]/(y^{\\prime})^5$。假定所需导数存在且 $y^{\\prime}\\ne0$。",
    "answerMd": "两式成立。这里右端的撇号均指 $y$ 对 $x$ 求导。",
    "analysisMd": "反函数链式法则给 $D_y=(dx/dy)D_x=(1/y^{\\prime})D_x$。因此 $D_y(1/y^{\\prime})=(1/y^{\\prime})(-y^{\\prime\\prime}/(y^{\\prime})^2)=-y^{\\prime\\prime}/(y^{\\prime})^3$。再对它作用 $D_y$，得到\n$$\\frac1{y^{\\prime}}\\left[-\\frac{y^{\\prime\\prime\\prime}}{(y^{\\prime})^3}+\\frac{3(y^{\\prime\\prime})^2}{(y^{\\prime})^4}\\right]\n=\\frac{3(y^{\\prime\\prime})^2-y^{\\prime}y^{\\prime\\prime\\prime}}{(y^{\\prime})^5}.$$\n不要把 $D_y$ 与 $D_x$ 混用，也不要把题目所求的 $x(y)$ 高阶导数换成另一个方向。",
    "knowledgePoints": [
      "求导法则",
      "高阶导数"
    ],
    "difficulty": "基础或进阶",
    "type": "综合",
    "sourcePages": [
      101
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-9cdad9f855736379a52a65b9",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-3",
    "sectionId": "2-3",
    "number": "1",
    "title": "习题2-3 第1题",
    "stemMd": "求下列方程确定的隐函数 $y=y(x)$ 的导数：(1) $x^2+2xy-y^2=2x$；(2) $\\arctan(x+y)=x$；(3) $x^2/a^2+y^2/b^2=1$；(4) $\\arctan(y/x)=\\ln\\sqrt{x^2+y^2}$。",
    "answerMd": "(1) $(1-x-y)/(x-y)$；(2) $(x+y)^2$；(3) $-b^2x/(a^2y)$；(4) $(x+y)/(x-y)$。各式须在原方程有意义、相应分母非零处使用。",
    "analysisMd": "(1) 两边对 $x$ 求导：$2x+2y+2xy^{\\prime}-2yy^{\\prime}=2$，整理 $2(x-y)y^{\\prime}=2(1-x-y)$。\n\n(2) $(1+y^{\\prime})/[1+(x+y)^2]=1$，移项得 $y^{\\prime}=(x+y)^2$。\n\n(3) $2x/a^2+2yy^{\\prime}/b^2=0$，解得答案；参数 $a,b\\ne0$，且此形式要求 $y\\ne0$，$y=0$ 的椭圆点通常是竖直切线。\n\n(4) 左侧导数 $(xy^{\\prime}-y)/(x^2+y^2)$，右侧导数 $(x+yy^{\\prime})/(x^2+y^2)$。相等并移项得 $(x-y)y^{\\prime}=x+y$。原式还要求 $x\\ne0$。",
    "knowledgePoints": [
      "导数与微分"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      107
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-521f788836898d34a22836a6",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-3",
    "sectionId": "2-3",
    "number": "2",
    "title": "习题2-3 第2题",
    "stemMd": "求二阶导数：(1) $y^2+2\\ln y=x^4$；(2) $y=\\sin(x+y)$；(3) $xy=e^{x+y}$；(4) $\\sqrt{x^2+y^2}=e^{\\arctan(y/x)}$。",
    "answerMd": "(1) $\\dfrac{2x^2y[3(1+y^2)^2+2x^4(1-y^2)]}{(1+y^2)^3}$。\n\n(2) $-\\dfrac{y}{[1-\\cos(x+y)]^3}$。\n\n(3) $\\dfrac{y[(x-1)^2+(y-1)^2]}{x^2(1-y)^3}$。\n\n(4) $\\dfrac{2(x^2+y^2)}{(x-y)^3}$。",
    "analysisMd": "(1) 原式要求 $y>0$。一次求导得 $2(y+1/y)y^{\\prime}=4x^3$，所以 $y^{\\prime}=2x^3y/(1+y^2)$。再求导为 $6x^2y/(1+y^2)+2x^3y^{\\prime}(1-y^2)/(1+y^2)^2$。代入一阶式并通分得到答案。\n\n(2) 设 $c=\\cos(x+y)$，一次求导 $y^{\\prime}=c(1+y^{\\prime})$，得 $y^{\\prime}=c/(1-c)$，且 $1+y^{\\prime}=1/(1-c)$。对商求导得 $y^{\\prime\\prime}=c^{\\prime}/(1-c)^2$；$c^{\\prime}=-\\sin(x+y)(1+y^{\\prime})=-y/(1-c)$，所以得到所列式。在 $1-c=0$ 时不能用此隐函数导数公式。\n\n(3) 一次求导为 $y+xy^{\\prime}=e^{x+y}(1+y^{\\prime})$，用 $e^{x+y}=xy$ 消元得 $y^{\\prime}=y(x-1)/[x(1-y)]$。将它写成 $(1-1/x)y/(1-y)$ 再求导：$y^{\\prime\\prime}=y/[x^2(1-y)]+(1-1/x)y^{\\prime}/(1-y)^2$。代回、通分，分子为 $y[(1-y)^2+(x-1)^2]$。原方程保证 $x,y\\ne0$，还需 $y\\ne1$。\n\n(4) 两侧取对数得到 $\\frac12\\ln(x^2+y^2)=\\arctan(y/x)$，所以 $y^{\\prime}=(x+y)/(x-y)$。再求导为 $[(1+y^{\\prime})(x-y)-(x+y)(1-y^{\\prime})]/(x-y)^2=2(xy^{\\prime}-y)/(x-y)^2$，代入一阶式得到 $2(x^2+y^2)/(x-y)^3$。保留 $x\\ne0,x\\ne y$。",
    "knowledgePoints": [
      "导数与微分"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      107
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-c3da00c30db1de3a83f6bae8",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-3",
    "sectionId": "2-3",
    "number": "3",
    "title": "习题2-3 第3题",
    "stemMd": "曲线$\\sin(xy)-1/(y-x)=1$在$x=0$处的切线方程。",
    "answerMd": "切线为$y=2x-1$。",
    "analysisMd": "代入$x=0$得点$(0,-1)$。令$F=\\sin(xy)-1/(y-x)-1$，则$F_x=y\\cos(xy)-1/(y-x)^2=-2$，$F_y=x\\cos(xy)+1/(y-x)^2=1$，由$F_x+F_y y'=0$得$y'=2$，故切线为$y+1=2x$。",
    "knowledgePoints": [
      "导数与微分"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      107
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-d45ac3daffe0a0c7d0aeb5e7",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-3",
    "sectionId": "2-3",
    "number": "4",
    "title": "习题2-3 第4题",
    "stemMd": "用对数求导法求：(1) $y=x^{\\cos(x/2)}$；(2) $y=(1+1/x)^x$；(3) $y=\\sqrt{x+2}(3-x)^4/(x+1)^5$；(4) $y=[x/(x+1)]^x$ 的导数。",
    "answerMd": "(1) $x^{\\cos(x/2)}[\\cos(x/2)/x-\\frac12\\sin(x/2)\\ln x]$。\n\n(2) $(1+1/x)^x[\\ln(1+1/x)-1/(x+1)]$。\n\n(3) $y[1/(2(x+2))-4/(3-x)-5/(x+1)]$（在 $x\\ne3$ 的内部定义点）；$y^{\\prime}(3)=0$。\n\n(4) $[x/(x+1)]^x[\\ln(x/(x+1))+1/(x+1)]$。",
    "analysisMd": "(1) $x>0$ 时取对数 $\\ln y=\\cos(x/2)\\ln x$。求导得到 $y^{\\prime}/y=-\\sin(x/2)\\ln x/2+\\cos(x/2)/x$，乘回 $y$。\n\n(2) 在底数正的区间 $x>0$ 或 $x<-1$ 上，$\\ln y=x\\ln(1+1/x)$，导数是 $y^{\\prime}/y=\\ln(1+1/x)+x[-1/x^2]/(1+1/x)=\\ln(1+1/x)-1/(x+1)$。\n\n(3) 在 $x>-2,x\\ne-1,3$ 上，用 $\\ln|y|=\\frac12\\ln(x+2)+4\\ln|3-x|-5\\ln|x+1|$，逐项求导并乘回 $y$。$x=3$ 不能取对数，但原函数含 $(x-3)^4$，直接用乘积法则或差商得导数0；$x=-2$ 是根式边界。\n\n(4) 在 $x>0$ 或 $x<-1$，$\\ln y=x\\ln[x/(x+1)]$。括号对数导数为 $1/x-1/(x+1)$（可用绝对值对数拆分），所以 $y^{\\prime}/y=\\ln[x/(x+1)]+1/(x+1)$。不能只用 $\\ln x$ 的拆分而丢掉负半轴定义域。",
    "knowledgePoints": [
      "导数与微分"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      107
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-917761f11872a71acb1bf4ce",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-3",
    "sectionId": "2-3",
    "number": "5",
    "title": "习题2-3 第5题",
    "stemMd": "求 $dy/dx$ 和 $d^2y/dx^2$：(1) $x=2t-1,y=t^3$；(2) $x=\\ln(1+t^2),y=t-\\arctan t$；(3) $x=a(\\cos t+t\\sin t),y=a(\\sin t-t\\cos t)$；(4) $x=f^{\\prime}(t),y=tf^{\\prime}(t)-f(t)$，$f^{\\prime\\prime}(t)\\ne0$。",
    "answerMd": "(1) $3t^2/2,3t/2$；(2) $t/2,(1+t^2)/(4t)$（$t\\ne0$）；(3) $\\tan t,\\sec^3t/(at)$（$at\\cos t\\ne0$）；(4) $t,1/f^{\\prime\\prime}(t)$。",
    "analysisMd": "使用 $y_x=y_t/x_t$，而 $y_{xx}=(d y_x/dt)/x_t$，二阶不是简单地将两边二阶导相除。\n\n(1) $x_t=2,y_t=3t^2$，第一次比值 $3t^2/2$；对它求 $t$ 导数得 $3t$，再除以2。\n\n(2) $x_t=2t/(1+t^2),y_t=t^2/(1+t^2)$，所以 $y_x=t/2$；再用 $(1/2)/(2t/(1+t^2))$ 得二阶结果。$t=0$ 参数速度的分母为0，不能直接套这个式子。\n\n(3) 两次乘积化简得 $x_t=at\\cos t,y_t=at\\sin t$，比值为 $\\tan t$。其 $t$ 导数 $\\sec^2t$ 再除以 $at\\cos t$，得到 $\\sec^3t/(at)$。\n\n(4) $x_t=f^{\\prime\\prime}(t)$，$y_t=f^{\\prime}(t)+tf^{\\prime\\prime}(t)-f^{\\prime}(t)=tf^{\\prime\\prime}(t)$，所以 $y_x=t$，再求一次得 $y_{xx}=1/f^{\\prime\\prime}(t)$。",
    "knowledgePoints": [
      "导数与微分"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      107
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-d603691520b80d0d0db95d56",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-3",
    "sectionId": "2-3",
    "number": "6",
    "title": "习题2-3 第6题",
    "stemMd": "求切线和法线：(1) $x=\\sin t,y=\\cos2t$，$t=\\pi/4$；(2) $x=3at/(1+t^2),y=3at^2/(1+t^2)$，$t=2$。第二问取非退化曲线 $a\\ne0$。",
    "answerMd": "(1) 切线 $y=-2\\sqrt2(x-\\sqrt2/2)$，法线 $y=(x-\\sqrt2/2)/(2\\sqrt2)$。\n\n(2) 切线 $y-12a/5=-\\frac43(x-6a/5)$，法线 $y-12a/5=\\frac34(x-6a/5)$。",
    "analysisMd": "(1) 点为 $(\\sqrt2/2,0)$。$x_t=\\cos t,y_t=-2\\sin2t$，比值在 $\\pi/4$ 为 $-2\\sqrt2$。法线斜率为其负倒数 $1/(2\\sqrt2)$，代点斜式。\n\n(2) 点为 $(6a/5,12a/5)$。$x_t=3a(1-t^2)/(1+t^2)^2$，$y_t=6at/(1+t^2)^2$，比值 $2t/(1-t^2)$ 在2为 $-4/3$，法线斜率 $3/4$。",
    "knowledgePoints": [
      "导数与微分"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      107
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-de8205d6f117675a9d5251c6",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-3",
    "sectionId": "2-3",
    "number": "7",
    "title": "习题2-3 第7题",
    "stemMd": "证明内摆线 $x^{2/3}+y^{2/3}=a^{2/3}$（$a>0$）的切线介于两坐标轴之间的部分长度为常数。",
    "answerMd": "在普通切点处，该截线段长度恒为 $a$；尖点处按相邻普通切线的极限理解。",
    "analysisMd": "在 $xy\\ne0$ 的切点，隐式求导给 $y^{\\prime}=-y^{1/3}/x^{1/3}$。切线写为\n$$\\frac X{x^{1/3}}+\\frac Y{y^{1/3}}=x^{2/3}+y^{2/3}=a^{2/3}.$$\n其中 $(X,Y)$ 为切线上变动点。两轴截距为 $A=a^{2/3}x^{1/3}$、$B=a^{2/3}y^{1/3}$。于是两截点 $(A,0),(0,B)$ 间的长度平方为 $A^2+B^2=a^{4/3}(x^{2/3}+y^{2/3})=a^2$，长度是正数 $a$。四个轴上尖点的切线与一坐标轴重合，通常的两个独立截点退化，恒长结论通过极限延续。",
    "knowledgePoints": [
      "导数与微分"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      107
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-6aa8afa6b2216fc175d22f5a",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-3",
    "sectionId": "2-3",
    "number": "8",
    "title": "习题2-3 第8题",
    "stemMd": "由 $x=3t^2+2t+3$、$e^y\\sin t-y+1=0$ 确定 $y=y(x)$，求 $dy/dx$ 在 $t=0$ 的值。",
    "answerMd": "$e/2$。",
    "analysisMd": "在 $t=0$，第二式给 $y=1$。对第二式求 $t$ 导数得 $e^yy_t\\sin t+e^y\\cos t-y_t=0$，所以 $y_t=e^y\\cos t/(1-e^y\\sin t)$，在0为 $e$。第一式 $x_t=6t+2$，在0为2，因此 $y_x=e/2$。",
    "knowledgePoints": [
      "导数与微分"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      107
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-e409b0830212fce9321429d2",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-4",
    "sectionId": "2-4",
    "number": "1",
    "title": "习题2-4 第1题",
    "stemMd": "设$y=5x+x^2$，当$x=2$时取$\\Delta x=0.001$，求$\\Delta y$和$dy$。",
    "answerMd": "$\\Delta y=0.009001$，$dy=0.009$。",
    "analysisMd": "$\\Delta y=f(2.001)-f(2)=5(0.001)+(2.001^2-2^2)=0.009001$；微分$dy=f'(2)dx=(5+2x)|_{x=2}0.001=0.009$。",
    "knowledgePoints": [
      "导数与微分"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      111,
      112
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-0cda091ef51fd6b9939743ab",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-4",
    "sectionId": "2-4",
    "number": "2",
    "title": "习题2-4 第2题",
    "stemMd": "求$y=2/\\sqrt x$在$x=9$处的微分。",
    "answerMd": "$dy=-dx/27$。",
    "analysisMd": "$y'= -x^{-3/2}$，代入$x=9$得$y'=-1/27$，故$dy=-dx/27$。",
    "knowledgePoints": [
      "导数与微分"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      111,
      112
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-2d46dae6a475513e40139e3f",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-4",
    "sectionId": "2-4",
    "number": "3",
    "title": "习题2-4 第3题",
    "stemMd": "已知曲线$y=f(x)$在$x=1$处的切线方程为$2x-y+1=0$，求$x=1$时函数的微分$dy$。",
    "answerMd": "切线为$2x-y+1=0$，且在$x=1$处$dy=2dx$。",
    "analysisMd": "由切线方程得切线斜率$f'(1)=2$，按微分定义$dy=f'(1)dx$，故$dy|_{x=1}=2dx$。",
    "knowledgePoints": [
      "导数与微分"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      111,
      112
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-f54a81b270db2618468e11f1",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-4",
    "sectionId": "2-4",
    "number": "4",
    "title": "习题2-4 第4题",
    "stemMd": "求微分：(1) $y=(x^2+2x)(x-4)$；(2) $y=x/(1-x^2)$；(3) $y=1/(\\tan x+1)^2$；(4) $y=\\arcsin\\sqrt{1-x^2}$，$x>0$；(5) $y=[\\ln((1-x)^2)]^2$；(6) $y=e^{ax}\\cos bx$。",
    "answerMd": "(1) $(3x^2-4x-8)dx$；(2) $(1+x^2)dx/(1-x^2)^2$；(3) $-2\\sec^2x\\,dx/(\\tan x+1)^3$；(4) $-dx/\\sqrt{1-x^2}$（$0<x<1$）；(5) $-4\\ln((1-x)^2)dx/(1-x)$；(6) $e^{ax}(a\\cos bx-b\\sin bx)dx$。",
    "analysisMd": "(1) 展开 $y=x^3-2x^2-8x$，逐项求导后乘 $dx$。(2) 商求导分子 $(1-x^2)+2x^2=1+x^2$。(3) 外层负二次幂求导，乘内层 $\\sec^2x$。(4) 一般链式式子是 $-x/[|x|\\sqrt{1-x^2}]$；原题明确 $x>0$，所以化为 $-1/\\sqrt{1-x^2}$。若撤掉这个条件，在0处是尖点、不可导，不能套正半轴结果。(5) 令 $u=\\ln((1-x)^2)$，则 $u^{\\prime}=-2/(1-x)$，外层平方给 $y^{\\prime}=2u u^{\\prime}$，$x\\ne1$。这里是对平方取对数后再平方，不是 $\\ln((1-x)^4)$。(6) 乘积导数 $ae^{ax}\\cos bx-be^{ax}\\sin bx$，乘回 $dx$。",
    "knowledgePoints": [
      "导数与微分"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      111,
      112
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-fc98569cbf7f8dacec02d2fe",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-4",
    "sectionId": "2-4",
    "number": "5",
    "title": "习题2-4 第5题",
    "stemMd": "设$y=y(x)$满足$e^{x+y}-\\cos(xy)=0$，求$x=0$处的$dy$。",
    "answerMd": "$dy=-dx$。",
    "analysisMd": "对$x$求导：$e^{x+y}(1+y')+\\sin(xy)(y+xy')=0$。由原式在$x=0$得$e^y=1$，取对应点$y=0$，代入得$1+y'=0$，故$dy=-dx$。",
    "knowledgePoints": [
      "导数与微分"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      111,
      112
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-134f22ac5dc96d2132250c27",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-4",
    "sectionId": "2-4",
    "number": "6",
    "title": "习题2-4 第6题",
    "stemMd": "填入一个适当函数使微分成立：(1) $d(\\ )=3x dx$；(2) $d(\\ )=dx/x$；(3) $d(\\ )=dx/(2\\sqrt x)$；(4) $d(\\ )=e^{-2x}dx$；(5) $d(\\ )=dx/\\sqrt{1-x^2}$；(6) $d(\\ )=\\sqrt{1+2x}\\,d(1+2x)$。",
    "answerMd": "(1) $3x^2/2$；(2) $\\ln|x|$；(3) $\\sqrt x$；(4) $-e^{-2x}/2$；(5) $\\arcsin x$；(6) $2(1+2x)^{3/2}/3$。每项加常数仍成立。",
    "analysisMd": "(1) $d(3x^2/2)=3x dx$。(2) $(\\ln|x|)^{\\prime}=1/x$，覆盖正负两个非零区间。(3) 平方根导数为 $1/(2\\sqrt x)$，$x>0$。(4) 指数链式导数给 $(-1/2)e^{-2x}(-2)=e^{-2x}$。(5) 反正弦导数为 $1/\\sqrt{1-x^2}$，$|x|<1$。(6) 令 $u=1+2x$，$d(2u^{3/2}/3)=\\sqrt u\\,du$；注意右边已经是 $d(1+2x)$，不应漏算或多乘一次2。",
    "knowledgePoints": [
      "导数与微分"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      112
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-f7d8b88c26a143b1b742a14c",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "习题2-4",
    "sectionId": "2-4",
    "number": "7",
    "title": "习题2-4 第7题",
    "stemMd": "用微分近似计算：$(1)\\ \\arctan1.05$；$(2)\\ \\sqrt[5]{1.01}$；$(3)\\ \\ln0.9$。",
    "answerMd": "$(1)\\arctan1.05\\approx0.8104$；$(2)\\sqrt[5]{1.01}\\approx1.002$；$(3)\\ln0.9\\approx-0.1$。",
    "analysisMd": "选邻近易算点：$\\arctan1=\\pi/4$且$dx=0.05$，用$dy=dx/(1+x^2)$；$(1+u)^{1/5}$在$u=0$处用$dy=du/5$；$\\ln(1+u)$在$u=0$处用$dy=du$，分别得到题给近似值。",
    "knowledgePoints": [
      "导数与微分"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      111,
      112
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-1e6c5270daf1a3e516a00922",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "复习题二",
    "sectionId": "review-2",
    "number": "1",
    "title": "习题review-2 第1题",
    "stemMd": "填空：$(1)\\ f(\\ln x)=(\\ln x)^2+\\ln(x^2)$，求$f'(x)$；$(2)\\ y=x^x\\cos x$；$(3)\\ y=1/[(x+2)(x+3)]$求$y^{(100)}$；$(4)\\ e^{xy}-2x-y-3=0$求$x=-1$处导数；$(5)\\ x=\\arctan t,\\ 2y-ty^2+e^t=5$求$dy/dx$；$(6)\\ x=e^t\\sin2t,y=e^t\\cos t$在$(0,1)$处法线；$(7)\\ f'(x)=f(x)^2$求$f^{(n)}(x)$。",
    "answerMd": "$(1)\\ f'(x)=2x+2$；$(2)\\ y'=x^x[(1+\\ln x)\\cos x-\\sin x]$；$(3)\\ y^{(100)}=100![(x+2)^{-101}-(x+3)^{-101}]$；$(4)\\ y'(-1)=-1$；$(5)\\ \\frac{dy}{dx}=\\frac{(y^2-e^t)(1+t^2)}{2(1-ty)}$；$(6)$法线$y+2x-1=0$；$(7)\\ f^{(n)}(x)=n![f(x)]^{n+1}$。",
    "analysisMd": "(1) 令 $u=\\ln x$，则 $u$ 遍历实数，而 $\\ln(x^2)=2\\ln x=2u$。因此 $f(u)=u^2+2u$，求导得 $f^{\\prime}(x)=2x+2$。不能把 $\\ln(x^2)$ 换成 $\\ln(u^2)$。\n\n(2) 在 $x>0$，$D(x^x)=x^x(\\ln x+1)$。乘积法则给 $y^{\\prime}=x^x(\\ln x+1)\\cos x-x^x\\sin x$。\n\n(3) 分解 $1/(x^2+5x+6)=1/(x+2)-1/(x+3)$。利用 $D^n(x+a)^{-1}=(-1)^nn!(x+a)^{-n-1}$，取 $n=100$ 即得 $100![(x+2)^{-101}-(x+3)^{-101}]$，$x\\ne-2,-3$。\n\n(4) $x=-1$ 时方程变成 $e^{-y}-y-1=0$，左侧对 $y$ 严格递减，唯一根为0。原式对 $x$ 求导得 $e^{xy}(y+xy^{\\prime})-2-y^{\\prime}=0$，故 $y^{\\prime}=(2-ye^{xy})/(xe^{xy}-1)$，在 $(-1,0)$ 为 $-1$。\n\n(5) 第二式对 $t$ 求导：$2y_t-y^2-2tyy_t+e^t=0$，所以 $y_t=(y^2-e^t)/[2(1-ty)]$。第一式给 $x_t=1/(1+t^2)$，相除得到 $dy/dx=(y^2-e^t)(1+t^2)/[2(1-ty)]$，要求 $ty\\ne1$。\n\n(6) $(0,1)$ 对应 $t=0$。$x_t=e^t(\\sin2t+2\\cos2t)$ 在0为2，$y_t=e^t(\\cos t-\\sin t)$ 在0为1。切线斜率 $1/2$，法线斜率 $-2$，因此法线 $y-1=-2x$。\n\n(7) 用归纳法。$n=1$ 是已知式；若 $f^{(n)}=n!f^{n+1}$，则再求导为 $n!(n+1)f^nf^{\\prime}=(n+1)!f^{n+2}$。于是对一切正整数 $n$ 有 $f^{(n)}=n!f^{n+1}$，恒零解同样满足。",
    "knowledgePoints": [
      "导数与微分"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      112,
      113
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-9b0e435a3d58705c24dfb311",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "复习题二",
    "sectionId": "review-2",
    "number": "2",
    "title": "习题review-2 第2题",
    "stemMd": "选择题（每题完整选项）：$(1)$函数$f(x)=(x^2-x-2)|x^3-x|$不可导点的个数（A）$0$（B）$1$（C）$2$（D）$3$；$(2)$若$f$在$x_0$处可导，则$|f(x)|$在$x_0$处（A）必可导（B）连续但不一定可导（C）一定不可导（D）不连续；$(3)$设$y=(\\arcsin(x/2))^2$，则$y'|_{x=1}$为（A）$\\pi/6$（B）$0$（C）$\\sqrt3\\pi/9$（D）$\\sqrt3\\pi/3$；$(4)$若$y$由$\\sin(xy)-\\ln((x+1)/y)=1$确定，则$y'|_{x=0}$为（A）$e$（B）$e^2$（C）$e+e^2$（D）$e-e^2$；$(5)$设$x=\\cos t,y=t\\cos t-\\sin t$，则$\\left.d^2y/dx^2\\right|_{t=3\\pi/2}$为（A）$-3\\pi/2$（B）$3\\pi/2$（C）$1$（D）$-1$；$(6)$曲线$y=1/x$与$y=x^2$交点处两切线夹角为$\\varphi$，则$\\tan\\varphi$为（A）$-1$（B）$1$（C）$2$（D）$3$；$(7)$函数$y=\\ln(\\sin\\sqrt{x})$的微分为（A）$-\\frac{\\tan\\sqrt{x}}{2\\sqrt{x}}dx$（B）$\\frac{\\tan\\sqrt{x}}{2\\sqrt{x}}dx$（C）$\\frac{\\cot\\sqrt{x}}{2\\sqrt{x}}dx$（D）$-\\frac{\\cot\\sqrt{x}}{2\\sqrt{x}}dx$。",
    "answerMd": "答案依次为$(1)C,(2)B,(3)C,(4)D,(5)C,(6)D,(7)C$。",
    "analysisMd": "(1) 绝对值内多项式 $x^3-x$ 仅在 $-1,0,1$ 变号。在0、1处，外面的因子 $x^2-x-2$ 非零，保留绝对值尖点，均不可导。$x=-1$ 时外因子也有一个一次零点，局部是光滑因子乘 $h|h|$，差商趋0，故可导。其余点都是普通光滑函数。因此恰有2个不可导点，选C。\n\n(2) 可导蕴含连续，绝对值函数连续，所以 $|f|$ 连续；但取 $f(x)=x$，$|f(x)|=|x|$ 在0不可导。选B，不能保证可导。\n\n(3) 链式法则给 $D[(\\arcsin(x/2))^2]=2\\arcsin(x/2)/\\sqrt{4-x^2}$。代入1得 $\\pi/(3\\sqrt3)=\\sqrt3\\pi/9$，选C。\n\n(4) $x=0$ 时 $\\ln y=1$，故 $y=e$。设 $F=\\sin(xy)-\\ln((x+1)/y)-1$；在 $(0,e)$，$F_x=e-1,F_y=1/e$。隐函数导数 $-F_x/F_y=e-e^2$，选D。\n\n(5) $x_t=-\\sin t$，$y_t=-t\\sin t$，所以 $y_x=t$，$y_{xx}=1/x_t=-1/\\sin t$。在 $t=3\\pi/2$ 为1，选C。\n\n(6) 两曲线相交于 $(1,1)$，切线斜率分别为 $-1,2$。锐交角 $\\theta$ 满足 $\\tan\\theta=|(2-(-1))/(1+(-1)2)|=3$，所以 $\\theta=\\arctan3$，选D。绝对值用于取两直线的锐角。\n\n(7) 连续用对数、正弦、根式三层求导：$dy=\\cot\\sqrt x\\,dx/(2\\sqrt x)$，选C。实数定义区间要求 $x>0$ 且 $\\sin\\sqrt x>0$。",
    "knowledgePoints": [
      "导数与微分"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      112,
      113
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-972091019bb9f2757ef8f5ed",
    "chapter": "02",
    "chapterTitle": "导数与微分",
    "section": "复习题二",
    "sectionId": "review-2",
    "number": "3",
    "title": "习题review-2 第3题",
    "stemMd": "计算题（完整12小问）：$(1)f(x)=x(x+1)(x+2)\\cdots(x+2009)$求$f'(0)$；$(2)y=x^n$在$M_0(1,1)$处切线与$x$轴交于$N(\\xi,0)$，求$\\lim_{n\\to+\\infty}y(\\xi)$；$(3)y=a^x+\\sqrt{1-a^{2x}}\\arccos(a^x)$（$a>0,a\\ne1$）求$y'$；$(4)(\\cos x)^y=(\\sin y)^x$求$y'$；$(5)x=2t^3-1,y=\\sqrt{1+t^2}$求$\\left.d^2y/dx^2\\right|_{t=1}$；$(6)y=\\ln(2x+3)$求$y^{(n)}$；$(7)f$在$x=1$处有连续一阶导数且$f'(1)=-2$，求$\\lim_{x\\to0+}d f(\\cos\\sqrt{x})/dx$；$(8)$曲线$x+t(1-t)=0,\\ te^y+y+1=0$在$t=0$处求切线和法线；$(9)y=(\\sqrt{x})^xe^{\\sqrt{x}}$求$dy$；$(10)$曲线$x^2+2xy+y^2-4x-5y+3=0$的切线平行于$2x+3y=0$，求切线方程；$(11)y=(x^2-1)e^x$求$y^{(24)}$；$(12)y=\\sin^4x+\\cos^4x$求$y^{(n)}$。",
    "answerMd": "$(1)2009!$；$(2)e^{-1}$；$(3)-\\frac{a^{2x}\\ln a\\,\\arccos(a^x)}{\\sqrt{1-a^{2x}}}$；$(4)\\frac{\\ln(\\sin y)+y\\tan x}{\\ln(\\cos x)-x\\cot y}$；$(5)-\\sqrt2/48$；$(6)\\frac{(-1)^{n-1}2^n(n-1)!}{(2x+3)^n}$；$(7)1$；$(8)$切线$y=x/e-1$，法线$y=-ex-1$；$(9)dy=\\frac12(\\sqrt{x})^xe^{\\sqrt{x}}(\\ln x+1+1/\\sqrt{x})dx$；$(10)y=-2x/3+2/3$；$(11)(x^2+48x+551)e^x$；$(12)4^{n-1}\\cos(4x+n\\pi/2)$。",
    "analysisMd": "(1) 记 $f(x)=xP(x)$，$P(x)=(x+1)\\cdots(x+2009)$。$f^{\\prime}(0)=P(0)+0\\cdot P^{\\prime}(0)=2009!$。\n\n(2) $y=x^n$ 在 $(1,1)$ 的切线为 $y-1=n(x-1)$。令 $y=0$ 得横截距 $\\xi_n=1-1/n$，曲线上对应纵坐标 $(1-1/n)^n$。由标准指数极限，其极限为 $e^{-1}$。\n\n(3) 置 $t=a^x$。在 $0<t<1$，$y=t+\\sqrt{1-t^2}\\arccos t$，求导得 $y_t=1-t\\arccos t/\\sqrt{1-t^2}-1=-t\\arccos t/\\sqrt{1-t^2}$。再乘 $t_x=t\\ln a$，得 $y^{\\prime}=-a^{2x}\\ln a\\,\\arccos(a^x)/\\sqrt{1-a^{2x}}$。此式适用于函数定义域内部；端点不能直接代入零分母。\n\n(4) 在两个底数都正的实幂区间取对数：$y\\ln\\cos x=x\\ln\\sin y$。求导并收集 $y^{\\prime}$：$y^{\\prime}(\\ln\\cos x-x\\cot y)=\\ln\\sin y+y\\tan x$。分母非零时相除，得到所列导数。\n\n(5) $x_t=6t^2,y_t=t/\\sqrt{1+t^2}$，所以 $y_x=1/[6t\\sqrt{1+t^2}]$。对 $t$ 求导得 $-(1+2t^2)/[6t^2(1+t^2)^{3/2}]$，再除以 $6t^2$。在 $t=1$ 得 $-1/(24\\sqrt2)=-\\sqrt2/48$。\n\n(6) 一阶导数 $2/(2x+3)$；反复用链式幂法则，得 $D^n\\ln(2x+3)=(-1)^{n-1}2^n(n-1)!/(2x+3)^n$，$n\\ge1,x>-3/2$。\n\n(7) 对 $x>0$，$D_xf(\\cos\\sqrt x)=-f^{\\prime}(\\cos\\sqrt x)\\sin\\sqrt x/(2\\sqrt x)$。由 $f^{\\prime}$ 在1连续和 $f^{\\prime}(1)=-2$，两因子分别趋于 $-2$ 和 $-1/2$，乘积趋1。\n\n(8) $t=0$ 时 $(x,y)=(0,-1)$。第一式给 $x_t=2t-1$，在0为 $-1$。第二式求导给 $y_t=-e^y/(1+te^y)$，在0为 $-e^{-1}$。故切线斜率 $e^{-1}$、法线斜率 $-e$，分别是 $y=x/e-1$ 与 $y=-ex-1$。\n\n(9) $x>0$ 时，$\\ln y=(x/2)\\ln x+\\sqrt x$。求导得 $y^{\\prime}/y=(\\ln x+1+1/\\sqrt x)/2$，再乘原函数即得答案。\n\n(10) 设 $s=x+y$。隐式求导为 $2s(1+y^{\\prime})-4-5y^{\\prime}=0$，所以 $y^{\\prime}=-(2s-4)/(2s-5)$。平行条件是 $y^{\\prime}=-2/3$，解得 $s=1$。联立原方程 $1-4x-5y+3=0$ 和 $x+y=1$，得切点 $(1,0)$，所求切线 $y=-2x/3+2/3$。\n\n(11) 莱布尼茨公式中二次多项式只保留0、1、2阶导：$D^{24}[(x^2-1)e^x]=e^x[(x^2-1)+24(2x)+\\binom{24}2(2)]=e^x(x^2+48x+551)$。\n\n(12) 先降幂：$\\sin^4x+\\cos^4x=1-2\\sin^2x\\cos^2x=3/4+\\cos4x/4$。当 $n\\ge1$，常数项消失；每次求导使相位增加 $\\pi/2$ 并乘4，故结果为 $4^{n-1}\\cos(4x+n\\pi/2)$。",
    "knowledgePoints": [
      "导数与微分"
    ],
    "difficulty": "进阶",
    "type": "综合",
    "sourcePages": [
      112,
      113
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-98441d35a232fea500a3cbd1",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-1",
    "sectionId": "3-1",
    "number": "1",
    "title": "验证罗尔定理并求点",
    "stemMd": "设 $f(x)=e^{-x}\\sin x$，$x\\in[0,\\pi]$。验证罗尔定理的条件，并求使 $f'(\\xi)=0$ 的 $\\xi$。",
    "answerMd": "$\\xi=\\frac{\\pi}{4}$。",
    "analysisMd": "函数由初等函数复合而成，在 $[0,\\pi]$ 上连续、在 $(0,\\pi)$ 上可导；且 $f(0)=0=f(\\pi)$，故满足罗尔定理。求导得 $f'(x)=e^{-x}(\\cos x-\\sin x)$。因 $e^{-x}\\ne0$，令 $f'(\\xi)=0$ 等价于 $\\cos\\xi=\\sin\\xi$。在 $(0,\\pi)$ 内唯一解为 $\\xi=\\pi/4$。",
    "knowledgePoints": [
      "罗尔定理",
      "复合函数求导"
    ],
    "difficulty": "基础",
    "type": "定理验证与计算",
    "sourcePages": [
      120
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-bbb159448a97944eda0011ae",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-1",
    "sectionId": "3-1",
    "number": "2",
    "title": "多项式导数的根",
    "stemMd": "设 $f(x)=(x-1)(x-2)(x-3)(x-4)$，证明方程 $f'(x)=0$ 至少有三个不同的根。",
    "answerMd": "$f'(x)=0$ 在 $(1,2)$、$(2,3)$、$(3,4)$ 内各有一个根，故至少有三个根。",
    "analysisMd": "多项式在全体实数上连续、可导，并且 $f(1)=f(2)=f(3)=f(4)=0$。在区间 $[1,2]$ 上应用罗尔定理，得 $(1,2)$ 内存在 $\\xi_1$ 使 $f'(\\xi_1)=0$；同理在 $[2,3]$、$[3,4]$ 上分别得到 $(2,3)$ 内的 $\\xi_2$ 和 $(3,4)$ 内的 $\\xi_3$。三个开区间两两不交，所以三个根彼此不同。",
    "knowledgePoints": [
      "罗尔定理",
      "多项式连续可导性"
    ],
    "difficulty": "基础",
    "type": "证明题",
    "sourcePages": [
      120
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-f5c3dd85c78dd1869f8e2a29",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-1",
    "sectionId": "3-1",
    "number": "3",
    "title": "二阶导数零点",
    "stemMd": "设 $f(x)$ 在 $[1,2]$ 上二阶可导，且 $f(2)=0$。令 $F(x)=(x-1)^2f(x)$，证明至少存在一点 $\\xi\\in(1,2)$ 使 $F''(\\xi)=0$。",
    "answerMd": "存在 $\\xi\\in(1,2)$ 使 $F''(\\xi)=0$。",
    "analysisMd": "由定义 $F(1)=0$，又因 $f(2)=0$ 有 $F(2)=0$。先对 $F$ 在 $[1,2]$ 应用罗尔定理，得 $c\\in(1,2)$ 使 $F'(c)=0$。另一方面 $F'(1)=0$，因为 $F'(x)=2(x-1)f(x)+(x-1)^2f'(x)$。于是对 $F'$ 在 $[1,c]$ 应用罗尔定理，得到 $\\xi\\in(1,c)\\subset(1,2)$ 使 $F''(\\xi)=0$。直接求导可核对 $F''(x)=2f(x)+4(x-1)f'(x)+(x-1)^2f''(x)$，且二阶可导性保证所用条件成立。",
    "knowledgePoints": [
      "罗尔定理",
      "二阶导数",
      "乘积求导"
    ],
    "difficulty": "中等",
    "type": "证明题",
    "sourcePages": [
      120
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-076239327b0565e4f44e023c",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-1",
    "sectionId": "3-1",
    "number": "4",
    "title": "反正切函数的拉格朗日中值定理",
    "stemMd": "验证 $f(x)=\\arctan x$ 在 $[0,1]$ 上满足拉格朗日中值定理，并求中值点 $\\xi$。",
    "answerMd": "$\\xi=\\sqrt{\\frac{4}{\\pi}-1}$。",
    "analysisMd": "$\\arctan x$ 在 $[0,1]$ 上连续、在 $(0,1)$ 上可导。由拉格朗日中值定理，存在 $\\xi\\in(0,1)$ 使 $f'(\\xi)=\\dfrac{f(1)-f(0)}{1-0}=\\dfrac{\\pi}{4}$。因 $f'(x)=\\dfrac1{1+x^2}$，故 $\\dfrac1{1+\\xi^2}=\\dfrac\\pi4$，从而 $\\xi^2=\\dfrac4\\pi-1$。由于 $\\xi>0$，取正根 $\\xi=\\sqrt{4/\\pi-1}$；且 $0<\\xi<1$。",
    "knowledgePoints": [
      "拉格朗日中值定理",
      "反三角函数导数"
    ],
    "difficulty": "基础",
    "type": "定理应用",
    "sourcePages": [
      120
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-caf2754ec7672be188dcb87a",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-1",
    "sectionId": "3-1",
    "number": "5",
    "title": "抛物线切线与割线平行",
    "stemMd": "在抛物线 $y=x^2$ 上取点 $A(1,1)$、$B(3,9)$，求抛物线上与弦 $AB$ 平行的切线的切点。",
    "answerMd": "切点为 $(2,4)$，切线为 $y=4x-4$。",
    "analysisMd": "弦 $AB$ 的斜率为 $\\dfrac{9-1}{3-1}=4$。设切点横坐标为 $t$，则 $y=x^2$ 在该点的切线斜率为 $y'(t)=2t$。平行要求 $2t=4$，故 $t=2$；切点纵坐标为 $t^2=4$，即切点 $(2,4)$。代入点斜式得切线 $y-4=4(x-2)$，即 $y=4x-4$。",
    "knowledgePoints": [
      "导数几何意义",
      "切线斜率",
      "直线平行"
    ],
    "difficulty": "基础",
    "type": "几何应用",
    "sourcePages": [
      120
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-1a814cb19670b2d43cc7037a",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-1",
    "sectionId": "3-1",
    "number": "6",
    "title": "辅助函数 xf(x) 的拉格朗日中值定理",
    "stemMd": "设 $f(x)$ 在 $[a,b]$ 上可导，证明存在 $\\xi\\in(a,b)$ 使 $\\dfrac{bf(b)-af(a)}{b-a}=f(\\xi)+\\xi f'(\\xi)$。",
    "answerMd": "取 $g(x)=xf(x)$，由拉格朗日中值定理即得结论。",
    "analysisMd": "令 $g(x)=xf(x)$。由于 $f$ 在 $[a,b]$ 上可导，$g$ 在该区间上连续、在 $(a,b)$ 上可导。由拉格朗日中值定理，存在 $\\xi\\in(a,b)$ 使 $\\dfrac{g(b)-g(a)}{b-a}=g'(\\xi)$。左侧为 $\\dfrac{bf(b)-af(a)}{b-a}$；由乘积求导，$g'(x)=f(x)+xf'(x)$，所以右侧为 $f(\\xi)+\\xi f'(\\xi)$，得到所证等式。",
    "knowledgePoints": [
      "拉格朗日中值定理",
      "乘积求导",
      "辅助函数"
    ],
    "difficulty": "中等",
    "type": "证明题",
    "sourcePages": [
      120
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-02f55e311fc2be1c317997b7",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-1",
    "sectionId": "3-1",
    "number": "7",
    "title": "对数与幂差不等式",
    "stemMd": "证明下列不等式：\n(1) 当 $0<a\\le b$ 时，$\\dfrac{b-a}{b}\\le\\ln\\dfrac ba\\le\\dfrac{b-a}{a}$；\n(2) 当 $a>b>0$、$n>1$ 时，$n b^{n-1}(a-b)\\le a^n-b^n\\le n a^{n-1}(a-b)$。",
    "answerMd": "两组不等式均由拉格朗日中值定理分别应用于 $\\ln x$ 与 $x^n$ 得到。",
    "analysisMd": "(1) 当 $a=b$ 时三项都为0，等式成立；当 $a<b$ 时，对 $\\ln x$ 在 $[a,b]$ 上应用拉格朗日中值定理，存在 $\\xi\\in(a,b)$ 使 $\\ln b-\\ln a=(b-a)/\\xi$。因 $a\\le\\xi\\le b$，有 $1/b\\le1/\\xi\\le1/a$；乘以 $b-a\\ge0$ 得 $\\dfrac{b-a}{b}\\le\\ln(b/a)\\le\\dfrac{b-a}{a}$。\n(2) 对 $x^n$ 在 $[b,a]$ 上应用拉格朗日中值定理，存在 $\\eta\\in(b,a)$ 使 $a^n-b^n=n\\eta^{n-1}(a-b)$。由于 $n>1$ 且 $\\eta>0$，函数 $x^{n-1}$ 在正半轴上递增，故 $b^{n-1}\\le\\eta^{n-1}\\le a^{n-1}$。乘以 $n(a-b)>0$ 即得 $n b^{n-1}(a-b)\\le a^n-b^n\\le n a^{n-1}(a-b)$。",
    "knowledgePoints": [
      "拉格朗日中值定理",
      "对数函数",
      "幂函数单调性"
    ],
    "difficulty": "中等",
    "type": "不等式证明",
    "sourcePages": [
      120,
      121
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-ce2020140f60e97ec50324ca",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-1",
    "sectionId": "3-1",
    "number": "8",
    "title": "反正切差的极限",
    "stemMd": "设 $a\\ne0$，求极限 $\\displaystyle\\lim_{n\\to\\infty}n^2\\left[\\arctan\\frac an-\\arctan\\frac a{n+1}\\right]$。",
    "answerMd": "$a$。",
    "analysisMd": "对 $\\arctan x$ 在两点 $a/(n+1)$ 与 $a/n$ 之间应用拉格朗日中值定理，存在 $\\theta_n$ 严格位于这两点之间，使 $\\arctan(a/n)-\\arctan(a/(n+1))=\\dfrac{\\frac an-\\frac a{n+1}}{1+\\theta_n^2}=\\dfrac{a}{n(n+1)(1+\\theta_n^2)}$。由于两端点都趋于0，$\\theta_n\\to0$。因此原式等于 $\\dfrac{an}{(n+1)(1+\\theta_n^2)}$，极限为 $a$。",
    "knowledgePoints": [
      "拉格朗日中值定理",
      "极限",
      "反三角函数导数"
    ],
    "difficulty": "中等",
    "type": "极限计算",
    "sourcePages": [
      121
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-72ab0e8502b0f4c3fb996027",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-1",
    "sectionId": "3-1",
    "number": "9",
    "title": "柯西中值定理与对数比",
    "stemMd": "设 $f(x)$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导，且 $a>0$。证明存在 $\\xi\\in(a,b)$ 使 $f(b)-f(a)=\\xi f'(\\xi)\\ln\\dfrac ba$。",
    "answerMd": "取 $g(x)=\\ln x$，由柯西中值定理得到所证等式。",
    "analysisMd": "令 $g(x)=\\ln x$。因 $a>0$，$g$ 在 $[a,b]$ 上连续、在 $(a,b)$ 上可导，且 $g'(x)=1/x\\ne0$。由柯西中值定理，存在 $\\xi\\in(a,b)$ 使 $\\dfrac{f(b)-f(a)}{g(b)-g(a)}=\\dfrac{f'(\\xi)}{g'(\\xi)}=\\xi f'(\\xi)$。又 $g(b)-g(a)=\\ln b-\\ln a=\\ln(b/a)$，两边乘以该量即得 $f(b)-f(a)=\\xi f'(\\xi)\\ln(b/a)$。",
    "knowledgePoints": [
      "柯西中值定理",
      "对数函数导数"
    ],
    "difficulty": "中等",
    "type": "证明题",
    "sourcePages": [
      121
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-ff711ba6e0fa1dca7ee260fd",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-2",
    "sectionId": "3-2",
    "number": "1",
    "title": "六个基本极限",
    "stemMd": "求下列极限：(1) $\\lim_{x\\to0}\\frac{e^x-e^{-x}}{\\sin x}$；(2) $\\lim_{x\\to a}\\frac{x^m-a^m}{x^n-a^n}$；(3) $\\lim_{x\\to\\pi/4}\\frac{\\tan x-1}{\\sin 4x}$；(4) $\\lim_{x\\to0}\\frac{a^x-b^x}{x}$；(5) $\\lim_{x\\to0}\\frac{x-\\arcsin x}{\\sin^3x}$；(6) $\\lim_{x\\to0}\\frac{(1+x)^{1/x}-e}{x}$。",
    "answerMd": "(1) $2$；(2) $\\frac mn a^{m-n}$；(3) $-\\frac12$；(4) $\\ln(a/b)$；(5) $-\\frac16$；(6) $-\\frac e2$。",
    "analysisMd": "(1) 分子分母趋于0，属$0/0$型。洛必达一次：$\\frac{e^x+e^{-x}}{\\cos x}\\to2$。\n\n(2) 在实幂于邻域有定义、$a\\ne0,n\\ne0$ 的通常条件下，分子分母均趋0。洛必达：$\\frac{mx^{m-1}}{nx^{n-1}}\\to\\frac mn a^{m-n}$。\n\n(3) 为$0/0$型。洛必达：$\\frac{\\sec^2x}{4\\cos4x}$在$x=\\pi/4$处分母为$-4$、分子为$2$，故为$-1/2$。\n\n(4) $a^x-b^x\\to0$，为$0/0$型。洛必达得$\\frac{a^x\\ln a-b^x\\ln b}{1}\\to\\ln a-\\ln b=\\ln(a/b)$。\n\n(5) 分子由$\\arcsin x=x+o(x)$知趋0，分母也趋0。连续洛必达三次：第一次为$\\frac{1-1/\\sqrt{1-x^2}}{3\\sin^2x\\cos x}$，仍为$0/0$；第二次分子为$-x(1-x^2)^{-3/2}$，分母导数为$6\\sin x\\cos^2x-3\\sin^3x$，仍为$0/0$；第三次在$0$点分子导数趋$-1$，分母导数趋$6$，故为$-1/6$。\n\n(6) 令$u=(1+x)^{1/x}$，先求$u$的展开极限：$\\ln u=\\ln(1+x)/x\\to1$，故$u-e\\to0$，原式是$0/0$型。对$u-e$与$x$洛必达，$u'=u\\,\\frac{x/(1+x)-\\ln(1+x)}{x^2}$。再对括号的$0/0$型比值求极限，或用$\\ln(1+x)=x-x^2/2+o(x^2)$得$u=e(1-x/2+o(x))$，所以商趋$-e/2$。 第(2)若另取 $a=0$ 且 $m,n$ 为正整数，则去心邻域内比值就是 $x^{m-n}$，需按指数重新判别；$m>n$ 时为0，$m=n$ 时为1，$m<n$ 时按奇偶区分单侧无穷方向。第(4)要求 $a,b>0$。",
    "knowledgePoints": [
      "洛必达法则",
      "基本极限",
      "参数极限"
    ],
    "difficulty": "中等",
    "type": "极限计算",
    "sourcePages": [
      127
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-fa6fb4fa9ea42ceeb56f4ae2",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-2",
    "sectionId": "3-2",
    "number": "2",
    "title": "含对数三角函数的四个极限",
    "stemMd": "求：(1) $\\lim_{x\\to\\pi/2}\\frac{\\tan x}{\\tan3x}$；(2) $\\lim_{x\\to0^+}\\frac{\\ln\\sin3x}{\\ln\\sin x}$；(3) $\\lim_{x\\to0^+}\\frac{\\ln\\sin x}{1/x}$；(4) $\\lim_{x\\to0^+}\\frac{\\ln\\sin3x}{\\ln(x^3)}$。",
    "answerMd": "(1) 3；(2) 1；(3) 0；(4) 1/3。",
    "analysisMd": "(1) 令 $x=\\pi/2+h$，比值为 $\\cot h/\\cot3h=\\tan3h/\\tan h\\to3$。\n\n(2) 两对数均趋 $-\\infty$，洛必达给 $3\\cot3x/\\cot x=3\\tan x/\\tan3x\\to1$。\n\n(3) 写成 $x\\ln(\\sin x)=x\\ln x+x\\ln(\\sin x/x)$。第一项趋0，第二项由 $\\sin x/x\\to1$ 也趋0。\n\n(4) 原题分母是 $\\ln(x^3)=3\\ln x$。分子 $\\ln(\\sin3x)=\\ln x+\\ln3+\\ln(\\sin3x/(3x))=\\ln x+O(1)$。因此比值趋 $1/3$。",
    "knowledgePoints": [
      "无穷大比",
      "等价无穷小",
      "洛必达法则"
    ],
    "difficulty": "中等",
    "type": "极限计算",
    "sourcePages": [
      127
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-3cf8a0e329c2a723c4bc36a1",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-2",
    "sectionId": "3-2",
    "number": "3",
    "title": "含幂、指数、对数的十个极限",
    "stemMd": "求：(1) $\\lim_{x\\to1}(1-x)\\tan\\frac{\\pi x}{2}$；(2) $\\lim_{x\\to0^+}x(e^{1/x}-1)$；(3) $\\lim_{x\\to\\infty}x\\sin(k/x)$；(4) $\\lim_{x\\to0}(1/x-1/(e^x-1))$；(5) $\\lim_{x\\to0^+}(1/x)^{\\tan x}$；(6) $\\lim_{x\\to0^+}(\\cot x)^{1/\\ln x}$；(7) $\\lim_{x\\to1}(2-x)^{\\tan(\\pi x/2)}$；(8) $\\lim_{n\\to\\infty}(\\cot(1/n)-n)$；(9) $\\lim_{n\\to\\infty}\\sqrt[n]{n}$；(10) $\\lim_{n\\to\\infty}\\frac1{2^n}(a^{1/n}+b^{1/n})^n$。",
    "answerMd": "(1) $2/\\pi$；(2) $+\\infty$；(3) $k$；(4) $1/2$；(5) $1$；(6) $e^{-1}$；(7) $e^{2/\\pi}$；(8) $0$；(9) $1$；(10) $\\sqrt{ab}$。",
    "analysisMd": "(1) 令$h=1-x\\to0$，$\\tan(\\pi x/2)=\\cot(\\pi h/2)$，故$h\\cot(\\pi h/2)\\to2/\\pi$。\n\n(2) $x\\to0^+$时$e^{1/x}\\to+\\infty$，而$x(e^{1/x}-1)=(e^{1/x}-1)/(1/x)$；指数增长快于线性，极限为$+\\infty$。\n\n(3) 令$t=k/x$（若$k=0$直接为0），则$x\\sin(k/x)=k\\,\\sin t/t\\to k$。\n\n(4) 为$0/0$型，通分得$\\frac{e^x-1-x}{x(e^x-1)}$。分子分母均为0，再用洛必达两次：第一次为$\\frac{e^x-1}{e^x-1+xe^x}$，第二次趋$1/2$。\n\n(5) 取对数：$\\ln L=\\lim_{x\\to0^+}\\tan x\\ln(1/x)$. 由于$\\tan x\\sim x$且$x\\ln(1/x)\\to0$，故$\\ln L=0,L=1$。\n\n(6) 取对数：$\\ln L=\\lim\\frac{\\ln\\cot x}{\\ln x}$. 因$\\ln\\cot x=\\ln(\\cos x/\\sin x)=-\\ln x+o(1)$，比值趋$-1$，故$L=e^{-1}$。\n\n(7) 令$h=x-1\\to0$，则$2-x=1-h$，$\\tan(\\pi x/2)=\\tan(\\pi/2+\\pi h/2)=-\\cot(\\pi h/2)$. 取对数：$\\ln L=-\\cot(\\pi h/2)\\ln(1-h)\\to2/\\pi$，故$L=e^{2/\\pi}$。\n\n(8) 令$t=1/n\\to0$，$\\cot t-1/t=(t\\cos t-\\sin t)/(t\\sin t)$. 分子分母为0，或用展开$\\cot t=1/t-t/3+o(t)$，故差趋0。\n\n(9) 取对数：$\\ln(\\sqrt[n]{n})=\\ln n/n\\to0$，所以极限为1。\n\n(10) 取对数并用$A_n=a^{1/n},B_n=b^{1/n}$：$\\ln L_n=n[\\ln(A_n+B_n)-\\ln2]$. 令$u_n=(\\ln a)/n,v_n=(\\ln b)/n$，则$A_n+B_n=2+u_n+v_n+o(1/n)$，所以$\\ln L_n\\to(\\ln a+\\ln b)/2$，从而$L=\\sqrt{ab}$（正数$a,b$）。",
    "knowledgePoints": [
      "对数法",
      "等价无穷小",
      "数列极限"
    ],
    "difficulty": "较难",
    "type": "极限计算",
    "sourcePages": [
      127
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-cf3a62bfbaea7f862e605437",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-2",
    "sectionId": "3-2",
    "number": "4",
    "title": "不能直接使用洛必达法则的极限",
    "stemMd": "试说明极限 $\\displaystyle\\lim_{x\\to0}\\frac{x^2\\sin(1/x)}{\\sin x}$ 存在，但不能用洛必达法则求出。",
    "answerMd": "极限为0；直接对原式使用洛必达法则不满足条件。",
    "analysisMd": "先用$\\sin x\\sim x$：原式等价于$x\\sin(1/x)$，且$|x\\sin(1/x)|\\le|x|\\to0$，故极限存在且为0。若对原式分子分母分别求导，得到$[2x\\sin(1/x)-\\cos(1/x)]/\\cos x$，其中$\\cos(1/x)$在$x\\to0$时无极限，因此导数比没有极限；洛必达法则的导数比条件未满足，不能据此求值。",
    "knowledgePoints": [
      "夹逼定理",
      "洛必达法则适用条件"
    ],
    "difficulty": "中等",
    "type": "方法辨析",
    "sourcePages": [
      127
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-0a02251c3d69e101cf387679",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-2",
    "sectionId": "3-2",
    "number": "5",
    "title": "二阶导数的对称差商",
    "stemMd": "设函数 $f(x)$ 具有连续的二阶导数，证明 $\\displaystyle f''(x)=\\lim_{h\\to0}\\frac{f(x+h)+f(x-h)-2f(x)}{h^2}$。",
    "answerMd": "等式成立。",
    "analysisMd": "对$f(x+h)$和$f(x-h)$分别在$x$处作二阶泰勒展开：$f(x+h)=f(x)+hf'(x)+\\frac{h^2}{2}f''(x)+o(h^2)$，$f(x-h)=f(x)-hf'(x)+\\frac{h^2}{2}f''(x)+o(h^2)$。两式相加减去$2f(x)$，一次项抵消，得到$f(x+h)+f(x-h)-2f(x)=h^2f''(x)+o(h^2)$。除以$h^2$并令$h\\to0$，即得极限为$f''(x)$。连续二阶导数保证余项为$o(h^2)$。",
    "knowledgePoints": [
      "泰勒公式",
      "二阶导数",
      "对称差商"
    ],
    "difficulty": "中等",
    "type": "证明题",
    "sourcePages": [
      127
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-24b3bb3ca27fc25041077fcd",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-2",
    "sectionId": "3-2",
    "number": "6",
    "title": "由二阶导数求分段函数的导数",
    "stemMd": "设 $g(x)$ 有二阶连续导数，且 $g(0)=0,g'(0)=0,g''(0)=a$。定义 $f(x)=\\frac{g(x)}x$（$x\\ne0$），$f(0)=0$，求 $f'(0)$。",
    "answerMd": "$f'(0)=a/2$。",
    "analysisMd": "按导数定义，$f'(0)=\\lim_{h\\to0}[f(h)-f(0)]/h=\\lim_{h\\to0}g(h)/h^2$。由$g$在0处的二阶泰勒公式，$g(h)=g(0)+g'(0)h+\\frac12g''(0)h^2+o(h^2)=\\frac a2h^2+o(h^2)$。代回得$f'(0)=\\lim[\\frac a2+o(1)]=a/2$。",
    "knowledgePoints": [
      "导数定义",
      "二阶泰勒公式",
      "分段函数"
    ],
    "difficulty": "中等",
    "type": "证明与计算",
    "sourcePages": [
      127
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-6aed490d515ac6d8ca6f4ef7",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-3",
    "sectionId": "3-3",
    "number": "1",
    "title": "三阶麦克劳林展开",
    "stemMd": "写出 $f(x)=3x^3-2x^2-x+2$ 在 $x_0=-1$ 处的三阶泰勒多项式。",
    "answerMd": "$-2+12(x+1)-11(x+1)^2+3(x+1)^3$。",
    "analysisMd": "令$h=x+1$，即$x=h-1$，直接展开：$3(h-1)^3-2(h-1)^2-(h-1)+2=-2+12h-11h^2+3h^3$，这就是三阶多项式。",
    "knowledgePoints": [
      "泰勒多项式"
    ],
    "difficulty": "基础",
    "type": "计算题",
    "sourcePages": [
      135
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-bedec957fcba6e63c36b7dd8",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-3",
    "sectionId": "3-3",
    "number": "2",
    "title": "指数函数的泰勒公式",
    "stemMd": "写出 $f(x)=e^x$ 在 $x_0=1$ 处的 $n$ 阶泰勒公式。",
    "answerMd": "$e+e(x-1)+\\frac e{2!}(x-1)^2+\\cdots+\\frac e{n!}(x-1)^n+\\frac{e^\\xi}{(n+1)!}(x-1)^{n+1}$，其中 $\\xi$ 在1与$x$之间。",
    "analysisMd": "指数函数各阶导数均为$e^x$，故在$x_0=1$处前$n$阶系数均为$e/k!$；拉格朗日余项为$f^{(n+1)}(\\xi)(x-1)^{n+1}/(n+1)!$，即题中余项。",
    "knowledgePoints": [
      "泰勒公式",
      "拉格朗日余项"
    ],
    "difficulty": "基础",
    "type": "公式题",
    "sourcePages": [
      135
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-88904aad980d84f39e64bb99",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-3",
    "sectionId": "3-3",
    "number": "3",
    "title": "平方根的二阶麦克劳林公式",
    "stemMd": "写出 $f(x)=\\sqrt{1+x}$ 的二阶麦克劳林公式。",
    "answerMd": "$\\sqrt{1+x}=1+\\frac12x-\\frac18x^2+\\frac{x^3}{16(1+\\xi)^{5/2}}$，其中$\\xi$在0与$x$之间。",
    "analysisMd": "$f(0)=1,f'(x)=\\frac12(1+x)^{-1/2},f''(x)=-\\frac14(1+x)^{-3/2},f'''(x)=\\frac38(1+x)^{-5/2}$。代入二阶泰勒公式，余项为$f'''(\\xi)x^3/3!=x^3/[16(1+\\xi)^{5/2}]$。",
    "knowledgePoints": [
      "麦克劳林公式",
      "余项"
    ],
    "difficulty": "基础",
    "type": "公式题",
    "sourcePages": [
      135
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-a458c26bb115d236979a314d",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-3",
    "sectionId": "3-3",
    "number": "4",
    "title": "泰勒公式求极限",
    "stemMd": "利用泰勒公式求：(1) $\\lim_{x\\to0}\\frac{\\cos x-e^{-x^2/2}}{x^4}$；(2) $\\lim_{x\\to0}\\frac{e^x\\sin x-x(1+x)}{x^3}$；(3) $\\lim_{x\\to0}\\frac{\\sin x-x\\cos x}{\\sin^3x}$；(4) $\\lim_{x\\to0}\\frac{1+x^2/2-\\sqrt{1+x^2}}{x^2(\\cos x-e^{x^2})}$。",
    "answerMd": "(1)$-1/12$；(2)$1/3$；(3)$1/3$；(4)$-1/12$。",
    "analysisMd": "(1) $\\cos x=1-x^2/2+x^4/24+o(x^4)$，$e^{-x^2/2}=1-x^2/2+x^4/8+o(x^4)$，商趋$1/24-1/8=-1/12$。\n\n(2) $e^x\\sin x=(1+x+x^2/2+o(x^2))(x-x^3/6+o(x^3))=x+x^2+x^3/3+o(x^3)$，故为$1/3$。\n\n(3) $\\sin x-x\\cos x=x^3/3+o(x^3)$且$\\sin^3x=x^3+o(x^3)$，故$1/3$。\n\n(4) 分子$=x^4/8+o(x^4)$；$\\cos x-e^{x^2}=-3x^2/2+o(x^2)$，分母$=-3x^4/2+o(x^4)$，故$-1/12$。",
    "knowledgePoints": [
      "泰勒展开",
      "极限"
    ],
    "difficulty": "中等",
    "type": "极限题",
    "sourcePages": [
      135
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-a9409c12d1eb0465b3f5d3b9",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-3",
    "sectionId": "3-3",
    "number": "5",
    "title": "正弦值近似",
    "stemMd": "计算 $\\sin18^\\circ$ 的值，使误差不超过 $10^{-4}$。",
    "answerMd": "$\\sin18^\\circ\\approx0.3090$。",
    "analysisMd": "令 $x=\\pi/10$。使用六阶泰勒多项式（偶次项为0）$P_6=x-x^3/6+x^5/120$；七阶导数绝对值不超过1，所以 $|\\sin x-P_6|\\le x^7/7!<6\\times10^{-8}$。计算得 $P_6\\approx0.309017054$，保留四位小数为0.3090，舍入差与余项之和小于 $1.8\\times10^{-5}<10^{-4}$。",
    "knowledgePoints": [
      "泰勒近似",
      "误差估计"
    ],
    "difficulty": "中等",
    "type": "近似计算",
    "sourcePages": [
      135
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-ecf6591ee376518ffacf2a1b",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-3",
    "sectionId": "3-3",
    "number": "6",
    "title": "高阶导数零点",
    "stemMd": "设$f$在$[a,b]$上$n$次可微，且$f(a)=f(b)=f'(b)=\\cdots=f^{(n-1)}(b)=0$，证明存在$\\xi\\in(a,b)$使$f^{(n)}(\\xi)=0$。",
    "answerMd": "存在所述$\\xi$。",
    "analysisMd": "由$f(a)=f(b)=0$，罗尔定理给出$c_1\\in(a,b)$使$f'(c_1)=0$。将$f'$在$[c_1,b]$上应用罗尔定理，因$f'(b)=0$，得$c_2$使$f''(c_2)=0$。依次在$[c_{k-1},b]$上应用，利用$f^{(k-1)}(b)=0$，得到$c_k$使$f^{(k)}(c_k)=0$，最终$k=n$。",
    "knowledgePoints": [
      "罗尔定理",
      "高阶导数"
    ],
    "difficulty": "中等",
    "type": "证明题",
    "sourcePages": [
      136
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-0acc687dad4511b3307eeb24",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-3",
    "sectionId": "3-3",
    "number": "7",
    "title": "高阶导数恒等为零",
    "stemMd": "设$f$在$(-\\infty,+\\infty)$上有$n+1$阶导数，且$f^{(n)}$不恒为零、$f^{(n+1)}\\equiv0$，证明$f$是$x$的$n$次多项式。",
    "answerMd": "$f(x)$为$n$次多项式。",
    "analysisMd": "由$f^{(n+1)}\\equiv0$，$f^{(n)}$在全实轴上导数为零，故为常数$c_n\\ne0$。积分得$f^{(n-1)}=c_nx+c_{n-1}$；继续逐次积分，最终$f(x)=c_nx^n/n!+c_{n-1}x^{n-1}/(n-1)!+\\cdots+c_0$，因$c_n\\ne0$次数正好为$n$。",
    "knowledgePoints": [
      "高阶导数",
      "多项式"
    ],
    "difficulty": "基础",
    "type": "证明题",
    "sourcePages": [
      136
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-4c3818dc101ed5424dfc8d8d",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-3",
    "sectionId": "3-3",
    "number": "8",
    "title": "二阶导数下界",
    "stemMd": "设$f$在$[a,b]$上二阶可导，且$f'(a)=f'(b)=0$，证明存在$\\xi\\in(a,b)$使 $|f''(\\xi)|\\ge\\frac{4|f(b)-f(a)|}{(b-a)^2}$。",
    "answerMd": "存在满足不等式的$\\xi$。",
    "analysisMd": "令 $m=(a+b)/2$，$L=b-a>0$。分别以 $a$、$b$ 为展开点，利用 $f'(a)=f'(b)=0$，一阶泰勒公式的拉格朗日余项给出\n$$f(m)=f(a)+\\frac{L^2}{8}f''(\\xi_1),\\qquad\nf(m)=f(b)+\\frac{L^2}{8}f''(\\xi_2),$$\n其中 $\\xi_1\\in(a,m),\\xi_2\\in(m,b)$。相减得到\n$$|f(b)-f(a)|=\\frac{L^2}{8}|f''(\\xi_1)-f''(\\xi_2)|\n\\le\\frac{L^2}{8}(|f''(\\xi_1)|+|f''(\\xi_2)|).$$\n所以两个数中至少一个不小于 $4|f(b)-f(a)|/L^2$，取该点为 $\\xi$。本证法不假定 $f''$ 连续，也不假定 $|f''|$ 在闭区间能取得最大值；仅有二阶可导时，后一假定没有依据。",
    "knowledgePoints": [
      "二阶导数",
      "估计"
    ],
    "difficulty": "较难",
    "type": "证明题",
    "sourcePages": [
      136
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-e1859603b23ccac06cb361b6",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-4",
    "sectionId": "3-4",
    "number": "1",
    "title": "增减区间",
    "stemMd": "求下列函数的增减区间：(1) $y=1-4x-x^2$；(2) $y=x^2(x-3)$；(3) $y=x/(x^2+6x-16)$；(4) $y=\\sqrt{2x-x^2}$；(5) $y=x+\\sin x$。",
    "answerMd": "(1) 增 $(-\\infty,-2)$，减 $(-2,+\\infty)$；(2) 增 $(-\\infty,0),(2,+\\infty)$，减 $(0,2)$；(3) 在 $(-\\infty,-8),(-8,2),(2,+\\infty)$ 分别递减；(4) 在 $[0,1]$ 递增、$[1,2]$ 递减；(5) 在全实轴严格递增。",
    "analysisMd": "(1) $y'=-4-2x$，在 $-2$ 左侧正、右侧负。\n\n(2) $y'=3x(x-2)$，两个零点0、2分出符号 $+,-,+$。\n\n(3) 分母因式为 $(x+8)(x-2)$，定义域排除 $-8,2$；$y'=-(x^2+16)/[(x+8)^2(x-2)^2]<0$。必须分别列出三个定义区间，不能跨越间断点声称全域递减。\n\n(4) 定义域是 $[0,2]$，内部 $y'=(1-x)/\\sqrt{2x-x^2}$；在1两侧从正变负，结合端点连续性给出答案。\n\n(5) $y'=1+\\cos x\\ge0$，且不在任何非空开区间恒为0。故对任意两点函数值严格递增；孤立的导数零点不破坏严格单调性。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      143
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-00a99dc903f422995c220276",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-4",
    "sectionId": "3-4",
    "number": "2",
    "title": "极值",
    "stemMd": "求下列函数的极值：\n\n(1) $y=2x^3-6x^2-18x+7$；(2) $y=(3x^2+4x+4)/(x^2+x+1)$；(3) $y=\\sqrt[3]{(x^2-1)^2}$；(4) $y=(x-5)^2\\sqrt[3]{(x+1)^2}$；(5) $y=x^2e^{-x}$；(6) $y=\\arctan x-\\frac12\\ln(1+x^2)$；(7) $y=|x|e^{-x}$；(8) $y=x^{1/x}$，$x>0$；(9) $y=(1+3x)/\\sqrt{4+5x^2}$。",
    "answerMd": "(1) 极大值17（$x=-1$），极小值 $-47$（$x=3$）。\n\n(2) 极大值4（$x=0$），极小值 $8/3$（$x=-2$）。\n\n(3) 极大值1（$x=0$）；极小值0（$x=\\pm1$）。\n\n(4) 极大值 $\\frac{81}{4}(\\frac32)^{2/3}$（$x=1/2$）；极小值0（$x=-1,5$）。\n\n(5) 极大值 $4/e^2$（$x=2$），极小值0（$x=0$）。\n\n(6) 极大值 $\\pi/4-\\frac12\\ln2$（$x=1$），无极小值。\n\n(7) 极大值 $1/e$（$x=1$），极小值0（$x=0$）。\n\n(8) 极大值 $e^{1/e}$（$x=e$），无极小值。\n\n(9) 极大值 $\\sqrt{205}/10$（$x=12/5$），无极小值。",
    "analysisMd": "(1) $y'=6(x+1)(x-3)$，符号为 $+,-,+$。代入两个转折点得17与 $-47$。\n\n(2) 分母恒正，$y'=-x(x+2)/(x^2+x+1)^2$。符号按 $-2,0$ 分成 $-,+,-$，代入得极小 $8/3$、极大4。\n\n(3) 在 $x\\ne\\pm1$，$y'=4x/[3\\sqrt[3]{x^2-1}]$。按 $-1,0,1$ 划分，符号依次 $-,+,-,+$。$\\pm1$ 虽不可导，但函数连续且由减转增，仍为极小值点；0由增转减为极大值点。\n\n(4) 在 $x\\ne-1$，$y'=4(x-5)(2x-1)/[3\\sqrt[3]{x+1}]$。按 $-1,1/2,5$ 划分，符号依次 $-,+,-,+$。于是 $-1,5$ 极小，$1/2$ 极大。代入 $y(1/2)=(9/2)^2(3/2)^{2/3}$。\n\n(5) $y'=e^{-x}x(2-x)$，按0、2分为 $-,+,-$。分别代入得到0、$4/e^2$。\n\n(6) $y'=(1-x)/(1+x^2)$，在1之前正、之后负，故只有一个极大值。\n\n(7) $x<0$ 时 $y=-xe^{-x}$，$y'=e^{-x}(x-1)<0$；$x>0$ 时 $y'=e^{-x}(1-x)$。所以0两侧由减转增，1两侧由增转减。\n\n(8) 取对数 $\\ln y=(\\ln x)/x$，得 $y'=y(1-\\ln x)/x^2$，符号在 $e$ 前正、后负。代入得最大值 $e^{1/e}$。\n\n(9) $y'=(12-5x)/(4+5x^2)^{3/2}$，在 $12/5$ 前正、后负。代入得 $(41/5)/\\sqrt{164/5}=\\sqrt{205}/10$。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      143,
      144
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-5c47579ecf36966a59d826dd",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-4",
    "sectionId": "3-4",
    "number": "3",
    "title": "不等式",
    "stemMd": "对 $x>0$ 证明：(1) $\\ln(1+x)>\\arctan x/(1+x)$；(2) $x-x^3/6<\\sin x<x$；(3) $x-x^2/2<\\ln(1+x)<x$；(4) $1+x\\ln(x+\\sqrt{1+x^2})>\\sqrt{1+x^2}$。",
    "answerMd": "四组严格不等式均成立。",
    "analysisMd": "(1) 令 $H=(1+x)\\ln(1+x)-\\arctan x$，$H(0)=0$，$H'=\\ln(1+x)+1-1/(1+x^2)>0$。所以 $H>0$，再除以 $1+x>0$ 即得。\n\n(2) 令 $v=x-\\sin x$，则 $v(0)=0,v'=1-\\cos x\\ge0$，且导数不在任何非空区间恒0，故 $v>0$。再令 $u=\\sin x-x+x^3/6$，则 $u(0)=u'(0)=0$，$u''=x-\\sin x=v>0$，从而 $u'>0,u>0$。两式合并。\n\n(3) $h=\\ln(1+x)-x+x^2/2$ 满足 $h(0)=0,h'=x^2/(1+x)>0$；$k=x-\\ln(1+x)$ 满足 $k(0)=0,k'=x/(1+x)>0$，分别给出下界与上界。\n\n(4) 令 $H=1+x\\ln(x+\\sqrt{1+x^2})-\\sqrt{1+x^2}$，则 $H(0)=0$。求导时 $x/\\sqrt{1+x^2}$ 两项抵消，得 $H'=\\ln(x+\\sqrt{1+x^2})>0$，故 $H>0$。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      144
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-ae8f99e4292e99a040d757a8",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-4",
    "sectionId": "3-4",
    "number": "4",
    "title": "闭区间最值",
    "stemMd": "求下列函数在指定区间上的最大值和最小值：(1) $x^2-4x+6$，$[-3,10]$；(2) $|x^2-3x+2|$，$[-10,10]$；(3) $\\sqrt{x(10-x)}$，$[0,10]$；(4) $x+1/x$，$[1,10]$；(5) $\\sqrt{5-4x}$，$[-1,1]$；(6) $\\cos^4x+\\sin^4x$，$[-\\pi,\\pi]$；(7) $(1+x^2)/(1+x^4)$，$[0,10]$；(8) $\\sqrt[3]{(x^2-2x)^2}$，$[0,3]$。",
    "answerMd": "(1) 最小2，最大66；(2) 最小0，最大132；(3) 最小0，最大5；(4) 最小2，最大 $101/10$；(5) 最小1，最大3；(6) 最小 $1/2$，最大1；(7) 最小 $101/10001$，最大 $(1+\\sqrt2)/2$；(8) 最小0，最大 $\\sqrt[3]9$。",
    "analysisMd": "(1) 写成 $(x-2)^2+2$，最小在2。端点值分别27、66，所以最大在10。\n\n(2) 零点1、2处取0。二次式顶点 $3/2$ 的绝对值为 $1/4$，端点值132、72，因此最大为132（$x=-10$）。比较时包括绝对值折点和内部驻点。\n\n(3) 根号内 $x(10-x)=25-(x-5)^2$，在端点为0、在5为25，所以函数最小0、最大5。\n\n(4) $y'=1-1/x^2\\ge0$，在区间上递增，因此最小 $y(1)=2$、最大 $y(10)=101/10$。\n\n(5) $y'=-2/\\sqrt{5-4x}<0$，最大在 $-1$ 为3，最小在1为1。\n\n(6) 降幂得 $1-\\frac12\\sin^22x$，范围为 $[1/2,1]$。在 $x=\\pi/4+k\\pi/2$ 取最小，在 $x=k\\pi/2$ 取最大，限于题给区间。\n\n(7) $y'=2x(1-2x^2-x^4)/(1+x^4)^2$。正驻点 $x=\\sqrt{\\sqrt2-1}$ 前增后减，代入得最大 $(1+\\sqrt2)/2$；比较端点值1和 $101/10001$ 得最小在10。\n\n(8) 这是 $|x(x-2)|^{2/3}$。在0、2处为0；在 $[0,2]$，$|x(x-2)|\\le1$；在 $[2,3]$，$x(x-2)$ 从0增到3，所以全区间最大为 $3^{2/3}=\\sqrt[3]9$，在3取得。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      144
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-082d170e43a8cd26683086fa",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-4",
    "sectionId": "3-4",
    "number": "5",
    "title": "代数最值",
    "stemMd": "设 $a,b>0$，求 $f(x)=a^2/x+b^2/(1-x)$ 在 $(0,1)$ 内的最大值和最小值。",
    "answerMd": "在 $x=a/(a+b)$ 取得最小值 $(a+b)^2$；无最大值。",
    "analysisMd": "$f'=-a^2/x^2+b^2/(1-x)^2$。由于所有分母及参数为正，令导数为0等价于 $a/x=b/(1-x)$，解得 $x=a/(a+b)$。$f''=2a^2/x^3+2b^2/(1-x)^3>0$，所以导数严格递增，唯一驻点为最小点。代入得 $a(a+b)+b(a+b)=(a+b)^2$。当 $x\\to0^+$ 或 $x\\to1^-$，函数趋正无穷，所以没有最大值。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      144
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-c5a3cb8cde0fadc99be4ae85",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-4",
    "sectionId": "3-4",
    "number": "6",
    "title": "球内接圆锥",
    "stemMd": "求内接于半径为 $R$ 的球、体积最大的圆锥体的高 $h$。",
    "answerMd": "$h=4R/3$。",
    "analysisMd": "取圆锥顶点在球顶端，其底面离球心距离为 $h-R$，所以底半径平方 $r^2=R^2-(h-R)^2=2Rh-h^2$。体积 $V(h)=\\pi r^2h/3=\\pi(2Rh^2-h^3)/3$，$0\\le h\\le2R$。导数 $V'=\\pi h(4R-3h)/3$，在内部 $h=4R/3$ 前正后负，两端退化体积都为0，所以在此高度取得最大体积。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      144
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-a416b1a548ea8bd08d38c555",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-4",
    "sectionId": "3-4",
    "number": "7",
    "title": "分割立方和",
    "stemMd": "将8分成两部分，使它们的立方和最小。",
    "answerMd": "两部分均为4，最小立方和为128。",
    "analysisMd": "设两部分为 $x,8-x$，则 $S=x^3+(8-x)^3=24x^2-192x+512=24(x-4)^2+128$。因此无论取非负两部分还是一般实数两部分，唯一最小点都是 $x=4$，另一部分也为4。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      144
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-9e35b89a40cf27a778300e96",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-4",
    "sectionId": "3-4",
    "number": "8",
    "title": "截距最小直线",
    "stemMd": "过点 $P(1,4)$ 引一条直线，要求两坐标轴上的截距均为正，且截距之和最小，求直线方程。",
    "answerMd": "$x/3+y/6=1$，最小截距和为9。",
    "analysisMd": "设正截距为 $u,v$，过点条件 $1/u+4/v=1$，故 $u>1,v=4u/(u-1)$。截距和 $L(u)=u+4u/(u-1)$，$L'=1-4/(u-1)^2$。唯一驻点 $u=3$ 前减后增，两端 $u\\to1^+$ 和 $u\\to+\\infty$ 时均趋正无穷，所以全局最小在 $u=3$；此时 $v=6$，写出截距式。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      144
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-50b6f3a4b68b27a9febd5c24",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-4",
    "sectionId": "3-4",
    "number": "9",
    "title": "扇形漏斗",
    "stemMd": "从圆形薄片中剪去一扇形，将剩余部分卷成圆锥漏斗。剪去扇形的圆心角 $\\theta$ 是多少时漏斗容积最大？",
    "answerMd": "$\\theta=2\\pi(1-\\sqrt{2/3})$（弧度）。",
    "analysisMd": "设原圆半径为 $R$，卷后即圆锥母线长度。剩余圆弧 $R(2\\pi-\\theta)$ 成为底圆周长，故底半径 $r=R(1-\\theta/(2\\pi))$。置 $u=r/R\\in[0,1]$，高为 $R\\sqrt{1-u^2}$，体积 $V=\\pi R^3u^2\\sqrt{1-u^2}/3$。内部导数与 $u(2-3u^2)/\\sqrt{1-u^2}$ 同号，故最大在 $u=\\sqrt{2/3}$；端点体积0。由 $u=1-\\theta/(2\\pi)$ 解出剪去角。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      144
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-c6857e4824f9628af2469c40",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-4",
    "sectionId": "3-4",
    "number": "10",
    "title": "方程实根",
    "stemMd": "证明方程 $x^3-6x^2+9x-10=0$ 只有一个实根。",
    "answerMd": "只有一个实根，且该根大于3。",
    "analysisMd": "令 $f=x^3-6x^2+9x-10$，$f'=3(x-1)(x-3)$。所以先在 $(-\\infty,1)$ 增、$(1,3)$ 减，随后在 $(3,+\\infty)$ 增。极大值 $f(1)=-6<0$，极小值 $f(3)=-10<0$，故所有 $x\\le3$ 均有 $f(x)<0$。在 $(3,+\\infty)$，函数连续严格递增并趋正无穷，所以由介值定理存在且仅存在一个零点。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      144
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-8b2aa4dbc84fbb429091e085",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-4",
    "sectionId": "3-4",
    "number": "11",
    "title": "参数零点",
    "stemMd": "当 $a$ 为何值时，函数 $f(x)=2x^3-9x^2+12x-a$ 恰有两个不同的零点？",
    "answerMd": "$a=4$ 或 $a=5$。",
    "analysisMd": "令 $g=2x^3-9x^2+12x$，求 $g(x)=a$ 的交点数。$g'=6(x-1)(x-2)$，局部极大值 $g(1)=5$、局部极小值 $g(2)=4$。若 $4<a<5$ 有三个不同交点，若 $a<4$ 或 $a>5$ 只有一个；恰在两个临界水平 $a=4,5$ 时，一处为切触重根、另有一个单根，共两个不同零点。可核对 $a=4$ 时 $g-4=(x-2)^2(2x-1)$；$a=5$ 时 $g-5=(x-1)^2(2x-5)$。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      144
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-5a6d7abe882c25557e890585",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-4",
    "sectionId": "3-4",
    "number": "12",
    "title": "最大值不等式",
    "stemMd": "设 $f(x)=nx(1-x)^n$，$n$ 为正整数。证明 $\\max_{0\\le x\\le1}f(x)<1/e$。",
    "answerMd": "最大值是 $(n/(n+1))^{n+1}$，严格小于 $1/e$。",
    "analysisMd": "导数 $f'=n(1-x)^{n-1}[1-(n+1)x]$，在 $x=1/(n+1)$ 前正、后负，端点值均为0，所以最大值在此点。代入得 $(n/(n+1))^{n+1}$。利用 $0<u<1$ 时 $\\ln(1-u)<-u$（其差的导数为 $-u/(1-u)<0$），取 $u=1/(n+1)$，有\n$$(n+1)\\ln\\frac n{n+1}<-1.$$\n两边取指数即得严格不等式。仅引用 $(1+1/n)^n<e$ 不能推出本题方向，需要上述严格比较。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      144
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-2d681340fd78abf1f86ac9b9",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-4",
    "sectionId": "3-4",
    "number": "13",
    "title": "高阶导数判别",
    "stemMd": "设 $f$ 在 $x_0$ 某邻域内存在直到 $n-1$ 阶导数，在 $x_0$ 存在 $n$ 阶导数，且 $f^{(k)}(x_0)=0$（$k=1,\\ldots,n-1$），$f^{(n)}(x_0)\\ne0$。证明：(1) 当 $n$ 为偶数时，在 $x_0$ 取得极值，$f^{(n)}(x_0)<0$ 时为极大值、$>0$ 时为极小值；(2) 当 $n$ 为奇数时，不取极值。",
    "answerMd": "偶数阶由首个非零导数的符号确定严格极值，奇数阶不取极值。",
    "analysisMd": "带佩亚诺余项的泰勒公式给\n$$f(x_0+h)-f(x_0)=h^n\\left[\\frac{f^{(n)}(x_0)}{n!}+o(1)\\right].$$\n由于括号中常数非零，可取足够小的去心邻域使括号始终与该常数同号。若 $n$ 偶，$h^n>0$，两侧差值同为正或同为负，因此分别为严格极小或极大。若 $n$ 奇，$h^n$ 随左右改变符号，两侧差值异号，故不是极值点。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      144
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-678db19e196e483e9eefa68b",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-5",
    "sectionId": "3-5",
    "number": "1",
    "title": "凹凸与拐点",
    "stemMd": "求曲线的凹凸区间与拐点：(1) $y=x^3-6x^2+12x+4$；(2) $y=x^2\\ln x$；(3) $y=(1+x^2)e^x$；(4) $y=2+(x-4)^{1/3}$；(5) $y=\\sin x$，$0<x<2\\pi$；(6) $y=x^3(1-x)$。",
    "answerMd": "下列“凹向上”指 $y''>0$，“凹向下”指 $y''<0$。\n\n(1) 向下 $(-\\infty,2)$，向上 $(2,+\\infty)$；拐点 $(2,12)$。\n\n(2) 向下 $(0,e^{-3/2})$，向上 $(e^{-3/2},+\\infty)$；拐点 $(e^{-3/2},-3e^{-3}/2)$。\n\n(3) 向上 $(-\\infty,-3),(-1,+\\infty)$，向下 $(-3,-1)$；拐点 $(-3,10e^{-3}),(-1,2e^{-1})$。\n\n(4) 向上 $(-\\infty,4)$，向下 $(4,+\\infty)$；拐点 $(4,2)$。\n\n(5) 向下 $(0,\\pi)$，向上 $(\\pi,2\\pi)$；拐点 $(\\pi,0)$。\n\n(6) 向下 $(-\\infty,0),(1/2,+\\infty)$，向上 $(0,1/2)$；拐点 $(0,0),(1/2,1/16)$。",
    "analysisMd": "(1) $y''=6(x-2)$，在2从负到正；代回求 $y(2)=12$。\n\n(2) 定义域 $x>0$，$y''=2\\ln x+3$，解零点为 $e^{-3/2}$，单调性给左右变号，代入纵坐标为 $-3e^{-3}/2$。\n\n(3) 两次求导得 $y''=(x+1)(x+3)e^x$，指数恒正，按 $-3,-1$ 分区间得 $+,-,+$；两零点都变号，代回原式求纵坐标。\n\n(4) 对实数立方根，在 $x\\ne4$ 有 $y''=-2/[9(x-4)^{5/3}]$。负半段分母为负、右段为正，所以二阶导左右为正、负。函数在4连续但导数不有限，凹凸仍改变，故 $(4,2)$ 是拐点。\n\n(5) $y''=-\\sin x$，在 $(0,\\pi)$ 负、$(\\pi,2\\pi)$ 正，于 $\\pi$ 变号。\n\n(6) $y''=6x(1-2x)$，零点0和 $1/2$ 两侧均变号，代入原函数求得两个拐点。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      154
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-de213866f8ac8aad15a403cd",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-5",
    "sectionId": "3-5",
    "number": "2",
    "title": "三次曲线参数",
    "stemMd": "当 $a,b$ 为何值时，点 $(1,3)$ 是曲线 $y=ax^3+bx^2$ 的拐点？",
    "answerMd": "$a=-3/2,b=9/2$。",
    "analysisMd": "过点条件给 $a+b=3$；多项式二阶导 $y''=6ax+2b$ 连续，拐点处必须有 $6a+2b=0$。联立得 $a=-3/2,b=9/2$。代回二阶导为 $9(1-x)$，在1由正变负，足以保证确为拐点。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      154
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-3109ff1137d58f1ad5ef7bc1",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-5",
    "sectionId": "3-5",
    "number": "3",
    "title": "四次曲线系数",
    "stemMd": "确定曲线 $y=ax^3+bx^2+cx+d$ 的常数 $a,b,c,d$，使 $x=-2$ 为驻点、$(1,-10)$ 为拐点，且曲线经过 $(-2,44)$。",
    "answerMd": "$a=1,b=-3,c=-24,d=16$。",
    "analysisMd": "设 $P(x)=ax^3+bx^2+cx+d$。$P'(-2)=0$ 给 $12a-4b+c=0$；$P''(1)=0$ 给 $6a+2b=0$。后式得 $b=-3a$，前式得 $c=-24a$。$P(1)=-10$ 给 $d=26a-10$。代入 $P(-2)=44$ 得 $54a-10=44$，所以得到所列解。二阶导 $6(x-1)$ 在1变号，确为拐点。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      154
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-9251276d9d1f45aa7152451f",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-5",
    "sectionId": "3-5",
    "number": "4",
    "title": "驻点与拐点",
    "stemMd": "设曲线 $y=ax^3+bx^2+cx+2$ 在 $x=1$ 处有极小值0，点 $(0,2)$ 是其拐点，求 $a,b,c$。",
    "answerMd": "$a=1,b=0,c=-3$。",
    "analysisMd": "$y(1)=0$ 给 $a+b+c=-2$；$y'(1)=0$ 给 $3a+2b+c=0$；拐点条件 $y''(0)=0$ 给 $2b=0$。解得 $b=0,a=1,c=-3$。最后验证 $y''(1)=6>0$，1处确为极小点；$y''=6x$ 在0变号，原点横坐标处确为拐点。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      155
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-24cf73f8cb7bfdf43c44ddd4",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-5",
    "sectionId": "3-5",
    "number": "5",
    "title": "",
    "stemMd": "证明摆线 $x=a(t-\\sin t),y=a(1-\\cos t)$（$a>0,0<t<2\\pi$）为凸曲线。",
    "answerMd": "$d^2y/dx^2<0$，全弧段凹向下（按原书用语为凸曲线）。",
    "analysisMd": "在所给区间，$x_t=a(1-\\cos t)>0$，所以可以用参数求导。$y_x=\\sin t/(1-\\cos t)=\\cot(t/2)$，再次求导并除以 $x_t$：\n$$y_{xx}=\\frac{-\\frac12\\csc^2(t/2)}{a(1-\\cos t)}=-\\frac1{4a\\sin^4(t/2)}<0.$$\n因此曲线全程凹向下。端点 $t=0,2\\pi$ 不在题给区间内，不用把尖点处当作普通可导点。",
    "knowledgePoints": [
      "导数应用"
    ],
    "difficulty": "medium",
    "type": "short_answer",
    "sourcePages": [
      155
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-79da2130221983973d0481c4",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-5",
    "sectionId": "3-5",
    "number": "6",
    "title": "",
    "stemMd": "验证曲线 $y=(x-1)/(x^2+1)$ 有三个拐点，且三个拐点位于同一条直线上。",
    "answerMd": "三个拐点为 $(-1,-1)$、$\\left(2-\\sqrt3,\\frac{-1-\\sqrt3}{4}\\right)$、$\\left(2+\\sqrt3,\\frac{-1+\\sqrt3}{4}\\right)$，均在 $y=(x-3)/4$ 上。",
    "analysisMd": "分母恒正，函数全实轴光滑。求两次导数得到\n$$y''=\\frac{2(x+1)(x^2-4x+1)}{(x^2+1)^3}.$$\n三个零点为 $-1,2-\\sqrt3,2+\\sqrt3$，都是分子的单根，所以二阶导在每点都变号，且没有其他拐点。代回原式得到答案中的三个坐标。再将三个横坐标代入 $y=(x-3)/4$，分别得到同样的纵坐标，因此三点共线。",
    "knowledgePoints": [
      "导数应用"
    ],
    "difficulty": "medium",
    "type": "short_answer",
    "sourcePages": [
      155
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-fc067ec12f0dec5f1c9aa206",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-5",
    "sectionId": "3-5",
    "number": "7",
    "title": "",
    "stemMd": "求曲线的渐近线：(1) $y=x^2/(x^2-4)$；(2) $y=x^3/(x^2+9)$；(3) $y=x+\\arctan x$；(4) $y=x/(1+x^2)$；(5) $y=e^{1/x}$；(6) $y=\\sqrt{x^2-1}$。",
    "answerMd": "(1) $x=\\pm2,y=1$；(2) $y=x$；(3) $x\\to+\\infty$ 时 $y=x+\\pi/2$，$x\\to-\\infty$ 时 $y=x-\\pi/2$；(4) $y=0$；(5) $x=0,y=1$；(6) $x\\to+\\infty$ 时 $y=x$，$x\\to-\\infty$ 时 $y=-x$。",
    "analysisMd": "(1) 写作 $1+4/(x^2-4)$，两端无穷趋1；在 $\\pm2$ 附近分母趋0而分子非零，故有两条竖直渐近线。\n\n(2) 多项式除法得 $x^3/(x^2+9)=x-9x/(x^2+9)$，后项趋0，且实数范围分母无零点，只有斜线 $y=x$。\n\n(3) 分别使用 $\\arctan x\\to\\pm\\pi/2$，得两条不同方向的斜渐近线。\n\n(4) 两端极限0，分母恒正，所以只有水平线 $y=0$。\n\n(5) 无穷远处 $1/x\\to0$，故趋1；$x\\to0^+$ 时指数趋正无穷，所以 $x=0$ 是竖直渐近线，尽管左侧极限为0。\n\n(6) 定义域为 $|x|\\ge1$。在正无穷，$\\sqrt{x^2-1}-x=-1/(\\sqrt{x^2-1}+x)\\to0$；在负无穷，$\\sqrt{x^2-1}+x=-1/(\\sqrt{x^2-1}-x)\\to0$。端点 $\\pm1$ 函数有限，无竖直渐近线。",
    "knowledgePoints": [
      "导数应用"
    ],
    "difficulty": "medium",
    "type": "short_answer",
    "sourcePages": [
      155
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-a2d247bfc8281da94a4a9041",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-5",
    "sectionId": "3-5",
    "number": "8",
    "title": "",
    "stemMd": "描绘下列函数的图像：(1) $y=x^2/(1+x)$；(2) $y=(2x-1)/(x-1)^2$；(3) $y=x^3-x^2-x+1$；(4) $y=x^3/(x-1)^2$。",
    "answerMd": "(1) 竖直渐近线 $x=-1$、斜渐近线 $y=x-1$；极大点 $(-2,-4)$、极小点 $(0,0)$，无拐点。\n\n(2) 竖直渐近线 $x=1$、水平渐近线 $y=0$；极小点 $(0,-1)$，拐点 $(-1/2,-8/9)$。\n\n(3) 极大点 $(-1/3,32/27)$、极小点 $(1,0)$，拐点 $(1/3,16/27)$；无直线渐近线。\n\n(4) 竖直渐近线 $x=1$、斜渐近线 $y=x+2$；极小点 $(3,27/4)$，水平切线拐点 $(0,0)$。图见解析。",
    "analysisMd": "(1) $y=x-1+1/(x+1)$，定义域排除 $-1$。$y'=x(x+2)/(x+1)^2$，在 $(-\\infty,-2),(0,+\\infty)$ 增，在 $(-2,-1),(-1,0)$ 减。$y''=2/(x+1)^3$，左支凹向下，右支凹向上；$-1$ 不在图像上，不能是拐点。$x\\to-1^-$ 时趋负无穷，$x\\to-1^+$ 时趋正无穷，经过原点并与横轴相切。\n\n(2) 定义域排除1。$y'=-2x/(x-1)^3$，在 $(-\\infty,0),(1,+\\infty)$ 减、$(0,1)$ 增。$y''=2(2x+1)/(x-1)^4$，在 $-1/2$ 由负变正，得到拐点。曲线过 $(1/2,0)$，在1两侧都趋正无穷；在负无穷从水平线下方趋0，在正无穷从上方趋0。\n\n(3) 因式分解为 $(x-1)^2(x+1)$，零点 $-1,1$。$y'=(x-1)(3x+1)$，在 $(-\\infty,-1/3),(1,+\\infty)$ 增，中间减。$y''=6x-2$，在 $1/3$ 左负右正。代入三个关键点得到所列坐标；三次多项式两端分别趋负、正无穷。\n\n(4) $y=x+2+(3x-2)/(x-1)^2$，定义域排除1。$y'=x^2(x-3)/(x-1)^3$，在 $(-\\infty,1)$ 严格增（0处导数为0）、$(1,3)$ 减、$(3,+\\infty)$ 增。$y''=6x/(x-1)^4$，在0变号，所以原点是拐点而非极值点。1两侧均趋正无穷，远处趋斜线 $y=x+2$。\n\n![四个函数的图像，虚线为渐近线，标点为极值点或拐点](data:image/png;base64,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p0712r7yyMXffvtN12isuO17772nn0PVGrz++uurtOvMmTM6OKpStQLtBefFAGC9CBACANoNH3fTEYDUIAQAAIAljB07Vj755BM5efKkhISEmPUYNfJNBfCuu+46ueKKK/Tj1Ui15cuXy9GjR6V37956fUWvvPKKDkQ++OCDxvSeKkCoAnM9evSQ7t2769SfKiVoTEyMTo+p1s+ZM8fkeRYsWCCrVq2SK6+8UkaMGNHg991U72HGjBlyzz33yIYNGyQsLEwmTJigg3aq9ItKCaqotpYzZ/trr73W5HVff/11ueqqq2TkyJE6wKhKy6iRiOo9vPXWW9XWINy0aZOejx8/vsH7CAAAoLUgQAgAaDeoQQgAAIDW4OKLL9bBMRUYq23EXWUqiHX8+HF57LHH5JdffjGu79evnyxatKhKalAV2FMBMDVqrjy41qtXL50yc82aNbJv3z6T7S+88EJ5//339SjHitS2KijWv3//RgUIm+o9qIDdzz//rPedGvn43XffmZSBUXUFVUCxnDnb/+c//6myL1avXq1rFlZMD6sCh5WDmOXU56kCiKrWIQAAQFtHgBAAYLU1CAEAAIDmoAJIauTgF198Ua8AofLvf/9bbrjhBj3iLzs7W6Kjo3UqTFUvr7J//vOfOpjVsWNH4zo1QvCPP/7QgbJdu3ZJUlKS+Pj46LSianRddVTqTKVnz571fq/N8R6UUaNGSWxsrB61d+DAASkoKNCj+tSIvw4dOkhubm69tq/stttuk3nz5ungpNpHXbp00SM/HR0dq31PJSUlOv3o+eefr1PIAgAAtHUECAEA7YYvKUYBAADQCqhRcnfddZce5abSZ0ZERNTr8SotZ02j2CqqrZ6fCmKZG8hau3atDuCpYFpTaYr3oAKKakSjuaMa67u9CpxedNFFZm37448/SmJionz66admbQ8AANDaVe26BQBAOxlBmJ5TKAZDqcXaAwAAAOt15513SqdOneTJJ5+U1kylA1U1Cium7ISp0tJSXVtxypQpMnnyZHYPAABoFxhBCABotzUIDaWlkplXKN6VAocV2Tu5tEDLAAAAYG2cnZ3l22+/lW3btonBYKg2vWZroNr27rvvytSpUy3dlFYrLS1Np0xlH6G94rwYAKwTAUIAQLvhUylAqKRm59cYIHRwdpV5H+5sgZYBAADAGg0bNkxPrVnnzp3l5ptvtnQzWjVfX1+5/fbbLd0MoFlwXgwA1qt1dl8DAKAB3J0dxN7O9F9bRm4h+xIAAAAAAAAAKiBACABoN2xsbMTTxcFkHQFCAAAAAAAAADBFgBAA0K54ujia3M6sZQRhSWGBrHjhRj2pZQAAAAAArAnnxQBgvahBCABoVzxdKwUI82oOEBoMJXJix2rjsl2ztw4AALRWcXFxsnDhQomJiZGEhATJzMyUkJAQmTBhgtxxxx3SqVMnSzcRAIAmx3kxAFgvAoQAgHbFq1KAkBSjAACgLrt27ZK+fftWWX/y5En5888/5Z133pFFixbJxIkT2ZkAAAAA2gVSjAIA2neK0VpGEAIAACglJSUSFRUl999/vyxdulT27t2rRxHOnz9foqOjJSsrS+bOnSv5+fnsMAAAAADtAiMIAQDtegRhbTUIAQAAFDV68ODBg1V2RlhYmIwYMUIHCU+fPi3r1q2TSZMmsdMAAAAAtHmMIAQAtOsRhKQYBQAAdbG1rfnUODQ0VPr06aOXc3Jy2JkAAAAA2gUChACA9j2CkBSjAACgEQoLCyU+Pl4HEQcNGsS+BAAAANAu2JSWlpZauhHWzMPDQ59wRkZGWropaEPK/2xtbGws3RS0Edb0nTmTmS+nM3ONt92dHaWzv3uN+yXjZLxe9gqJsIr9Ux8FBQWSnp4uvr6+4uDgYOnmoA2wpt8aNB2+NzVTQSn1+6vq38FyHnnkEXnqqafkhhtukA8++MCsx/Tq1ava9fv37xd7e3uJiIho4la2fQaDoc7RnADfGTTFOU5GRoZ4e3uLo6Np51JrVWowSGZigl72DOoqNvwOm+D/ExqC7w0acu6n/i+19LkfNQgtLC8vz3hRBDDXoUOH9JwLC+A7U5W/p7OezKGCGN6hdNCoyfHjx/W8Q4cO/LGB/09oNhzX1EwFB93c3Pj21eHuu++Wzz//vF776bbbbpPHH3+8zu2++OILefrpp3XA79VXX230Z6GOPdSJPx0pqjp8+LCec44Dc/GdQUOcOHFCzznHqfC/yc6O82J+a9DE+B+F+iouLpaSkhJpaQQILaxbt256vmfPHks3BW1IeY9kvjfgOwN+a9Ca8P8JfG9gCaqXbUpKSr0eY04tQRV0vP766yUqKkp+++03cXevPiNBdThOrz/+h4DvDFoCvzXgOwN+a9Aa9aohA0lzI0AIAAAAAGiz1Mi+Z599tl6PcXV1rfX+N954Q+666y7p0aOHrFixQoKCghrZSgAAAABoXQgQAgAAAADaLDWyrz6j++ry2GOP6fSj/fv31yMHAwICmuy5AQAAAKC1IEAIAAAAALB6BoNB7rjjDvnf//4nQ4cOlV9//VV8fHysfr8AAAAAaJ8IEAIAAAAArFpRUZFcc8018s0338jYsWPlp59+Eg8PD0s3CwAAAACajW3zPTUAAAAAAK2fSiWqgoPKjh07pGvXruLv719levfddy3dVAAAAABoEjalpaWlTfNUAAAAAAC0PWrE4PTp0+vc7pVXXpH/+7//a5E2AQAAAEBzIkAIAAAAABBrTzGakZFR53bu7u7i7OzcIm0CAAAAgOZEgBAAAAAAAAAAAACwItQgBAAAAAAAAAAAAKwIAUIAAAAAAAAAAADAihAgBAAAAAAAAAAAAKwIAUIAAAAAAAAAAADAihAgBAAAAAAAAAAAAKyIvaUbgLqdPn1a1q1bJykpKdKlSxcZNmyYeHp6sutQpy1btsimTZv08syZMyU0NJS9hipOnTole/bskaNHj4q9vb306NFDBg0aJLa29CGxVqWlpbJ582bZt2+f/k70799fevfubelmoRXjdwSNxTELAHMtWrRIjh8/rpdvv/12dhyqdeDAAYmNjdXHKB4eHvr8Jioqir1lxQoKCmT16tX6vFddUxszZowEBwdbulloxfgdQWNxzIL6/uZs27ZN8vLyJDo6WseA1DW55mZTqq4ColVSAcG7775bvvzySzEYDMb16uD2gQcekIceesii7UPrlpmZKT179pQTJ07o26tWrZLx48dbulloRX744Qd5/vnndRC58r+C8PBweeedd+T888+3WPtguQOSK664QrZv326y/rzzztP/jwIDA/loYMTvCJoCxywA6tOZYPjw4cbzYy5noLJnnnlGPv74Y4mLi6tynzof/uCDDyQiIoIdZ2WWLFkiN9xwgyQnJxvXqQ6xqpPByy+/LHZ2dhZtH1oXfkfQFDhmgbl27twp//jHP2T9+vUm69VAsTfffFMuuugiaU4ECFup1NRU3Ztp7969+qBFLavIsQoarly5Uh/Q/vnnn5ZuJlox9cPyySef6J5xahQqAUJUduONN8qHH34oISEhOpjcqVMnSUtL078x6mKt6qWyYsUKGTt2LDvPSqjPv2/fvrpXfkBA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PXr0kOnTp8uQIUMa9fw//PCDvPbaa3Vu9+qrr0r//v2lsWbPni3Jycny0UcfSXh4uNmPi4+Pl/nz58uOHTskJSVFHBwcJDQ0VEaPHi2zZs0SNze3RretMe1LTEyU6OhocXR0lISEBPHw8GjSz/Kpp56SRx55RO677z557rnnGvz+AAAAALROKtC0efNmWbFihRw+fFhOnjwpNjY2+rxnxIgR+rzH09OzUa8xY8YMycjIqHUbdd6nzv8a66effpIXX3xRxo4dK0888YTZjysqKtKPXblypd4P+fn5+rypV69euuNkU5yXNqZ9yr333qsf+/TTT8tDDz1k1mPUeezcuXOlsLBQ337++edl6NCh1QYfu3btqvdDbGysdOjQoV5tAwA0ERUgBADAUu68885SGxsb1VmlxmnatGmlqampDX6NN954o9bnL59WrVrV6Pezd+9e/VyBgYGlBoPBrMeo7e6///5SOzu7GtsWFBRUunz5cou0r9z111+vH/vcc881y2eZmZlZ6ufnV+rk5FR66NChBr0/AAAAAK1TfHx8qa+vb63nC+r+b775plGvo84p6jr3GzduXJO8pzlz5ujne+utt8x+zM6dO0ujo6Nrbd/VV19dmp+fb5H2KXFxcaWOjo6lAQEBpVlZWWY/bt68eSbvY+nSpTVu+8wzz+htbrrppnq1DQDQdOybKtAIAEBDnDhxQo9iO++886Rnz57SuXNnPXLu6NGj8u2338rq1avl559/1r0oY2JiGrWTw8LC5OOPP67x/qbopblkyRI9v+iii3RPWHO8/PLLxhFz3bt3l1tuuUWioqIkJydHNm7cqNOuqNF7F198sezevVv3tGzJ9imqV+unn34qLi4uun3N8VmqEYk33XSTPPvss/Lf//5X3nvvvQa/TwAAAACtS25urj7HUWkr1WhBdX4WFBQkqampsnXrVn2uppbVCLTAwECZMGFCo17vsccek3HjxlV7n7e3tzSWGv2msqeUn1+ZIysrS6ZMmaJHTqpzpWuvvVYmTpwoPj4+cuTIEZ3lRY2w/Pzzz8Xd3V3+97//tWj7yj3zzDN6FODNN9+s22HuaMWvvvpKjwZV54Z1ufXWW/WoRvWeVSaZTp061auNAIAm0ITBRgAA6i0xMbHW+2+99VZj78OtW7c2agRhr169mv0TGjVqlH6tH374wezHREREGNuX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iiSv6FRWZ125/rP4upz9yl1WibPkldX88p63c6kEuNZ/H4N83GR892g5t0+MhAd4SWn2IUnIPiS2rKykSPLdWuj7u/fsYT7O06jBLwoDYFAbHDeoLY6Z6llrECIBwrPIzs6W33//XXbs2CHJycn6RVKT0l988cUSEcFky7BNh47nyYd/7rRou3FMZwn197LaPgEAAAANfXFBBe2qo87dVECvsLCwybd3tnPMTz75pF7bgAPx6ily2mncgbnfW3NvUOGCWvA/i6ZeJyuccv92JEi25/rU+OdbexbK5LDMhvnlScnyR9LfYldCT84xe+DzL629JwAAmGVlZUlYWJg0NQKEZ/DII4/IK6+8ok8CK7r//vvl5Zdflttuu60xXx+gTl79dYsua1LO1dkg90/pTW8CAACgWfDyOnkVvqCgoNqyjOXrvL29m3x75SVLq8osVMHIm2+++azbQPNXUpgn6Xs2SlDLruLhF6TbUjYvke0/vyeunr4S2rGvBLbpKUGtuoqXz8msQdSe+vvNzC2StON5cuh4vh5Qe+p+vhzJzhejmpTPTqkMwto4WOgpcw9HiMHgpMuDOjs5iYebi/i4u4q3h4v4eLiKr6erhPt7SViAl4QHeklssK9EBnqJk3qCHTOWlkjCgs/0/U7j/yUGF5WnCaV88IuHhwcdghrjuEFtccxU7/vvrTMIjADhGaisQXWiqCap79y5s0RHR0t6errMmTNHtm3bJrfffrvExsbK+eef33SvGHAWmTmF8s4CywsSV4/sKNEtaj6iEAAAALBlkZGR+jYpKanK9YcOHZLS0lKd9afKgzb19s5EZSm2atWqXtuA/co/flSSNy6SpPUL5ciONWIsK5G4Kx6RVj2u1esjQi6Sdh06S2jHODE4u0h+fr5FEBvVy84rkt2HsmT3oWzZlapu/1nSsiSvqPQMz2yccl4GJycJ8HYTfy938fdSt27i53ny1vzYy0283V3Fw81ZPFyd9dQg6lYF7Dx128nHri4GvT1ng5O+VcG98vsrEw7J1Ffm13i/fnr0IhnVLUocVZt2/7H2Ltgk3mvAcQPea6zL1dU6g1YIEJ7B888/L23btq304tx7770yadIkWbBggbz33nsECGFT3pi3VXILS8yP1QnDg1P6WHWfAAAAgIbUo8fJubXVwM2cnBzx9fW1WL9ixQp926VLF3H+Z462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)",
    "knowledgePoints": [
      "导数应用"
    ],
    "difficulty": "medium",
    "type": "short_answer",
    "sourcePages": [
      155
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-72f2304be582e1cb8d8c2ac8",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-6",
    "sectionId": "3-6",
    "number": "1",
    "title": "平均成本与总成本拐点",
    "stemMd": "某商品平均成本为 $\\overline C(x)=a_0+a_1x^3-a_2x^2$，其中 $a_0,a_1,a_2>0$，$x$ 为产量。(1) 求平均成本的极小值；(2) 求总成本曲线的拐点。",
    "answerMd": "(1) 当 $x=2a_2/(3a_1)$ 时，极小值为 $a_0-4a_2^3/(27a_1^2)$。\n\n(2) 在正产量范围，拐点为 $\\left(\\dfrac{a_2}{2a_1},\\dfrac{a_0a_2}{2a_1}-\\dfrac{a_2^4}{16a_1^3}\\right)$。",
    "analysisMd": "(1) $\\overline C'=x(3a_1x-2a_2)$，在正根 $2a_2/(3a_1)$ 两侧由负变正，故为极小点。代入得到 $a_0+8a_2^3/(27a_1^2)-4a_2^3/(9a_1^2)=a_0-4a_2^3/(27a_1^2)$。\n\n(2) 总成本 $C=x\\overline C=a_0x+a_1x^4-a_2x^3$，二阶导 $C''=6x(2a_1x-a_2)$。在 $x=a_2/(2a_1)>0$ 两侧由负变正，确为拐点。代入总成本得 $a_0a_2/(2a_1)+a_2^4/(16a_1^3)-a_2^4/(8a_1^3)$，合并得到答案。产量0为边界，不作为经济定义域内的拐点。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      161
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-4e5623ee9f63a68c0ffbe74f",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-6",
    "sectionId": "3-6",
    "number": "2",
    "title": "利润最大价格",
    "stemMd": "某商品总成本 $C=1000+3Q$，需求函数 $Q=1000-100p$，$p$ 为单价。求使利润最大的 $p$。",
    "answerMd": "$p=6.5$。",
    "analysisMd": "收入 $R=pQ$，利润 $\\Pi=p(1000-100p)-[1000+3(1000-100p)]=-100p^2+1300p-4000$。实际范围 $0\\le p\\le10$。导数 $\\Pi'=-200p+1300$ 在6.5处由正变负，且二阶导为 $-200$，因此是全局最大值点，最大利润为225。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      161
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-34067e36e439cb7ffd4ed4b9",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-6",
    "sectionId": "3-6",
    "number": "3",
    "title": "经济订货量",
    "stemMd": "某厂全年生产需用材料甲5170吨，每次订购费570元，每吨材料甲单价600元，库存保管费用率14.2%。求：(1) 最优订购批量；(2) 最优订购批次；(3) 最优进货周期；(4) 最小总费用。",
    "answerMd": "连续经济订货模型下：(1) 约263.013吨/批；(2) 约19.657批/年；(3) 约0.050873年，按365天计约18.569天、按360天计约18.314天；(4) 年订购与保管费用最小约22408.743元；若总费用包含材料购置费，则为3124408.743元。",
    "analysisMd": "设年需求 $D=5170$，每批订购费 $S=570$，单位年保管费 $H=600\\times0.142=85.2$ 元/吨。每批 $Q>0$ 吨时，年订购次数 $D/Q$，平均库存 $Q/2$，故可变费用\n$$K(Q)=\\frac{DS}{Q}+\\frac{HQ}{2}.$$\n导数 $K'=-DS/Q^2+H/2$，二阶导 $K''=2DS/Q^3>0$，所以唯一最小点 $Q^*=\\sqrt{2DS/H}=263.0134147\\ldots$。批次 $D/Q^*=19.6567920\\ldots$，周期 $Q^*/D$ 年。最小费用 $\\sqrt{2DSH}=22408.7429366\\ldots$ 元。材料年购置费 $600D=3102000$ 元与批量无关，若计入总费用再加上该项。实际执行须按采购与时间约束取整，本题连续最优值如上。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      161
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-ae527e0300f288a8489e469c",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-6",
    "sectionId": "3-6",
    "number": "4",
    "title": "边际成本最低点",
    "stemMd": "某商品平均成本为 $\\overline C(x)=1+120x^3-6x^2$。(1) 求平均成本极小值；(2) 求总成本曲线拐点；(3) 说明总成本曲线的拐点对应边际成本曲线的最低点。",
    "answerMd": "(1) $x=1/30$ 时极小值 $449/450$。(2) 正产量范围拐点为 $(1/40,1597/64000)$。(3) 边际成本在 $x=1/40$ 达到最低值 $797/800$。",
    "analysisMd": "(1) $\\overline C'=12x(30x-1)$，正根 $1/30$ 前负后正，代入得 $1+1/225-1/150=449/450$。\n\n(2) $C=x\\overline C=x+120x^4-6x^3$，$C''=36x(40x-1)$，在 $1/40$ 由负变正。代入 $C$ 得 $1/40+120/40^4-6/40^3=1597/64000$。\n\n(3) 边际成本 $M=C'=1+480x^3-18x^2$，其导数就是 $C''$。因此在正产量域先减后增，最低点的横坐标恰是总成本的拐点横坐标 $1/40$，纵坐标 $M(1/40)=797/800$。这里“对应”指相同横坐标，两曲线的纵坐标含义不同。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      161
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-bf6f80f5ddceab0f8dbbfeff",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "习题3-6",
    "sectionId": "3-6",
    "number": "5",
    "title": "窖藏最优年限",
    "stemMd": "某厂有一批新酿名酒，当年出售可收入 $R_0$ 元；窖藏 $t$ 年后出售，总收入为 $R(t)=R_0e^{(2/5)\\sqrt t}$。银行年利率为 $r$，按连续复利。求窖藏多少年出售可使总收入现值最大，并求 $r=0.06$ 时的结果。",
    "answerMd": "对 $r>0$，$t^*=1/(25r^2)$；$r=0.06$ 时 $t^*=100/9\\approx11.111$ 年。",
    "analysisMd": "将未来收入按连续复利折现，$V(t)=R_0e^{(2/5)\\sqrt t-rt}$，$t\\ge0$。因指数函数严格递增，只需最大化 $h(t)=(2/5)\\sqrt t-rt$。在 $t>0$，$h'=1/(5\\sqrt t)-r$，唯一根 $1/(25r^2)$ 前正后负，故现值在此处最大。代入 $r=0.06$ 得 $100/9$ 年；若只允许整年出售，比较11与12年，取11年。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      161
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-6a4cde07cc8254701d06485e",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "复习题三",
    "sectionId": "review-3",
    "number": "1",
    "title": "填空题",
    "stemMd": "填空：(1) $\\lim_{x\\to0}(\\cos x+x\\sin x)^{1/x^2}$；(2) $y=x2^x$ 在 $x=x_0$ 处取得极小值，求 $x_0$；(3) 曲线 $y=-2x^3+6x^2+18x+7$ 上，切线斜率最大的点坐标；(4) $y=\\ln(1+x^2)$ 在 $x>0$ 时的拐点；(5) $f(x)=xe^{2/x}+1$ 的斜渐近线；(6) $y=3^x$ 的麦克劳林公式中 $x^n$ 项的系数。",
    "answerMd": "(1) $\\sqrt e$；(2) $x_0=-1/\\ln2$；(3) $(1,29)$；(4) $(1,\\ln2)$；(5) $y=x+3$；(6) $(\\ln3)^n/n!$。",
    "analysisMd": "(1) $\\cos x+x\\sin x=1+x^2/2+o(x^2)$。对原式取对数，得到 $\\ln(1+x^2/2+o(x^2))/x^2\\to1/2$，所以原极限为 $e^{1/2}$。\n\n(2) $y'=2^x(1+x\\ln2)$，在 $-1/\\ln2$ 两侧由负变正，确为极小值点。\n\n(3) 题目最大化的是切线斜率 $k(x)=y'=-6x^2+12x+18=24-6(x-1)^2$。其最大值在 $x=1$，代回原曲线得到 $y=29$，故点为 $(1,29)$。此处无需令原函数的一阶导数为0。\n\n(4) $y''=2(1-x^2)/(1+x^2)^2$，在正半轴的1处由正变负，代回得纵坐标 $\\ln2$。\n\n(5) 在两个无穷方向，$e^{2/x}=1+2/x+O(x^{-2})$，所以 $f(x)=x+3+O(x^{-1})$，与 $x+3$ 之差趋0。\n\n(6) $D^n3^x=(\\ln3)^n3^x$，在0为 $(\\ln3)^n$，再除以泰勒公式系数中的 $n!$。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      162
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-87f62685d4bc84a2f953968c",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "复习题三",
    "sectionId": "review-3",
    "number": "2",
    "title": "选择题",
    "stemMd": "选择题。\n\n(1) 使 $f(x)=\\sqrt[3]{x^2(1-x^2)}$ 适合罗尔中值定理条件的区间是：A. $[0,1]$；B. $[-1,1]$；C. $[-2,2]$；D. $[-3/5,4/5]$。\n\n(2) $f,g$ 在 $[a,b]$ 可导且均为正，若 $f'(x)g(x)+f(x)g'(x)<0$，则对 $x\\in(a,b)$ 必成立：A. $f(x)g(x)>f(a)g(a)$；B. $f(x)g(x)>f(b)g(b)$；C. $f(x)/g(x)>f(a)/g(a)$；D. $f(x)/g(x)>f(b)/g(b)$。\n\n(3) $f$ 在 $x_0$ 连续，且 $\\lim_{x\\to x_0}[f(x)-f(x_0)]/(x-x_0)^2=A>0$，则在 $x_0$：A. 必有极大值；B. 必有极小值；C. 无极值；D. 不能判定是否取得极值。\n\n(4) 若 $3a^2-5b<0$，则方程 $x^5+2ax^3+3bx+4c=0$：A. 无实根；B. 有唯一实根；C. 有三个不同实根；D. 有五个不同实根。\n\n(5) 曲线 $y=(1+e^{-x^2})/(1-e^{-x^2})$：A. 没有渐近线；B. 仅有水平渐近线；C. 仅有铅直渐近线；D. 既有水平渐近线又有铅直渐近线。",
    "answerMd": "(1) A；(2) B；(3) B；(4) B；(5) D。",
    "analysisMd": "(1) $[0,1]$ 上函数连续、端点值均为0，且内部 $x^2(1-x^2)>0$，所以可导，满足罗尔三条件。其余区间都把0置于内部，而函数在0近似 $|x|^{2/3}$，差商无有限极限，不满足内部可导。这里问的是定理条件，不是函数定义域；三次根的实定义域确为全实轴，但与选项问题不同。\n\n(2) 令 $H=fg$，给定式就是 $H'<0$。因此 $H$ 严格递减，内点满足 $H(a)>H(x)>H(b)$，B成立。条件没有固定商 $f/g$ 的变化方向。\n\n(3) 由正极限的保号性，充分小的去心邻域内商大于 $A/2>0$。乘以正数 $(x-x_0)^2$ 得 $f(x)>f(x_0)$，所以 $x_0$ 为严格极小点。\n\n(4) 多项式导数 $5x^4+6ax^2+3b=5(x^2+3a/5)^2+3b-9a^2/5>0$，故严格递增。五次首项使两端分别趋负、正无穷，由连续性至少一根、由严格单调至多一根。\n\n(5) 当 $x\\to\\pm\\infty$，指数项趋0，函数趋1；当 $x\\to0$，$1-e^{-x^2}\\sim x^2$ 而分子趋2，所以函数趋正无穷。故有 $y=1$ 和 $x=0$ 两条渐近线。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      162
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-3a4416cf91e25b9bc796f219",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "复习题三",
    "sectionId": "review-3",
    "number": "3",
    "title": "综合计算",
    "stemMd": "(1) 求 $\\lim_{x\\to0}((2^x+3^x)/2)^{1/x}$。\n\n(2) 在 $y=1-x^2$（$x>0$）上求一点 $P_0$，使该点的切线与两坐标轴围成的三角形面积最小。\n\n(3) 若 $y=a(x^2-3)^2$ 在拐点处的法线恰好通过坐标原点，求 $a$。",
    "answerMd": "(1) $\\sqrt6$；(2) $P_0=(1/\\sqrt3,2/3)$，最小面积 $4\\sqrt3/9$；(3) $a=\\pm\\sqrt2/8$。",
    "analysisMd": "(1) 取对数，利用 $2^x=1+x\\ln2+o(x)$、$3^x=1+x\\ln3+o(x)$，得对数极限 $(\\ln2+\\ln3)/2=\\ln\\sqrt6$，故原式趋 $\\sqrt6$。\n\n(2) 设切点 $(t,1-t^2)$，$t>0$。切线 $y=1+t^2-2tx$ 的正截距分别为 $(1+t^2)/(2t)$ 和 $1+t^2$，故面积\n$$S(t)=\\frac{(1+t^2)^2}{4t},\\qquad S'(t)=\\frac{(1+t^2)(3t^2-1)}{4t^2}.$$\n唯一驻点 $1/\\sqrt3$ 前减后增，且两端面积趋正无穷，故为全局最小点。代入得到点坐标和面积。\n\n(3) $a=0$ 时没有拐点，排除。$y''=12a(x^2-1)$ 在 $\\pm1$ 变号，拐点为 $(\\pm1,4a)$。在 $x=1$，切线斜率 $y'=4ax(x^2-3)=-8a$，法线斜率 $1/(8a)$。原点在法线上要求 $4a=1/(8a)$，即 $a^2=1/32$。在 $x=-1$ 代入同样条件，故两符号都可。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      162
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-d7abad326e2117e603cb6754",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "复习题三",
    "sectionId": "review-3",
    "number": "4",
    "title": "两题",
    "stemMd": "(1) 求 $\\lim_{x\\to\\infty}(\\sin(2/x)+\\cos(1/x))^x$；(2) 求 $y=(x-1)e^{\\pi/2+\\arctan x}$ 的渐近线。",
    "answerMd": "(1) $e^2$（正负两个无穷方向相同）；(2) $x\\to+\\infty$ 时 $y=e^\\pi(x-2)$，$x\\to-\\infty$ 时 $y=x-2$，无竖直渐近线。",
    "analysisMd": "(1) 底数在充分大的 $|x|$ 下为正，展开为 $1+2/x+O(x^{-2})$，所以取对数得 $x\\ln[1+2/x+O(x^{-2})]\\to2$，原极限为 $e^2$。\n\n(2) 正无穷方向 $\\arctan x=\\pi/2-1/x+O(x^{-3})$，故 $e^{\\pi/2+\\arctan x}=e^\\pi[1-1/x+O(x^{-2})]$。乘以 $x-1$ 得 $e^\\pi[x-2+O(x^{-1})]$。负无穷方向 $\\arctan x=-\\pi/2-1/x+O(x^{-3})$，同理得到 $x-2+O(x^{-1})$。有限点上函数处处光滑有限，无竖直渐近线。原图指数是 $\\pi/2+\\arctan x$，不能误录成 $\\pi/x+\\arctan x$。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      163
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-18a6262ee0a3781a3110f54a",
    "chapter": "03",
    "chapterTitle": "微分中值定理与导数应用",
    "section": "复习题三",
    "sectionId": "review-3",
    "number": "5",
    "title": "证明与参数最值",
    "stemMd": "(1) 在 $[1,+\\infty)$ 上处处有 $f''(x)\\le0$，且 $f(1)=2,f'(1)=-3$，证明 $f(x)=0$ 在此区间仅有一个根。\n\n(2) 对 $t$ 的不同取值，讨论 $f(x)=(1+2x)/(2+x^2)$ 在 $[t,+\\infty)$ 上是否有最大值和最小值；若有，求对应取值点和函数值。",
    "answerMd": "(1) 恰有一根，位于 $(1,5/3]$。\n\n(2) 最大值：$t\\le1$ 时在 $x=1$ 取1；$t>1$ 时在 $x=t$ 取 $(1+2t)/(2+t^2)$。\n\n最小值：$t\\le-2$ 时在 $x=-2$ 取 $-1/2$；$-2<t\\le-1/2$ 时在 $x=t$ 取 $(1+2t)/(2+t^2)$；$t>-1/2$ 时没有最小值，下确界为0。",
    "analysisMd": "(1) 对 $f'$ 使用单调性判别，$f''\\le0$ 推出 $f'(x)\\le f'(1)=-3$，所以 $f$ 严格递减，至多一根。再对 $f$ 用拉格朗日中值定理，$f(x)-2=f'(\\xi)(x-1)\\le-3(x-1)$，即 $f(x)\\le5-3x$。在 $x=5/3$ 右端为0，而 $f(1)=2>0$，由连续性存在一根于 $(1,5/3]$，结合唯一性得结论。\n\n(2) 直接求导：\n$$f'(x)=\\frac{-2(x+2)(x-1)}{(x^2+2)^2}.$$\n所以在 $(-\\infty,-2)$ 减、$(-2,1)$ 增、$(1,+\\infty)$ 减；$f(-2)=-1/2,f(1)=1$，零点为 $-1/2$，且 $x\\to+\\infty$ 时从正侧趋0。若区间包含1，则最大值为1，否则 $t>1$ 的整段递减，最大值在左端点。最小值方面：包含 $-2$ 时取 $-1/2$；左端在 $(-2,-1/2]$ 时，其非正端点值小于后续所有值；若 $t>-1/2$，区间内函数始终正而可任意接近0，因此没有能达到的最小值。不能把下确界0当作最小值。",
    "knowledgePoints": [
      "导数应用",
      "函数分析"
    ],
    "difficulty": "中等",
    "type": "综合题",
    "sourcePages": [
      163
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-d0880874161075d0fd8e019e",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-1",
    "sectionId": "4-1",
    "number": "1",
    "title": "原函数、微分与积分的关系",
    "stemMd": "填空：\n\n(1) $\\int f'(x)\\,dx=\\underline{\\qquad}$。\n\n(2) 设 $f(x)=2+\\sin x^2$，则 $d[\\int f(x)\\,dx]=\\underline{\\qquad}$。\n\n(3) 已知 $\\int f(x)\\,dx=xe^x-e^x+C$，则 $\\int f'(x)\\,dx=\\underline{\\qquad}$。",
    "answerMd": "(1) $f(x)+C$；(2) $(2+\\sin x^2)\\,dx$；(3) $xe^x+C$。",
    "analysisMd": "(1) $f$ 本身就是 $f'$ 的一个原函数，所以所有原函数为 $f+C$。\n\n(2) 若 $F'=f$，则 $d(F+C)=F'(x)\\,dx=f(x)\\,dx$；这里求的是微分，不能漏掉 $dx$。\n\n(3) 先对已知等式右端求导：$f(x)=(xe^x-e^x)'=xe^x$。于是 $\\int f'(x)\\,dx=f(x)+C=xe^x+C$。",
    "knowledgePoints": [
      "原函数",
      "不定积分与微分"
    ],
    "difficulty": "基础",
    "type": "填空",
    "sourcePages": [
      168
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-cc78889b4fe2d51d851efd47",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-1",
    "sectionId": "4-1",
    "number": "2",
    "title": "计算不定积分",
    "stemMd": "计算下列不定积分：\n\n(1) $\\int x\\sqrt[3]{x}\\,dx$。\n\n(2) $\\int (2^x+5^x)\\,dx$。\n\n(3) $\\int \\frac5{\\cos^2x}\\,dx$。\n\n(4) $\\int \\frac2{1+x^2}\\,dx$。\n\n(5) $\\int \\frac3{\\sqrt{1-x^2}}\\,dx$。\n\n(6) $\\int \\sin(x+\\pi/4)\\,dx$。",
    "answerMd": "(1) $\\frac37x^{7/3}+C$。\n\n(2) $\\frac{2^x}{\\ln2}+\\frac{5^x}{\\ln5}+C$。\n\n(3) $5\\tan x+C$。\n\n(4) $2\\arctan x+C$。\n\n(5) $3\\arcsin x+C$。\n\n(6) $-\\cos(x+\\pi/4)+C$。",
    "analysisMd": "各式在被积函数有定义的连通区间内成立；不同区间上的常数可以不同。\n\n**(1)** 写成 $x^{4/3}$，应用幂函数积分公式。实数立方根的约定使公式在负半轴也成立，$x=0$ 处可直接用导数定义验证。 因而原积分为 $\\frac37x^{7/3}+C$。\n\n**(2)** 利用积分线性性以及 $(a^x)^{\\prime}=a^x\\ln a$。 因而原积分为 $\\frac{2^x}{\\ln2}+\\frac{5^x}{\\ln5}+C$。\n\n**(3)** 被积函数为 $5\\sec^2x$，而 $(\\tan x)^{\\prime}=\\sec^2x$；区间不可越过 $\\cos x=0$ 的点。 因而原积分为 $5\\tan x+C$。\n\n**(4)** 由 $(\\arctan x)^{\\prime}=1/(1+x^2)$。 因而原积分为 $2\\arctan x+C$。\n\n**(5)** 由 $(\\arcsin x)^{\\prime}=1/\\sqrt{1-x^2}$，适用区间为 $(-1,1)$。 因而原积分为 $3\\arcsin x+C$。\n\n**(6)** 令 $u=x+\\pi/4$，有 $du=dx$；$\\int\\sin u\\,du=-\\cos u+C$。 因而原积分为 $-\\cos(x+\\pi/4)+C$。",
    "knowledgePoints": [
      "基本积分公式"
    ],
    "difficulty": "基础",
    "type": "计算",
    "sourcePages": [
      168,
      169
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-195026e4c82bfbaeeb0844a6",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-1",
    "sectionId": "4-1",
    "number": "3",
    "title": "计算不定积分",
    "stemMd": "计算下列不定积分：\n\n(1) $\\int \\frac{\\sqrt{1+x^2}}{2\\sqrt{1-x^4}}\\,dx$。\n\n(2) $\\int 3^xe^x\\,dx$。\n\n(3) $\\int \\frac{5^x-2^x}{3^x}\\,dx$。\n\n(4) $\\int \\cot^2x\\,dx$。\n\n(5) $\\int \\sin\\frac x2\\cos\\frac x2\\,dx$。\n\n(6) $\\int 2\\cos^2\\frac x2\\,dx$。\n\n(7) $\\int \\frac{\\cos2x}{\\cos^2x\\sin^2x}\\,dx$。\n\n(8) $\\int \\frac{\\cos2x}{\\cos x-\\sin x}\\,dx$。\n\n(9) $\\int \\frac{1+\\cos^2x}{1+\\cos2x}\\,dx$。\n\n(10) $\\int \\frac1{\\cos^2x\\sin^2x}\\,dx$。",
    "answerMd": "(1) $\\frac12\\arcsin x+C$。\n\n(2) $\\frac{3^xe^x}{1+\\ln3}+C$。\n\n(3) $\\frac{(5/3)^x}{\\ln(5/3)}-\\frac{(2/3)^x}{\\ln(2/3)}+C$。\n\n(4) $-\\cot x-x+C$。\n\n(5) $-\\frac12\\cos x+C$。\n\n(6) $x+\\sin x+C$。\n\n(7) $-\\cot x-\\tan x+C$。\n\n(8) $\\sin x-\\cos x+C$。\n\n(9) $\\frac12\\tan x+\\frac x2+C$。\n\n(10) $\\tan x-\\cot x+C$。",
    "analysisMd": "各式在被积函数有定义的连通区间内成立；不同区间上的常数可以不同。\n\n**(1)** 实数定义域为 $|x|<1$。用 $1-x^4=(1-x^2)(1+x^2)$ 约去正因子，得到 $1/(2\\sqrt{1-x^2})$。 因而原积分为 $\\frac12\\arcsin x+C$。\n\n**(2)** $3^xe^x=e^{(1+\\ln3)x}$，对指数的线性系数补上倒数。 因而原积分为 $\\frac{3^xe^x}{1+\\ln3}+C$。\n\n**(3)** 先分成 $(5/3)^x-(2/3)^x$，再分别套指数积分公式。注意 $\\ln(2/3)<0$，不要丢掉分母符号。 因而原积分为 $\\frac{(5/3)^x}{\\ln(5/3)}-\\frac{(2/3)^x}{\\ln(2/3)}+C$。\n\n**(4)** 用 $\\cot^2x=\\csc^2x-1$，以及 $(\\cot x)^{\\prime}=-\\csc^2x$。 因而原积分为 $-\\cot x-x+C$。\n\n**(5)** 二倍角公式给出 $\\sin(x/2)\\cos(x/2)=\\frac12\\sin x$。 因而原积分为 $-\\frac12\\cos x+C$。\n\n**(6)** 降幂公式给出 $2\\cos^2(x/2)=1+\\cos x$。 因而原积分为 $x+\\sin x+C$。\n\n**(7)** 将分子写成 $\\cos^2x-\\sin^2x$，分式分成 $\\csc^2x-\\sec^2x$。 因而原积分为 $-\\cot x-\\tan x+C$。\n\n**(8)** 用 $\\cos2x=(\\cos x-\\sin x)(\\cos x+\\sin x)$ 约分，积分 $\\cos x+\\sin x$。原式的分母零点仍需排除。 因而原积分为 $\\sin x-\\cos x+C$。\n\n**(9)** 用 $1+\\cos2x=2\\cos^2x$，得到 $\\frac12\\sec^2x+\\frac12$。 因而原积分为 $\\frac12\\tan x+\\frac x2+C$。\n\n**(10)** 将分子 $1$ 写为 $\\sin^2x+\\cos^2x$，分式成为 $\\sec^2x+\\csc^2x$。 因而原积分为 $\\tan x-\\cot x+C$。",
    "knowledgePoints": [
      "代数化简",
      "三角恒等式"
    ],
    "difficulty": "基础",
    "type": "计算",
    "sourcePages": [
      169
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-c69f8d8bcebaa6077e2895c6",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-1",
    "sectionId": "4-1",
    "number": "4",
    "title": "由切线斜率求曲线",
    "stemMd": "一曲线经过坐标原点，且在曲线上任意点 $(x,y)$ 处的切线斜率等于 $3x^2$，求这条曲线的方程。",
    "answerMd": "$y=x^3$。",
    "analysisMd": "斜率条件是 $y^{\\prime}=3x^2$，积分得 $y=x^3+C$。代入过原点条件 $y(0)=0$，得 $C=0$。求导回验为 $3x^2$。",
    "knowledgePoints": [
      "初始条件",
      "切线"
    ],
    "difficulty": "基础",
    "type": "计算",
    "sourcePages": [
      169
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-50ba7a8e2ce4ffc53b057183",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-1",
    "sectionId": "4-1",
    "number": "5",
    "title": "速度积分与位移、路程的区分",
    "stemMd": "一个运动物体的速度为 $v=\\dfrac1{1+t^2}-t$。当 $t=0$ 时物体位于坐标原点，求物体的路程与时间 $t$ 的函数关系。",
    "answerMd": "原书所给 $s=\\arctan t-\\tfrac12t^2$ 实际是位置（相对初始点的有向位移）。若“路程”严格表示累计运动距离，设 $\\alpha$ 为 $\\alpha^3+\\alpha-1=0$ 的唯一正根，令 $F(t)=\\arctan t-t^2/2$，则对 $t\\ge0$：\n$$L(t)=\\begin{cases}F(t),&0\\le t\\le\\alpha,\\\\2F(\\alpha)-F(t),&t\\ge\\alpha.\\end{cases}$$",
    "analysisMd": "由 $s'=v$ 得 $s(t)=\\arctan t-t^2/2+C$，利用 $s(0)=0$ 得 $C=0$。这是原书答案采用的量。\n\n累计路程应积分速率 $|v|$。方程 $v(t)=0$ 等价于 $t^3+t-1=0$；左边严格递增，且在 $0,1$ 两点异号，故有唯一正根 $\\alpha$。$v$ 在 $[0,\\alpha)$ 为正，在 $(\\alpha,\\infty)$ 为负。分段积分 $|v|$ 得到答案中的 $L(t)$。只写原书表达式而不区分位移与路程，会在物体掉头后产生物理意义错误。",
    "knowledgePoints": [
      "速度与位移",
      "路程",
      "初始条件"
    ],
    "difficulty": "基础",
    "type": "计算",
    "sourcePages": [
      169
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-5cf88b01d057554dd1c85bcd",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-1",
    "sectionId": "4-1",
    "number": "6",
    "title": "原函数增量的唯一性",
    "stemMd": "在某一区间 $I$ 上，$F(x),G(x)$ 都是 $f(x)$ 的原函数。证明对任意 $a,b\\in I$，均有 $F(b)-F(a)=G(b)-G(a)$。",
    "answerMd": "等式成立。",
    "analysisMd": "令 $H=F-G$，则 $H^{\\prime}=F^{\\prime}-G\\prime=f-f=0$。若 $a<b$，在 $[a,b]$ 上应用拉格朗日中值定理，$H(b)-H(a)=H^{\\prime}(\\xi)(b-a)=0$。$a>b$ 时交换两端，$a=b$ 时显然成立。把 $H$ 展开、移项即得结论。区间条件保证两点之间仍属于定义域。",
    "knowledgePoints": [
      "原函数差为常数",
      "中值定理"
    ],
    "difficulty": "基础",
    "type": "证明",
    "sourcePages": [
      169
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-208815cfce35b8a1d4e80685",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-1",
    "sectionId": "4-1",
    "number": "7",
    "title": "识别导函数的自变量",
    "stemMd": "设 $f^{\\prime}(\\sin^2x)=\\cos^2x$，求 $f(x)$。",
    "answerMd": "$f(x)=x-\\tfrac12x^2+C$，由题设直接确定的范围是 $0\\le x\\le1$；题设没有决定区间外的函数。",
    "analysisMd": "设 $u=\\sin^2x$，于是 $\\cos^2x=1-u$，故对 $0\\le u\\le1$ 有 $f^{\\prime}(u)=1-u$。积分后得到 $f(u)=u-u^2/2+C$，把哑变量改回 $x$。这里 $f^{\\prime}(\\sin^2x)$ 是导函数在该点的值，不是复合函数 $f(\\sin^2x)$ 对 $x$ 的导数，不能多乘 $2\\sin x\\cos x$。",
    "knowledgePoints": [
      "导函数自变量",
      "原函数定义域"
    ],
    "difficulty": "基础",
    "type": "计算",
    "sourcePages": [
      169
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-57313db6ab1c4326c410cac4",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-1",
    "sectionId": "4-1",
    "number": "8",
    "title": "用初始值确定积分常数",
    "stemMd": "求满足下列条件的函数 $F(x)$：\n\n(1) $F^{\\prime}(x)=2x$，且 $F(0)=1$。\n\n(2) $F^{\\prime}(x)=(3x-5)(1-x)$，且 $F(1)=3$。\n\n(3) $F^{\\prime}(x)=(\\sin\\frac x2-\\cos\\frac x2)^2$，且 $F(\\pi/2)=0$。",
    "answerMd": "(1) $F=x^2+1$；(2) $F=-x^3+4x^2-5x+5$；(3) $F=x+\\cos x-\\pi/2$。",
    "analysisMd": "(1) 积分得 $F=x^2+C$，代入 $F(0)=1$ 得 $C=1$。\n\n(2) 展开被积函数为 $-3x^2+8x-5$，故 $F=-x^3+4x^2-5x+C$。由 $-1+4-5+C=3$ 得 $C=5$。\n\n(3) 平方展开并使用二倍角公式，得 $F^{\\prime}=1-\\sin x$，从而 $F=x+\\cos x+C$。代入 $x=\\pi/2$，得 $C=-\\pi/2$。",
    "knowledgePoints": [
      "初始条件",
      "积分常数"
    ],
    "difficulty": "基础",
    "type": "计算",
    "sourcePages": [
      169
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-0340ed01a616382af42df774",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-2",
    "sectionId": "4-2",
    "number": "1",
    "title": "计算不定积分",
    "stemMd": "计算下列不定积分：\n\n(1) $\\int xe^{-x^2}\\,dx$。\n\n(2) $\\int 2x\\sqrt{x^2+1}\\,dx$。\n\n(3) $\\int \\frac{x}{\\sqrt{1+x^2}}\\,dx$。\n\n(4) $\\int \\frac{2^{1/x}}{x^2}\\,dx$。\n\n(5) $\\int \\frac{e^x}{1+e^x}\\,dx$。\n\n(6) $\\int \\sin2x\\,dx$。\n\n(7) $\\int \\frac1{x\\ln x}\\,dx$。\n\n(8) $\\int \\frac1{1+\\sin x}\\,dx$。",
    "answerMd": "(1) $-\\frac12e^{-x^2}+C$。\n\n(2) $\\frac23(x^2+1)^{3/2}+C$。\n\n(3) $\\sqrt{1+x^2}+C$。\n\n(4) $-\\frac{2^{1/x}}{\\ln2}+C$。\n\n(5) $\\ln(1+e^x)+C$。\n\n(6) $\\sin^2x+C$。\n\n(7) $\\ln|\\ln x|+C$。\n\n(8) $-\\frac{\\cos x}{1+\\sin x}+C$。",
    "analysisMd": "各式在被积函数有定义的连通区间内成立；不同区间上的常数可以不同。\n\n**(1)** 令 $u=-x^2$，$du=-2x\\,dx$，积分变为 $-\\frac12\\int e^u\\,du$。 因而原积分为 $-\\frac12e^{-x^2}+C$。\n\n**(2)** 令 $u=x^2+1$，$du=2x\\,dx$，积分变为 $\\int u^{1/2}\\,du=\\frac23u^{3/2}+C$。 因而原积分为 $\\frac23(x^2+1)^{3/2}+C$。\n\n**(3)** 令 $u=1+x^2$，原式为 $\\frac12\\int u^{-1/2}\\,du=u^{1/2}+C$。 因而原积分为 $\\sqrt{1+x^2}+C$。\n\n**(4)** 令 $u=1/x$，$du=-dx/x^2$，得到 $-\\int2^u\\,du$；$x=0$ 不在定义域。 因而原积分为 $-\\frac{2^{1/x}}{\\ln2}+C$。\n\n**(5)** 令 $u=1+e^x>0$，$du=e^x dx$，得到 $\\int du/u$。 因而原积分为 $\\ln(1+e^x)+C$。\n\n**(6)** 写成 $2\\sin x\\cos x$，令 $u=\\sin x$，积分为 $\\int2u\\,du$。它与 $-\\frac12\\cos2x$ 只差常数。 因而原积分为 $\\sin^2x+C$。\n\n**(7)** 原式要求 $x>0,x\\ne1$。令 $u=\\ln x$，积分为 $\\int du/u=\\ln|u|+C$。 因而原积分为 $\\ln|\\ln x|+C$。\n\n**(8)** 在 $\\cos x\\ne0$ 处有 $1/(1+\\sin x)=\\sec^2x-\\sec x\\tan x$，积分为 $\\tan x-\\sec x$。将其改写为 $-\\cos x/(1+\\sin x)$，可覆盖原式定义域内 $\\sin x=1$ 的点；求导为 $(1+\\sin x)/(1+\\sin x)^2$。 因而原积分为 $-\\frac{\\cos x}{1+\\sin x}+C$。",
    "knowledgePoints": [
      "第一类换元积分法"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      183
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-549f85f33738f3c1eaa8ad70",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-2",
    "sectionId": "4-2",
    "number": "2",
    "title": "计算不定积分",
    "stemMd": "计算下列不定积分：\n\n(1) $\\int \\sin^3x\\cos^5x\\,dx$。\n\n(2) $\\int \\cos^4x\\,dx$。\n\n(3) $\\int \\sin3x\\cos5x\\,dx$。\n\n(4) $\\int \\tan^5x\\,dx$。\n\n(5) $\\int \\tan^4x\\,dx$。\n\n(6) $\\int \\frac{\\csc x\\cot x}{\\sqrt{1-\\csc x}}\\,dx$。\n\n(7) $\\int \\frac{x^3}{x^4-x^2+2}\\,dx$。\n\n(8) $\\int \\frac1{3x^2-2x-1}\\,dx$。",
    "answerMd": "(1) $-\\frac16\\cos^6x+\\frac18\\cos^8x+C$。\n\n(2) $\\frac{3x}8+\\frac14\\sin2x+\\frac1{32}\\sin4x+C$。\n\n(3) $-\\frac1{16}\\cos8x+\\frac14\\cos2x+C$。\n\n(4) $\\frac14\\tan^4x-\\frac12\\tan^2x-\\ln|\\cos x|+C$。\n\n(5) $\\frac13\\tan^3x-\\tan x+x+C$。\n\n(6) $2\\sqrt{1-\\csc x}+C$。\n\n(7) $\\frac14\\ln(x^4-x^2+2)+\\frac1{2\\sqrt7}\\arctan\\frac{2x^2-1}{\\sqrt7}+C$。\n\n(8) $\\frac14\\ln\\left|\\frac{x-1}{3x+1}\\right|+C$。",
    "analysisMd": "各式在被积函数有定义的连通区间内成立；不同区间上的常数可以不同。\n\n**(1)** 留出 $\\sin x\\,dx$，令 $u=\\cos x$。原式为 $-\\int(1-u^2)u^5\\,du=-u^6/6+u^8/8+C$。 因而原积分为 $-\\frac16\\cos^6x+\\frac18\\cos^8x+C$。\n\n**(2)** 两次降幂：$\\cos^4x=(3+4\\cos2x+\\cos4x)/8$，分别积分，注意二倍角和四倍角的系数。 因而原积分为 $\\frac{3x}8+\\frac14\\sin2x+\\frac1{32}\\sin4x+C$。\n\n**(3)** 积化和差给出 $\\sin3x\\cos5x=(\\sin8x-\\sin2x)/2$，分别积分。 因而原积分为 $-\\frac1{16}\\cos8x+\\frac14\\cos2x+C$。\n\n**(4)** 写成 $\\tan^3x(\\sec^2x-1)$，第一项令 $u=\\tan x$ 得 $\\tan^4x/4$。再将 $\\tan^3x=\\tan x(\\sec^2x-1)$，得到 $\\int\\tan^3x=\\tan^2x/2+\\ln|\\cos x|$。相减即得。 因而原积分为 $\\frac14\\tan^4x-\\frac12\\tan^2x-\\ln|\\cos x|+C$。\n\n**(5)** $\\tan^4x=\\tan^2x\\sec^2x-\\tan^2x$。前项换元为 $u^3/3$，后项为 $\\int(\\sec^2x-1)=\\tan x-x$。 因而原积分为 $\\frac13\\tan^3x-\\tan x+x+C$。\n\n**(6)** 令 $u=1-\\csc x$，有 $du=\\csc x\\cot x\\,dx$，故为 $\\int u^{-1/2}\\,du$。实数定义域须满足 $\\sin x\\ne0$ 且 $1-\\csc x>0$。 因而原积分为 $2\\sqrt{1-\\csc x}+C$。\n\n**(7)** 令 $u=x^2$，则 $x^3dx=u\\,du/2$。把 $u=(2u-1)/2+1/2$，积分分成 $\\frac14\\int(2u-1)/(u^2-u+2)\\,du+\\frac14\\int du/[(u-1/2)^2+7/4]$，分别得到对数项和反正切项。 因而原积分为 $\\frac14\\ln(x^4-x^2+2)+\\frac1{2\\sqrt7}\\arctan\\frac{2x^2-1}{\\sqrt7}+C$。\n\n**(8)** 因式分解 $(x-1)(3x+1)$，且 $1/[(x-1)(3x+1)]=1/[4(x-1)]-3/[4(3x+1)]$，分别作对数积分。 因而原积分为 $\\frac14\\ln\\left|\\frac{x-1}{3x+1}\\right|+C$。",
    "knowledgePoints": [
      "三角积分",
      "有理函数",
      "凑微分"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      183
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-defa0adc8da4da16e40cb412",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-2",
    "sectionId": "4-2",
    "number": "3",
    "title": "计算不定积分",
    "stemMd": "计算下列不定积分：\n\n(1) $\\int \\frac1{1+\\sqrt[3]{x+1}}\\,dx$。\n\n(2) $\\int \\frac1{\\sqrt{1-2x-x^2}}\\,dx$。\n\n(3) $\\int \\frac{\\sqrt{x^2-4}}x\\,dx$。\n\n(4) $\\int \\frac1{\\sqrt{(1-x^2)^3}}\\,dx$。\n\n(5) $\\int \\frac1{x^2\\sqrt{x^2+1}}\\,dx$。\n\n(6) $\\int \\frac{x+1}{\\sqrt{x^2+x+1}}\\,dx$。",
    "answerMd": "(1) $\\frac32(x+1)^{2/3}-3\\sqrt[3]{x+1}+3\\ln|1+\\sqrt[3]{x+1}|+C$。\n\n(2) $\\arcsin\\frac{x+1}{\\sqrt2}+C$。\n\n(3) $\\sqrt{x^2-4}-2\\arccos\\frac2{|x|}+C$。\n\n(4) $\\frac{x}{\\sqrt{1-x^2}}+C$。\n\n(5) $-\\frac{\\sqrt{x^2+1}}x+C$。\n\n(6) $\\sqrt{x^2+x+1}+\\frac12\\ln\\left(x+\\frac12+\\sqrt{x^2+x+1}\\right)+C$。",
    "analysisMd": "各式在被积函数有定义的连通区间内成立；不同区间上的常数可以不同。\n\n**(1)** 令 $t=\\sqrt[3]{x+1}$，则 $dx=3t^2dt$。用 $t^2/(t+1)=t-1+1/(t+1)$ 做多项式除法，原积分为 $3\\int[t-1+1/(t+1)]dt$。 因而原积分为 $\\frac32(x+1)^{2/3}-3\\sqrt[3]{x+1}+3\\ln|1+\\sqrt[3]{x+1}|+C$。\n\n**(2)** 配方 $1-2x-x^2=2-(x+1)^2$，令 $u=(x+1)/\\sqrt2$ 得 $\\int du/\\sqrt{1-u^2}$。 因而原积分为 $\\arcsin\\frac{x+1}{\\sqrt2}+C$。\n\n**(3)** 在 $x>2$ 令 $x=2\\sec t$、$0<t<\\pi/2$，积分为 $2\\int\\tan^2t\\,dt=2\\tan t-2t$。代回得所列式。对 $x<-2$ 可令 $x=-2\\sec t$ 得同一表达式，或直接对含 $|x|$ 的答案求导验证；不能将正半轴反三角函数直接跨过定义域断点。 因而原积分为 $\\sqrt{x^2-4}-2\\arccos\\frac2{|x|}+C$。\n\n**(4)** 令 $x=\\sin t$，$-\\pi/2<t<\\pi/2$，则原积分为 $\\int\\sec^2t\\,dt=\\tan t+C$。 因而原积分为 $\\frac{x}{\\sqrt{1-x^2}}+C$。\n\n**(5)** 令 $x=\\tan t$，取 $-\\pi/2<t<\\pi/2$ 且 $t\\ne0$，原式成为 $\\int\\cos t/\\sin^2t\\,dt=-1/\\sin t+C$，代回即得。 因而原积分为 $-\\frac{\\sqrt{x^2+1}}x+C$。\n\n**(6)** 写 $x+1=(2x+1)/2+1/2$。第一部分是根式的微分；第二部分将分母配方为 $\\sqrt{(x+1/2)^2+3/4}$，用 $\\int du/\\sqrt{u^2+a^2}=\\ln(u+\\sqrt{u^2+a^2})+C$。对数内部恒正。 因而原积分为 $\\sqrt{x^2+x+1}+\\frac12\\ln\\left(x+\\frac12+\\sqrt{x^2+x+1}\\right)+C$。",
    "knowledgePoints": [
      "第二类换元积分法",
      "根式积分"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      183
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-3c7a30b70db35db08f400418",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-2",
    "sectionId": "4-2",
    "number": "4",
    "title": "从函数方程确定导函数",
    "stemMd": "设 $f^{\\prime}(x)+xf^{\\prime}(-x)=x$，求 $f(x)$。",
    "answerMd": "$f(x)=x+\\frac12\\ln(1+x^2)-\\arctan x+C$。",
    "analysisMd": "将 $x$ 换为 $-x$，得 $f^{\\prime}(-x)-xf^{\\prime}(x)=-x$。令 $A=f^{\\prime}(x),B=f^{\\prime}(-x)$，解 $A+xB=x,B-xA=-x$，得到 $A=(x+x^2)/(1+x^2)=1+x/(1+x^2)-1/(1+x^2)$。逐项积分即得；代回两条方程均成立。",
    "knowledgePoints": [
      "导函数方程"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      183
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-c2cf9e322610787c781ee40e",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-2",
    "sectionId": "4-2",
    "number": "5",
    "title": "计算不定积分",
    "stemMd": "计算下列不定积分：\n\n(1) $\\int \\frac1{x^4-1}\\,dx$。",
    "answerMd": "(1) $\\frac14\\ln\\left|\\frac{x-1}{x+1}\\right|-\\frac12\\arctan x+C$。",
    "analysisMd": "各式在被积函数有定义的连通区间内成立；不同区间上的常数可以不同。\n\n**(1)** 先分解为 $\\frac12[1/(x^2-1)-1/(x^2+1)]$，再用 $1/(x^2-1)=\\frac12[1/(x-1)-1/(x+1)]$。对线性分母作对数积分，对 $1+x^2$ 作反正切积分。 因而原积分为 $\\frac14\\ln\\left|\\frac{x-1}{x+1}\\right|-\\frac12\\arctan x+C$。",
    "knowledgePoints": [
      "部分分式"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      183
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-c1a770ca4a551c68f14a5eed",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-2",
    "sectionId": "4-2",
    "number": "6",
    "title": "计算不定积分",
    "stemMd": "计算下列不定积分：\n\n(1) $\\int x\\sin2x\\,dx$。\n\n(2) $\\int (x^2+1)\\ln x\\,dx$。\n\n(3) $\\int \\arctan x\\,dx$。\n\n(4) $\\int x^2e^{-x}\\,dx$。\n\n(5) $\\int x^2\\cos x\\,dx$。\n\n(6) $\\int x^22^x\\,dx$。\n\n(7) $\\int x\\sec^2x\\,dx$。\n\n(8) $\\int \\ln(\\sin x)\\cot x\\,dx$。",
    "answerMd": "(1) $-\\frac x2\\cos2x+\\frac14\\sin2x+C$。\n\n(2) $\\left(\\frac{x^3}3+x\\right)\\ln x-\\frac{x^3}9-x+C$。\n\n(3) $x\\arctan x-\\frac12\\ln(1+x^2)+C$。\n\n(4) $-e^{-x}(x^2+2x+2)+C$。\n\n(5) $(x^2-2)\\sin x+2x\\cos x+C$。\n\n(6) $2^x\\left(\\frac{x^2}{\\ln2}-\\frac{2x}{(\\ln2)^2}+\\frac2{(\\ln2)^3}\\right)+C$。\n\n(7) $x\\tan x+\\ln|\\cos x|+C$。\n\n(8) $\\frac12[\\ln(\\sin x)]^2+C$。",
    "analysisMd": "各式在被积函数有定义的连通区间内成立；不同区间上的常数可以不同。\n\n**(1)** 分部积分取 $u=x,dv=\\sin2x\\,dx$，故 $v=-\\cos2x/2$，得到 $-x\\cos2x/2+\\frac12\\int\\cos2x\\,dx$。 因而原积分为 $-\\frac x2\\cos2x+\\frac14\\sin2x+C$。\n\n**(2)** 取 $u=\\ln x,dv=(x^2+1)dx$，$v=x^3/3+x$。余下积分为 $\\int(x^2/3+1)dx=x^3/9+x$，且 $x>0$。 因而原积分为 $\\left(\\frac{x^3}3+x\\right)\\ln x-\\frac{x^3}9-x+C$。\n\n**(3)** 取 $u=\\arctan x,dv=dx$，得到 $x\\arctan x-\\int x/(1+x^2)dx$。后者令 $t=1+x^2$。 因而原积分为 $x\\arctan x-\\frac12\\ln(1+x^2)+C$。\n\n**(4)** 连续两次分部积分：$I=-x^2e^{-x}+2\\int xe^{-x}dx$，而 $\\int xe^{-x}dx=-xe^{-x}-e^{-x}$。合并同类项。 因而原积分为 $-e^{-x}(x^2+2x+2)+C$。\n\n**(5)** 取 $u=x^2,dv=\\cos xdx$ 得 $I=x^2\\sin x-2\\int x\\sin xdx$；再次分部，$\\int x\\sin x=-x\\cos x+\\sin x$。 因而原积分为 $(x^2-2)\\sin x+2x\\cos x+C$。\n\n**(6)** 设 $a=\\ln2$。连续分部积分给出 $I=x^2e^{ax}/a-(2/a)\\int xe^{ax}dx$，后者等于 $xe^{ax}/a-e^{ax}/a^2$。代回得到答案。原书答案页339首项系数疑误印为 $1/(\\ln2)^2$；正确系数是 $1/\\ln2$。令括号内为 $P$，直接计算 $P\\ln2+P^{\\prime}=x^2$ 可回验，不能照抄错误系数。 因而原积分为 $2^x\\left(\\frac{x^2}{\\ln2}-\\frac{2x}{(\\ln2)^2}+\\frac2{(\\ln2)^3}\\right)+C$。\n\n**(7)** 取 $u=x,dv=\\sec^2x\\,dx$，得 $x\\tan x-\\int\\tan xdx$；$\\int\\tan x=-\\ln|\\cos x|$。 因而原积分为 $x\\tan x+\\ln|\\cos x|+C$。\n\n**(8)** 原式要求 $\\sin x>0$。令 $u=\\ln(\\sin x)$，$du=\\cot xdx$，故为 $\\int udu=u^2/2+C$。 因而原积分为 $\\frac12[\\ln(\\sin x)]^2+C$。",
    "knowledgePoints": [
      "分部积分",
      "换元积分",
      "答案勘误"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      183
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-5bec2d7235c1db8537265f29",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-2",
    "sectionId": "4-2",
    "number": "7",
    "title": "计算不定积分",
    "stemMd": "计算下列不定积分：\n\n(1) $\\int \\sin(\\ln x)\\,dx$。\n\n(2) $\\int e^{4x}\\sqrt{1+e^{2x}}\\,dx$。\n\n(3) $\\int \\sin2x\\sin x\\,dx$。\n\n(4) $\\int \\frac{e^{\\arctan x}}{(1+x^2)^{3/2}}\\,dx$。\n\n(5) $\\int \\frac{x\\cos x}{\\sin^3x}\\,dx$。\n\n(6) $\\int \\frac{\\arcsin(e^x)}{e^x}\\,dx$。\n\n(7) $\\int x\\ln(4+x^4)\\,dx$。\n\n(8) $\\int \\frac{x\\arcsin x}{\\sqrt{1-x^2}}\\,dx$。",
    "answerMd": "(1) $\\frac x2[\\sin(\\ln x)-\\cos(\\ln x)]+C$。\n\n(2) $\\frac15(1+e^{2x})^{5/2}-\\frac13(1+e^{2x})^{3/2}+C$。\n\n(3) $\\frac23\\sin^3x+C$。\n\n(4) $\\frac{(1+x)e^{\\arctan x}}{2\\sqrt{1+x^2}}+C$。\n\n(5) $-\\frac{x}{2\\sin^2x}-\\frac12\\cot x+C$。\n\n(6) $x-e^{-x}\\arcsin(e^x)-\\ln(1+\\sqrt{1-e^{2x}})+C$。\n\n(7) $\\frac{x^2}2\\ln(4+x^4)-x^2+2\\arctan\\frac{x^2}2+C$。\n\n(8) $x-\\sqrt{1-x^2}\\arcsin x+C$。",
    "analysisMd": "各式在被积函数有定义的连通区间内成立；不同区间上的常数可以不同。\n\n**(1)** 令 $t=\\ln x$，$dx=e^t dt$。设 $I=\\int e^t\\sin tdt$，两次分部得 $I=e^t\\sin t-\\int e^t\\cos tdt=e^t(\\sin t-\\cos t)-I$，移项再代回。 因而原积分为 $\\frac x2[\\sin(\\ln x)-\\cos(\\ln x)]+C$。\n\n**(2)** 令 $u=1+e^{2x}$，$du=2e^{2x}dx$。原式成为 $\\frac12\\int(u-1)u^{1/2}du$，按幂函数公式分别积分。 因而原积分为 $\\frac15(1+e^{2x})^{5/2}-\\frac13(1+e^{2x})^{3/2}+C$。\n\n**(3)** 二倍角展开成 $2\\sin^2x\\cos x$，令 $u=\\sin x$，积分为 $2\\int u^2du$。 因而原积分为 $\\frac23\\sin^3x+C$。\n\n**(4)** 令 $t=\\arctan x\\in(-\\pi/2,\\pi/2)$，积分变为 $\\int e^t\\cos tdt=\\frac12e^t(\\sin t+\\cos t)+C$。代入 $\\sin t=x/\\sqrt{1+x^2}$、$\\cos t=1/\\sqrt{1+x^2}$。 因而原积分为 $\\frac{(1+x)e^{\\arctan x}}{2\\sqrt{1+x^2}}+C$。\n\n**(5)** 因为 $d(\\csc^2x)=-2\\cos x\\,dx/\\sin^3x$，分部得 $-x\\csc^2x/2+\\frac12\\int\\csc^2xdx$，余项为 $-\\cot x/2$。 因而原积分为 $-\\frac{x}{2\\sin^2x}-\\frac12\\cot x+C$。\n\n**(6)** 令 $t=e^x\\in(0,1)$，积分为 $\\int\\arcsin t\\,dt/t^2$。分部得 $-\\arcsin t/t+\\int dt/[t\\sqrt{1-t^2}]$。再令 $t=\\sin u$，后者为 $\\int\\csc udu=\\ln[t/(1+\\sqrt{1-t^2})]$，代回。 因而原积分为 $x-e^{-x}\\arcsin(e^x)-\\ln(1+\\sqrt{1-e^{2x}})+C$。\n\n**(7)** 令 $t=x^2$，积分为 $\\frac12\\int\\ln(4+t^2)dt$。分部后为 $\\frac t2\\ln(4+t^2)-\\int t^2/(4+t^2)dt$，把分式写为 $1-4/(4+t^2)$ 后积分。 因而原积分为 $\\frac{x^2}2\\ln(4+x^4)-x^2+2\\arctan\\frac{x^2}2+C$。\n\n**(8)** 令 $u=\\arcsin x,dv=x\\,dx/\\sqrt{1-x^2}$，则 $v=-\\sqrt{1-x^2}$。分部得到 $-\\sqrt{1-x^2}\\arcsin x+\\int dx$，适用 $|x|<1$。 因而原积分为 $x-\\sqrt{1-x^2}\\arcsin x+C$。",
    "knowledgePoints": [
      "组合积分法",
      "循环分部积分"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      184
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-3166636b9f474be77e26cac2",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-2",
    "sectionId": "4-2",
    "number": "8",
    "title": "原函数与复合自变量",
    "stemMd": "(1) 设 $f(x)$ 的一个原函数为 $\\sin x/x$，求 $\\int xf^{\\prime}(x)\\,dx$。\n\n(2) 设 $f^{\\prime}(e^x)=1+x$，求 $f(x)$。\n\n(3) 设 $f(x)$ 具有连续导数，求 $\\int f^{\\prime}(2x)\\,dx$。",
    "answerMd": "(1) $\\cos x-2\\sin x/x+C$；(2) $x\\ln x+C$，$x>0$；(3) $f(2x)/2+C$。",
    "analysisMd": "(1) 题意是 $\\int f(x)dx=\\sin x/x+C$，故 $f(x)=(x\\cos x-\\sin x)/x^2$。分部积分 $\\int xf^{\\prime}(x)dx=xf(x)-\\int f(x)dx$，代入后为 $\\cos x-2\\sin x/x+C$。原题给的是 $f$ 的原函数，不能误读成 $f$ 是该式的原函数；公式用于 $x\\ne0$ 的区间。\n\n(2) 令 $u=e^x>0$，则 $f^{\\prime}(u)=1+\\ln u$，积分为 $u\\ln u+C$，改回变量即可。\n\n(3) 令 $u=2x$，$dx=du/2$，由原函数定义得积分为 $f(2x)/2+C$。",
    "knowledgePoints": [
      "原函数",
      "复合导函数"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      184
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-a92e00373ce830b5db65d8bb",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-2",
    "sectionId": "4-2",
    "number": "9",
    "title": "由三角代入识别导函数",
    "stemMd": "设 $f^{\\prime}(\\sin t)=\\cos2t+\\tan^2t$，求 $f(x)$，其中 $0<x<1$。",
    "answerMd": "$f(x)=\\frac12\\ln\\frac{1+x}{1-x}-\\frac23x^3+C$。",
    "analysisMd": "令 $x=\\sin t$，则 $\\cos2t=1-2x^2$，$\\tan^2t=x^2/(1-x^2)$。于是 $f^{\\prime}(x)=1-2x^2+x^2/(1-x^2)=1/(1-x^2)-2x^2$。将 $1/(1-x^2)=\\frac12[1/(1+x)+1/(1-x)]$ 分解积分。在 $0<x<1$ 上对数真数为正。",
    "knowledgePoints": [
      "导函数自变量",
      "部分分式"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      184
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-2834a2f201e891ff5e8789ac",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-2",
    "sectionId": "4-2",
    "number": "10",
    "title": "分部积分递推式",
    "stemMd": "用分部积分法求下列不定积分的递推公式，$n\\in\\mathbb N$： (1) $I_n=\\int x^ne^{-x}dx$；(2) $J_n=\\int(\\ln x)^n dx$。",
    "answerMd": "$I_n=-x^ne^{-x}+nI_{n-1}$，$I_0=-e^{-x}$；$J_n=x(\\ln x)^n-nJ_{n-1}$，$J_0=x$。递推用于 $n\\ge1$，最后统一加积分常数。",
    "analysisMd": "(1) 取 $u=x^n,dv=e^{-x}dx$，则 $du=nx^{n-1}dx,v=-e^{-x}$，代入 $\\int u\\,dv=uv-\\int v\\,du$ 得递推式。 (2) 在 $x>0$ 上取 $u=(\\ln x)^n,dv=dx$，有 $du=n(\\ln x)^{n-1}dx/x,v=x$，约去 $x$ 后得到 $J_n=x(\\ln x)^n-nJ_{n-1}$。不定积分递推中的等式按相差常数理解，基础积分各自补上常数。",
    "knowledgePoints": [
      "递推积分"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      184
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-1f45d2e4258eb62e2342ee9d",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-3",
    "sectionId": "4-3",
    "number": "1",
    "title": "计算不定积分",
    "stemMd": "计算下列不定积分：\n\n(1) $\\int \\frac{4x+3}{(x-2)^3}\\,dx$。\n\n(2) $\\int \\frac{4x-2}{x^3-x^2-2x}\\,dx$。\n\n(3) $\\int \\frac{x+1}{(x^2-x+1)^2}\\,dx$。\n\n(4) $\\int \\frac1{(x+1)^2(x^2+1)}\\,dx$。\n\n(5) $\\int \\frac{x}{x^3-1}\\,dx$。\n\n(6) $\\int \\frac{x^4}{x^4+5x^2+4}\\,dx$。",
    "answerMd": "(1) $\\frac{5-8x}{2(x-2)^2}+C$。\n\n(2) $\\ln|x|-2\\ln|x+1|+\\ln|x-2|+C$。\n\n(3) $\\frac{x-1}{x^2-x+1}+\\frac2{\\sqrt3}\\arctan\\frac{2x-1}{\\sqrt3}+C$。\n\n(4) $\\frac12\\ln|x+1|-\\frac1{2(x+1)}-\\frac14\\ln(x^2+1)+C$。\n\n(5) $\\frac13\\ln|x-1|-\\frac16\\ln(x^2+x+1)+\\frac1{\\sqrt3}\\arctan\\frac{2x+1}{\\sqrt3}+C$。\n\n(6) $x+\\frac13\\arctan x-\\frac83\\arctan\\frac x2+C$。",
    "analysisMd": "各式在被积函数有定义的连通区间内成立；不同区间上的常数可以不同。\n\n**(1)** 令 $t=x-2$，分子为 $4t+11$，积分变为 $\\int(4t^{-2}+11t^{-3})dt=-4/t-11/(2t^2)$，通分即得。 因而原积分为 $\\frac{5-8x}{2(x-2)^2}+C$。\n\n**(2)** 分母为 $x(x+1)(x-2)$，部分分式分解为 $1/x-2/(x+1)+1/(x-2)$，各项为对数积分。 因而原积分为 $\\ln|x|-2\\ln|x+1|+\\ln|x-2|+C$。\n\n**(3)** 设 $D=x^2-x+1$。对 $R=(x-1)/D$ 求导得到 $R^{\\prime}=(-x^2+2x)/D^2$，所以被积函数等于 $R^{\\prime}+1/D$。把 $D$ 配方为 $(x-1/2)^2+3/4$，其积分是 $2\\arctan((2x-1)/\\sqrt3)/\\sqrt3$。 因而原积分为 $\\frac{x-1}{x^2-x+1}+\\frac2{\\sqrt3}\\arctan\\frac{2x-1}{\\sqrt3}+C$。\n\n**(4)** 部分分式为 $1/[2(x+1)]+1/[2(x+1)^2]-x/[2(x^2+1)]$。前两项直接积分，最后一项令 $u=x^2+1$。 因而原积分为 $\\frac12\\ln|x+1|-\\frac1{2(x+1)}-\\frac14\\ln(x^2+1)+C$。\n\n**(5)** 分解为 $1/[3(x-1)]-(x-1)/[3(x^2+x+1)]$。第二项分子写成 $-(2x+1)/6+1/2$，前者给出 $-\\ln(x^2+x+1)/6$，后者配方后给出反正切项。 因而原积分为 $\\frac13\\ln|x-1|-\\frac16\\ln(x^2+x+1)+\\frac1{\\sqrt3}\\arctan\\frac{2x+1}{\\sqrt3}+C$。\n\n**(6)** 分母为 $(x^2+1)(x^2+4)$；长除法和部分分式给出 $1+1/[3(x^2+1)]-16/[3(x^2+4)]$。最后一项的积分系数还须乘 $1/2$。 因而原积分为 $x+\\frac13\\arctan x-\\frac83\\arctan\\frac x2+C$。",
    "knowledgePoints": [
      "有理函数积分",
      "部分分式"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      194
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-008cf6d197ef6879bf56793e",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-3",
    "sectionId": "4-3",
    "number": "2",
    "title": "计算不定积分",
    "stemMd": "计算下列不定积分：\n\n(1) $\\int \\frac1{2+\\sin x}\\,dx$。\n\n(2) $\\int \\frac1{\\sin x+\\tan x}\\,dx$。\n\n(3) $\\int \\frac{1-\\tan x}{1+\\tan x}\\,dx$。\n\n(4) $\\int \\frac1{1+\\tan x}\\,dx$。\n\n(5) $\\int \\frac1{1+\\sin x+\\cos x}\\,dx$。\n\n(6) $\\int \\frac1{1+3\\cos^2x}\\,dx$。",
    "answerMd": "(1) $\\frac2{\\sqrt3}\\arctan\\frac{1+2\\tan(x/2)}{\\sqrt3}+C$。\n\n(2) $\\frac12\\ln|\\tan(x/2)|-\\frac14\\tan^2(x/2)+C$。\n\n(3) $\\ln|\\sin x+\\cos x|+C$。\n\n(4) $\\frac12\\ln|\\sin x+\\cos x|+\\frac x2+C$。\n\n(5) $\\ln|1+\\tan(x/2)|+C$。\n\n(6) $\\frac12\\arctan\\frac{\\tan x}2+C$。",
    "analysisMd": "各式在被积函数有定义的连通区间内成立；不同区间上的常数可以不同。\n\n**(1)** 令 $t=\\tan(x/2)$，$\\sin x=2t/(1+t^2),dx=2dt/(1+t^2)$，原式变成 $\\int dt/(t^2+t+1)$，配方后积分。该半角表达式先在 $x\\ne(2k+1)\\pi$ 的区间成立；原函数跨换元断点需调整相邻区间常数以保持连续。 因而原积分为 $\\frac2{\\sqrt3}\\arctan\\frac{1+2\\tan(x/2)}{\\sqrt3}+C$。\n\n**(2)** 令 $t=\\tan(x/2)$，分母变为 $4t/[(1+t^2)(1-t^2)]$，乘上 $dx$ 后是 $\\frac12(1/t-t)dt$。积分即得，保留原式 $\\tan x$ 与分母的定义域限制。 因而原积分为 $\\frac12\\ln|\\tan(x/2)|-\\frac14\\tan^2(x/2)+C$。\n\n**(3)** 分子分母同乘 $\\cos x$ 得 $(\\cos x-\\sin x)/(\\cos x+\\sin x)$，分子恰是分母导数。 因而原积分为 $\\ln|\\sin x+\\cos x|+C$。\n\n**(4)** 化为 $\\cos x/(\\sin x+\\cos x)$，将分子写成 $[(\\cos x-\\sin x)+(\\cos x+\\sin x)]/2$，原式为一半对数导数加 $1/2$。 因而原积分为 $\\frac12\\ln|\\sin x+\\cos x|+\\frac x2+C$。\n\n**(5)** 令 $t=\\tan(x/2)$，分母为 $2(1+t)/(1+t^2)$，故原式为 $\\int dt/(1+t)$。在半角换元有效的原定义域区间内积分，不能跨越分母零点。 因而原积分为 $\\ln|1+\\tan(x/2)|+C$。\n\n**(6)** 令 $t=\\tan x$，分母为 $(t^2+4)/(1+t^2)$，$dx=dt/(1+t^2)$，得到 $\\int dt/(t^2+4)$。公式用于不跨 $\\cos x=0$ 的区间，跨该换元断点时调整常数即可连续延拓。 因而原积分为 $\\frac12\\arctan\\frac{\\tan x}2+C$。",
    "knowledgePoints": [
      "三角有理式",
      "万能代换"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      194,
      195
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-5c29f6217afce3400bb24e57",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-3",
    "sectionId": "4-3",
    "number": "3",
    "title": "计算不定积分",
    "stemMd": "计算下列不定积分：\n\n(1) $\\int \\frac{\\sqrt{3-4x}}x\\,dx$。\n\n(2) $\\int \\frac1x\\sqrt{\\frac{1-x}{1+x}}\\,dx$。\n\n(3) $\\int x\\sqrt[3]{2+x}\\,dx$。\n\n(4) $\\int \\frac{\\sqrt{1+x}-1}{\\sqrt{1+x}+1}\\,dx$。\n\n(5) $\\int \\frac{\\sqrt x}{\\sqrt x-\\sqrt[3]x}\\,dx$。\n\n(6) $\\int \\frac{\\sqrt[3]x}{x(\\sqrt x+\\sqrt[3]x)}\\,dx$。",
    "answerMd": "(1) $2\\sqrt{3-4x}+\\sqrt3\\ln\\left|\\frac{\\sqrt{3-4x}-\\sqrt3}{\\sqrt{3-4x}+\\sqrt3}\\right|+C$。\n\n(2) $\\ln\\left|\\frac{\\sqrt{1-x}-\\sqrt{1+x}}{\\sqrt{1-x}+\\sqrt{1+x}}\\right|+2\\arctan\\sqrt{\\frac{1-x}{1+x}}+C$。\n\n(3) $\\frac3{14}(2+x)^{4/3}(2x-3)+C$。\n\n(4) $x-4\\sqrt{1+x}+4\\ln(1+\\sqrt{1+x})+C$。\n\n(5) $x+\\frac65x^{5/6}+\\frac32x^{2/3}+2\\sqrt x+3\\sqrt[3]x+6x^{1/6}+6\\ln|x^{1/6}-1|+C$。\n\n(6) $6\\ln\\frac{x^{1/6}}{1+x^{1/6}}+C$。",
    "analysisMd": "各式在被积函数有定义的连通区间内成立；不同区间上的常数可以不同。\n\n**(1)** 令 $t=\\sqrt{3-4x}$，$x=(3-t^2)/4,dx=-t\\,dt/2$。积分成为 $\\int2t^2/(t^2-3)dt=2t+6\\int dt/(t^2-3)$；把最后一项分解成 $\\sqrt3[1/(t-\\sqrt3)-1/(t+\\sqrt3)]$ 后积分。 因而原积分为 $2\\sqrt{3-4x}+\\sqrt3\\ln\\left|\\frac{\\sqrt{3-4x}-\\sqrt3}{\\sqrt{3-4x}+\\sqrt3}\\right|+C$。\n\n**(2)** 令 $t=\\sqrt{(1-x)/(1+x)}$，则 $x=(1-t^2)/(1+t^2),dx=-4t\\,dt/(1+t^2)^2$。原式变成 $-4t^2dt/[(1-t^2)(1+t^2)]=[2/(t^2-1)+2/(1+t^2)]dt$。分别积分为 $\\ln|(t-1)/(t+1)|+2\\arctan t$，再代回。 因而原积分为 $\\ln\\left|\\frac{\\sqrt{1-x}-\\sqrt{1+x}}{\\sqrt{1-x}+\\sqrt{1+x}}\\right|+2\\arctan\\sqrt{\\frac{1-x}{1+x}}+C$。\n\n**(3)** 令 $t=x+2$，则 $x=t-2$，积分为 $\\int(t^{4/3}-2t^{1/3})dt=3t^{7/3}/7-3t^{4/3}/2$，提取公因子并代回。负数的分数幂按实立方根解释。 因而原积分为 $\\frac3{14}(2+x)^{4/3}(2x-3)+C$。\n\n**(4)** 令 $t=\\sqrt{1+x}$，$dx=2t dt$。原式为 $\\int2t(t-1)/(t+1)dt=\\int[2t-4+4/(t+1)]dt$，得 $t^2-4t+4\\ln(t+1)$；代回时常数 $1$ 并入 $C$。 因而原积分为 $x-4\\sqrt{1+x}+4\\ln(1+\\sqrt{1+x})+C$。\n\n**(5)** 原定义域 $x>0,x\\ne1$。令 $t=x^{1/6}$，则原式为 $\\int6t^6/(t-1)dt$。长除法为 $t^5+t^4+t^3+t^2+t+1+1/(t-1)$，乘6逐项积分后代回。 因而原积分为 $x+\\frac65x^{5/6}+\\frac32x^{2/3}+2\\sqrt x+3\\sqrt[3]x+6x^{1/6}+6\\ln|x^{1/6}-1|+C$。\n\n**(6)** 原式要求 $x>0$。令 $t=x^{1/6}$，则积分变成 $6\\int dt/[t(t+1)]$，部分分式为 $6(1/t-1/(t+1))$，故为 $6\\ln[t/(t+1)]$。 因而原积分为 $6\\ln\\frac{x^{1/6}}{1+x^{1/6}}+C$。",
    "knowledgePoints": [
      "根式有理化",
      "最小公倍数换元"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      195
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-e96359b1a16f73dd2a9cf236",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "习题4-3",
    "sectionId": "4-3",
    "number": "4",
    "title": "计算不定积分",
    "stemMd": "计算下列不定积分：\n\n(1) $\\int \\frac{x^2}{x^6+1}\\,dx$。\n\n(2) $\\int \\frac1{x(x^7+1)}\\,dx$。\n\n(3) $\\int \\frac{1+\\sqrt{1-x^2}}{1-\\sqrt{1-x^2}}\\,dx$。\n\n(4) $\\int \\frac{1+\\tan x}{\\sin2x}\\,dx$。\n\n(5) $\\int \\frac1{x^4+x^2}\\,dx$。\n\n(6) $\\int \\frac1{(1+x^2)\\sqrt{1-x^2}}\\,dx$。\n\n(7) $\\int x\\sqrt{x^2-2x+2}\\,dx$。\n\n(8) $\\int \\frac{x^2}{(1-x)^{100}}\\,dx$。",
    "answerMd": "(1) $\\frac13\\arctan(x^3)+C$。\n\n(2) $\\frac17\\ln\\left|\\frac{x^7}{x^7+1}\\right|+C$。\n\n(3) $-\\frac2x-x-\\frac{2\\sqrt{1-x^2}}x-2\\arcsin x+C$。\n\n(4) $\\frac12\\ln|\\tan x|+\\frac12\\tan x+C$。\n\n(5) $-\\frac1x-\\arctan x+C$。\n\n(6) $\\frac1{\\sqrt2}\\arctan\\frac{\\sqrt2x}{\\sqrt{1-x^2}}+C$。\n\n(7) $\\frac13(x^2-2x+2)^{3/2}+\\frac12\\left[(x-1)\\sqrt{x^2-2x+2}+\\ln(x-1+\\sqrt{x^2-2x+2})\\right]+C$。\n\n(8) $\\frac1{99(1-x)^{99}}-\\frac1{49(1-x)^{98}}+\\frac1{97(1-x)^{97}}+C$。",
    "analysisMd": "各式在被积函数有定义的连通区间内成立；不同区间上的常数可以不同。\n\n**(1)** 令 $t=x^3$，$dt=3x^2dx$，原积分为 $\\frac13\\int dt/(1+t^2)$。 因而原积分为 $\\frac13\\arctan(x^3)+C$。\n\n**(2)** 令 $t=x^7$，$dt/t=7dx/x$，得到 $\\frac17\\int dt/[t(t+1)]$，部分分式相减为对数之差。 因而原积分为 $\\frac17\\ln\\left|\\frac{x^7}{x^7+1}\\right|+C$。\n\n**(3)** 分母有理化得到 $2/x^2-1+2\\sqrt{1-x^2}/x^2$。对最后一项分部，$\\int\\sqrt{1-x^2}\\,dx/x^2=-\\sqrt{1-x^2}/x-\\arcsin x$；前两项直接积分。原式要求 $0<|x|\\le1$，计算在开区间内进行。 因而原积分为 $-\\frac2x-x-\\frac{2\\sqrt{1-x^2}}x-2\\arcsin x+C$。\n\n**(4)** 二倍角化简后为 $1/(2\\sin x\\cos x)+1/(2\\cos^2x)$。第一项是 $\\frac12(\\ln|\\tan x|)^{\\prime}$，第二项直接积分。 因而原积分为 $\\frac12\\ln|\\tan x|+\\frac12\\tan x+C$。\n\n**(5)** 部分分式 $1/[x^2(x^2+1)]=1/x^2-1/(x^2+1)$，分别按幂函数和反正切公式积分。 因而原积分为 $-\\frac1x-\\arctan x+C$。\n\n**(6)** 令 $x=\\sin t$，$-\\pi/2<t<\\pi/2$，积分为 $\\int dt/(1+\\sin^2t)$。再令 $u=\\tan t$，得到 $\\int du/(1+2u^2)=\\arctan(\\sqrt2u)/\\sqrt2$。答案在整个 $(-1,1)$ 内有效，包括 $x=0$。 因而原积分为 $\\frac1{\\sqrt2}\\arctan\\frac{\\sqrt2x}{\\sqrt{1-x^2}}+C$。\n\n**(7)** 令 $t=x-1$，原积分为 $\\int(t+1)\\sqrt{t^2+1}dt$。第一部分令 $u=t^2+1$ 得 $(t^2+1)^{3/2}/3$；第二部分分部后解出 $\\int\\sqrt{t^2+1}dt=[t\\sqrt{t^2+1}+\\ln(t+\\sqrt{t^2+1})]/2$。 因而原积分为 $\\frac13(x^2-2x+2)^{3/2}+\\frac12\\left[(x-1)\\sqrt{x^2-2x+2}+\\ln(x-1+\\sqrt{x^2-2x+2})\\right]+C$。\n\n**(8)** 令 $t=1-x$，$dx=-dt$。原式为 $-\\int(t^{-100}-2t^{-99}+t^{-98})dt$，各项幂次加一后除以新指数，注意外部负号。 因而原积分为 $\\frac1{99(1-x)^{99}}-\\frac1{49(1-x)^{98}}+\\frac1{97(1-x)^{97}}+C$。",
    "knowledgePoints": [
      "积分方法选择",
      "组合换元"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      195
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-895c6a88a14abd367810194a",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "复习题四",
    "sectionId": "review-4",
    "number": "1",
    "title": "原函数与导函数的综合填空",
    "stemMd": "(1) 设 $f(x)$ 有一阶连续导数，且 $f^{\\prime}(x)+xf^{\\prime}(-x)=x$，求 $f(x)$。\n\n(2) 已知 $\\int xf(x)dx=\\arcsin x+C$，求 $\\int dx/f(x)$。\n\n(3) 设 $f(x)$ 的原函数为 $\\ln(x+\\sqrt{1+x^2})$，求 $\\int xf^{\\prime}(x)dx$。\n\n(4) 若 $f(x)$ 有连续的一阶导数，求 $\\int e^x[f(x)+f^{\\prime}(x)]dx$。",
    "answerMd": "(1) $x+\\frac12\\ln(1+x^2)-\\arctan x+C$。\n\n(2) $-\\frac13(1-x^2)^{3/2}+C$。\n\n(3) $\\dfrac{x}{\\sqrt{1+x^2}}-\\ln(x+\\sqrt{1+x^2})+C$。\n\n(4) $e^xf(x)+C$。",
    "analysisMd": "(1) 将 $x$ 换成 $-x$ 得 $f^{\\prime}(-x)-xf^{\\prime}(x)=-x$；消元得 $f^{\\prime}(x)=(x+x^2)/(1+x^2)=1+x/(1+x^2)-1/(1+x^2)$，逐项积分。\n\n(2) 求导得 $xf(x)=1/\\sqrt{1-x^2}$，故 $1/f(x)=x\\sqrt{1-x^2}$。令 $u=1-x^2,du=-2x dx$ 得 $-u^{3/2}/3+C$。题设在 $x=0$ 不能有有限值的 $f$，应在 $(-1,0)$ 或 $(0,1)$ 上理解。\n\n(3) 先求 $f(x)=1/\\sqrt{1+x^2}$；分部积分 $\\int xf^{\\prime}(x)dx=xf(x)-\\int f(x)dx$，代入已知原函数。\n\n(4) 由乘积求导 $(e^xf)^{\\prime}=e^xf+e^xf^{\\prime}$，直接识别原函数。",
    "knowledgePoints": [
      "原函数",
      "凑微分",
      "函数方程"
    ],
    "difficulty": "进阶",
    "type": "填空",
    "sourcePages": [
      195
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-acc61b96eb5afffcac8f324c",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "复习题四",
    "sectionId": "review-4",
    "number": "2",
    "title": "不定积分概念与方法选择",
    "stemMd": "(1) 若 $f(x)$ 的导函数是 $\\sin x$，则 $f(x)$ 有一个原函数为：A. $1+\\sin x$；B. $1-\\sin x$；C. $1+\\cos x$；D. $1-\\cos x$。\n\n(2) 若 $\\int f(x)dx=F(x)+C$，则 $\\int e^{-x}f(e^{-x})dx=$：A. $F(e^x)+C$；B. $-F(e^{-x})+C$；C. $F(e^{-x})+C$；D. $-F(e^x)+C$。\n\n(3) 满足 $f^{\\prime}(x)=(\\sin\\frac x2+\\cos\\frac x2)^2$，且 $f(\\pi/2)=\\pi$ 的函数是：A. $x+\\cos x-\\pi/2$；B. $x+\\cos x+\\pi/2$；C. $x-\\cos x+\\pi/2$；D. $x-\\cos x-\\pi/2$。\n\n(4) 若 $I_n=\\int\\sec^n xdx$，递推式为：A. $\\dfrac{\\sec^{n-2}x}{n-1}-\\dfrac{n-2}{n-1}I_{n-2}$；B. $\\dfrac{\\sec^{n-2}x}{n-1}+\\dfrac{n-2}{n-1}I_{n-2}$；C. $\\dfrac{\\sec^{n-2}x\\tan x}{n-1}-\\dfrac{n-2}{n-1}I_{n-2}$；D. $\\dfrac{\\sec^{n-2}x\\tan x}{n-1}+\\dfrac{n-2}{n-1}I_{n-2}$。\n\n(5) 设 $\\int f(x)dx=F(x)+C$，当 $f^{\\prime}(x)$ 及 $f$ 的反函数 $f^{-1}(x)$ 均连续时，$\\int f^{-1}(x)dx=$：A. $xf(x)-F[f^{-1}(x)]+C$；B. $xf(x)+F[f^{-1}(x)]+C$；C. $xf^{-1}(x)-F[f^{-1}(x)]+C$；D. $xf^{-1}(x)+F[f^{-1}(x)]+C$。\n\n(6) $\\int e^{-|x|}dx=$：A. $-e^{-|x|}+C$；B. $-e^{-x}+C$；C. $\\begin{cases}-e^{-x},&x\\ge0,\\\\e^x,&x<0;\\end{cases}$ D. $\\begin{cases}-e^{-x}+C,&x\\ge0,\\\\e^x-2+C,&x<0.\\end{cases}$",
    "answerMd": "(1) 原书预期 B，但题设不足以对任意满足条件的 $f$ 保证 B，详见解析；(2) B；(3) C；(4) D（$n>1$）；(5) C；(6) D。",
    "analysisMd": "(1) 由 $f^{\\prime}=\\sin x$ 只能得到 $f=-\\cos x+A$，其原函数一般为 $-\\sin x+Ax+B$。选项 B 的导函数为 $-\\cos x$，只在 $A=0$ 时符合。**原书答案 B 隐含了这个额外条件**；例如 $f=1-\\cos x$ 也满足题面，却不以 $1-\\sin x$ 为原函数。本题保留原题并指出条件缺失，不把它用于无条件自动判分。\n\n(2) 令 $u=e^{-x}$，$du=-e^{-x}dx$，原式为 $-\\int f(u)du=-F(e^{-x})+C$。\n\n(3) 平方展开为 $1+\\sin x$，故 $f=x-\\cos x+C$；代入 $\\pi/2$ 得 $C=\\pi/2$。\n\n(4) 分部：$I_n=\\int\\sec^{n-2}x\\,d(\\tan x)=\\sec^{n-2}x\\tan x-(n-2)\\int\\sec^{n-2}x\\tan^2x dx$。用 $\\tan^2x=\\sec^2x-1$ 得 $I_n=\\sec^{n-2}x\\tan x-(n-2)(I_n-I_{n-2})$，移项除以 $n-1$。\n\n(5) 令 $t=f^{-1}(x)$，$x=f(t)$，则原式为 $\\int tf^{\\prime}(t)dt=tf(t)-F(t)+C$，代回。$f^{-1}$ 表示反函数，不是 $1/f$。\n\n(6) $x\\ge0$ 时原函数为 $-e^{-x}+C_+$，$x<0$ 时为 $e^x+C_-$。要在0处连续，必须 $-1+C_+=1+C_-$，即 $C_-=C_+-2$。选 D；两侧导数在0均趋于1，且导数定义也得到1。C 在0处不连续。",
    "knowledgePoints": [
      "积分概念",
      "积分递推",
      "分段函数"
    ],
    "difficulty": "进阶",
    "type": "选择",
    "sourcePages": [
      195,
      196
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-7a8a38d045a65527b5ef318b",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "复习题四",
    "sectionId": "review-4",
    "number": "3",
    "title": "计算不定积分",
    "stemMd": "计算下列不定积分：\n\n(1) $\\int \\frac{\\sqrt{2-x^2}}{x^2}\\,dx$。\n\n(2) $\\int \\frac{\\tan\\sqrt{x-1}}{\\sqrt{x-1}}\\,dx$。\n\n(3) $\\int \\frac{10^{2\\arccos x}}{\\sqrt{1-x^2}}\\,dx$。\n\n(4) $\\int \\frac1{x^3\\sqrt{x^2-9}}\\,dx$。\n\n(5) $\\int x^2\\sin^2\\frac x2\\,dx$。\n\n(6) $\\int \\frac{x\\cos x}{\\sin^2x}\\,dx$。\n\n(7) $\\int \\frac{\\cos x}{\\sin^2x-6\\sin x+5}\\,dx$。\n\n(8) $\\int \\frac1{(2-\\sin x)(3-\\sin x)}\\,dx$。\n\n(9) $\\int \\frac{\\sqrt{x+1}+2}{(x+1)^2-\\sqrt{x+1}}\\,dx$。\n\n(10) $\\int e^{\\sqrt x}\\,dx$。",
    "answerMd": "(1) $-\\frac{\\sqrt{2-x^2}}x-\\arcsin\\frac x{\\sqrt2}+C$。\n\n(2) $-2\\ln|\\cos\\sqrt{x-1}|+C$。\n\n(3) $-\\frac{10^{2\\arccos x}}{2\\ln10}+C$。\n\n(4) $\\frac{\\sqrt{x^2-9}}{18x^2}+\\frac1{54}\\arctan\\frac{\\sqrt{x^2-9}}3+C$。\n\n(5) $\\frac{x^3}6-\\frac{x^2}2\\sin x-x\\cos x+\\sin x+C$。\n\n(6) $-\\frac x{\\sin x}+\\ln|\\tan(x/2)|+C$。\n\n(7) $\\frac14\\ln\\left|\\frac{5-\\sin x}{1-\\sin x}\\right|+C$。\n\n(8) $\\frac2{\\sqrt3}\\arctan\\frac{2\\tan(x/2)-1}{\\sqrt3}-\\frac1{\\sqrt2}\\arctan\\frac{3\\tan(x/2)-1}{2\\sqrt2}+C$。\n\n(9) $2\\ln|\\sqrt{x+1}-1|-\\ln(x+2+\\sqrt{x+1})-\\frac2{\\sqrt3}\\arctan\\frac{2\\sqrt{x+1}+1}{\\sqrt3}+C$。\n\n(10) $2(\\sqrt x-1)e^{\\sqrt x}+C$。",
    "analysisMd": "各式在被积函数有定义的连通区间内成立；不同区间上的常数可以不同。\n\n**(1)** 分部取 $u=\\sqrt{2-x^2},dv=dx/x^2$，得到 $-\\sqrt{2-x^2}/x-\\int dx/\\sqrt{2-x^2}$，最后用反正弦公式。 因而原积分为 $-\\frac{\\sqrt{2-x^2}}x-\\arcsin\\frac x{\\sqrt2}+C$。\n\n**(2)** 令 $t=\\sqrt{x-1}$，则 $dx=2t dt$，原式为 $2\\int\\tan tdt=-2\\ln|\\cos t|+C$。原式要求 $x>1$ 且 $\\cos\\sqrt{x-1}\\ne0$。 因而原积分为 $-2\\ln|\\cos\\sqrt{x-1}|+C$。\n\n**(3)** 令 $t=\\arccos x$，$dt=-dx/\\sqrt{1-x^2}$，原式变为 $-\\int10^{2t}dt$，对指数线性系数2补上倒数。 因而原积分为 $-\\frac{10^{2\\arccos x}}{2\\ln10}+C$。\n\n**(4)** 对 $x>3$ 令 $x=3\\sec t$，积分为 $\\int\\cos^2t\\,dt/27=(t+\\sin t\\cos t)/54$。代入 $t=\\arctan(\\sqrt{x^2-9}/3)$ 与 $\\sin t\\cos t=3\\sqrt{x^2-9}/x^2$。对 $x<-3$ 令 $x=-3\\sec t$ 得同一式；也可直接求导确认两侧均成立。 因而原积分为 $\\frac{\\sqrt{x^2-9}}{18x^2}+\\frac1{54}\\arctan\\frac{\\sqrt{x^2-9}}3+C$。\n\n**(5)** 降幂后为 $x^2(1-\\cos x)/2$。多项式项得 $x^3/6$；另用两次分部，$\\int x^2\\cos x=(x^2-2)\\sin x+2x\\cos x$，乘 $-1/2$ 合并。 因而原积分为 $\\frac{x^3}6-\\frac{x^2}2\\sin x-x\\cos x+\\sin x+C$。\n\n**(6)** 因为 $d(1/\\sin x)=-\\cos x\\,dx/\\sin^2x$，分部得 $-x/\\sin x+\\int\\csc xdx$。余项用半角换元或标准公式得到 $\\ln|\\tan(x/2)|$。 因而原积分为 $-\\frac x{\\sin x}+\\ln|\\tan(x/2)|+C$。\n\n**(7)** 令 $t=\\sin x$，分母为 $(t-1)(t-5)$，部分分式为 $\\frac14[1/(t-5)-1/(t-1)]$，积分合并对数。 因而原积分为 $\\frac14\\ln\\left|\\frac{5-\\sin x}{1-\\sin x}\\right|+C$。\n\n**(8)** 先分解为 $1/(2-\\sin x)-1/(3-\\sin x)$。令 $t=\\tan(x/2)$，两项分别成为 $dt/(t^2-t+1)$ 与 $2dt/(3t^2-2t+3)$；配方后得到两个反正切项。在半角换元断点处需调整积分常数保持连续。 因而原积分为 $\\frac2{\\sqrt3}\\arctan\\frac{2\\tan(x/2)-1}{\\sqrt3}-\\frac1{\\sqrt2}\\arctan\\frac{3\\tan(x/2)-1}{2\\sqrt2}+C$。\n\n**(9)** 令 $t=\\sqrt{x+1}>0$，$dx=2t dt$，原式为 $2(t+2)dt/(t^3-1)$。部分分式是 $[2/(t-1)-(2t+2)/(t^2+t+1)]dt$。将 $2t+2=(2t+1)+1$，分别积分为 $2\\ln|t-1|-\\ln(t^2+t+1)-2\\arctan((2t+1)/\\sqrt3)/\\sqrt3$，代回即可。 因而原积分为 $2\\ln|\\sqrt{x+1}-1|-\\ln(x+2+\\sqrt{x+1})-\\frac2{\\sqrt3}\\arctan\\frac{2\\sqrt{x+1}+1}{\\sqrt3}+C$。\n\n**(10)** 令 $t=\\sqrt x$，$dx=2t dt$。分部积分 $2\\int te^tdt=2te^t-2e^t+C$，代回；在 $x=0$ 处可作右侧延拓。 因而原积分为 $2(\\sqrt x-1)e^{\\sqrt x}+C$。",
    "knowledgePoints": [
      "综合积分"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      196
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-afe34453539dddbc44160d8b",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "复习题四",
    "sectionId": "review-4",
    "number": "4",
    "title": "代入变量后的分部积分",
    "stemMd": "设 $f(\\ln x)=\\ln(1+x)/x$，求 $\\int f(x)dx$。",
    "answerMd": "$-e^{-x}\\ln(1+e^x)+x-\\ln(1+e^x)+C$。",
    "analysisMd": "令 $t=\\ln x$，则 $f(t)=e^{-t}\\ln(1+e^t)$，把哑变量改成 $x$。分部取 $u=\\ln(1+e^x),dv=e^{-x}dx$，得 $-e^{-x}\\ln(1+e^x)+\\int dx/(1+e^x)$。后者等于 $\\int[1-e^x/(1+e^x)]dx=x-\\ln(1+e^x)$。",
    "knowledgePoints": [
      "自变量代换",
      "分部积分"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      196
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-7aab32e0f52d78ab6b6016dc",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "复习题四",
    "sectionId": "review-4",
    "number": "5",
    "title": "由原函数关系确定函数",
    "stemMd": "设 $F^{\\prime}(x)=f(x)$，当 $x\\ge0$ 时 $f(x)F(x)=\\sin^22x$，且 $F(0)=1,F(x)>0$，求 $f(x)$（$x\\ge0$）。",
    "answerMd": "$f(x)=\\dfrac{\\sin^22x}{\\sqrt{1+x-\\frac14\\sin4x}}$。",
    "analysisMd": "由 $FF^{\\prime}=\\sin^22x$ 得 $(F^2)^{\\prime}=2\\sin^22x=1-\\cos4x$。积分得 $F^2=x-\\sin4x/4+C$，代入 $F(0)=1$ 得 $C=1$。因 $F>0$ 取正根，再用 $fF=\\sin^22x$ 求出 $f$。根号内为 $1+2\\int_0^x\\sin^22t\\,dt\\ge1$，所以分母在题设区间始终非零。",
    "knowledgePoints": [
      "凑微分",
      "初始条件"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      196
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-eb0cacd9412260d488d6f0b3",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "复习题四",
    "sectionId": "review-4",
    "number": "6",
    "title": "两类三角积分递推的证明",
    "stemMd": "证明以下递推公式（$n>1$）：\n\n(1) $I_n=\\int\\tan^{2n}x\\,dx=\\dfrac{\\tan^{2n-1}x}{2n-1}-I_{n-1}$。\n\n(2) $I_n=\\int\\dfrac{dx}{\\sin^nx}=-\\dfrac{\\cos x}{(n-1)\\sin^{n-1}x}+\\dfrac{n-2}{n-1}I_{n-2}$。",
    "answerMd": "两式成立，等式均按相差积分常数理解。",
    "analysisMd": "(1) 用 $\\tan^{2n}x=\\tan^{2n-2}x(\\sec^2x-1)$。前项令 $u=\\tan x$ 后为 $\\int u^{2n-2}du=\\tan^{2n-1}x/(2n-1)$，后项正是 $I_{n-1}$，相减得证。\n\n(2) 写成 $I_n=-\\int\\csc^{n-2}x\\,d(\\cot x)$，分部得到 $I_n=-\\csc^{n-2}x\\cot x-(n-2)\\int\\csc^{n-2}x\\cot^2x dx$。再用 $\\cot^2x=\\csc^2x-1$，右边的积分为 $I_n-I_{n-2}$。移项得 $(n-1)I_n=-\\csc^{n-2}x\\cot x+(n-2)I_{n-2}$，除以 $n-1$ 并写回正弦、余弦即可。",
    "knowledgePoints": [
      "三角积分递推"
    ],
    "difficulty": "进阶",
    "type": "证明",
    "sourcePages": [
      196,
      197
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-51b13d6f1c716154edaaef47",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "复习题四",
    "sectionId": "review-4",
    "number": "7",
    "title": "计算不定积分",
    "stemMd": "计算下列不定积分：\n\n(1) $\\int \\frac1{\\sqrt{x(4-x)}}\\,dx$。\n\n(2) $\\int \\frac{\\ln x-1}{x^2}\\,dx$。\n\n(3) $\\int \\ln(x+\\sqrt{1+x^2})\\,dx$。\n\n(4) $\\int \\frac{\\arcsin\\sqrt x}{\\sqrt x}\\,dx$。\n\n(5) $\\int \\frac{\\ln(\\sin x)}{\\sin^2x}\\,dx$。\n\n(6) $\\int \\frac1{(1+e^x)^2}\\,dx$。\n\n(7) $\\int \\frac{xe^x}{\\sqrt{1+e^x}}\\,dx$。\n\n(8) $\\int \\frac{\\arctan x}{x^2(1+x^2)}\\,dx$。\n\n(9) $\\int \\frac{x^4}{1+x^2}\\arctan x\\,dx$。\n\n(10) $\\int e^{2x}(\\tan x+1)^2\\,dx$。",
    "answerMd": "(1) $\\arcsin\\frac{x-2}2+C$。\n\n(2) $-\\frac{\\ln x}x+C$。\n\n(3) $x\\ln(x+\\sqrt{1+x^2})-\\sqrt{1+x^2}+C$。\n\n(4) $2\\sqrt x\\arcsin\\sqrt x+2\\sqrt{1-x}+C$。\n\n(5) $-x-\\cot x[1+\\ln(\\sin x)]+C$。\n\n(6) $x-\\ln(1+e^x)+\\frac1{1+e^x}+C$。\n\n(7) $2x\\sqrt{1+e^x}-4\\sqrt{1+e^x}-2\\ln\\frac{\\sqrt{1+e^x}-1}{\\sqrt{1+e^x}+1}+C$。\n\n(8) $-\\frac{\\arctan x}x+\\ln|x|-\\frac12\\ln(1+x^2)-\\frac12(\\arctan x)^2+C$。\n\n(9) $-\\frac{x^2}6+\\left(\\frac{x^3}3-x\\right)\\arctan x+\\frac12(\\arctan x)^2+\\frac23\\ln(1+x^2)+C$。\n\n(10) $e^{2x}\\tan x+C$。",
    "analysisMd": "各式在被积函数有定义的连通区间内成立；不同区间上的常数可以不同。\n\n**(1)** 配方 $x(4-x)=4-(x-2)^2$，令 $t=(x-2)/2$，原式为 $\\int dt/\\sqrt{1-t^2}$，实数定义域是 $0<x<4$。 因而原积分为 $\\arcsin\\frac{x-2}2+C$。\n\n**(2)** 分部积分 $\\int\\ln x\\,dx/x^2=-\\ln x/x+\\int dx/x^2$，恰与原式另一项 $-\\int dx/x^2$ 抵消。也可用商求导直接识别。 因而原积分为 $-\\frac{\\ln x}x+C$。\n\n**(3)** 取 $u=\\ln(x+\\sqrt{1+x^2}),dv=dx$，则 $du=dx/\\sqrt{1+x^2}$。余项 $\\int xdx/\\sqrt{1+x^2}=\\sqrt{1+x^2}$。 因而原积分为 $x\\ln(x+\\sqrt{1+x^2})-\\sqrt{1+x^2}+C$。\n\n**(4)** 令 $t=\\sqrt x$，原式为 $2\\int\\arcsin tdt$。分部得 $2t\\arcsin t-2\\int tdt/\\sqrt{1-t^2}=2t\\arcsin t+2\\sqrt{1-t^2}$。 因而原积分为 $2\\sqrt x\\arcsin\\sqrt x+2\\sqrt{1-x}+C$。\n\n**(5)** 原式要求 $\\sin x>0$。取 $u=\\ln(\\sin x),dv=\\csc^2x dx$，得 $-\\cot x\\ln(\\sin x)+\\int\\cot^2x dx$。后者为 $-\\cot x-x$。 因而原积分为 $-x-\\cot x[1+\\ln(\\sin x)]+C$。\n\n**(6)** 令 $t=e^x>0$，原式为 $\\int dt/[t(1+t)^2]$。部分分式为 $1/t-1/(1+t)-1/(1+t)^2$，积分为 $\\ln t-\\ln(1+t)+1/(1+t)$。 因而原积分为 $x-\\ln(1+e^x)+\\frac1{1+e^x}+C$。\n\n**(7)** 先识别 $e^x dx/\\sqrt{1+e^x}=2d\\sqrt{1+e^x}$，分部为 $2x\\sqrt{1+e^x}-2\\int\\sqrt{1+e^x}dx$。余项令 $t=\\sqrt{1+e^x}>1$，$dx=2t dt/(t^2-1)$，故为 $\\int2t^2dt/(t^2-1)=2t+\\ln[(t-1)/(t+1)]$，代回。 因而原积分为 $2x\\sqrt{1+e^x}-4\\sqrt{1+e^x}-2\\ln\\frac{\\sqrt{1+e^x}-1}{\\sqrt{1+e^x}+1}+C$。\n\n**(8)** 先用 $1/[x^2(1+x^2)]=1/x^2-1/(1+x^2)$。前项分部为 $-\\arctan x/x+\\int dx/[x(1+x^2)]$，余项部分分式给出 $\\ln|x|-\\ln(1+x^2)/2$；后项令 $u=\\arctan x$，为 $-u^2/2$。 因而原积分为 $-\\frac{\\arctan x}x+\\ln|x|-\\frac12\\ln(1+x^2)-\\frac12(\\arctan x)^2+C$。\n\n**(9)** 长除法 $x^4/(1+x^2)=x^2-1+1/(1+x^2)$。最后一项积分为 $(\\arctan x)^2/2$。前两项合并分部得到 $(x^3/3-x)\\arctan x-\\int(x^3/3-x)/(1+x^2)dx$。余下分式等于 $x/3-4x/[3(1+x^2)]$，积分为 $x^2/6-2\\ln(1+x^2)/3$，带回负号。 因而原积分为 $-\\frac{x^2}6+\\left(\\frac{x^3}3-x\\right)\\arctan x+\\frac12(\\arctan x)^2+\\frac23\\ln(1+x^2)+C$。\n\n**(10)** 展开 $(\\tan x+1)^2=\\sec^2x+2\\tan x$，被积函数正是乘积导数 $(e^{2x}\\tan x)^{\\prime}$。 因而原积分为 $e^{2x}\\tan x+C$。",
    "knowledgePoints": [
      "综合积分",
      "分部积分",
      "有理化"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      197
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-8c1910cb540fa041fd904bb8",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "复习题四",
    "sectionId": "review-4",
    "number": "8",
    "title": "绝对值函数的指定原函数",
    "stemMd": "已知 $f(x)=|x-1|$，求满足 $F(1)=1$ 的原函数 $F(x)$。",
    "answerMd": "$F(x)=1+\\frac12(x-1)|x-1|=\\begin{cases}\\frac12x^2-x+\\frac32,&x\\ge1,\\\\x-\\frac12x^2+\\frac12,&x<1.\\end{cases}$",
    "analysisMd": "$x\\ge1$ 时积分 $x-1$ 得 $x^2/2-x+C_1$，在1处取值1使 $C_1=3/2$。$x<1$ 时积分 $1-x$ 得 $x-x^2/2+C_2$，连续衔接使 $C_2=1/2$。两侧在1处的导数均趋于0，导数定义也给出0，因此是整个实数轴上的原函数。",
    "knowledgePoints": [
      "分段积分",
      "连续衔接"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      197
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-e954fcb9fc515009b3930865",
    "chapter": "04",
    "chapterTitle": "不定积分",
    "section": "复习题四",
    "sectionId": "review-4",
    "number": "9",
    "title": "分段导函数恢复原函数",
    "stemMd": "已知 $f^{\\prime}(x)=\\begin{cases}x^2,&x\\le0,\\\\\\sin x,&x>0,\\end{cases}$，求 $f(x)$。",
    "answerMd": "$f(x)=\\begin{cases}x^3/3+C,&x\\le0,\\\\1-\\cos x+C,&x>0.\\end{cases}$",
    "analysisMd": "在负半轴积分得到 $x^3/3+C_1$，正半轴积分得到 $-\\cos x+C_2$。因 $f$ 在0可导，必须连续，于是 $C_1=-1+C_2$。取 $C=C_1$ 得答案。左差商为 $h^2/3\\to0$，右差商为 $(1-\\cos h)/h\\to0$，因此拼接后确实在0可导且导数为0。",
    "knowledgePoints": [
      "分段积分",
      "可导性"
    ],
    "difficulty": "进阶",
    "type": "计算",
    "sourcePages": [
      197
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-4f5f24bc2723c60a6f90ca42",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-1",
    "sectionId": "5-1",
    "number": "1",
    "title": "定义计算",
    "stemMd": "用定积分定义计算 $\\int_0^1x^2\\,dx$。",
    "answerMd": "$\\frac13$。",
    "analysisMd": "等分区间，取右端点作和：$\\sum_{k=1}^n(\\frac{k}{n})^2\\frac1n=\\frac{n(n+1)(2n+1)}{6n^3}\\to\\frac13$。",
    "knowledgePoints": [
      "定积分定义",
      "黎曼和"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      209,
      210
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-664030bd17aa3b478325957b",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-1",
    "sectionId": "5-1",
    "number": "2",
    "title": "极限表示定积分",
    "stemMd": "把下列极限表示成定积分：(1)$\\lim_{n\\to\\infty}(\\frac1{n+1}+\\frac1{n+2}+\\cdots+\\frac1{n+n})$；(2)$\\lim_{n\\to\\infty}(\\frac1{\\sqrt{4n^2-1}}+\\frac1{\\sqrt{4n^2-2^2}}+\\cdots+\\frac1{\\sqrt{4n^2-n^2}})$；(3)$\\lim_{n\\to\\infty}\\frac{1^p+2^p+\\cdots+n^p}{n^{p+1}}$；(4)$\\lim_{n\\to\\infty}\\frac1n(\\sin\\frac\\pi n+\\sin\\frac{2\\pi}n+\\cdots+\\sin\\frac{n\\pi}n)$。",
    "answerMd": "(1)$\\ln2$；(2)$\\pi/6$；(3)当 $p>-1$ 时为 $1/(p+1)$，当 $p\\le-1$ 时发散至正无穷；(4)$2/\\pi$。对应积分分别为 $\\int_0^1(1+x)^{-1}dx$、$\\int_0^1(4-x^2)^{-1/2}dx$、$\\int_0^1x^pdx$、$\\int_0^1\\sin(\\pi x)dx$；第三项在 $-1<p<0$ 时按反常积分理解。",
    "analysisMd": "用 $[0,1]$ 上等分区间 $\\Delta x=1/n$，取右端点 $x_k=k/n$，辨认黎曼和。\n\n(1) $1/(n+k)=(1/n)/(1+k/n)$，故对应 $f(x)=1/(1+x)$，积分值为 $\\ln2$。\n\n(2) $1/\\sqrt{4n^2-k^2}=(1/n)/\\sqrt{4-(k/n)^2}$，对应 $f(x)=1/\\sqrt{4-x^2}$，积分值为 $[\\arcsin(x/2)]_0^1=\\pi/6$。\n\n(3) 原式为 $(1/n)\\sum_{k=1}^n(k/n)^p$。对通常的 $p\\ge0$，这直接是连续函数 $x^p$ 的黎曼和，积分为 $1/(p+1)$。原题未明写参数范围：若 $-1<p<0$，结论可用积分比较延伸为反常积分 $\\int_0^1x^pdx$；若 $p\\le-1$，该和的极限为正无穷，不是有限定积分。$p=0$ 时将 $x^0$ 取为常数1。\n\n(4) 对应 $f(x)=\\sin(\\pi x)$，所以极限为 $\\int_0^1\\sin(\\pi x)dx=\\pi^{-1}\\int_0^\\pi\\sin udu=2/\\pi$。",
    "knowledgePoints": [
      "黎曼和",
      "定积分表示"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      209,
      210
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-5a212eb3bab23a478a7e79da",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-1",
    "sectionId": "5-1",
    "number": "3",
    "title": "几何意义",
    "stemMd": "应用几何意义求：(1)$\\int_{-a}^{a}\\sqrt{a^2-x^2}\\,dx$；(2)$\\int_{-\\pi/4}^{\\pi/4}\\tan x\\,dx$。",
    "answerMd": "(1)按半圆半径 $a>0$ 理解时为 $\\pi a^2/2$；若 $a=0$ 则为0，若 $a<0$ 则为 $-\\pi a^2/2$。(2)$0$。",
    "analysisMd": "(1)被积函数是半径$a$的上半圆，面积为$\\frac12\\pi a^2$；(2)$\\tan x$为奇函数，积分区间关于0对称，故积分为0。 补充参数约定：第(1)按半圆半径 $a>0$ 理解；$a=0$ 时积分为0。若允许 $a<0$，上下限反向，值应为 $-\\pi a^2/2$。",
    "knowledgePoints": [
      "几何意义",
      "奇偶性"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      209,
      210
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-f7fa9fbb6ea9cc6bf1246e44",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-1",
    "sectionId": "5-1",
    "number": "4",
    "title": "积分比较",
    "stemMd": "不计算积分值，比较下列各组定积分大小：(1)$\\int_3^4\\ln x\\,dx$与$\\int_3^4(\\ln x)^2dx$；(2)$\\int_0^1x^2\\sin x\\,dx$与$\\int_0^1x\\sin^2x\\,dx$；(3)$\\int_0^1e^{-x}dx$与$\\int_0^1(1+x)dx$；(4)$\\int_1^e(x-1)dx$与$\\int_1^e\\ln x\\,dx$；(5)$\\int_0^1\\frac{x}{1+x}dx$与$\\int_0^1\\ln(1+x)dx$；(6)$\\int_{-2}^{-1}(1/3)^x dx$与$\\int_0^1 3^x dx$。",
    "answerMd": "(1)$<$；(2)$>$；(3)$<$；(4)$>$；(5)$<$；(6)$>$。",
    "analysisMd": "(1) 在 $[3,4]$ 上 $\\ln x>1$，所以 $(\\ln x)^2>\\ln x$，第一积分较小。\n\n(2) 在 $(0,1)$，$x>\\sin x>0$，两被积函数的差为 $x\\sin x(x-\\sin x)>0$，第一积分较大。\n\n(3) 对 $x>0$，$e^{-x}<1<1+x$，区间内严格不等，第一积分较小。\n\n(4) 令 $h=x-1-\\ln x$，则 $h(1)=0,h'=1-1/x>0$（$x>1$），故第一积分较大。\n\n(5) 令 $h=\\ln(1+x)-x/(1+x)$，则 $h(0)=0,h'=x/(1+x)^2>0$，第一积分较小。\n\n(6) 第一积分令 $u=-x$ 得 $\\int_1^23^u du$，再令 $v=u-1$ 得 $3\\int_0^13^v dv$。第二积分为正，因此第一积分恰是第二积分的3倍，严格较大。",
    "knowledgePoints": [
      "积分保序性",
      "函数不等式"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      209,
      210
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-be22693e608b9988984ad938",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-1",
    "sectionId": "5-1",
    "number": "5",
    "title": "估值定理",
    "stemMd": "应用估值定理估计：(1)$I=\\int_{\\sqrt3/3}^{\\sqrt3}x\\arctan x\\,dx$；(2)$I=\\int_0^{2\\pi}\\frac{dx}{10+3\\cos x}$；(3)$I=\\int_1^4(x^2-3x+2)dx$；(4)$I=\\int_0^{\\pi/2}e^{\\sin x}dx$；(5)$I=\\int_{\\pi/4}^{\\pi/2}\\frac{\\sin x}{x}dx$；(6)$I=\\int_0^2\\frac{5-x}{9-x^2}dx$。",
    "answerMd": "(1)$\\frac\\pi9\\le I\\le\\frac{2\\pi}3$；(2)$\\frac{2\\pi}{13}\\le I\\le\\frac{2\\pi}7$；(3)$-\\frac34\\le I\\le18$；(4)$\\frac\\pi2\\le I\\le\\frac{\\pi e}2$；(5)$\\frac12\\le I\\le\\frac{\\sqrt2}2$；(6)$1\\le I\\le\\frac65$。",
    "analysisMd": "使用 $m(b-a)\\le I\\le M(b-a)$，其中 $m,M$ 是被积函数在闭区间上的下、上界。\n\n(1) $f=x\\arctan x$ 在正半轴递增，端点值为 $m=\\pi\\sqrt3/18$、$M=\\pi\\sqrt3/3$。区间长 $2\\sqrt3/3$，相乘得 $\\pi/9\\le I\\le2\\pi/3$。\n\n(2) $-1\\le\\cos x\\le1$，分母介于7与13，故 $1/13\\le f\\le1/7$；乘区间长 $2\\pi$。\n\n(3) $f=(x-3/2)^2-1/4$，最小值 $-1/4$、在4取最大6，区间长3，得 $-3/4\\le I\\le18$。\n\n(4) $0\\le\\sin x\\le1$，故 $1\\le e^{\\sin x}\\le e$，乘区间长 $\\pi/2$。\n\n(5) $f'= (x\\cos x-\\sin x)/x^2<0$，因为 $\\sin x-x\\cos x$ 从0出发，导数为 $x\\sin x>0$。端点值为 $2/\\pi$ 和 $2\\sqrt2/\\pi$，乘区间长 $\\pi/4$ 得 $1/2\\le I\\le\\sqrt2/2$。\n\n(6) $f'=[-x^2+10x-9]/(9-x^2)^2$，在 $[0,1]$ 非正、$[1,2]$ 非负。比较 $f(0)=5/9,f(1)=1/2,f(2)=3/5$，有 $1/2\\le f\\le3/5$。乘区间长2，得 $1\\le I\\le6/5$。",
    "knowledgePoints": [
      "积分估值定理"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      209,
      210
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-e0ca97ff8e11651d45a8abfb",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-1",
    "sectionId": "5-1",
    "number": "6",
    "title": "不等式证明",
    "stemMd": "证明：(1)$\\frac\\pi2\\le\\int_0^{\\pi/2}\\frac{dx}{\\sqrt{1-\\frac12\\sin^2x}}\\le\\frac{\\sqrt2}2\\pi$；(2)$\\frac{48}5\\le\\int_0^3\\frac{16-x^2}{5-x}dx\\le12$；(3)$\\frac3{e^4}\\le\\int_{-1}^2e^{-x^2}dx\\le3$。",
    "answerMd": "三组不等式均成立。",
    "analysisMd": "(1) $0\\le\\sin^2x\\le1$，所以 $1/2\\le1-\\sin^2x/2\\le1$。开平方再取倒数得 $1\\le(1-\\sin^2x/2)^{-1/2}\\le\\sqrt2$，积分后乘区间长 $\\pi/2$。\n\n(2) 令 $h=(16-x^2)/(5-x)$，其导数为 $(x-2)(x-8)/(5-x)^2$，在 $[0,2]$ 非负、$[2,3]$ 非正。端点及驻点值 $h(0)=16/5,h(2)=4,h(3)=7/2$，故全区间 $16/5\\le h\\le4$。积分区间长3，得到 $48/5\\le I\\le12$。\n\n(3) 在 $[-1,2]$ 上 $0\\le x^2\\le4$，因此 $e^{-4}\\le e^{-x^2}\\le1$，积分区间长3，得到 $3e^{-4}\\le I\\le3$。",
    "knowledgePoints": [
      "积分估值",
      "不等式"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      209,
      210
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-248f164212a303a776d5b328",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-1",
    "sectionId": "5-1",
    "number": "7",
    "title": "积分中值定理",
    "stemMd": "设 $f$ 在 $[0,1]$ 上连续、$(0,1)$ 内可导，且 $3\\int_{2/3}^1 f(x)dx=f(0)$。证明存在 $\\xi\\in(0,1)$，使 $f^{\\prime}(\\xi)=0$。",
    "answerMd": "存在所述内点。",
    "analysisMd": "由积分中值定理，存在 $\\eta\\in[2/3,1]$，使 $\\int_{2/3}^1f(x)dx=(1/3)f(\\eta)$。结合题设得 $f(\\eta)=f(0)$，并且 $\\eta>0$。在 $[0,\\eta]$ 上，$f$ 连续、内部可导、端点值相等，故罗尔定理给出 $\\xi\\in(0,\\eta)\\subset(0,1)$，使 $f'(\\xi)=0$。无需构造一个端点值未必相等的积分辅助函数。",
    "knowledgePoints": [
      "积分中值定理",
      "罗尔定理"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      210
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-447285f44bf00567d6cd2fae",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-1",
    "sectionId": "5-1",
    "number": "8",
    "title": "积分与导数",
    "stemMd": "设 $f$ 在 $[0,1]$ 上可微，且 $f(1)-2\\int_0^{1/2}xf(x)dx=0$。证明存在 $\\xi\\in(0,1)$，使 $\\xi f^{\\prime}(\\xi)+f(\\xi)=0$。",
    "answerMd": "存在所述内点。",
    "analysisMd": "令 $F(x)=xf(x)$。题设给 $F(1)=2\\int_0^{1/2}F(x)dx$。积分中值定理给某 $\\eta\\in[0,1/2]$ 满足 $2\\int_0^{1/2}F(x)dx=F(\\eta)$，所以 $F(1)=F(\\eta)$。$F$ 在 $[\\eta,1]$ 连续、内部可导且两端相等，由罗尔定理存在 $\\xi\\in(\\eta,1)\\subset(0,1)$ 使 $F'(\\xi)=0$。而 $F'=f+xf'$，正是待证等式。",
    "knowledgePoints": [
      "积分中值定理",
      "罗尔定理"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      210
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-f59b058260eb8e2c6813fe95",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-1",
    "sectionId": "5-1",
    "number": "9",
    "title": "积分中值定理",
    "stemMd": "设 $f,g$ 都在 $[a,b]$ 上连续，且 $g$ 在该区间不变号。证明至少存在 $\\xi\\in[a,b]$，使 $\\int_a^bf(x)g(x)dx=f(\\xi)\\int_a^bg(x)dx$。",
    "answerMd": "结论成立，即带权积分中值定理。",
    "analysisMd": "先设 $g\\ge0$。由连续性，$f$ 在闭区间取得最小值 $m$ 和最大值 $M$，故 $mg\\le fg\\le Mg$。记 $G=\\int_a^b g$，积分得 $mG\\le\\int_a^bfg\\le MG$。若 $G>0$，除以 $G$ 得比值在 $[m,M]$，由连续函数介值定理，存在 $\\xi\\in[a,b]$ 使 $f(\\xi)=\\int fg/G$，即得等式。若 $G=0$，非负连续函数 $g$ 必恒为0，两侧均为0，可取任意点。若 $g\\le0$，将 $g$ 换成 $-g$ 使用刚证明的结果，再乘 $-1$。证明所需的区间约定为 $a<b$；退化区间亦显然成立。",
    "knowledgePoints": [
      "积分中值定理"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      210
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-f8c23889116186ac55cfe70b",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-2",
    "sectionId": "5-2",
    "number": "1",
    "title": "习题5-2第1题",
    "stemMd": "计算：(1)$\\int_0^{\\pi/4}\\frac{1+\\sin^2x}{\\cos^2x}dx$；(2)$\\int_0^1\\frac{x}{(x^2+1)^2}dx$；(3)$\\int_1^e\\frac{1+\\sqrt{x}}x dx$；(4)$\\int_{-\\pi/2}^{\\pi/2}\\sqrt{1-\\cos2x}dx$；(5)$\\int_{-1}^0\\frac{dx}{x^2+4x+5}$；(6)$\\int_0^2\\sqrt{x^3-2x^2+x}dx$；(7)$\\int_0^{2\\pi}|\\sin x-\\cos x|dx$；(8)$\\int_{-2}^4e^{|x|}dx$；(9)$f(x)=\\begin{cases}1-|x|,&|x|\\le1\\\\x^2,&|x|>1\\end{cases}$，求$\\int_{-1}^2f(x)dx$。",
    "answerMd": "(1)$2-\\frac\\pi4$；(2)$\\frac14$；(3)$2\\sqrt e-1$；(4)$2\\sqrt2$；(5)$\\arctan2-\\frac\\pi4$；(6)$\\frac{4(2+\\sqrt2)}{15}$；(7)$4\\sqrt2$；(8)$e^4+e^2-2$；(9)$\\frac{10}3$。",
    "analysisMd": "(1) $\\frac{1+\\sin^2x}{\\cos^2x}=\\sec^2x+\\tan^2x$，故原积分$=[\\tan x+\\tan x-x]_0^{\\pi/4}=2-\\frac\\pi4$。(2)令$u=x^2+1$，$du=2x\\,dx$，得$\\frac12\\int_1^2u^{-2}du=\\frac14$。(3)拆项为$\\int_1^e x^{-1}dx+\\int_1^ex^{-1/2}dx=1+2(\\sqrt e-1)=2\\sqrt e-1$。(4)$1-\\cos2x=2\\sin^2x$，根式为$\\sqrt2|\\sin x|$，利用偶性得$2\\sqrt2\\int_0^{\\pi/2}\\sin xdx=2\\sqrt2$。(5)配方$(x+2)^2+1$，原式为$[\\arctan(x+2)]_{-1}^0=\\arctan2-\\pi/4$。(6)$x^3-2x^2+x=x(x-1)^2$，在$[0,1]$取$\\sqrt x(1-x)$、在$[1,2]$取$\\sqrt x(x-1)$，两项幂积分相加得$4(2+\\sqrt2)/15$。(7)零点为$\\pi/4,5\\pi/4$，按符号分段并利用周期性，积分为$4\\sqrt2$。(8)按0分段：$\\int_{-2}^0e^{-x}dx+\\int_0^4e^xdx=e^2-1+e^4-1$。(9)在$[-1,1]$积分$1-|x|$得1，在$[1,2]$积分$x^2$得$7/3$，总和$10/3$。",
    "knowledgePoints": [
      "基本积分",
      "换元",
      "分段"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      215,
      216
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-f8dcce480ca96bf6634bd405",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-2",
    "sectionId": "5-2",
    "number": "2",
    "title": "习题5-2第2题",
    "stemMd": "求导：(1)$f(x)=\\int_0^{2x}\\cos tdt$；(2)$f(x)=\\int_{e^{2x}}^3\\frac{\\sin t}{t}dt$；(3)$f(x)=x^2\\int_0^{2x}\\cos(t^2)dt$；(4)$f(x)=\\int_{x^2}^{\\sin x}e^{2t}dt$。",
    "answerMd": "(1)$2\\cos2x$；(2)$-2\\sin(e^{2x})$；(3)$2x\\int_0^{2x}\\cos(t^2)dt+2x^2\\cos(4x^2)$；(4)$e^{2\\sin x}\\cos x-2xe^{2x^2}$。",
    "analysisMd": "(1)基本定理与链式法则：$f'(x)=\\cos(2x)\\cdot2$。(2)下限求导带负号：$f'(x)=-\\frac{\\sin(e^{2x})}{e^{2x}}\\cdot2e^{2x}=-2\\sin(e^{2x})$。(3)设$A(x)=\\int_0^{2x}\\cos(t^2)dt$，则$(x^2A)'=2xA+x^2\\cos(4x^2)\\cdot2$。(4)上下限公式给$e^{2\\sin x}\\cos x-e^{2x^2}\\cdot2x$。",
    "knowledgePoints": [
      "基本定理",
      "链式法则"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      215,
      216
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-4bf6c9f70c2a371ba0bbb07a",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-2",
    "sectionId": "5-2",
    "number": "3",
    "title": "习题5-2第3题",
    "stemMd": "求极限：(1)$\\lim_{x\\to0}\\frac{\\int_0^x\\sin(t^2)dt}{x^3}$；(2)$\\lim_{x\\to0}\\frac{\\int_0^{x^2}\\sqrt{1+t^2}dt}{x^2}$；(3)$\\lim_{x\\to0}\\frac{\\int_{\\cos x}^1\\sqrt{1+t^2}dt}{x^2}$；(4)$\\lim_{x\\to0}\\frac{\\int_{\\sin x}^{x^2}e^{-t^2}dt}{x}$。",
    "answerMd": "(1)$\\frac13$；(2)$1$；(3)$\\frac{\\sqrt2}2$；(4)$-1$。",
    "analysisMd": "(1)洛必达：分子导数$\\sin(x^2)$，再除以$3x^2$，即$\\lim\\sin(x^2)/(3x^2)=1/3$。(2)分子导数$2x\\sqrt{1+x^4}$，除以$2x$得1。(3)分子导数为$\\sqrt{1+\\cos^2x}\\sin x$，除以$2x$得$\\sqrt2/2$。(4)分子导数为$e^{-x^4}\\cdot2x-e^{-\\sin^2x}\\cos x$，在0附近除以分母导数1，极限为$-1$。",
    "knowledgePoints": [
      "变上限积分",
      "洛必达"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      215,
      216
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-dab0f84acdd4b31f8ca14a92",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-2",
    "sectionId": "5-2",
    "number": "4",
    "title": "习题5-2第4题",
    "stemMd": "设 $\\int_0^ye^t dt+\\int_0^x\\cos tdt=0$，$x\\in[0,\\pi]$，求 $dy/dx$ 及 $dx/dy$。",
    "answerMd": "$dy/dx=-\\cos x/e^y$；在 $\\cos x\\ne0$ 的对应分支上 $dx/dy=-e^y/\\cos x$。原关系在 $x=\\pi/2$ 没有有限实数 $y$。",
    "analysisMd": "基本定理和隐式求导给 $e^yy'+\\cos x=0$，所以得到第一式。$y'\\ne0$ 时局部反函数导数取倒数，得到第二式。直接积分也得 $e^y=1-\\sin x$，所以 $y=\\ln(1-\\sin x)$；在题给区间内必须排除 $x=\\pi/2$，且左右两个分支分别讨论反函数，不能把整个区间当作一一对应。",
    "knowledgePoints": [
      "隐函数求导"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      216
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-776fad959f3071ae1a177f46",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-2",
    "sectionId": "5-2",
    "number": "5",
    "title": "习题5-2第5题",
    "stemMd": "设$x=\\int_1^t u\\ln udu$，$y=\\int_t^1u^2\\ln udu$，求$dy/dx,d^2y/dx^2$。",
    "answerMd": "$dy/dx=-t$，$d^2y/dx^2=-\\frac1{t\\ln t}$。",
    "analysisMd": "由基本定理$dx/dt=t\\ln t$、$dy/dt=-t^2\\ln t$，故$dy/dx=-t$。再用$\\frac{d}{dx}=\\frac1{t\\ln t}\\frac d{dt}$，得$d^2y/dx^2=\\frac1{t\\ln t}(-1)=-1/(t\\ln t)$。 适用条件：$t>0,t\\ne1$，因为 $dx/dt=t\\ln t$ 需要非零；$t=1$ 的参数退化点不能直接代入二阶导数公式。",
    "knowledgePoints": [
      "参数方程"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      215,
      216
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-d77a9e279a77613ebcb2262f",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-2",
    "sectionId": "5-2",
    "number": "6",
    "title": "习题5-2第6题",
    "stemMd": "$F(x)=\\int_5^x\\left[\\int_8^{y^2}(\\sin t)/t\\,dt\\right]dy$，求 $F^{\\prime\\prime}(x)$。",
    "answerMd": "$F^{\\prime\\prime}(x)=2\\sin(x^2)/x$（$x\\ne0$），在0处连续延拓为0。",
    "analysisMd": "对外层变上限积分求导，$F'(x)=\\int_8^{x^2}(\\sin t)/t\\,dt$；再用基本定理和链式法则，$F''(x)=[\\sin(x^2)/x^2]\\cdot2x=2\\sin(x^2)/x$。在 $t=0$ 处被积函数的可去间断按极限1补值，不改变积分；于是 $x=0$ 时链式式子为 $1\\cdot0=0$，与所得公式极限相同。外层常数下限是5、内层是8，虽然不影响最后二阶导数，题干仍须保留原值。",
    "knowledgePoints": [
      "变上限积分"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      216
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-f97f5cfba3698748cf0d3a2d",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-2",
    "sectionId": "5-2",
    "number": "7",
    "title": "习题5-2第7题",
    "stemMd": "$f(x)=\\begin{cases}x+1,&x<0\\\\x,&x\\ge0\\end{cases}$，求$\\Phi(x)=\\int_{-1}^xf(t)dt$。 求其在 $[-1,1]$ 上的表达式。",
    "answerMd": "$\\Phi(x)=\\begin{cases}\\frac{x^2}{2}+x+\\frac12,&-1\\le x\\le0\\\\\\frac{x^2}{2}+\\frac12,&0<x\\le1\\end{cases}$。",
    "analysisMd": "当$-1\\le x\\le0$，$\\Phi(x)=\\int_{-1}^x(t+1)dt=x^2/2+x+1/2$；当$0<x\\le1$，先算$\\int_{-1}^0(t+1)dt=1/2$，再加$\\int_0^xtdt=x^2/2$，得$x^2/2+1/2$。两段在0均为$1/2$。",
    "knowledgePoints": [
      "分段函数"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      215,
      216
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-30faf36e3b89077cdb642a72",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-2",
    "sectionId": "5-2",
    "number": "8",
    "title": "习题5-2第8题",
    "stemMd": "曲线$y=f(x)$与$y=\\int_0^{\\arctan x}e^{-t^2}dt$在$(0,0)$相切，写切线并求$\\lim_{n\\to\\infty}nf(2/n)$。",
    "answerMd": "切线$y=x$，极限为$2$。",
    "analysisMd": "设$H(x)=\\int_0^{\\arctan x}e^{-t^2}dt$，则$H'(0)=e^0/(1+0^2)=1$且$H(0)=0$。相切曲线具有同一切线$y=x$；因此$f(2/n)=2/n+o(1/n)$，故$nf(2/n)\\to2$。",
    "knowledgePoints": [
      "切线",
      "极限"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      215,
      216
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-885eb3840e531cea651b2077",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-3",
    "sectionId": "5-3",
    "number": "1",
    "title": "习题5-3第1题",
    "stemMd": "用换元法求：(1)$\\int_0^{\\ln2}\\sqrt{e^x-1}dx$；(2)$\\int_0^1x\\sqrt{\\frac{1-x}{1+x}}dx$；(3)$\\int_0^{\\pi/2}\\cos^5x\\sin2x dx$；(4)$\\int_0^{\\pi/4}\\frac{dx}{1+\\sin^2x}$；(5)$\\int_0^{\\pi/2}\\frac{\\sin x}{5-3\\cos x}dx$；(6)$\\int_{-\\pi/4}^{\\pi/4}\\cos^7(2x)dx$；(7)$\\int_{1/2}^{3/5}\\frac{dx}{x\\sqrt{1-x^2}}$；(8)$\\int_0^\\pi\\sqrt{\\sin x-\\sin^3x}dx$；(9)$\\int_1^2\\frac{\\sqrt{x^2-1}}x dx$；(10)$\\int_0^1\\frac{\\arcsin\\sqrt x}{\\sqrt{x(1-x)}}dx$。",
    "answerMd": "(1)$2-\\frac\\pi2$；(2)$1-\\frac\\pi4$；(3)$\\frac27$；(4)$\\frac1{\\sqrt2}\\arctan\\sqrt2$；(5)$\\frac13(\\ln5-\\ln2)$；(6)$\\frac{16}{35}$；(7)$\\ln(2+\\sqrt3)-\\ln3$；(8)$\\frac43$；(9)$\\sqrt3-\\frac\\pi3$；(10)$\\frac{\\pi^2}4$。",
    "analysisMd": "(1)令 $u=\\sqrt{e^x-1}$，则 $dx=2u(1+u^2)^{-1}du$，$u:0\\to1$，得到 $2\\int_0^1u^2/(1+u^2)du=2-\\pi/2$。\n\n(2)将被积函数写成 $(x-x^2)/\\sqrt{1-x^2}$，令 $x=\\sin t$，$t:0\\to\\pi/2$，得 $\\int_0^{\\pi/2}(\\sin t-\\sin^2t)dt=1-\\pi/4$。\n\n(3)令 $u=\\cos x$，$\\sin2x\\,dx=-2u\\,du$，得 $2\\int_0^1u^6du=2/7$。\n\n(4)令 $t=\\tan x$，$dx=dt/(1+t^2)$，分母为 $(1+2t^2)/(1+t^2)$，消去因子后得 $\\int_0^1dt/(1+2t^2)=\\arctan\\sqrt2/\\sqrt2$。\n\n(5)令 $u=5-3\\cos x$，$du=3\\sin xdx$，得 $\\frac13\\int_2^5du/u=\\frac13\\ln(5/2)$。\n\n(6)令 $u=2x$ 并利用偶性，得 $\\int_0^{\\pi/2}\\cos^7u\\,du$。再令 $v=\\sin u$，结果为 $\\int_0^1(1-v^2)^3dv=1-1+3/5-1/7=16/35$。\n\n(7)令 $u=\\sqrt{1-x^2}$，则被积式为 $-du/(1-u^2)$；$u$ 从 $\\sqrt3/2$ 到 $4/5$。也可直接使用原函数 $\\ln[x/(1+\\sqrt{1-x^2})]$，端点比值分别为 $1/(2+\\sqrt3)$ 与 $1/3$，故结果为 $\\ln(2+\\sqrt3)-\\ln3$。\n\n(8)根式为 $\\sqrt{\\sin x}\\,|\\cos x|$，在 $\\pi/2$ 分段，两半各为 $\\int_0^1\\sqrt udu=2/3$。\n\n(9)令 $x=\\sec t$，$t:0\\to\\pi/3$，得 $\\int_0^{\\pi/3}\\tan^2t\\,dt=[\\tan t-t]_0^{\\pi/3}=\\sqrt3-\\pi/3$。\n\n(10)令 $x=\\sin^2t$，$t:0\\to\\pi/2$，约去 $\\sin t\\cos t$ 后得 $2\\int_0^{\\pi/2}t\\,dt=\\pi^2/4$。端点根式按单侧极限处理，积分收敛。",
    "knowledgePoints": [
      "换元积分"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      223,
      224
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-4ce5b747f482cd02ccbeb234",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-3",
    "sectionId": "5-3",
    "number": "2",
    "title": "习题5-3第2题",
    "stemMd": "用分部积分法求：(1)$\\int_0^1x^2e^{2x}dx$；(2)$\\int_0^{\\pi/2}x(1-\\sin x)dx$；(3)$\\int_0^{2\\pi}x^2\\cos xdx$；(4)$\\int_0^{\\pi/2}x\\sin^2(x/2)dx$；(5)$\\int_0^{\\sqrt3}x\\arctan xdx$；(6)$\\int_0^{1/2}(\\arcsin x)^2dx$；(7)$\\int_0^{1/2}x\\ln\\frac{1+x}{1-x}dx$；(8)$\\int_0^{\\pi/4}e^{2x}\\sin^2x dx$；(9)$\\int_{1/e}^e|\\ln x|dx$；(10)$\\int_0^{\\pi/4}\\frac{2x\\sin x}{\\cos^3x}dx$。",
    "answerMd": "(1)$\\frac14(e^2-1)$；(2)$\\frac{\\pi^2}{8}-1$；(3)$4\\pi$；(4)$\\frac{\\pi^2}{16}-\\frac\\pi4+\\frac12$；(5)$\\frac23\\pi-\\frac{\\sqrt3}2$；(6)$\\frac{\\pi^2}{72}+\\frac{\\sqrt3}6\\pi-1$；(7)$\\frac12-\\frac38\\ln3$；(8)$\\frac18(e^{\\pi/2}-1)$；(9)$2(1-1/e)$；(10)$\\frac\\pi2-1$。",
    "analysisMd": "(1)两次分部得原函数 $e^{2x}(x^2/2-x/2+1/4)$，代入0、1得 $(e^2-1)/4$。\n\n(2)$\\int_0^{\\pi/2}x\\sin xdx=[-x\\cos x+\\sin x]_0^{\\pi/2}=1$，从 $\\pi^2/8$ 中减去它。\n\n(3)原函数为 $x^2\\sin x+2x\\cos x-2\\sin x$，代入上下限得 $4\\pi$。\n\n(4)降幂后为 $\\frac12\\int xdx-\\frac12\\int x\\cos xdx$，原函数为 $x^2/4-(x\\sin x+\\cos x)/2$，得到 $\\pi^2/16-\\pi/4+1/2$。\n\n(5)取 $u=\\arctan x,dv=x dx$，得 $[(x^2+1)\\arctan x/2-x/2]_0^{\\sqrt3}=2\\pi/3-\\sqrt3/2$。\n\n(6)令 $t=\\arcsin x$，原函数（关于 $t$）为 $t^2\\sin t+2t\\cos t-2\\sin t$；在0、$\\pi/6$代值得 $\\pi^2/72+\\sqrt3\\pi/6-1$。\n\n(7)令 $u=\\ln[(1+x)/(1-x)],dv=xdx$，$du=2dx/(1-x^2)$，得原函数 $\\frac{x^2-1}{2}\\ln[(1+x)/(1-x)]+x$，代入0、1/2得 $1/2-3\\ln3/8$。\n\n(8)降幂并用 $\\int e^{2x}\\cos2x dx=e^{2x}(\\sin2x+\\cos2x)/4$，原函数为 $e^{2x}/4-e^{2x}(\\sin2x+\\cos2x)/8$，结果 $(e^{\\pi/2}-1)/8$。\n\n(9)在1处分段，$-\\int_{1/e}^1\\ln xdx=1-2/e$，$\\int_1^e\\ln xdx=1$，总和为 $2-2/e$。\n\n(10)注意 $d(\\sec^2x)=2\\sin x\\cos^{-3}x\\,dx$，分部得 $[x\\sec^2x-\\tan x]_0^{\\pi/4}=\\pi/2-1$。",
    "knowledgePoints": [
      "分部积分"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      223,
      224
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-aa64652e3295106caa20958d",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-3",
    "sectionId": "5-3",
    "number": "3",
    "title": "习题5-3第3题",
    "stemMd": "计算：(1)$\\int_0^1e^{\\sqrt x}dx$；(2)$\\int_0^{\\pi^2/4}(\\sin\\sqrt x)^2dx$；(3)$\\int_{-1/2}^{1/2}\\frac{(1+x)\\arcsin x}{\\sqrt{1-x^2}}dx$；(4)$\\int_1^{16}\\arctan\\sqrt{\\sqrt x-1}dx$；(5)$\\int_1^e\\sin(\\ln x)dx$；(6)$\\int_{-\\pi/4}^{\\pi/4}\\frac{x}{1+\\sin^2x}dx$；(7)$\\int_0^{\\sqrt2/2}\\arcsin x\\arccos xdx$；(8)$\\int_{1/2}^{\\sqrt3/2}\\frac{\\arcsin x}{x^2\\sqrt{1-x^2}}dx$。",
    "answerMd": "(1)$2$；(2)$\\frac{\\pi^2}{8}+\\frac12$；(3)$1-\\frac{\\sqrt3}{6}\\pi$；(4)$\\frac{16\\pi}{3}-2\\sqrt3$；(5)$\\frac12[1+e(\\sin1-\\cos1)]$；(6)$0$；(7)$\\frac{\\sqrt2}{32}\\pi^2-\\frac\\pi2+\\sqrt2$；(8)$\\frac{\\sqrt3}{18}\\pi+\\ln\\sqrt3$。",
    "analysisMd": "(1)令$t=\\sqrt x$，$dx=2t\\,dt$，化为$2\\int_0^1te^t dt=2$。(2)令$t=\\sqrt x$，得到$2\\int_0^{\\pi/2}t\\sin^2t\\,dt=\\pi^2/8+1/2$。(3)奇偶拆分：$\\arcsin x/\\sqrt{1-x^2}$为奇函数，与$1+x$相乘后仅保留偶项，令$u=\\arcsin x$得$1-\\sqrt3\\pi/6$。(4)令$u=\\sqrt{\\sqrt x-1}$，则$x=(u^2+1)^2,dx=4u(u^2+1)du,u:0\\to\\sqrt3$；分部积分得$16\\pi/3-2\\sqrt3$。(5)令$u=\\ln x$，$dx=e^udu$，再对$e^u\\sin u$积分，得$[e^u(\\sin u-\\cos u)/2]_0^1$。(6)被积函数$x/(1+\\sin^2x)$为奇函数，区间对称，积分0。(7)令$x=\\sin t$，再用$\\arccos x=\\pi/2-t$及分部，得$\\sqrt2\\pi^2/32-\\pi/2+\\sqrt2$。(8)令$x=\\sin t$，则$dx=\\cos tdt$，被积式化为$ t/\\sin^2t$，在$t=\\pi/6$到$\\pi/3$积分并分部，得$\\sqrt3\\pi/18+\\ln\\sqrt3$。",
    "knowledgePoints": [
      "综合换元",
      "分部积分"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      223,
      224
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-d793c1f5d147199aaf9accc9",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-3",
    "sectionId": "5-3",
    "number": "4",
    "title": "习题5-3第4题",
    "stemMd": "设$f(x)=\\begin{cases}e^{-x},&x\\ge0\\\\1+x^2,&x<0\\end{cases}$，计算$\\int_{1/2}^2f(x-1)dx$。",
    "answerMd": "$\\frac{37}{24}-e^{-1}$。",
    "analysisMd": "令$u=x-1$，$x\\in[1/2,2]$对应$u\\in[-1/2,1]$。在$u<0$用$1+u^2$，在$u\\ge0$用$e^{-u}$，故\n$\\int_{-1/2}^0(1+u^2)du+\\int_0^1e^{-u}du=\\frac{13}{24}+1-e^{-1}=\\frac{37}{24}-e^{-1}$。",
    "knowledgePoints": [
      "分段积分"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      223,
      224
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-8306078eb81a77e76ebeb7b9",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-3",
    "sectionId": "5-3",
    "number": "5",
    "title": "习题5-3第5题",
    "stemMd": "设$I_n=\\int_1^e(\\ln x)^n dx$，推导递推公式并计算$I_3$。 其中 $n$ 为自然数，递推式用于 $n\\ge1$，初值为 $I_0=e-1$。",
    "answerMd": "$I_n=e-nI_{n-1}$，$I_3=6-2e$。",
    "analysisMd": "取$u=(\\ln x)^n,dv=dx$，则$du=n(\\ln x)^{n-1}dx/x,v=x$。因此$I_n=[x(\\ln x)^n]_1^e-n\\int_1^e(\\ln x)^{n-1}dx=e-nI_{n-1}$。$I_0=e-1$，所以$I_1=1$，$I_2=e-2$，$I_3=6-2e$。",
    "knowledgePoints": [
      "递推积分"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      223,
      224
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-32bfcfc47db836d03f6c729e",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-3",
    "sectionId": "5-3",
    "number": "6",
    "title": "习题5-3第6题",
    "stemMd": "证明下列等式：\n\n(1)$\\int_x^1\\frac{dt}{1+t^2}=\\int_1^{1/x}\\frac{dt}{1+t^2}$。\n\n(2)$\\int_0^1x^m(1-x)^ndx=\\int_0^1x^n(1-x)^mdx$。\n\n(3)$\\int_0^1[\\int_0^xf(t)dt]dx=\\int_0^1(1-x)f(x)dx$，$f$ 在 $[0,1]$ 连续。\n\n(4)$\\int_0^x(x-u)f(u)du=\\int_0^x[\\int_0^uf(t)dt]du$，$f$ 连续。\n\n(5)$\\int_0^ax^3f(x^2)dx=\\frac12\\int_0^{a^2}xf(x)dx$，其中 $a>0$，$f$ 在 $[0,a^2]$ 连续。\n\n(6)$\\int_0^\\pi f(\\sin x)dx=2\\int_0^{\\pi/2}f(\\sin x)dx$，$f$ 连续。\n\n(7)$\\int_0^{n\\pi}x|\\sin x|dx=n^2\\pi$，$n\\in\\mathbb N$。\n\n校对说明：(1)原书未写参数范围，等式须按 $x>0$ 理解；(2)按非负整数 $m,n$ 理解，也可在 $m,n>-1$ 时作为收敛反常积分推广。",
    "answerMd": "七式分别由倒数代换、$x\\mapsto1-x$、交换积分次序、变量交换、$t=x^2$、正弦对称性和按$k\\pi$分段得到。",
    "analysisMd": "(1)$x>0$ 时令 $t=1/u$，变换不跨过奇点0，得到 $-\\int_{1/x}^1du/(1+u^2)=\\int_1^{1/x}du/(1+u^2)$。若 $x<0$ 两侧相差 $\\pi$，不能沿跨0的区间使用此代换。\n\n(2)令 $u=1-x$，$dx=-du$，上下限1、0反向，即得另一积分。\n\n(3)记 $F(x)=\\int_0^xf(t)dt$，则分部积分给 $\\int_0^1Fdx=[xF]_0^1-\\int_0^1xf(x)dx=\\int_0^1(1-x)f(x)dx$。\n\n(4)同样记 $F(u)=\\int_0^uf(t)dt$。右边分部积分为 $xF(x)-\\int_0^xu f(u)du=\\int_0^x(x-u)f(u)du$。此法同时覆盖 $x>0,x=0,x<0$。\n\n(5)令 $t=x^2$，则 $x^3dx=t\\,dt/2$，积分限从0变为 $a^2$，重命名积分变量即得右侧。\n\n(6)后半段令 $u=\\pi-x$，由 $\\sin(\\pi-u)=\\sin u$，得与前半段相同的积分。\n\n(7)每段令 $x=k\\pi+u$，得到 $\\int_0^\\pi(k\\pi+u)\\sin udu=2k\\pi+\\pi=(2k+1)\\pi$。将 $k=0,\\ldots,n-1$ 相加，奇数和为 $n^2$，故得 $n^2\\pi$。",
    "knowledgePoints": [
      "积分恒等式",
      "换元"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      223,
      224
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-e16273c238ca83fe7fdb4dfe",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-3",
    "sectionId": "5-3",
    "number": "7",
    "title": "习题5-3第7题",
    "stemMd": "已知$f$在$[0,2]$有连续二阶导数，且$f(0)=1,f(2)=3,f'(2)=5$，求$\\int_0^1xf''(2x)dx$。",
    "answerMd": "$2$",
    "analysisMd": "令$u=2x$，则原积分$\\frac14\\int_0^2u f^{\\prime\\prime}(u)du$。分部积分：$\\int_0^2u f''du=[uf']_0^2-\\int_0^2f'du=10-(3-1)=8$，乘$1/4$得$2$。",
    "knowledgePoints": [
      "换元",
      "分部积分"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      223,
      224
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-a9d8368231f9afdd4eb9d1e5",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-3",
    "sectionId": "5-3",
    "number": "8",
    "title": "习题5-3第8题",
    "stemMd": "已知$f$有连续二阶导数且$f(x)=x^2+2\\int_0^xtf''(x-t)dt$，求$f(x)$。",
    "answerMd": "$f(x)=-x^2$。",
    "analysisMd": "令$J(x)=\\int_0^x(x-u)f''(u)du$。则$J(0)=0$，由莱布尼茨公式$J'(x)=\\int_0^xf''(u)du=f'(x)-f'(0)$，所以$J'(0)=0$；再求导得$J''(x)=f''(x)$。题设为$f=x^2+2J$，两边二阶求导得$f''=2+2J''=2+2f''$，故$f''=-2$。由$x=0$代回原式得$f(0)=0$，再由一次导数式$f'=2x+2J'$得$f'(0)=0$，故$f(x)=-x^2$。",
    "knowledgePoints": [
      "积分方程"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      223,
      224
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-a851e0827e92c0c58fb3028e",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-4",
    "sectionId": "5-4",
    "number": "1",
    "title": "习题5-4第1题",
    "stemMd": "求弧长：(1)$y=\\ln(1-x^2),0\\le x\\le1/2$；(2)$x=a\\cos^3t,y=a\\sin^3t,0\\le t\\le2\\pi,a>0$；(3)证明$y=\\sin x,0\\le x\\le2\\pi$的弧长等于椭圆$2x^2+y^2=2$的周长；(4)$y=\\int_{-\\pi/2}^x\\sqrt{\\cos t}dt$在$[-\\pi/2,\\pi/2]$上的弧长。",
    "answerMd": "(1)$\\ln3-\\frac12$；(2)$6a$；(3)相等；(4)$4$。",
    "analysisMd": "(1)$y'=-2x/(1-x^2)$，弧长元$\\sqrt{1+y'^2}=(1+x^2)/(1-x^2)$，故$L=[-x+\\ln((1+x)/(1-x))]_0^{1/2}=\\ln3-1/2$。(2)参数弧长元$ds=\\sqrt{9a^2\\cos^4t\\sin^2t+9a^2\\sin^4t\\cos^2t}dt=3a|\\sin t\\cos t|dt$，在$[0,2\\pi]$积分得$6a$。(3)$y=\\sin x$的弧长为$\\int_0^{2\\pi}\\sqrt{1+\\cos^2x}dx$；椭圆$2X^2+Y^2=2$参数$X=\\cos t,Y=\\sqrt2\\sin t$，弧长元同为$\\sqrt{1+\\cos^2t}dt$，故相等。(4)$y'=\\sqrt{\\cos x}$，故$L=\\int_{-\\pi/2}^{\\pi/2}\\sqrt{1+\\cos x}dx=\\sqrt2\\int_{-\\pi/2}^{\\pi/2}\\cos(x/2)dx=4$.",
    "knowledgePoints": [
      "弧长"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      236,
      237
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-aa8183e3f188379e23aa2e28",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-4",
    "sectionId": "5-4",
    "number": "2",
    "title": "习题5-4第2题",
    "stemMd": "求圆$(x-a)^2+y^2=a^2$的极坐标方程（$a>0$）。",
    "answerMd": "$\\rho=2a\\cos\\theta$。",
    "analysisMd": "代入$x=\\rho\\cos\\theta,y=\\rho\\sin\\theta$：$(\\rho\\cos\\theta-a)^2+\\rho^2\\sin^2\\theta=a^2$，化为$\\rho^2-2a\\rho\\cos\\theta=0$。除去原点分支，得$\\rho=2a\\cos\\theta$。",
    "knowledgePoints": [
      "极坐标"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      236,
      237
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-834b343051458a5a274893a0",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-4",
    "sectionId": "5-4",
    "number": "3",
    "title": "习题5-4第3题",
    "stemMd": "求对数螺线$\\rho=ae^{b\\theta}$在$\\theta=\\alpha$到$\\theta=\\beta$（$\\alpha<\\beta$）的弧长。",
    "answerMd": "$\\frac{a\\sqrt{1+b^2}}b(e^{b\\beta}-e^{b\\alpha})$（按$b\\ne0$；$b=0$时为$a(\\beta-\\alpha)$）。",
    "analysisMd": "极坐标弧长公式$L=\\int_\\alpha^\\beta\\sqrt{\\rho^2+(\\rho')^2}d\\theta$。因$\\rho'=b\\rho$，被积函数为$a\\sqrt{1+b^2}e^{b\\theta}$，$b\\ne0$时积分为$\\frac{a\\sqrt{1+b^2}}b(e^{b\\beta}-e^{b\\alpha})$；$b=0$时退化为$a(\\beta-\\alpha)$。",
    "knowledgePoints": [
      "极坐标弧长"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      236,
      237
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-4446334bd842b9c6c8c63a77",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-4",
    "sectionId": "5-4",
    "number": "4",
    "title": "习题5-4第4题",
    "stemMd": "(1)求抛物线$y=4x-x^2$顶点曲率；(2)$x=2\\cos t,y=\\sin t$在$(0,1)$处曲率；(3)$x^2+xy+y^2=3$在$(1,1)$处曲率；(4)求$y=e^x$曲率最大点；(5)推导极坐标曲线$\\rho=\\rho(\\theta)$曲率公式。",
    "answerMd": "(1)$2$；(2)$1/4$；(3)$1/(3\\sqrt2)$；(4)最大曲率点为 $(-\\tfrac12\\ln2,\\tfrac1{\\sqrt2})$，最大值 $2/(3\\sqrt3)$；(5)$\\kappa=\\dfrac{|\\rho^2+2(\\rho^{\\prime})^2-\\rho\\rho^{\\prime\\prime}|}{(\\rho^2+(\\rho^{\\prime})^2)^{3/2}}$。",
    "analysisMd": "(1)顶点$x=2$处$y'=0,y''=-2$，故$\\kappa=2$。(2)参数曲线在$(0,1)$对应$t=\\pi/2$，$\\kappa=|x'y''-y'x''|/(x'^2+y'^2)^{3/2}=2/8=1/4$。(3)隐式求导得$y'=-1$，再由$F_{xx}=2,F_{xy}=1,F_{yy}=2,F_y=3$得$y''=-2/3$，故$\\kappa=(2/3)/(2^{3/2})=1/(3\\sqrt2)$。(4)$\\kappa=e^x(1+e^{2x})^{-3/2}$，令对数导数$1-3e^{2x}/(1+e^{2x})=0$，得$x=-\\frac12\\ln2,y=\\sqrt2/2$。(5)由极坐标弧长与切向角关系推得$\\kappa=|\\rho^2+2(\\rho')^2-\\rho\\rho''|/(\\rho^2+\\rho'^2)^{3/2}$。 第(5)的展开：$x=\\rho\\cos\\theta,y=\\rho\\sin\\theta$，于是 $x'=\\rho'\\cos\\theta-\\rho\\sin\\theta,y'=\\rho'\\sin\\theta+\\rho\\cos\\theta$；再求导得 $x''=(\\rho''-\\rho)\\cos\\theta-2\\rho'\\sin\\theta,y''=(\\rho''-\\rho)\\sin\\theta+2\\rho'\\cos\\theta$。计算得 $x'^2+y'^2=\\rho'^2+\\rho^2$，$x'y''-y'x''=2\\rho'^2-\\rho\\rho''+\\rho^2$，代入参数曲率公式即可。分母需非零。",
    "knowledgePoints": [
      "曲率"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      236,
      237
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-08e828c85baf3200fb48cf14",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-4",
    "sectionId": "5-4",
    "number": "5",
    "title": "习题5-4第5题",
    "stemMd": "求对数螺线$\\rho=ae^{b\\theta}$的曲率半径。",
    "answerMd": "$R=ae^{b\\theta}\\sqrt{1+b^2}$（按 $a>0$ 理解；一般取 $|a|$）。",
    "analysisMd": "将 $\\rho'=b\\rho,\\rho''=b^2\\rho$ 代入曲率公式，分子为 $\\rho^2(1+b^2)$，分母为 $|\\rho|^3(1+b^2)^{3/2}$，所以 $\\kappa=1/(|\\rho|\\sqrt{1+b^2})$，其倒数为 $R=|\\rho|\\sqrt{1+b^2}$。当 $a>0$ 时即 $ae^{b\\theta}\\sqrt{1+b^2}$。$b=0$ 退化为圆，半径为 $a$，无需除以 $b$。",
    "knowledgePoints": [
      "曲率半径"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      236,
      237
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-12c6cb44f751f4a6f9b22c8a",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-4",
    "sectionId": "5-4",
    "number": "6",
    "title": "习题5-4第6题",
    "stemMd": "求曲线$y=\\tan x$在$(\\pi/4,1)$处的曲率圆方程。",
    "answerMd": "$\\left(x-\\dfrac{\\pi-10}{4}\\right)^2+\\left(y-\\dfrac94\\right)^2=\\dfrac{125}{16}$。",
    "analysisMd": "在$x=\\pi/4$处$y=1,y'=\\sec^2x=2,y''=2\\sec^2x\\tan x=4$。曲率中心$\\xi=x-y'(1+y'^2)/y''=\\pi/4-5/2=(\\pi-10)/4$，$\\eta=y+(1+y'^2)/y''=9/4$；半径平方$(1+y'^2)^3/y''^2=125/16$，故圆方程$(x-\\frac{\\pi-10}{4})^2+(y-\\frac94)^2=125/16$。",
    "knowledgePoints": [
      "曲率圆"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      236,
      237
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-719e5538439c575fcb22bd01",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-4",
    "sectionId": "5-4",
    "number": "7",
    "title": "习题5-4第7题",
    "stemMd": "设$f$二阶可导，证明$y=f(x)$在$M(x,y)$处曲率可表示为$K=|d\\sin\\alpha/dx|$，其中$\\alpha$为切线倾角。",
    "answerMd": "由$\\tan\\alpha=f'(x)$得$\\sec^2\\alpha\\,d\\alpha/dx=f''(x)$，从而$|d\\sin\\alpha/dx|=|f''|/(1+f'^2)^{3/2}=K$。",
    "analysisMd": "取曲线沿 $x$ 增大的局部切向角，使 $\\tan\\alpha=f'(x)$ 且 $\\cos\\alpha=(1+f'^2)^{-1/2}$。于是 $\\sin\\alpha=f'/\\sqrt{1+f'^2}$，直接求导得 $d(\\sin\\alpha)/dx=f''/(1+f'^2)^{3/2}$，取绝对值就是曲率。若选反向切向角，正弦与导数同时变号，绝对值结论不变。",
    "knowledgePoints": [
      "曲率证明"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      236,
      237
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-80fa0d6f393149e634b430da",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-4",
    "sectionId": "5-4",
    "number": "8",
    "title": "习题5-4第8题",
    "stemMd": "设$R=R(x)$为抛物线$y=\\sqrt x$上$M(x,y),x\\ge1$处曲率半径，$s=s(x)$为从$A(1,1)$到$M$的弧长，求$3R\\,d^2R/ds^2-(dR/ds)^2$。",
    "answerMd": "$9$。",
    "analysisMd": "对$y=\\sqrt{x}$（题设$x\\ge1$），有$y'=1/(2\\sqrt{x})$、$y''=-1/(4x^{3/2})$，故曲率半径 $R=\\frac{(1+y'^2)^{3/2}}{|y''|}=\\frac{(4x+1)^{3/2}}2$。弧长参数满足 $ds/dx=\\sqrt{1+y'^2}=\\frac{\\sqrt{4x+1}}{2\\sqrt{x}}$，从而$dx/ds=\\frac{2\\sqrt{x}}{\\sqrt{4x+1}}$。先算 $dR/dx=3\\sqrt{4x+1}$，所以$\\frac{dR}{ds}=\\frac{dx}{ds}\\frac{dR}{dx}=6\\sqrt{x}$。再算 $\\frac{d}{dx}(dR/ds)=3/\\sqrt{x}$，故$\\frac{d^2R}{ds^2}=\\frac{dx}{ds}\\frac3{\\sqrt{x}}=\\frac6{\\sqrt{4x+1}}$。代入得 $3R\\frac{d^2R}{ds^2}-\\left(\\frac{dR}{ds}\\right)^2=3\\cdot\\frac{(4x+1)^{3/2}}2\\cdot\\frac6{\\sqrt{4x+1}}-(6\\sqrt{x})^2=9(4x+1)-36x=9$。",
    "knowledgePoints": [
      "弧长参数",
      "曲率半径"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      236,
      237
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-e710800a513f8afb708ce54b",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-5",
    "sectionId": "5-5",
    "number": "1",
    "title": "习题5-5第1题",
    "stemMd": "求面积：(1)$y=\\sin x,0\\le x\\le2\\pi$与$x$轴；(2)$y=\\ln x,y=\\ln a,y=\\ln b,x=0$（$b>a>0$）；(3)$y=x^2$与$y=2x+3$；(4)$y=e^x,y=e^{-x},x=1$；(5)$y^2=3x,y^2=4-x$；(6)$y=x^2,y=x^2/2,y=2x$；(7)$x=a\\cos^3t,y=a\\sin^3t$；(8)$\\rho=2a(1+\\cos\\theta)$。 第(7)、(8)问中 $a>0$。",
    "answerMd": "(1)$4$；(2)$b-a$；(3)$32/3$；(4)$e+e^{-1}-2$；(5)$16\\sqrt3/3$；(6)$4$；(7)$3\\pi a^2/8$；(8)$6\\pi a^2$。",
    "analysisMd": "(1)积分算几何面积时用绝对值：$S=\\int_0^\\pi\\sin xdx-\\int_\\pi^{2\\pi}\\sin xdx=2+2=4$。\n\n(2)改用水平条，$y\\in[\\ln a,\\ln b]$，宽度为 $e^y-0$，所以 $S=\\int_{\\ln a}^{\\ln b}e^ydy=b-a$。\n\n(3)解 $x^2=2x+3$ 得交点横坐标 $-1,3$，直线在上：$S=\\int_{-1}^3(2x+3-x^2)dx=32/3$。\n\n(4)两曲线在0相交，所围图形的横坐标范围为 $[0,1]$，故 $S=\\int_0^1(e^x-e^{-x})dx=e+e^{-1}-2$。\n\n(5)写成 $x=y^2/3$ 与 $x=4-y^2$，交点纵坐标 $\\pm\\sqrt3$，故 $S=\\int_{-\\sqrt3}^{\\sqrt3}(4-4y^2/3)dy=16\\sqrt3/3$。\n\n(6)三条边依次连接 $(0,0),(2,4),(4,8)$。下边界始终为 $x^2/2$，上边界在 $[0,2]$ 为 $x^2$，在 $[2,4]$ 为 $2x$。所以 $S=\\int_0^2x^2/2\\,dx+\\int_2^4(2x-x^2/2)dx=4/3+8/3=4$。仅由直线与某一条抛物线围成的小块不是这里所求的三边区域。\n\n(7)在第一象限沿 $t:0\\to\\pi/2$，$-dx=3a\\cos^2t\\sin tdt$，四象限相同，$S=12a^2\\int_0^{\\pi/2}\\sin^4t\\cos^2t dt=12a^2\\cdot\\pi/32=3\\pi a^2/8$。\n\n(8)极坐标面积为 $S=\\frac12\\int_0^{2\\pi}[2a(1+\\cos\\theta)]^2d\\theta=2a^2(2\\pi+\\pi)=6\\pi a^2$。",
    "knowledgePoints": [
      "平面面积"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      249,
      250
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-ef85c669c630d1de06a43899",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-5",
    "sectionId": "5-5",
    "number": "2",
    "title": "习题5-5第2题",
    "stemMd": "求体积：(1)底为$y^2=2x,x=2$所围图形，垂直于抛物线对称轴截面为等边三角形；(2)椭圆长半轴10、短半轴5为底，垂直长轴截面为等边三角形；(3)第一象限$y^2=x^3,x=1$区域绕$x,y$轴所得两旋转体；(4)$y^2=2x,x=1/2$区域绕$y=-1$；(5)星形线 $x=a\\cos^3t,y=a\\sin^3t$（$0\\le t\\le2\\pi,a>0$）绕 $x$ 轴；(6)$y=x^2+7,y=3x^2+5$区域绕$x$轴；(7)圆$(x-2)^2+y^2=1$绕$y$轴；(8)心形线 $\\rho=4(1+\\cos\\theta)$ 在 $0\\le\\theta\\le\\pi/2$ 的一段与射线 $\\theta=0,\\theta=\\pi/2$ 所围区域绕极轴；(9)$y=\\sin x,0\\le x\\le\\pi$与$x$轴区域绕$y$轴及$y=1$。",
    "answerMd": "(1)$4\\sqrt3$；(2)$1000\\sqrt3/3$；(3)依次为 $\\pi/4,4\\pi/7$；(4)$4\\pi/3$；(5)$32\\pi a^3/105$；(6)$512\\pi/15$；(7)$4\\pi^2$；(8)$160\\pi$；(9)依次为 $2\\pi^2,4\\pi-\\pi^2/2$。",
    "analysisMd": "(1)$x$ 处弦长 $2\\sqrt{2x}$，等边三角形面积 $A=\\sqrt3(2\\sqrt{2x})^2/4=2\\sqrt3x$，故 $V=\\int_0^2A dx=4\\sqrt3$。\n\n(2)以长轴为 $x$ 轴，弦长 $10\\sqrt{1-x^2/100}$，截面积为 $25\\sqrt3(1-x^2/100)$，积分 $x=-10$ 到10得 $1000\\sqrt3/3$。\n\n(3)上边界 $y=x^{3/2}$，绕 $x$ 轴用圆盘：$V_x=\\pi\\int_0^1x^3dx=\\pi/4$；绕 $y$ 轴用柱壳：$V_y=2\\pi\\int_0^1x^{5/2}dx=4\\pi/7$。\n\n(4)截面外、内半径分别为 $1+\\sqrt{2x}$ 与 $1-\\sqrt{2x}$，所以 $V=4\\pi\\int_0^{1/2}\\sqrt{2x}dx=4\\pi/3$。\n\n(5)上下半条星形线旋转后重合，只用上半支。再利用左右对称，$V=2\\pi\\int_0^{\\pi/2}a^2\\sin^6t\\cdot3a\\cos^2t\\sin tdt$。由 $u=\\cos t$，$\\int_0^{\\pi/2}\\sin^7t\\cos^2tdt=\\int_0^1u^2(1-u^2)^3du=16/315$，故 $V=32\\pi a^3/105$。\n\n(6)两曲线在 $x=\\pm1$ 相交，外半径为 $x^2+7$。$V=\\pi\\int_{-1}^1[(x^2+7)^2-(3x^2+5)^2]dx=8\\pi\\int_{-1}^1(3-2x^2-x^4)dx=512\\pi/15$。\n\n(7)圆盘面积为 $\\pi$，圆心旋转一周走 $4\\pi$，由质心定理得 $4\\pi^2$；也可按水平圆环计算 $\\pi\\int_{-1}^1[(2+\\sqrt{1-y^2})^2-(2-\\sqrt{1-y^2})^2]dy$，得到相同结果。\n\n(8)对区域的面积微元 $r\\,drd\\theta$ 绕极轴旋转，力臂为 $r\\sin\\theta$，故 $V=2\\pi\\int_0^{\\pi/2}\\int_0^{4(1+\\cos\\theta)}r^2\\sin\\theta\\,drd\\theta$。先对 $r$ 积分，再令 $u=1+\\cos\\theta$，得到 $V=\\frac{128\\pi}{3}\\int_1^2u^3du=160\\pi$。\n\n(9)绕 $y$ 轴用柱壳，$V=2\\pi\\int_0^\\pi x\\sin xdx=2\\pi^2$；绕 $y=1$ 用圆环，$V=\\pi\\int_0^\\pi[1-(1-\\sin x)^2]dx=4\\pi-\\pi^2/2$。",
    "knowledgePoints": [
      "旋转体",
      "截面法"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      249,
      250
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-286e44c44c4c2e46524ec0dc",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-5",
    "sectionId": "5-5",
    "number": "3",
    "title": "习题5-5第3题",
    "stemMd": "求面积：(1)$y=\\sin x,0\\le x\\le\\pi$绕$x$轴的旋转曲面；(2)圆$x^2+(y-b)^2=a^2,0<a<b$绕$x$轴的圆环面；(3)双纽线$\\rho^2=a^2\\cos2\\theta$绕极轴；(4)摆线$x=a(t-\\sin t),y=a(1-\\cos t),0\\le t\\le\\pi$绕$x=\\pi a$。",
    "answerMd": "(1)$2\\pi[\\sqrt2+\\ln(1+\\sqrt2)]$；(2)$4\\pi^2ab$；(3)$2\\pi a^2(2-\\sqrt2)$；(4)$8\\pi a^2(\\pi-4/3)$。",
    "analysisMd": "(1)$S=2\\pi\\int_0^\\pi\\sin x\\sqrt{1+\\cos^2x}dx$。令 $u=\\cos x$，得 $2\\pi\\int_{-1}^1\\sqrt{1+u^2}du=2\\pi[\\sqrt2+\\ln(1+\\sqrt2)]$。\n\n(2)圆周长 $2\\pi a$，圆心旋转路程 $2\\pi b$，故由曲线质心定理 $S=4\\pi^2ab$。直接参数积分亦为 $2\\pi\\int_0^{2\\pi}(b+a\\sin t)a\\,dt$。\n\n(3)上半右叶取 $0\\le\\theta\\le\\pi/4$，$\\rho=a\\sqrt{\\cos2\\theta}$，弧长元 $ds=a\\,d\\theta/\\sqrt{\\cos2\\theta}$。旋转半径为 $\\rho\\sin\\theta$，所以右叶曲面面积 $2\\pi a^2\\int_0^{\\pi/4}\\sin\\theta d\\theta=2\\pi a^2(1-1/\\sqrt2)$。左叶对称再乘2，得到 $2\\pi a^2(2-\\sqrt2)$。下半支旋转形成同一曲面，不重复计数。\n\n(4)$ds=\\sqrt{x'^2+y'^2}dt=2a\\sin(t/2)dt$，到轴 $x=\\pi a$ 的距离为 $a(\\pi-t+\\sin t)$。因此 $S=4\\pi a^2\\int_0^\\pi(\\pi-t+\\sin t)\\sin(t/2)dt$。三项积分依次为 $2\\pi,4,4/3$，于是 $S=8\\pi a^2(\\pi-4/3)$。",
    "knowledgePoints": [
      "旋转曲面"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      249,
      250
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-a50b2cf0bee9cbaeb89e3b38",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-5",
    "sectionId": "5-5",
    "number": "4",
    "title": "习题5-5第4题",
    "stemMd": "求指定区间平均值：(1)$y=x,[0,1]$；(2)$y=x^2,[0,1]$；(3)$y=x\\cos x,[0,2\\pi]$；(4)$y=\\sin x\\sin(x+\\pi/3),[0,2\\pi]$。",
    "answerMd": "(1)$1/2$；(2)$1/3$；(3)$0$；(4)$1/4$。",
    "analysisMd": "平均值为 $\\bar f=(b-a)^{-1}\\int_a^bf(x)dx$。\n\n(1)$\\int_0^1x dx=1/2$；(2)$\\int_0^1x^2dx=1/3$，两问区间长均为1。\n\n(3)$\\int_0^{2\\pi}x\\cos xdx=[x\\sin x+\\cos x]_0^{2\\pi}=0$，再除以 $2\\pi$ 仍为0。\n\n(4)$\\sin x\\sin(x+\\pi/3)=\\frac12[\\cos(\\pi/3)-\\cos(2x+\\pi/3)]$，余弦项在完整周期上积分为0，常数项为 $1/4$，故平均值 $1/4$。",
    "knowledgePoints": [
      "函数平均值"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      249,
      250
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-bc8e5a2524205080211be42c",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-5",
    "sectionId": "5-5",
    "number": "5",
    "title": "习题5-5第5题",
    "stemMd": "直线$y=ax$与抛物线$y=x^2$围成面积$S_1$，它们与$x=1$围成面积$S_2$，$0<a<1$。(1)求使$S_1+S_2$最小的$a$及最小值；(2)求对应区域绕$x$轴一周体积。",
    "answerMd": "(1)$a=1/\\sqrt2$，最小值$(2-\\sqrt2)/6$；(2)$\\frac{\\sqrt2+1}{30}\\pi$。",
    "analysisMd": "两曲线交点横坐标为0、$a$。于是 $S_1=\\int_0^a(ax-x^2)dx=a^3/6$，$S_2=\\int_a^1(x^2-ax)dx=1/3-a/2+a^3/6$。\n\n记 $F=S_1+S_2=1/3-a/2+a^3/3$，则 $F'=a^2-1/2$，在 $a=1/\\sqrt2$ 两侧由负变正，取得唯一最小值 $(2-\\sqrt2)/6$。\n\n旋转时两段的外半径互换，$V=\\pi[\\int_0^a(a^2x^2-x^4)dx+\\int_a^1(x^4-a^2x^2)dx]=\\pi(1/5-a^2/3+4a^5/15)$。代入 $a=1/\\sqrt2$ 得 $\\pi(1+\\sqrt2)/30$。",
    "knowledgePoints": [
      "面积最值",
      "旋转体"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      249,
      250
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-2560f98a54cd808be01e2e16",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-5",
    "sectionId": "5-5",
    "number": "6",
    "title": "习题5-5第6题",
    "stemMd": "抛物线通过$x$轴$A(1,0),B(3,0)$且对称轴平行于$y$轴。(1)证明两坐标轴与抛物线围成面积等于$x$轴与抛物线围成面积；(2)计算两图形绕$x$轴一周体积之比。",
    "answerMd": "(1)两面积均为 $4|k|/3$，其中抛物线为 $y=k(x-1)(x-3)$、$k\\ne0$；(2)$V_1/V_2=19/8$。",
    "analysisMd": "设抛物线为 $y=k(x-1)(x-3)$，$k\\ne0$。两坐标轴围成的区域在 $[0,1]$，面积 $S_1=|k|\\int_0^1(x-1)(x-3)dx=4|k|/3$；根间区域面积 $S_2=-|k|\\int_1^3(x-1)(x-3)dx=4|k|/3$。\n\n绕 $x$ 轴旋转的半径平方与 $k$ 的符号无关。$V_1=\\pi k^2\\int_0^1(x-1)^2(x-3)^2dx=38\\pi k^2/15$，$V_2=\\pi k^2\\int_1^3(x-1)^2(x-3)^2dx=16\\pi k^2/15$，所以比值为 $19/8$。",
    "knowledgePoints": [
      "抛物线面积",
      "体积比"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      249,
      250
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-50549255d0b3c2fcc8914459",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-5",
    "sectionId": "5-5",
    "number": "7",
    "title": "习题5-5第7题",
    "stemMd": "设$a\\ge0$，$f$在$[a,b]$连续且非负，用微元法推导曲线、直线$x=a,b$及$x$轴围成图形绕$y$轴旋转体积公式。",
    "answerMd": "$V=2\\pi\\int_a^bxf(x)dx$。",
    "analysisMd": "取竖直薄条，半径 $x$、高 $f(x)$、厚 $dx$，旋转形成柱壳，体积微元为 $dV=2\\pi x f(x)dx$。更严格地，区间 $[x,x+\\Delta x]$ 对应薄壳体积近似 $\\pi[(x+\\Delta x)^2-x^2]f(\\xi)$；求和时二次小量之和趋于0，主项的黎曼和收敛到 $2\\pi\\int_a^bxf(x)dx$。条件 $a\\ge0,f\\ge0$ 保证半径及高度非负，且没有两侧壳体重叠。",
    "knowledgePoints": [
      "柱壳法"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      249,
      250
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-7bfe6de8643d51889c5cbe7b",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-6",
    "sectionId": "5-6",
    "number": "1",
    "title": "习题5-6第1题",
    "stemMd": "一细轴长10 m，它的线密度为 $\\mu=6+0.3x$（kg/m），其中 $x$ 是距细轴一个端点的距离（m）。求细轴的质量。",
    "answerMd": "$75$ kg。",
    "analysisMd": "取质量微元 $dm=(6+0.3x)dx$，则 $M=\\int_0^{10}(6+0.3x)dx=[6x+0.15x^2]_0^{10}=75$ kg。",
    "knowledgePoints": [
      "质量积分"
    ],
    "difficulty": "中等",
    "type": "应用题",
    "sourcePages": [
      254,
      255
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-d4678082a7b291fdc7d2373d",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-6",
    "sectionId": "5-6",
    "number": "2",
    "title": "习题5-6第2题",
    "stemMd": "质点速度$v=0.1t^3$ m/s，求运动开始后10s内路程和平均速度。",
    "answerMd": "路程$250$m，平均速度$25$m/s。",
    "analysisMd": "在 $0\\le t\\le10$ 内速度非负，路程等于位移：$s=\\int_0^{10}0.1t^3dt=[0.025t^4]_0^{10}=250$ m。平均速度为位移除以时间，即 $250/10=25$ m/s。",
    "knowledgePoints": [
      "运动学积分"
    ],
    "difficulty": "中等",
    "type": "应用题",
    "sourcePages": [
      254,
      255
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-4662a54fa97520d121635b73",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-6",
    "sectionId": "5-6",
    "number": "3",
    "title": "习题5-6第3题",
    "stemMd": "横截面积为20 m²、深5 m的水池装满水，用水泵把水全部抽到距水池10 m高的水塔上去，问需要做多少功？",
    "answerMd": "按书后答案的约定，水塔位于池口（水面）上方10 m，$W=1250\\rho g$；取 $\\rho=1000\\ \\mathrm{kg/m^3},g=10\\ \\mathrm{m/s^2}$，得 $1.25\\times10^7$ J。",
    "analysisMd": "设 $y$ 是从水面向下的深度，$0\\le y\\le5$。水层体积为 $20dy$，重力为 $20\\rho gdy$，提升距离是 $10+y$，所以 $W=20\\rho g\\int_0^5(10+y)dy=1250\\rho g$。\n\n校对说明：原题写“距水池10 m高”，没有明确测量基准；书后数值对应池口上方10 m。若另约定为距池底10 m，则应算 $20\\rho g\\int_0^5(10-y)dy=750\\rho g$，不能混用两种高度基准。",
    "knowledgePoints": [
      "抽水功"
    ],
    "difficulty": "中等",
    "type": "应用题",
    "sourcePages": [
      254,
      255
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-c100108a084dc2b19cd3f9a3",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-6",
    "sectionId": "5-6",
    "number": "4",
    "title": "习题5-6第4题",
    "stemMd": "长10m、质量80kg的均匀铁索下垂于矿井中，求将铁索全部提升到地面所作的功。",
    "answerMd": "$W=400g$ J；取 $g=10\\ \\mathrm{m/s^2}$ 时为4000 J。",
    "analysisMd": "均匀铁索的线密度为 $80/10=8$ kg/m。距地面深度 $y$ 的微元需提升 $y$，故 $W=\\int_0^{10}8gy\\,dy=400g$ J。按书后答案取 $g=10$ 得4000 J。",
    "knowledgePoints": [
      "变力做功"
    ],
    "difficulty": "中等",
    "type": "应用题",
    "sourcePages": [
      254,
      255
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-1ed0abbe7f37bad118a9fcfd",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-6",
    "sectionId": "5-6",
    "number": "5",
    "title": "习题5-6第5题",
    "stemMd": "水库闸门为等腰梯形，上底长10 m、下底长6 m、高20 m，较长的底边与水面相齐。求闸门一侧受到的水压力。",
    "answerMd": "$\\frac{44}{3}\\times10^6$ N。",
    "analysisMd": "以水面为深度零点，闸门在深度 $y$ 处宽 $w(y)=10-y/5$，压强为 $\\rho gy$。所以 $F=\\rho g\\int_0^{20}y(10-y/5)dy=(4400/3)\\rho g$。取水的密度1000 kg/m³、$g=10$ m/s²，得 $F=(44/3)\\times10^6$ N。",
    "knowledgePoints": [
      "液体压力"
    ],
    "difficulty": "中等",
    "type": "应用题",
    "sourcePages": [
      254,
      255
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-671c87ab29a1a0b481fd427b",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-6",
    "sectionId": "5-6",
    "number": "6",
    "title": "习题5-6第6题",
    "stemMd": "两条长$l$、质量$m$的均匀细杆在同一直线上，近端距离$l$，求两杆间引力。",
    "answerMd": "$\\frac{km^2}{l^2}\\ln\\frac43$ N。",
    "analysisMd": "记万有引力常数为 $k$。从两杆相向的近端分别量取 $s,t\\in[0,l]$，微元间距 $l+s+t$，故 $F=\\frac{km^2}{l^2}\\int_0^l\\int_0^l\\frac{dsdt}{(l+s+t)^2}$。先对 $s$ 积分，剩下 $\\int_0^l[(l+t)^{-1}-(2l+t)^{-1}]dt=\\ln2-\\ln(3/2)=\\ln(4/3)$，即得结果。",
    "knowledgePoints": [
      "万有引力积分"
    ],
    "difficulty": "中等",
    "type": "应用题",
    "sourcePages": [
      254,
      255
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-123e93cfbe3e025c037f68ed",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-6",
    "sectionId": "5-6",
    "number": "7",
    "title": "习题5-6第7题",
    "stemMd": "产品总产量变化率$dx/dt=40+12t-\\frac32t^2$（件/天），求第3天到第10天8天内产量。",
    "answerMd": "$400$件。",
    "analysisMd": "题目说“第3天到第10天这8天”，按第1天对应 $[0,1]$ 的完整日段计时，积分范围应为 $[2,10]$。令 $F(t)=40t+6t^2-t^3/2$，有 $F(10)=500,F(2)=100$，所以总产量为400件。\n\n若把“从第3天到第10天”理解成连续时刻 $t=3$ 到 $t=10$，这只有7天，积分为 $F(10)-F(3)=500-160.5=339.5$，不符合原题的“8天”。此题应先明确完整日段再代入上下限。",
    "knowledgePoints": [
      "经济总量"
    ],
    "difficulty": "中等",
    "type": "应用题",
    "sourcePages": [
      254,
      255
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-ade231384833896960024009",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-6",
    "sectionId": "5-6",
    "number": "8",
    "title": "习题5-6第8题",
    "stemMd": "每天固定成本20元，边际成本$C'(x)=0.4x+2$，售价18元且全部售出，求$C(x),L(x)$及最大利润产量。",
    "answerMd": "$C(x)=0.2x^2+2x+20$，$L(x)=-0.2x^2+16x-20$，最大利润在$x=40$。",
    "analysisMd": "固定成本给出 $C(0)=20$，积分边际成本得 $C(x)=20+\\int_0^x(0.4t+2)dt=0.2x^2+2x+20$。收入为 $18x$，利润 $L=18x-C=-0.2x^2+16x-20$。由 $L^{\\prime}=16-0.4x=0$ 得 $x=40$；因为 $L^{\\prime\\prime}=-0.4<0$，这就是最大利润点（最大利润为300元）。",
    "knowledgePoints": [
      "边际成本",
      "利润最值"
    ],
    "difficulty": "中等",
    "type": "应用题",
    "sourcePages": [
      254,
      255
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-9178bb7d7f9af8777061018b",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-6",
    "sectionId": "5-6",
    "number": "9",
    "title": "习题5-6第9题",
    "stemMd": "边际收益$R'(x)=200-x/100$。(1)求生产50单位时总收益；(2)已生产100单位，再生产100单位的总收益。",
    "answerMd": "(1)$9987.5$；(2)$19850$。",
    "analysisMd": "总收益满足$R(0)=0$，故$R(x)=\\int_0^x(200-t/100)dt=200x-x^2/200$。$R(50)=9987.5$；增量为$R(200)-R(100)=19850$。 校对注：书后第(1)问印为9978.5，但将50代入 $200x-x^2/200$ 得9987.5；此处采用直接积分的结果。",
    "knowledgePoints": [
      "边际收益"
    ],
    "difficulty": "中等",
    "type": "应用题",
    "sourcePages": [
      254,
      255
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-942e3de7f019a6150543e6a1",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-6",
    "sectionId": "5-6",
    "number": "10",
    "title": "习题5-6第10题",
    "stemMd": "鱼塘有$x$ kg鱼时，每千克捕捞成本$2000/(10+x)$元，现有10000kg，捕捞6000kg需多少成本？",
    "answerMd": "$2000\\ln(10010/4010)\\approx1829.59$元。",
    "analysisMd": "捕捞6000 kg后鱼量从10000 kg降到4000 kg。捕获微元质量为 $-dx$，因此总成本为 $\\int_{10000}^{4000}\\frac{2000}{10+x}(-dx)=\\int_{4000}^{10000}\\frac{2000}{10+x}dx=2000\\ln(10010/4010)\\approx1829.59$ 元。",
    "knowledgePoints": [
      "经济应用"
    ],
    "difficulty": "中等",
    "type": "应用题",
    "sourcePages": [
      254,
      255
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-39b4b82d6ec3b5753c88e8d1",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-7",
    "sectionId": "5-7",
    "number": "1",
    "title": "习题5-7第1题",
    "stemMd": "计算反常积分：(1)$\\int_e^{\\infty}\\frac{dx}{x\\ln^2x}$；(2)$\\int_2^{\\infty}\\frac{\\ln x}{x}dx$；(3)$\\int_2^{\\infty}\\frac{dx}{x\\sqrt{x^2-1}}$；(4)$\\int_1^{\\infty}\\frac{\\arctan x}{x^2}dx$；(5)$\\int_{-\\infty}^{\\infty}\\frac{dx}{x^2+x+1}$；(6)$\\int_{-\\infty}^{\\infty}\\frac{dx}{(x^2+1)(x^2+4)}$；(7)$\\int_0^1\\ln xdx$；(8)$\\int_{-2}^{-1}\\frac{dx}{x\\sqrt{x^2-1}}$；(9)$\\int_0^1\\frac{dx}{\\sqrt{x(1-x)}}$；(10)$\\int_0^3\\frac{dx}{\\sqrt[3]{3x-1}}$；(11)$\\int_{\\pi/4}^{3\\pi/4}\\sec^2x dx$；(12)$\\int_0^2\\frac{dx}{\\sqrt{|x^2-1|}}$。",
    "answerMd": "(1)$1$；(2)发散；(3)$\\pi/6$；(4)$\\pi/4+\\frac12\\ln2$；(5)$2\\pi/\\sqrt3$；(6)$\\pi/6$；(7)$-1$；(8)$-\\pi/3$；(9)$\\pi$；(10)$3/2$；(11)发散；(12)$\\pi/2+\\ln(2+\\sqrt3)$。",
    "analysisMd": "反常积分必须在每个无穷端和奇点分别取极限。\n\n(1)令 $u=\\ln x$，得 $\\int_1^\\infty u^{-2}du=1$。\n\n(2)原函数为 $(\\ln x)^2/2$，上限趋于无穷时发散。\n\n(3)令 $x=\\sec t$，$t:\\pi/3\\to\\pi/2$，被积式化为 $dt$，故为 $\\pi/6$。\n\n(4)分部积分得 $[-\\arctan x/x]_1^\\infty+\\int_1^\\infty[x(1+x^2)]^{-1}dx=\\pi/4+\\frac12\\ln2$。\n\n(5)配方为 $(x+1/2)^2+3/4$，全轴积分为 $2\\pi/\\sqrt3$。\n\n(6)部分分式为 $\\frac13[(x^2+1)^{-1}-(x^2+4)^{-1}]$，全轴两项积分分别为 $\\pi,\\pi/2$，所以结果是 $\\pi/6$。\n\n(7)$[x\\ln x-x]_{0^+}^1=-1$，这里 $x\\ln x\\to0$。\n\n(8)令 $x=-\\sec t$，$t$ 从 $\\pi/3$ 降到0，$dx/(x\\sqrt{x^2-1})=dt$，得 $-\\pi/3$。\n\n(9)令 $x=\\sin^2t$，得 $2\\int_0^{\\pi/2}dt=\\pi$。\n\n(10)在 $x=1/3$ 分开。令 $u=3x-1$，实数立方根的原函数为 $\\frac12|u|^{2/3}$，两侧积分为 $-1/2$ 与2，总和 $3/2$。\n\n(11)$\\sec^2x$ 在 $\\pi/2$ 两侧的积分均趋于正无穷，不能直接用跨越奇点的 $\\tan x$ 端点差。\n\n(12)在1分开，分别积分 $(1-x^2)^{-1/2}$ 与 $(x^2-1)^{-1/2}$，得 $\\pi/2$ 和 $\\ln(2+\\sqrt3)$。",
    "knowledgePoints": [
      "反常积分收敛"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      264
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-b6718d47f650cf24bfd9b4b0",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-7",
    "sectionId": "5-7",
    "number": "2",
    "title": "习题5-7第2题",
    "stemMd": "用$\\Gamma$函数表示$\\int_0^{\\infty}e^{-x^\\alpha}dx$，$\\alpha>0$。",
    "answerMd": "$\\frac1\\alpha\\Gamma(1/\\alpha)$。",
    "analysisMd": "令 $t=x^\\alpha$，$dx=\\alpha^{-1}t^{1/\\alpha-1}dt$，故原积分为 $\\alpha^{-1}\\int_0^\\infty t^{1/\\alpha-1}e^{-t}dt=\\alpha^{-1}\\Gamma(1/\\alpha)$。$\\alpha>0$ 保证伽马参数为正。",
    "knowledgePoints": [
      "Gamma函数"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      264
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-fbb72a9c24ee9f85936ae90e",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-7",
    "sectionId": "5-7",
    "number": "3",
    "title": "习题5-7第3题",
    "stemMd": "利用$\\Gamma$函数性质计算：(1)$\\Gamma(5/2)$；(2)$\\Gamma(9/2)$。",
    "answerMd": "(1)$\\frac{3\\sqrt\\pi}{4}$；(2)$\\frac{105\\sqrt\\pi}{16}$。",
    "analysisMd": "由 $\\Gamma(s+1)=s\\Gamma(s)$ 和 $\\Gamma(1/2)=\\sqrt\\pi$，有 $\\Gamma(5/2)=(3/2)(1/2)\\sqrt\\pi=3\\sqrt\\pi/4$，$\\Gamma(9/2)=(7/2)(5/2)(3/2)(1/2)\\sqrt\\pi=105\\sqrt\\pi/16$。",
    "knowledgePoints": [
      "Gamma递推"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      264
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-8c3210a8002ea6bb8ab7e83f",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-7",
    "sectionId": "5-7",
    "number": "4",
    "title": "习题5-7第4题",
    "stemMd": "证明$\\int_0^{\\infty}x^pe^{-x^2}dx=\\frac12\\Gamma((p+1)/2)$，其中$p>-1$。",
    "answerMd": "令$t=x^2$即可得到右式。",
    "analysisMd": "令 $t=x^2$，则 $x^pdx=\\frac12t^{(p-1)/2}dt$。积分为 $\\frac12\\int_0^\\infty t^{(p+1)/2-1}e^{-t}dt=\\frac12\\Gamma((p+1)/2)$。条件 $p>-1$ 保证零端收敛，无穷端由指数衰减保证收敛。",
    "knowledgePoints": [
      "Gamma积分"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      264
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-3657d2dd5f3c00e7f4ac34bc",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-7",
    "sectionId": "5-7",
    "number": "5",
    "title": "习题5-7第5题",
    "stemMd": "用$\\Gamma$函数表示$\\int_0^{\\infty}x^ne^{-a^2x^2}dx$，$a>0,n\\ge0$。",
    "answerMd": "$\\frac1{2a^{n+1}}\\Gamma((n+1)/2)$。",
    "analysisMd": "令 $t=a^2x^2$，得到 $x^ndx=\\frac1{2a^{n+1}}t^{(n-1)/2}dt$。按伽马积分定义即得 $\\Gamma((n+1)/2)/(2a^{n+1})$。",
    "knowledgePoints": [
      "Gamma换元"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      265
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-a3b23bf014f123ce17d48e73",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "习题5-7",
    "sectionId": "5-7",
    "number": "6",
    "title": "习题5-7第6题",
    "stemMd": "计算：(1)$\\int_2^{\\infty}xe^{-(x-2)^2}dx$；(2)$\\int_0^{\\infty}x^{2n+1}e^{-x^2}dx$；(3)$\\int_0^{\\infty}x^{2m}e^{-x^2}dx$。 其中 $n,m$ 为非负整数。",
    "answerMd": "(1)$\\frac12(2\\sqrt\\pi+1)$；(2)$n!/2$；(3)$\\frac{(2m-1)!!}{2^{m+1}}\\sqrt\\pi$。",
    "analysisMd": "(1)令 $u=x-2$，原积分为 $\\int_0^\\infty ue^{-u^2}du+2\\int_0^\\infty e^{-u^2}du=1/2+\\sqrt\\pi$。\n\n(2)令 $u=x^2$，原积分为 $\\frac12\\Gamma(n+1)=n!/2$。\n\n(3)同样换元得 $\\frac12\\Gamma(m+1/2)$，递推为 $(2m-1)!!\\sqrt\\pi/2^{m+1}$，约定 $(-1)!!=1$。",
    "knowledgePoints": [
      "Gamma计算"
    ],
    "difficulty": "中等",
    "type": "综合",
    "sourcePages": [
      265
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-3761174904c3cc97aed1cb72",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "1",
    "title": "复习题五第1题",
    "stemMd": "填空：(1)连续$f$满足$\\int_0^{x^2(x+1)}f(t)dt=x$求$f(2)$；(2)$\\int_{-1/2}^{1/2}\\ln\\frac{1-x}{1+x}\\arcsin\\sqrt{1-x^2}dx$；(3)$f(x)=\\int_{-1}^1|t-x|e^tdt$在$[-1,1]$最大值；(4)$f(a)=f(b)=0,\\int_a^bf^2=1$求$\\int_a^bxf f'dx$；(5)$\\int_0^\\pi(f+f'')\\sin xdx=5,f(\\pi)=2$求$f(0)$；(6)$y=x+1/x,x=2,y=2$围成面积；(7)求$[\\int_0^x t f(x^2-t^2)dt]'$；(8)$F(x)=\\int_1^x(2-t^{-1/2})dt$单调减区间；(9)$\\int_0^\\infty dx/(x^2+4x+8)$。",
    "answerMd": "(1)$1/5$；(2)$0$；(3)$f(-1)=e+e^{-1}$；(4)$-1/2$；(5)$3$；(6)$\\ln2-1/2$；(7)$xf(x^2)$；(8)单调减区间为 $(0,1/4)$（可含右端点）；(9)$\\pi/8$。",
    "analysisMd": "(1)微分$\\int_0^{x^2(x+1)}f(t)dt=x$得$f(x^2(x+1))(3x^2+2x)=1$，令 $x=1$ 得 $f(2)=1/5$。(2)对数因子奇、反正弦因子偶，积为奇函数，积分$0$。(3)$|t-x|$关于$x$凸，最大值在端点；$f(-1)=\\int_{-1}^1(t+1)e^tdt=e+e^{-1}$。(4)分部积分得$\\int_a^b xff'dx=\\frac12[xf^2]_a^b-\\frac12\\int_a^bf^2dx=-1/2$。(5)两次分部积分后题设化为$5=2+f(0)$，故$f(0)=3$。(6)曲线与水平线相切于 $x=1$，右边界为 $x=2$，面积$\\int_1^2(x+x^{-1}-2)dx=\\ln2-1/2$。(7)令$u=x^2-t^2$，积分为$\\frac12\\int_0^{x^2}f(u)du$，导数$xf(x^2)$。(8)$F'=2-x^{-1/2}$，故在 $(0,1/4)$ 导数为负，在 $(1/4,\\infty)$ 为正。(9)配方积分为$\\frac12[\\arctan((x+2)/2)]_0^\\infty=\\pi/8$。 第(3)问另一端点为 $f(1)=e-3/e$，小于 $f(-1)$。第(1)问按 $x=1$ 附近成立的题设求值；若要求该恒等式在整个实轴成立，则 $x=0$ 求导会矛盾。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      265
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-d6b0cb4cddbe09d162780dc4",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "2",
    "title": "复习题五第2题",
    "stemMd": "选择题（每小问选一项）。\n\n(1)在 $[a,b]$ 上 $f>0,f'<0,f''>0$，令 $S_1=\\int_a^bf(x)dx$，$S_2=f(b)(b-a)$，$S_3=[f(a)+f(b)](b-a)/2$。A：$S_1<S_2<S_3$；B：$S_2<S_1<S_3$；C：$S_3<S_1<S_2$；D：$S_2<S_3<S_1$。\n\n(2)$f$ 在 $[-a,a]$ 连续，$\\int_{-a}^af(x)dx$ 等于哪项？A：0；B：$2\\int_0^af(x)dx$；C：$\\int_0^a[f(x)+f(-x)]dx$；D：$\\int_0^a[f(x)-f(-x)]dx$。\n\n(3)连续函数满足 $f(x)=\\int_0^{2x}f(t/2)dt+\\ln2$，则 $f(x)$ 等于哪项？A：$e^x\\ln2$；B：$e^{2x}\\ln2$；C：$e^x+\\ln2$；D：$e^{2x}+\\ln2$。\n\n(4)$f(x)=\\int_0^{\\sin x}\\sin(t^2)dt$，$g(x)=x^3+x^4$。当 $x\\to0$ 时，$f$ 是 $g$ 的哪类无穷小？A：等价；B：同阶但非等价；C：高阶；D：低阶。\n\n(5)$f(x)=x^2$（$0\\le x\\le1$），$f(x)=2-x$（$1<x\\le2$），$F(x)=\\int_0^xf(t)dt$。四个选项在 $[0,1]$ 都为 $x^3/3$；在 $(1,2]$ 的表达式分别为：A：$1/3+2x-x^2/2$；B：$-7/6+2x-x^2/2$；C：$x^3/3+2x-x^2/2$；D：$2x-x^2/2$。\n\n(6)令 $M=\\int_{-\\pi/2}^{\\pi/2}\\frac{\\sin x\\cos^2x}{1+x^2}dx$，$N=\\int_{-\\pi/2}^{\\pi/2}(\\sin^3x+\\cos^4x)dx$，$P=\\int_{-\\pi/2}^{\\pi/2}(x^2\\sin^3x-\\cos^4x)dx$。A：$N<P<M$；B：$M<P<N$；C：$N<M<P$；D：$P<M<N$。\n\n(7)$f,g$ 在实轴可导且处处 $f(x)<g(x)$，必有哪项？A：$f(-x)>g(-x)$；B：$f'(x)<g'(x)$；C：$\\lim_{x\\to x_0}f(x)<\\lim_{x\\to x_0}g(x)$（$x_0$ 为实数）；D：$\\int_0^xf(t)dt<\\int_0^xg(t)dt$。\n\n(8)双纽线 $(x^2+y^2)^2=x^2-y^2$ 所围面积为哪项？A：$2\\int_0^{\\pi/4}\\cos2\\theta d\\theta$；B：$4\\int_0^{\\pi/4}\\cos2\\theta d\\theta$；C：$2\\int_0^{\\pi/4}\\sqrt{2\\theta}d\\theta$；D：$\\frac12\\int_0^{\\pi/4}(\\cos2\\theta)^2d\\theta$。\n\n(9)连续函数在 $[a,b]$ 上满足 $g<f<m$（$m$ 为常数），由 $y=g(x),y=f(x),x=a,x=b$ 所围区域绕 $y=m$ 旋转。体积是哪项？A：$\\pi\\int_a^b(2m-f+g)(f-g)dx$；B：$\\pi\\int_a^b(2m-f-g)(f-g)dx$；C：$\\pi\\int_a^b(m-f+g)(f-g)dx$；D：$\\pi\\int_a^b(m-f-g)(f-g)dx$。\n\n(10)连续函数 $f$ 的原函数为 $F$（奇偶性在关于0对称的区间讨论）。A：$f$ 为奇函数则 $F$ 必为偶函数；B：$f$ 为偶函数则 $F$ 必为奇函数；C：$f$ 为周期函数则 $F$ 必为周期函数；D：$f$ 单调增则 $F$ 必单调增。",
    "answerMd": "(1)B；(2)C；(3)B；(4)B；(5)B；(6)D；(7)C；(8)A；(9)B；(10)A。",
    "analysisMd": "(1)递减性给出右端矩形面积小于积分；严格凸性给出积分小于梯形面积，选B。\n\n(2)负半轴用 $x=-t$ 换元，再与正半轴合并，选C。\n\n(3)求导得 $f'=2f$，代 $x=0$ 得 $f(0)=\\ln2$，故 $f=e^{2x}\\ln2$，选B。\n\n(4)$\\sin(t^2)\\sim t^2$，故 $f(x)\\sim(\\sin x)^3/3\\sim x^3/3$，而 $g(x)\\sim x^3$；比值趋于 $1/3$，选B。\n\n(5)第二段必须加上第一段的积分 $1/3$：$F=1/3+\\int_1^x(2-t)dt=-7/6+2x-x^2/2$，选B。\n\n(6)奇函数部分积分为0，故 $M=0$，$N=3\\pi/8>0$，$P=-3\\pi/8$，选D。\n\n(7)可导保证连续，有限点极限分别为 $f(x_0),g(x_0)$，所以C正确。函数值大小不决定导数大小；D在 $x<0$ 时不等号反向，$x=0$ 时等号成立。\n\n(8)极坐标方程 $\\rho^2=\\cos2\\theta$，第一象限面积为 $\\frac12\\int_0^{\\pi/4}\\cos2\\theta d\\theta$，乘4得A。\n\n(9)圆环外、内半径为 $m-g,m-f$，平方差为 $(2m-f-g)(f-g)$，选B。\n\n(10)奇函数的从0积分是偶函数，加常数仍为偶函数，A正确。B忽略积分常数；C可用 $f=1$ 反驳；D可用 $f=x$ 在负半轴反驳。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      265,
      266,
      267
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-db2ab638d82a61347799e8f7",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "3",
    "title": "复习题五第3题",
    "stemMd": "计算：(1)$\\int_0^\\pi x\\sin^6x\\cos^4x dx$；(2)$\\int_0^{\\pi/4}\\frac{x\\sec^2x}{(1+\\tan x)^2}dx$；(3)$\\int_{-\\pi/4}^{\\pi/4}\\frac{\\sin^2x}{1+e^{-x}}dx$；(4)$\\int_a^b|2x-a-b|dx$。",
    "answerMd": "(1)$3\\pi^2/512$；(2)$\\frac14\\ln2$；(3)$\\pi/8-1/4$；(4)$(b-a)^2/2$。",
    "analysisMd": "(1)令 $h=\\sin^6x\\cos^4x$，由 $h(\\pi-x)=h(x)$ 得 $I=(\\pi/2)\\int_0^\\pi hdx=\\pi\\int_0^{\\pi/2}h dx$。偶次幂递推给 $\\int_0^{\\pi/2}h dx=\\frac{5!!3!!}{10!!}\\frac\\pi2=3\\pi/512$，故 $I=3\\pi^2/512$。\n\n(2)分部积分，取 $dv=\\sec^2x(1+\\tan x)^{-2}dx$，则 $v=-(1+\\tan x)^{-1}$。原积分为 $-\\pi/8+\\int_0^{\\pi/4}\\frac{\\cos x}{\\sin x+\\cos x}dx$。分子写成 $[(\\cos x-\\sin x)+(\\cos x+\\sin x)]/2$，后项积分为 $\\pi/8$，前项为 $\\ln2/4$。\n\n(3)将 $x,-x$ 配对，因 $1/(1+e^{-x})+1/(1+e^x)=1$，得 $\\int_0^{\\pi/4}\\sin^2x dx=\\pi/8-1/4$。\n\n(4)当 $a<b$ 时在中点分开，两个三角形面积各为 $(b-a)^2/4$，总和 $(b-a)^2/2$。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      267
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-07b827d49988a74b1956240d",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "4",
    "title": "复习题五第4题",
    "stemMd": "$F(x)=\\int_5^x[\\int_2^{y^2}t/\\sin t\\,dt]dy$，求$F''(x)$。",
    "answerMd": "书后按形式求导给出 $F^{\\prime\\prime}(x)=2x^3/\\sin(x^2)$。但原题积分跨越 $\\sin t=0$ 的非可积奇点，按通常定积分定义并不能在包含外层下限5的区间定义 $F$。",
    "analysisMd": "原题保留原书写法。形式上先得 $F'(x)=\\int_2^{x^2}t/\\sin t\\,dt$，再由链式法则得 $2x^3/\\sin(x^2)$，这解释书后答案的来历。\n\n严格性检查：当 $y$ 在5附近时，内层从2到 $y^2$ 跨过 $\\pi,2\\pi,\\ldots$，每个非零整数倍 $\\pi$ 都是简单极点，通常反常积分不收敛。因此不能把这个形式答案当作原式真实存在的二阶导数，也不能仅附上 $\\sin(x^2)\\ne0$ 就消除问题。若把外层下限改为1，并限制 $0<x<\\sqrt\\pi$，内层积分区间不跨越极点，上述求导才在该修改后的问题中有效。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      267
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-2b4278762c38f9f56561e284",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "5",
    "title": "复习题五第5题",
    "stemMd": "求$\\frac d{dx}[\\int_0^x(x-t)f'(t)dt]$。",
    "answerMd": "$f(x)-f(0)$。",
    "analysisMd": "莱布尼茨公式给$\\frac d{dx}\\int_0^x(x-t)f'(t)dt=\\int_0^xf'(t)dt=f(x)-f(0)$。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      267
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-7d74ec6be6e8ab5caf455790",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "6",
    "title": "复习题五第6题",
    "stemMd": "已知连续函数 $g(x)$ 满足 $g(1)=5$，$\\int_0^1g(x)dx=2$，且 $f(x)=\\frac12\\int_0^x g(t)(x-t)^2dt$。证明 $f'(x)=x\\int_0^xg(t)dt-\\int_0^xtg(t)dt$，并求 $f''(1),f'''(1)$。",
    "answerMd": "$f''(1)=2$，$f'''(1)=5$。",
    "analysisMd": "对变上限积分求导，上限边界项因 $(x-t)^2=0$ 消失，得到 $f'(x)=\\int_0^xg(t)(x-t)dt=x\\int_0^xg(t)dt-\\int_0^xtg(t)dt$。再次求导时两项 $xg(x)$ 抵消，故 $f''(x)=\\int_0^xg(t)dt$，$f'''(x)=g(x)$。代入1得2和5。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      267
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-b0989fbed48e8fc02078b6fb",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "7",
    "title": "复习题五第7题",
    "stemMd": "$f(x)=\\int_0^x\\frac{3t+1}{t^2-t+1}dt$，求在$[0,1]$上的最小值和最大值。",
    "answerMd": "最小值$f(0)=0$；最大值$f(1)=\\frac{5\\sqrt3}{9}\\pi$。",
    "analysisMd": "被积函数在$[0,1]$上为正，因此$df/dx>0$，$f$递增，最小值$f(0)=0$。最大值为$\\int_0^1(3t+1)/(t^2-t+1)dt$。写$3t+1=\\frac32(2t-1)+\\frac52$并积分，得$\\frac{5\\pi}{3\\sqrt3}=\\frac{5\\sqrt3\\pi}{9}$。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      267
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-16796c60b2d90cac612adca9",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "8",
    "title": "复习题五第8题",
    "stemMd": "$y=\\int_0^x(t-1)(t-2)^2dt$，求极值和拐点。",
    "answerMd": "极小值$y(1)=-17/12$；拐点$(4/3,-112/81)$、$(2,-4/3)$。",
    "analysisMd": "一阶导数为$(x-1)(x-2)^2$，在$x=1$由负变正，故极小值$y(1)=-17/12$。二阶导数为$(x-2)(3x-4)$，在$4/3,2$变号；代入原函数得拐点纵坐标$-112/81,-4/3$。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      267
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-78f72572274f85408dc236f7",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "9",
    "title": "复习题五第9题",
    "stemMd": "计算$\\int_0^{\\pi/2}\\frac{f(\\sin x)}{\\sec x}dx$，其中$f(x)=\\int_x^1\\frac{\\sin(\\pi t/2)}t dt$。",
    "answerMd": "$2/\\pi$。",
    "analysisMd": "令$u=\\sin x$，原积分化为$\\int_0^1f(u)du$。交换积分次序得$\\int_0^1\\int_u^1\\sin(\\pi t/2)/t\\,dtdu=\\int_0^1\\sin(\\pi t/2)dt=2/\\pi$。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      267
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-0c0de4954f16be993f2b6a3a",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "10",
    "title": "复习题五第10题",
    "stemMd": "证明$\\int_0^{\\pi/2}\\sin^mx\\cos^mx dx=2^{-m}\\int_0^{\\pi/2}\\cos^mx dx$。 其中 $m$ 为正整数。",
    "answerMd": "用$\\sin x\\cos x=\\frac12\\sin2x$及换元$u=2x$证明。",
    "analysisMd": "左端为$2^{-m}\\int_0^{\\pi/2}\\sin^m(2x)dx$。令$u=2x$并利用$\\sin u$关于$\\pi/2$对称，再令$u=\\pi/2-x$，得到右端。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      267
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-071bb05d2ef3211d4c47295a",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "11",
    "title": "复习题五第11题",
    "stemMd": "$I_n=\\int_0^{\\pi/4}\\tan^nx dx$，证明$I_n+I_{n-2}=1/(n-1)$及$1/[2(n+1)]<I_n<1/[2(n-1)]$。 其中 $n$ 为大于1的整数。",
    "answerMd": "由$\\tan^{n-2}x(1+\\tan^2x)=\\tan^{n-2}x\\sec^2x$积分得递推；上下界由$0<\\tan x<1$估计。",
    "analysisMd": "令$u=\\tan x$，则$I_n=\\int_0^1u^n/(1+u^2)du$，故$I_n+I_{n-2}=\\int_0^1u^{n-2}du=1/(n-1)$。又$1/(1+u^2)>1/2$给下界$1/[2(n+1)]$，而$1+u^2>2u$给$I_n<1/(2n)<1/[2(n-1)]$。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      268
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-a772a7ff3ac5b36358aa967c",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "12",
    "title": "复习题五第12题",
    "stemMd": "设 $g(x)=\\int_0^{\\sin x}f(tx^2)dt$，$f$ 在实轴连续且 $f(0)=2$。(1)求 $g'(x)$；(2)讨论 $g'(x)$ 的连续性。",
    "answerMd": "$g'(0)=2$；$x\\ne0$ 时，$g'(x)=\\frac{f(x^2\\sin x)(2\\sin x+x\\cos x)}x-\\frac2{x^3}\\int_0^{x^2\\sin x}f(u)du$。导函数在整个实轴连续，无须假设 $f$ 可导。",
    "analysisMd": "记 $A=x^2\\sin x$。$x\\ne0$ 时换元得 $g(x)=x^{-2}\\int_0^Af(u)du$，由连续函数原函数定理和乘积求导得到答案。\n\n在0处，$g(0)=0$，积分中值定理给 $g(x)=\\sin x\\,[2+o(1)]$，故 $g'(0)=2$。再用 $f(A)=2+o(1)$ 和 $\\int_0^Af(u)du=A[2+o(1)]$ 代入 $x\\ne0$ 的导数表达式：第一项趋于6，第二项趋于4，相减得2。因此导数在0连续；其余点由表达式的连续性直接得到。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      268
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-4d4905ec6585be7e75a4a6b2",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "13",
    "title": "复习题五第13题",
    "stemMd": "正方形 $D=\\{(x,y):0\\le x\\le1,0\\le y\\le1\\}$。$S(t)$ 表示位于直线 $x+y=t$ 左下方的部分面积，$t\\ge0$。求 $f(x)=\\int_0^xS(t)dt$（$x\\ge0$）。",
    "answerMd": "$$\nf(x)=\\begin{cases}x^3/6,&0\\le x\\le1,\\\\-x^3/6+x^2-x+1/3,&1<x\\le2,\\\\x-1,&x>2.\\end{cases}\n$$",
    "analysisMd": "当 $0\\le t\\le1$ 时左下三角形面积为 $t^2/2$；当 $1<t\\le2$ 时减去右上三角形得 $S(t)=1-(2-t)^2/2$；$t>2$ 时 $S=1$。第一段积分得 $x^3/6$，第二段为 $1/6+\\int_1^x[1-(2-t)^2/2]dt=-x^3/6+x^2-x+1/3$。在2处值为1，故最后为 $1+\\int_2^x1dt=x-1$。两连接点的函数值、导数都连续。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      268
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-6951e92d85dc51cb4a6d986c",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "14",
    "title": "复习题五第14题",
    "stemMd": "设 $f,g$ 在 $[a,b]$ 连续，$a<b$。证明$[\\int_a^bf(x)g(x)dx]^2\\le\\int_a^bf^2\\int_a^bg^2$。",
    "answerMd": "对任意$\\lambda$有$\\int_a^b(f+\\lambda g)^2dx\\ge0$，其关于$\\lambda$的判别式不正，得结论。",
    "analysisMd": "记 $A=\\int_a^bf^2dx,B=\\int_a^bg^2dx,C=\\int_a^bfgdx$。若 $B=0$，连续性推出 $g\\equiv0$，两边均为0。若 $B>0$，由 $\\int_a^b(f+\\lambda g)^2dx=A+2C\\lambda+B\\lambda^2\\ge0$ 对所有实数 $\\lambda$ 成立，判别式 $4C^2-4AB\\le0$，即得所证。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      268
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-05b5a6b6861dec484200bcda",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "15",
    "title": "复习题五第15题",
    "stemMd": "设 $f$ 在 $[0,1]$ 有连续导数，$f(1)=0,\\int_0^1f^2=1$。求$\\int_0^1xf f'dx$并证$\\int_0^1x^2f^2dx\\int_0^1(f')^2dx\\ge1/4$。",
    "answerMd": "(1)$-1/2$；(2)由第14题柯西不等式应用于 $xf$ 与 $f^{\\prime}$ 得乘积不小于 $1/4$。",
    "analysisMd": "分部积分得 $\\int_0^1xff'dx=\\frac12[xf^2]_0^1-\\frac12\\int_0^1f^2dx=-1/2$。再由 $[\\int_0^1(xf)f'dx]^2\\le(\\int_0^1x^2f^2dx)(\\int_0^1(f')^2dx)$，左边为 $1/4$，即得结论。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      268
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-1da49a933c2bc72ced95c4ee",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "16",
    "title": "复习题五第16题",
    "stemMd": "$f$在$[1/2,2]$可微且$\\int_1^2f(x)/x^2dx=4f(1/2)$，证存在$\\xi$使$\\xi f'(\\xi)-2f(\\xi)=0$。",
    "answerMd": "构造$F(x)=f(x)/x^2$并用积分中值定理和罗尔定理。",
    "analysisMd": "令 $F(x)=f(x)/x^2$，题设即 $\\int_1^2F(x)dx=F(1/2)$。连续性和积分中值定理给 $c\\in(1,2)$ 使 $F(c)=F(1/2)$（若 $F$ 恒定亦可任选 $c$）。在 $[1/2,c]$ 用罗尔定理，存在 $\\xi\\in(1/2,c)$ 使 $F'(\\xi)=[\\xi f'(\\xi)-2f(\\xi)]/\\xi^3=0$。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      268
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-92b90fe3be47ee8d87921272",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "17",
    "title": "复习题五第17题",
    "stemMd": "设 $f$ 在 $[0,\\infty)$ 可导，$f(0)=1$且$f'(x)+f(x)-\\frac1{x+1}\\int_0^xf(t)dt=0$。求$f'$并证$e^{-x}\\le f(x)\\le1$。（$x\\ge0$）。",
    "answerMd": "$f'(x)=-e^{-x}/(x+1)$；当 $x\\ge0$ 时 $e^{-x}\\le f(x)\\le1$。",
    "analysisMd": "题设给 $f'=-f+(x+1)^{-1}\\int_0^xf$，所以 $f'$ 可导。记 $H=\\int_0^xf$，则 $H=(x+1)(f'+f)$，求导并消去 $f$ 得 $(x+1)f''+(x+2)f'=0$，即 $[(x+1)e^xf']'=0$。由原方程 $f'(0)=-1$，得 $f'=-e^{-x}/(x+1)$，从而 $f=1-\\int_0^xe^{-t}/(t+1)dt$。对 $t\\ge0$ 有 $0<e^{-t}/(t+1)\\le e^{-t}$，积分后得 $e^{-x}\\le f\\le1$。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      268
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-8f80238adad8624b2f225f72",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "18",
    "title": "复习题五第18题",
    "stemMd": "$f$在$[-a,a]$二阶连续可导且$f(0)=0$。(1)写带拉格朗日余项的一阶麦克劳林式；(2)证存在$\\eta$使$a^3f''(\\eta)=3\\int_{-a}^af(x)dx$。 其中 $a>0$。",
    "answerMd": "(1)$f(x)=f'(0)x+f''(\\xi)x^2/2$；(2)对余项积分并用积分中值定理。",
    "analysisMd": "(1)泰勒公式给 $f(x)=f'(0)x+f''(\\xi_x)x^2/2$，$\\xi_x$ 位于0与 $x$ 之间。(2)设 $m=\\min_{[-a,a]}f''$，$M=\\max_{[-a,a]}f''$，于是 $mx^2/2\\le f(x)-f'(0)x\\le Mx^2/2$。积分消去奇函数项后得 $ma^3/3\\le\\int_{-a}^af\\le Ma^3/3$。由 $f''$ 连续及介值定理，存在 $\\eta\\in[-a,a]$ 使 $f''(\\eta)=3\\int_{-a}^af/a^3$。这样不需要把依赖于 $x$ 的泰勒中间点当作连续函数。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      268
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-4f68918a2fa55f253f1414d3",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "19",
    "title": "复习题五第19题",
    "stemMd": "设 $f$ 在 $[0,1]$ 非负连续。(1)证明存在 $x_0\\in(0,1)$，使 $[0,x_0]$ 上高为 $f(x_0)$ 的矩形面积等于 $[x_0,1]$ 上曲边梯形面积；(2)若在 $(0,1)$ 内可导且 $f'(x)>-2f(x)/x$，证明 $x_0$ 唯一。",
    "answerMd": "令两面积之差为连续函数，端点异号得存在；对差函数求导并用条件得严格单调，故唯一。",
    "analysisMd": "令 $H(x)=x\\int_x^1f(t)dt$，则 $H(0)=H(1)=0$。罗尔定理保证某个 $x_0\\in(0,1)$ 满足 $H'(x_0)=\\int_{x_0}^1f(t)dt-x_0f(x_0)=0$，这正是两面积相等，且在 $f\\equiv0$ 的情形仍然成立。第二问令 $D(x)=xf(x)-\\int_x^1f(t)dt$，有 $D'=2f+xf'>0$，所以内点零点至多一个，结合第一问即唯一。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      268
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-4797ba7f6bf06272a961a8b5",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "20",
    "title": "复习题五第20题",
    "stemMd": "设 $f$ 在 $[0,\\pi]$ 连续，$\\int_0^\\pi f=0,\\int_0^\\pi f\\cos x=0$，证存在两个不同点使$f$为0。（两个点均在 $(0,\\pi)$ 内）。",
    "answerMd": "反证$f$至多一个零点，则按符号和余弦正负区间积分矛盾。",
    "analysisMd": "若 $f\\equiv0$，结论显然。否则反设内点至多一个零点。由积分为0，连续函数必须取正负两种值，故内点恰有一个零点 $c$，两侧各自不变号且彼此异号。$\\cos x-\\cos c$ 在 $c$ 两侧也异号，于是 $f(x)(\\cos x-\\cos c)$ 同号且不恒为0，其积分非零。但题设给该积分等于 $\\int_0^\\pi f\\cos xdx-\\cos c\\int_0^\\pi fdx=0$，矛盾。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      268
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-600e2ff218535e573a548f33",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "21",
    "title": "复习题五第21题",
    "stemMd": "某立体上下底面平行，高为 $h>0$，垂直高度方向的截面积 $S(z)$ 为 $z$ 的二次多项式。设上下底面积为 $B_1,B_2$，中截面积为 $M$，证明 $V=h(B_1+4M+B_2)/6$。",
    "answerMd": "将$S$写成二次插值式并在区间积分，得到辛普森公式。",
    "analysisMd": "设 $S(z)=Az^2+Bz+C$，$0\\le z\\le h$，则 $B_1=C$，$M=Ah^2/4+Bh/2+C$，$B_2=Ah^2+Bh+C$。故 $h(B_1+4M+B_2)/6=Ah^3/3+Bh^2/2+Ch=\\int_0^hS(z)dz=V$。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      268
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-e46c8819f42113c3b7440d14",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "22",
    "title": "复习题五第22题",
    "stemMd": "$D_1$ 由 $y=2x^2,x=a,x=2,y=0$ 围成，$D_2$ 由 $y=2x^2,y=0,x=a$ 围成，$0<a<2$。(1)求 $D_1$ 绕 $x$ 轴的体积 $V_1$ 与 $D_2$ 绕 $y$ 轴的体积 $V_2$；(2)求 $V_1+V_2$ 最大时的 $a$ 与最大值。",
    "answerMd": "$V_1=4\\pi(32-a^5)/5$，$V_2=\\pi a^4$；当 $a=1$ 时和最大，为 $129\\pi/5$。",
    "analysisMd": "$V_1=\\pi\\int_a^2(2x^2)^2dx=4\\pi(32-a^5)/5$。$V_2=2\\pi\\int_0^ax(2x^2)dx=\\pi a^4$。和函数导数为 $4\\pi a^3(1-a)$，在 $(0,1)$ 为正、$(1,2)$ 为负，因此最大值在1处，为 $4\\pi\\cdot31/5+\\pi=129\\pi/5$。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      269
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-94f164f6a45a3e3e78e6a2e1",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "23",
    "title": "复习题五第23题",
    "stemMd": "$f'$在$[a,b]$单调增，证$\\int_a^bf\\le\\frac{b-a}2[f(a)+f(b)]$。",
    "answerMd": "凸函数梯形不等式。",
    "analysisMd": "$f'$ 单调增意味着 $f$ 为凸函数。令 $x=(1-t)a+tb$，$0\\le t\\le1$，则 $f(x)\\le(1-t)f(a)+tf(b)$。对 $t$ 积分并乘以 $b-a>0$，得到 $\\int_a^bf(x)dx\\le(b-a)[f(a)+f(b)]/2$。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      269
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-5ba3b6df4c806a9a5978e667",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "24",
    "title": "复习题五第24题",
    "stemMd": "$f'$在$[0,a]$连续，证$|f(0)|\\le a^{-1}\\int_0^a|f|+\\int_0^a|f'|$。",
    "answerMd": "由$f(0)=f(x)-\\int_0^xf'(t)dt$取绝对值后积分平均。",
    "analysisMd": "对任意 $x\\in[0,a]$，$f(0)=f(x)-\\int_0^xf'(t)dt$，所以 $|f(0)|\\le|f(x)|+\\int_0^a|f'(t)|dt$。在 $x\\in[0,a]$ 上积分，再除以 $a>0$，即得不等式。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      269
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-9df876701011e3ef251e9a02",
    "chapter": "05",
    "chapterTitle": "定积分及其应用",
    "section": "复习题五",
    "sectionId": "review-5",
    "number": "25",
    "title": "复习题五第25题",
    "stemMd": "设 $f$ 在 $[0,1]$ 具有连续一阶导数，$f(0)=f(1)=1,\\int_0^1f=0$。证明：(1)$(0,1)$内至少两个零点；(2)存在$\\xi$使$f'(\\xi)+f(\\xi)=0$。",
    "answerMd": "(1)积分为零与端点正值迫使函数在内部先后变号；(2)对$e^xf(x)$应用罗尔/积分中值定理。",
    "analysisMd": "由端点为1和连续性，若内部处处非负，则积分必为正，与题设矛盾。所以存在 $c\\in(0,1)$ 使 $f(c)<0$。介值定理分别在 $[0,c],[c,1]$ 给出零点 $u<v$。令 $F(x)=e^xf(x)$，$F(u)=F(v)=0$，罗尔定理给 $\\xi\\in(u,v)$ 使 $F'(\\xi)=e^\\xi[f'(\\xi)+f(\\xi)]=0$，即得第二问。",
    "knowledgePoints": [
      "定积分综合"
    ],
    "difficulty": "较难",
    "type": "综合",
    "sourcePages": [
      269
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-597fa4d1516bc40d4519e5de",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-1",
    "sectionId": "6-1",
    "number": "1",
    "title": "习题6-1 第1题",
    "stemMd": "判断下列微分方程的阶数：$(1)\\ x y''-y'+xe^x=0$；$(2)\\ xy\\,dx+(x+y)e^xdy=0$；$(3)\\ (y'')^4-5y'-4y=e^x\\sin x$；$(4)\\ x^2y'''+y'y''=1+x$。",
    "answerMd": "(1)2阶；(2)1阶；(3)2阶；(4)3阶。",
    "analysisMd": "阶数取未知函数导数的最高阶：$(1)$最高出现$y''$；$(2)$仅含$dy$；$(3)$最高为$y''$（幂次不改变阶）；$(4)$最高为$y'''$。",
    "knowledgePoints": [
      "方程阶数"
    ],
    "difficulty": "综合",
    "type": "判断",
    "sourcePages": [
      273
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-9b965a81d36f8aecd94fc620",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-1",
    "sectionId": "6-1",
    "number": "2",
    "title": "习题6-1 第2题",
    "stemMd": "验证下列函数是否为相应方程的解，若是指出是否为通解：$(1)\\ xy'-2y=0,\\ y=5x^2$；$(2)\\ y''-y^2=x^2,\\ y=1/x$；$(3)\\ (x-2y)y'=2x-y,\\ x^2-xy+y^2=C$。",
    "answerMd": "$(1)$是解；$(2)$不是解；$(3)$是通解。",
    "analysisMd": "$(1)$代$y=5x^2,y'=10x$得$x(10x)-2(5x^2)=0$，成立，但一阶方程通解为$y=Cx^2$，给定函数是特解。$(2)$代$y=1/x$得$y''-y^2=2/x^3-1/x^2\\ne x^2$，不是解。$(3)$对隐式式求导得$(2x-y)+(2y-x)y'=0$，整理为题给方程；含一个任意常数且为一阶方程，故为通解。",
    "knowledgePoints": [
      "解的验证",
      "通解"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      273
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-7e764a96e9f22aaa4f731c71",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-1",
    "sectionId": "6-1",
    "number": "3",
    "title": "习题6-1 第3题",
    "stemMd": "验证$y=C/x$是$xy'+y=0$的通解，并求满足$y(1)=1$的特解。",
    "answerMd": "通解$y=C/x$；特解$y=1/x$。",
    "analysisMd": "$y'=-C/x^2$，所以$xy'+y=-C/x+C/x=0$。任意常数$C$出现且方程一阶，故为通解；代$y(1)=1$得$C=1$。 解区间须不跨越 $x=0$；初值对应 $x>0$。",
    "knowledgePoints": [
      "初值问题"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      273
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-1d235e67f31e637c760811db",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-1",
    "sectionId": "6-1",
    "number": "4",
    "title": "习题6-1 第4题",
    "stemMd": "曲线过点$A(e,2)$，且曲线上任意点的切线斜率等于该点横坐标的倒数，求曲线方程。",
    "answerMd": "$y=\\ln x+1$（$x>0$）。",
    "analysisMd": "斜率条件给$dy/dx=1/x$，积分得$y=\\ln x+C$；代$(e,2)$得$2=1+C$，所以$C=1$。",
    "knowledgePoints": [
      "可分离方程"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      273
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-773cbc35411b3b1d2ecaee63",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-1",
    "sectionId": "6-1",
    "number": "5",
    "title": "习题6-1 第5题",
    "stemMd": "确定参数使初始条件成立：$(1)\\ x^2-y^2=C,\\ y|_{x=0}=5$；$(2)\\ y=(C_1+C_2x)e^{2x},\\ y|_{x=0}=0,\\ y'|_{x=0}=1$。",
    "answerMd": "$(1)\\ C=-25$；$(2)\\ C_1=0,C_2=1$。",
    "analysisMd": "$(1)$代$x=0,y=5$得$-25=C$。$(2)$先由$y(0)=C_1=0$，再求$y'=e^{2x}[C_2+2(C_1+C_2x)]$，代$x=0$得$C_2=1$。",
    "knowledgePoints": [
      "初始条件"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      273
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-d0dc5dbafaa2a361294cc8ce",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-2",
    "sectionId": "6-2",
    "number": "1",
    "title": "习题6-2 第1题",
    "stemMd": "求可分离变量方程通解：$(1)y'=e^{x-y}$；$(2)xy\\,dx+(x+1)dy=0$；$(3)y-xy'=a(y^2+y')$（$a\\ne0$）；$(4)3e^x\\tan y\\,dx+(1-e^x)\\sec^2y\\,dy=0$；$(5)x(1+y)+y'(y-xy)=0$；$(6)(e^{x+y}-e^x)dx+(e^{x+y}+e^y)dy=0$。",
    "answerMd": "$(1)y=\\ln(e^x+C)$；$(2)y=C(1+x)e^{-x}$；$(3)y=C(a+x)(1-ay)$；$(4)\\tan y=C(e^x-1)^3$；$(5)e^{y-x}=C(1+y)(x-1)$；$(6)(e^x+1)(e^y-1)=C$。 第(3)问另有 $y=1/a$，第(5)问另有 $y=-1$。",
    "analysisMd": "(1)$e^ydy=e^xdx$，积分得 $e^y=e^x+C$，故 $y=\\ln(e^x+C)$，需 $e^x+C>0$。\n\n(2)在 $x\\ne-1,y\\ne0$ 处有 $dy/y=-x/(x+1)dx$，积分得 $\\ln|y|=-x+\\ln|x+1|+C$，即 $y=C(x+1)e^{-x}$，$C=0$ 包括零解。\n\n(3)整理为 $(x+a)y'=y(1-ay)$，故 $dy/[y(1-ay)]=dx/(x+a)$。积分得 $y/(1-ay)=C(x+a)$。另有常值解 $y=1/a$；零解已由 $C=0$ 包含。\n\n(4)令 $u=\\tan y$，则 $(1-e^x)u'+3e^xu=0$。分离得 $u'/u=3e^x/(e^x-1)$，故 $u=C(e^x-1)^3$，在 $\\tan y$ 有定义的分支取解。\n\n(5)$y(1-x)y'=-x(1+y)$，所以 $\\frac y{1+y}dy=\\frac x{x-1}dx$。积分得 $y-\\ln|1+y|=x+\\ln|x-1|+C$，整理即 $e^{y-x}=C(1+y)(x-1)$。分离前除去的常值解 $y=-1$ 另列。\n\n(6)左侧恰是 $d[(e^x+1)(e^y-1)]$，所以该乘积等于常数。通解均在原方程有意义的连通区间讨论。",
    "knowledgePoints": [
      "可分离变量"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      283
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-b76ef14a2fc7e3d16a4f5ec4",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-2",
    "sectionId": "6-2",
    "number": "2",
    "title": "习题6-2 第2题",
    "stemMd": "求下列方程满足初始条件的特解：$(1)yy'=3xy^2-x,y(0)=1$；$(2)dy=(1-x+y^2-xy^2)dx,y(0)=1$；$(3)(x^2-1)y'+2xy^2=0,y(0)=1$；$(4)\\frac12e^{-x}dy-\\sin x\\,dx=0,y(0)=0$。",
    "answerMd": "$(1)3y^2-1=2e^{3x^2}$；$(2)y=\\tan(x-x^2/2+\\pi/4)$；$(3)1/y=\\ln|x^2-1|+1$；$(4)y=e^x(\\sin x-\\cos x)+1$。",
    "analysisMd": "(1)令 $u=y^2$，得到 $u'-6xu=-2x$；或直接积分 $y\\,dy/(3y^2-1)=x dx$。代初值后 $3y^2-1=2e^{3x^2}$，应取正根 $y=\\sqrt{(1+2e^{3x^2})/3}$。\n\n(2)右边为 $(1-x)(1+y^2)$，分离得 $dy/(1+y^2)=(1-x)dx$，故 $\\arctan y=x-x^2/2+C$，由初值 $C=\\pi/4$ 得正切式，在包含0且正切不发散的区间使用。\n\n(3)令 $u=1/y$，得 $u'=2x/(x^2-1)$，所以 $u=\\ln|x^2-1|+C$。由初值 $C=1$，在包含0的区间可写 $y=[1+\\ln(1-x^2)]^{-1}$；最大初值解区间为 $|x|<\\sqrt{1-e^{-1}}$。\n\n(4)$dy=2e^x\\sin xdx$，积分得 $y=e^x(\\sin x-\\cos x)+C$，代0得 $C=1$。",
    "knowledgePoints": [
      "初值问题"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      283
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-5a3ec82ddf6606ff4b193f8b",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-2",
    "sectionId": "6-2",
    "number": "3",
    "title": "习题6-2 第3题",
    "stemMd": "求通过$M(3,4)$且任意点切线斜率为该点横坐标两倍的曲线方程。",
    "answerMd": "$y=x^2-5$。",
    "analysisMd": "条件是$y'=2x$，积分得$y=x^2+C$；代$(3,4)$得$C=-5$。",
    "knowledgePoints": [
      "几何应用"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      283
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-50328c6f17d5ad55d92f3696",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-2",
    "sectionId": "6-2",
    "number": "4",
    "title": "习题6-2 第4题",
    "stemMd": "求下列齐次方程通解：$(1)y'=y/x+x/y$；$(2)(2x\\tan(y/x)+y)dx=xdy$；$(3)xy'+y=2\\sqrt{xy}$；$(4)x,dy=y(1+\\ln y-\\ln x)dx$。",
    "answerMd": "(1)$y^2=x^2(2\\ln|x|+C)$；(2)$\\sin(y/x)=Cx^2$；(3)$x-\\sqrt{xy}=C$，另有 $y=0$；(4)$y=xe^{Cx}$（$x>0$）。",
    "analysisMd": "(1)令 $v=y/x$，则 $v+xv'=v+1/v$，所以 $v\\,dv=dx/x$，得 $v^2=2\\ln|x|+C$。原方程要求 $x,y\\ne0$。\n\n(2)同样令 $v=y/x$，得 $xv'=2\\tan v$。积分 $\\cot v\\,dv=2dx/x$，即 $\\sin v=Cx^2$，$C=0$ 包括 $v=k\\pi$；原方程要求 $x\\ne0$、$\\cos v\\ne0$。\n\n(3)在 $w=\\sqrt{xy}>0$ 的区间，$w'=(y+xy')/(2w)=1$，故 $w=x-C$，即 $x-\\sqrt{xy}=C$。必须保留 $x-C\\ge0$ 和 $xy\\ge0$，不能平方后任意取支；被除去的 $y=0$ 也是解。在非唯一的零点可按可导性考虑与零解拼接。\n\n(4)题设对数要求 $x,y>0$。令 $u=\\ln(y/x)$，有 $u'=y'/y-1/x=u/x$，所以 $u=Cx$，得 $y=xe^{Cx}$。",
    "knowledgePoints": [
      "齐次方程"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      283
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-04fd4fca4bfa533185a9bc14",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-2",
    "sectionId": "6-2",
    "number": "5",
    "title": "习题6-2 第5题",
    "stemMd": "将下列方程化为齐次方程并求通解：$(1)y'=(x+2y+1)/(2x-3)$；$(2)y'=(2y-x-5)/(2x-y+4)$；$(3)(x+4y)dy=(2x+3y+5)dx$；$(4)(x-y-1)dx+(4y+x-1)dy=0$。",
    "answerMd": "(1)$4y+5=(2x-3)[\\ln|2x-3|+C]$；(2)$y-x-3=C(y+x-1)^3$，另有 $y+x-1=0$；(3)$(y-x-5)^5(x+2y+2)=C$；(4)$\\arctan\\frac{2y}{x-1}+\\ln[(x-1)^2+4y^2]=C$（反正切连续取支）。",
    "analysisMd": "(1)平移 $X=x-3/2,Y=y+5/4$，则 $dY/dX=1/2+Y/X$。令 $v=Y/X$，得 $dv=dX/(2X)$，所以 $Y/X=\\frac12\\ln|X|+C$，还原并吸收常数得答案，$x\\ne3/2$。\n\n(2)平移 $X=x+1,Y=y-2$，令 $v=Y/X$，得 $Xv'=(v^2-1)/(2-v)$。分离积分为 $\\frac12\\ln|v-1|-\\frac32\\ln|v+1|=\\ln|X|+C$，故 $Y-X=C(Y+X)^3$。被除去的 $v=-1$ 给额外直线 $Y+X=0$；$v=1$ 已在 $C=0$ 中。\n\n(3)平移 $X=x+4,Y=y-1$，令 $v=Y/X$，得 $Xv'=-2(2v+1)(v-1)/(1+4v)$。积分为 $-\\frac56\\ln|v-1|-\\frac16\\ln|2v+1|=\\ln|X|+C$，还原为 $(Y-X)^5(X+2Y)=C$。两条被分离除去的直线均包含于 $C=0$。\n\n(4)令 $X=x-1,Y=y,v=2Y/X$，得到 $(1+2v)dv/(1+v^2)=-2dX/X$。积分为 $\\arctan v+\\ln(1+v^2)+2\\ln|X|=C$，即答案。反正切式在 $X\\ne0$ 的局部区间使用，跨轴时采用连续角度分支；解还须满足原微分方程，不能把变换分母为零处直接当成任意解。",
    "knowledgePoints": [
      "齐次方程"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      283
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-03422deaaaa2c02b4ec2d4b1",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-2",
    "sectionId": "6-2",
    "number": "6",
    "title": "习题6-2 第6题",
    "stemMd": "求下列一阶线性方程通解：$(1)y'+2xy=xe^{-x^2}$；$(2)xy'-3y=x^2$；$(3)(1+x^2)y'-2xy=(1+x^2)^2$；$(4)\\tan t\\,dx/dt-x=5$；$(5)y'+y/(x\\ln x)=1$；$(6)y'+y\\cos x=e^{-\\sin x}$。",
    "answerMd": "$(1)y=e^{-x^2}(x^2/2+C)$；$(2)y=Cx^3-x^2$；$(3)y=(1+x^2)(x+C)$；$(4)x=C\\sin t-5$；$(5)y=x+(C-x)/\\ln x$；$(6)y=(x+C)e^{-\\sin x}$。",
    "analysisMd": "(1)积分因子 $e^{x^2}$ 给 $(e^{x^2}y)'=x$，积分得 $y=e^{-x^2}(x^2/2+C)$。\n\n(2)$x\\ne0$，积分因子 $x^{-3}$ 给 $(y/x^3)'=x^{-2}$，得 $y=Cx^3-x^2$。\n\n(3)积分因子 $(1+x^2)^{-1}$ 给 $[y/(1+x^2)]'=1$，得 $y=(1+x^2)(x+C)$。\n\n(4)在 $\\sin t\\ne0$ 的区间化成 $x'-x\\cot t=5\\cot t$，积分因子 $1/\\sin t$，得 $(x/\\sin t)'=5\\cos t/\\sin^2t$，故 $x=C\\sin t-5$。原式还要求 $\\tan t$ 有定义。\n\n(5)$x>0,x\\ne1$，积分因子 $\\ln x$ 给 $(y\\ln x)'=\\ln x$，故 $y\\ln x=x\\ln x-x+C$。\n\n(6)积分因子 $e^{\\sin x}$ 给 $(e^{\\sin x}y)'=1$，得 $y=(x+C)e^{-\\sin x}$。",
    "knowledgePoints": [
      "一阶线性方程"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      283
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-c622b107136033a9f97236bc",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-2",
    "sectionId": "6-2",
    "number": "7",
    "title": "习题6-2 第7题",
    "stemMd": "求下列方程满足初始条件的特解：$(1)y'-y\\tan x=\\sec x,y(0)=0$；$(2)xy'+y=\\sin x,y(\\pi)=1$；$(3)y'+(1-2x)y/x^2=1,y(1)=0$；$(4)y'-2y=e^x-x,y(0)=5/4$。",
    "answerMd": "$(1)y=x/\\cos x$；$(2)y=(\\pi-1-\\cos x)/x$；$(3)y=x^2(1-e^{1/x-1})$；$(4)y=2e^{2x}+x/2-e^x+1/4$。",
    "analysisMd": "(1)$\\mu=\\cos x$，得到 $(y\\cos x)'=1$，由 $y(0)=0$ 得 $y=x/\\cos x$，初值解在 $(-\\pi/2,\\pi/2)$ 上。\n\n(2)$(xy)'=\\sin x$，故 $xy=-\\cos x+C$。代 $x=\\pi,y=1$ 得 $C=\\pi-1$，在 $x>0$ 取解。\n\n(3)积分因子为 $\\mu=x^{-2}e^{-1/x}$，因为 $\\int(x^{-2}-2x^{-1})dx=-1/x-2\\ln|x|$。于是 $(\\mu y)'=x^{-2}e^{-1/x}=(e^{-1/x})'$，得 $y=x^2(1+Ce^{1/x})$。由 $y(1)=0$ 得 $C=-e^{-1}$，取 $x>0$。\n\n(4)齐次解 $Ce^{2x}$，特解可取 $-e^x+x/2+1/4$；代初值 $5/4$ 得 $C=2$。",
    "knowledgePoints": [
      "初值问题"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      283
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-8753505ee9fd685f6feeec25",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-2",
    "sectionId": "6-2",
    "number": "8",
    "title": "习题6-2 第8题",
    "stemMd": "求伯努利方程通解：$(1)xdy/dx+y=xy^2$；$(2)y'+y-x\\sqrt y=0$；$(3)y'+(2/x)y=3x^2y^{4/3}$。",
    "answerMd": "(1)$y=[x(C-\\ln|x|)]^{-1}$；(2)$\\sqrt y=Ce^{-x/2}+x-2$；(3)$y^{-1/3}=C|x|^{2/3}-3x^3/7$。三题均另有零解；第(2)问右边须非负。",
    "analysisMd": "(1)对非零解令 $u=1/y$，得到 $u'-u/x=-1$，即 $(u/x)'=-1/x$。积分后 $u=x(C-\\ln|x|)$。要求 $x\\ne0$ 且分母非零，另有 $y=0$。\n\n(2)在 $y>0$ 的区间令 $u=\\sqrt y$，则 $2u'+u=x$。积分因子 $e^{x/2}$ 给 $u=Ce^{-x/2}+x-2$。必须取右边非负的区间，不能平方一个负的右端来引入伪解。零解另列，若在零点拼接需检验原方程与可导性。\n\n(3)非零解令 $u=y^{-1/3}$（实数立方根），得 $u'-2u/(3x)=-x^2$。积分因子 $|x|^{-2/3}$ 给 $u=C|x|^{2/3}-3x^3/7$，在 $x\\ne0,u\\ne0$ 的区间取解。$y=0$ 另列。",
    "knowledgePoints": [
      "伯努利方程"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      283
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-7c875386787fdff27844893f",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-2",
    "sectionId": "6-2",
    "number": "9",
    "title": "习题6-2 第9题",
    "stemMd": "设曲线上任一点 $M(x,y)$ 的切线与连接原点 $O$ 和 $M$ 的直线垂直，求曲线方程。",
    "answerMd": "$x^2+y^2=C$，作为非退化曲线时 $C>0$。",
    "analysisMd": "当斜率可用时，切线与径向斜率之积为 $-1$，得 $yy'=-x$。积分得到 $x^2+y^2=C$，即以原点为圆心的圆；竖直切线处由圆的几何性质延拓。",
    "knowledgePoints": [
      "几何应用"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      284
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-07ded9723eaf1ff1339312bf",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-2",
    "sectionId": "6-2",
    "number": "10",
    "title": "习题6-2 第10题",
    "stemMd": "一曲线过点 $(2,3)$，在两坐标轴之间的任意切线段都被切点平分。求曲线方程。",
    "answerMd": "$xy=6$（过给定点的连通分支在第一象限）。",
    "analysisMd": "设切点为 $(x,y)$，则两截点为 $(2x,0),(0,2y)$，切线斜率为 $-y/x$，所以 $y'=-y/x$。分离积分得 $\\ln|y|=-\\ln|x|+C$，即 $xy=C$。代 $(2,3)$ 得 $C=6$。",
    "knowledgePoints": [
      "几何应用"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      284
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-f6f7f2bdd0b36e3cbe8e8067",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-3",
    "sectionId": "6-3",
    "number": "1",
    "title": "习题6-3 第1题",
    "stemMd": "求通解：$(1)y''=1/(1+x^2)$；$(2)y'''=xe^x$；$(3)xy''=y'$；$(4)y''=1+(y')^2$；$(5)y''+(y')^2=2e^{-y}$；$(6)1+yy''+(y')^2=0$；$(7)y^3y''=1$；$(8)y''=(y')^3+y'$；$(9)xy'''+y''=1+x$；$(10)xy''-y'\\ln y'+y'=0$。",
    "answerMd": "答案依次为：$(1)y=x\\arctan x-\\frac12\\ln(1+x^2)+C_1x+C_2$；$(2)y=(x-3)e^x+C_1x^2+C_2x+C_3$；$(3)y=C_1x^2+C_2$；$(4)y=-\\ln|\\cos(x+C_1)|+C_2$；$(5)e^y=x^2+C_1x+C_2$；$(6)y^2=C_1-(x+C_2)^2$；$(7)C_1y^2-1=(C_1x+C_2)^2$；$(8)y=\\arcsin(C_2e^x)+C_1$；$(9)y=x^3/12+x^2/2+C_1x\\ln|x|+C_2x+C_3$；$(10)y=C_1^{-1}e^{1+C_1x}+C_2$。 第(7)问实解要求 $C_1>0$；第(10)问 $C_1=0$ 时另写 $y=ex+C_2$。",
    "analysisMd": "(1)先得 $y'=\\arctan x+C_1$，再分部积分得到 $y=x\\arctan x-\\ln(1+x^2)/2+C_1x+C_2$。\n\n(2)依次积分 $xe^x$ 得 $(x-1)e^x,(x-2)e^x,(x-3)e^x$；积分常数分别贡献二次、一次与常数项。\n\n(3)令 $p=y'$，则 $xp'=p$，所以 $p=Cx$，再积分得到 $C_1x^2+C_2$。\n\n(4)$p'=1+p^2$ 给 $\\arctan p=x+C_1$，故 $p=\\tan(x+C_1)$，积分得 $-\\ln|\\cos(x+C_1)|+C_2$，在余弦不为0的区间使用。\n\n(5)令 $u=e^y>0$，有 $u''=e^y[y''+(y')^2]=2$，故 $u=x^2+C_1x+C_2$；正值区间内取对数。\n\n(6)由 $(yy')'=-1$ 得 $yy'=-x+C$，再积分得到 $y^2=-x^2+Ax+B$，配方即答案。在右端正值区间取固定正负分支。\n\n(7)两边乘 $y'$ 积分得 $(y')^2+y^{-2}=C_1>0$。令 $z=y^2$，则 $(z')^2=4(C_1z-1)$，解得 $C_1y^2-1=(C_1x+C_2)^2$。正负分支均可，$y$ 不为0。\n\n(8)令 $p=y'$，分离 $dp/[p(1+p^2)]=dx$，得 $p/\\sqrt{1+p^2}=Ce^x$，所以 $p=Ce^x/\\sqrt{1-C^2e^{2x}}$，积分得 $y=\\arcsin(Ce^x)+C_1$。$C=0$ 包括常数解，非零时需 $|Ce^x|<1$。\n\n(9)注意 $(xy'')'=1+x$，得 $y''=1+x/2+C_1/x$。再积分两次，$C_1$ 所产生的线性项可吸收进另一常数，得到题列结果；含对数项时区间不跨0。\n\n(10)原题是 $\\ln y'$，因此 $y'>0$。令 $p=y'$，$xp'-p\\ln p+p=0$。再令 $u=\\ln p$，有 $xu'-u+1=0$，故 $u=1+C_1x$，$p=e^{1+C_1x}$。$C_1\\ne0$ 时积分得题列式；$C_1=0$ 时 $y=ex+C_2$。",
    "knowledgePoints": [
      "可降阶高阶方程"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      290
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-1aeb4cbe4992429a73083406",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-3",
    "sectionId": "6-3",
    "number": "2",
    "title": "习题6-3 第2题",
    "stemMd": "求初值问题：$(1)y''=x+\\sin x,y(0)=1,y'(0)=-1$；$(2)(1+x^2)y''=2xy',y(0)=1,y'(0)=3$；$(3)2(y')^2-(y-1)y''=0,y(1)=2,y'(1)=-1$；$(4)y'''=\\sqrt{y''},y(0)=y'(0)=y''(0)=0$。",
    "answerMd": "(1)$y=x^3/6-\\sin x+1$；(2)$y=3x+x^3+1$；(3)$y=1+1/x$（$x>0$）；(4)零初值不保证唯一。对 $x\\ge0$，任意 $a\\ge0$ 都有 $y=(\\max\\{x-a,0\\})^4/48$，且还有恒零解。书后 $x^4/48$ 对应 $a=0$、$x\\ge0$ 的一支。",
    "analysisMd": "(1)$y'=x^2/2-\\cos x+C_1$，初值给 $C_1=0$；再积分并用 $y(0)=1$ 得答案。\n\n(2)令 $p=y'$，$p'/p=2x/(1+x^2)$，得 $p=C(1+x^2)$。由 $p(0)=3$，积分并用 $y(0)=1$ 得 $x^3+3x+1$。\n\n(3)令 $p=p(y)$，得到 $2p^2-(y-1)p\\,dp/dy=0$。初值附近 $p\\ne0$，积分得 $p=C(y-1)^2$，由初值 $C=-1$。再分离得 $1/(y-1)=x+C_2$，由 $y(1)=2$ 得 $C_2=0$。\n\n(4)原题为 $y^{\\prime\\prime\\prime}=\\sqrt{y''}$。令 $u=y''\\ge0$，则 $u'=\\sqrt u,u(0)=0$。可以先在 $[0,a]$ 保持0，然后取 $u=(x-a)^2/4$；两次积分并满足其余零初值得 $y=(x-a)^4/48$（$x>a$），此前为0。拼接点各阶导满足原式。恒零解也成立，故不能把书后的一支当作唯一解。若扩展到负半轴，应取 $x<0$ 时为0，不能直接把 $x^4/48$ 延伸过去。",
    "knowledgePoints": [
      "高阶初值问题"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      290
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-15d0daad5a4a9349fc86632a",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-3",
    "sectionId": "6-3",
    "number": "3",
    "title": "习题6-3 第3题",
    "stemMd": "对任意$x>0$，曲线$y=f(x)$上点$(x,f(x))$的切线在$y$轴截距等于$x^{-1}\\int_0^x f(t)dt$，求$f(x)$。",
    "answerMd": "$f(x)=C_1\\ln x+C_2$，$x>0$；下限0按反常积分解释。若另要求在0连续，则必须 $C_1=0$。",
    "analysisMd": "截距是 $f-xf'$，故 $xf-x^2f'=\\int_0^xf(t)dt$。求导消去 $f$，得 $xf'+x^2f''=0$，即 $(xf')'=0$。两次积分得到 $f=C_1\\ln x+C_2$。代回检查：$f-xf'=C_1\\ln x+C_2-C_1$；而 $\\int_0^x\\ln tdt=x\\ln x-x$，右端平均值相同。积分在0端收敛，无须假设对数在0有有限值。",
    "knowledgePoints": [
      "微分方程与几何"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      291
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-63621dc87f8ce4008f5e2deb",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-3",
    "sectionId": "6-3",
    "number": "4",
    "title": "习题6-3 第4题",
    "stemMd": "设$y=y(x)$是过$M_0(0,1)$的连续凸曲线，任意点曲率为$1/\\sqrt{1+(y')^2}$，且$M_0$切线为$y=x+1$，求曲线方程。 按本书凸曲线的约定取 $y^{\\prime\\prime}<0$。",
    "answerMd": "$y=\\ln\\cos(x-\\pi/4)+1+\\frac12\\ln2$，$x\\in(-\\pi/4,3\\pi/4)$。",
    "analysisMd": "采用本书‘凸曲线’的约定，即此处曲线向下弯、$y''<0$。曲率为 $|y''|/[1+(y')^2]^{3/2}$，题设给 $y''=-[1+(y')^2]$。令 $p=y'$，得 $\\arctan p=-x+C$，由切线斜率 $p(0)=1$ 得 $p=\\tan(\\pi/4-x)$。积分得 $y=\\ln\\cos(x-\\pi/4)+C_2$，由 $y(0)=1$ 得 $C_2=1+\\ln2/2$。包含0且余弦为正的区间为 $(-\\pi/4,3\\pi/4)$；直接求导可验证 $y''<0$ 和曲率条件。",
    "knowledgePoints": [
      "几何应用"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      291
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-3a700c8e3ccae59c0affe1cd",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-4",
    "sectionId": "6-4",
    "number": "1",
    "title": "习题6-4 第1题",
    "stemMd": "判断函数组在线性微分方程定义区间内线性相关或无关：$(1)e^x,e^{-x}$；$(2)\\cos2x,\\sin2x$；$(3)\\sin^2x,1-\\cos2x$；$(4)\\ln x,x\\ln x$。",
    "answerMd": "$(1)$无关；$(2)$无关；$(3)$相关；$(4)$无关。",
    "analysisMd": "用比值或行列式判定：$(3)$因$1-\\cos2x=2\\sin^2x$直接相关；其余两函数比值不为常数，故无关。",
    "knowledgePoints": [
      "线性相关性"
    ],
    "difficulty": "综合",
    "type": "判断",
    "sourcePages": [
      295
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-5f6e315d2c8c88f89f71a5a8",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-4",
    "sectionId": "6-4",
    "number": "2",
    "title": "习题6-4 第2题",
    "stemMd": "验证$y_1=e^{x^2}$与$y_2=xe^{x^2}$是$y''-4xy'+(4x^2-2)y=0$的解，并写通解。",
    "answerMd": "$y=(C_1+C_2x)e^{x^2}$。",
    "analysisMd": "统一令 $y=e^{x^2}u$，求导代入得到 $y''-4xy'+(4x^2-2)y=e^{x^2}u''$。因此 $u=1,x$ 均给解，且通解 $u=C_1+C_2x$。两解的朗斯基行列式为 $e^{2x^2}\\ne0$，所以它们确为基本解组。",
    "knowledgePoints": [
      "线性方程解的结构"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      295
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-c3c81cddf681ca42c121f604",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-4",
    "sectionId": "6-4",
    "number": "3",
    "title": "习题6-4 第3题",
    "stemMd": "验证$y=C_1e^x+C_2e^{2x}+\\frac1{12}e^{5x}$是$y''-3y'+2y=e^{5x}$的通解。",
    "answerMd": "题给函数为通解。",
    "analysisMd": "特征多项式$r^2-3r+2=(r-1)(r-2)$，齐次解为$C_1e^x+C_2e^{2x}$；代$Ae^{5x}$得$(25-15+2)A=1$，所以$A=1/12$。",
    "knowledgePoints": [
      "齐次与非齐次结构"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      295
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-686f30542c62d29486f4a520",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-4",
    "sectionId": "6-4",
    "number": "4",
    "title": "习题6-4 第4题",
    "stemMd": "验证$y=C_1x^5+C_2/x-(x^2/9)\\ln x$是$x^2y''-3xy'-5y=x^2\\ln x$的通解。",
    "answerMd": "题给函数为通解。",
    "analysisMd": "对齐次试 $y=x^m$，得到 $m(m-1)-3m-5=(m-5)(m+1)$，两根5、$-1$ 给出两个独立解。特解 $v=-x^2\\ln x/9$ 的导数是 $v'=-(2x\\ln x+x)/9$，$v''=-(2\\ln x+3)/9$，代回 $x^2v''-3xv'-5v=x^2\\ln x$。所以题列式为 $x>0$ 上的通解。",
    "knowledgePoints": [
      "欧拉方程"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      295
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-3fc462872729f33040fb1641",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-4",
    "sectionId": "6-4",
    "number": "5",
    "title": "习题6-4 第5题",
    "stemMd": "若$y_1=3,y_2=3+x^2,y_3=3+x^2+e^x$都是$y''+p(x)y'+q(x)y=f(x)$的解且$f\\ne0$，求通解。 其中系数均连续，在方程的共同定义区间内求解。",
    "answerMd": "$y=C_1x^2+C_2e^x+3$。",
    "analysisMd": "解的差为$y_2-y_1=x^2$、$y_3-y_2=e^x$，二者满足对应齐次方程且线性无关；任取一个特解$y_1=3$，故通解为$3+C_1x^2+C_2e^x$。 两解的朗斯基式为 $x(x-2)e^x$，因此具有连续系数的共同定义区间应避开0和2；这不影响在这样的区间内写出通解。",
    "knowledgePoints": [
      "解的结构"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      295
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-7714ee95844bd9e9060f8522",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-5",
    "sectionId": "6-5",
    "number": "1",
    "title": "习题6-5 第1题",
    "stemMd": "求通解：$(1)y''-4y'=0$；$(2)y''-2y'+y=0$；$(3)y''+y=0$；$(4)y''+7y'+10y=0$；$(5)y''-4y'+13y=0$；$(6)9y''+6y'+y=0$；$(7)y''-6y'+25y=0$；$(8)y'''+y''-y'-y=0$。",
    "answerMd": "$(1)C_1+C_2e^{4x}$；$(2)(C_1+C_2x)e^x$；$(3)C_1\\cos x+C_2\\sin x$；$(4)C_1e^{-2x}+C_2e^{-5x}$；$(5)e^{2x}(C_1\\cos3x+C_2\\sin3x)$；$(6)(C_1+C_2x)e^{-x/3}$；$(7)e^{3x}(C_1\\cos4x+C_2\\sin4x)$；$(8)(C_1+C_2x)e^{-x}+C_3e^x$。",
    "analysisMd": "各小问的特征根依次为：(1)$0,4$；(2)$1$ 二重；(3)$\\pm i$；(4)$-2,-5$；(5)$2\\pm3i$；(6)$-1/3$ 二重；(7)$3\\pm4i$；(8)$-1$ 二重与1。\n\n不同实根各对应 $e^{rx}$，二重根对应 $e^{rx},xe^{rx}$；共轭根 $\\alpha\\pm i\\beta$ 对应 $e^{\\alpha x}\\cos\\beta x,e^{\\alpha x}\\sin\\beta x$。将上述各组分别线性组合即为答案；第(8)问有三个独立常数，其余各有两个。",
    "knowledgePoints": [
      "常系数齐次线性方程"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      314
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-04e274218afd54fd6359e5fb",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-5",
    "sectionId": "6-5",
    "number": "2",
    "title": "习题6-5 第2题",
    "stemMd": "求初值问题：$(1)y''-5y'+4y=0,y(0)=5,y'(0)=8$；$(2)y''-4y'+4y=0,y(0)=1,y'(0)=1$；$(3)y''+2y'+10y=0,y(0)=1,y'(0)=2$；$(4)y''+\\pi^2y=0,y(0)=0,y'(0)=\\pi$。",
    "answerMd": "$(1)y=4e^x+e^{4x}$；$(2)y=(1-x)e^{2x}$；$(3)y=e^{-x}(\\cos3x+\\sin3x)$；$(4)y=\\sin\\pi x$。",
    "analysisMd": "(1)通解 $C_1e^x+C_2e^{4x}$，初值给 $C_1+C_2=5,C_1+4C_2=8$，所以 $C_1=4,C_2=1$。\n\n(2)通解 $(C_1+C_2x)e^{2x}$，初值给 $C_1=1,2C_1+C_2=1$，所以 $C_2=-1$。\n\n(3)根为 $-1\\pm3i$，通解 $e^{-x}(C_1\\cos3x+C_2\\sin3x)$，初值给 $C_1=1,-C_1+3C_2=2$，所以 $C_2=1$。\n\n(4)通解 $C_1\\cos\\pi x+C_2\\sin\\pi x$，初值给 $C_1=0,\\pi C_2=\\pi$，故 $y=\\sin\\pi x$。",
    "knowledgePoints": [
      "初值问题"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      314
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-de687e32503d1018e98b0a6e",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-5",
    "sectionId": "6-5",
    "number": "3",
    "title": "习题6-5 第3题",
    "stemMd": "单位质量质点开始在数轴原点，初速度为 $v_0$。外力大小与质点到原点的距离成正比，比例系数 $k_1>0$，方向与初速度一致；介质阻力与速度成正比，比例系数 $k_2>0$。求运动的路程函数。",
    "answerMd": "$x=\\frac{v_0}{\\sqrt{k_2^2+4k_1}}[e^{(-k_2+\\sqrt{k_2^2+4k_1})t/2}-e^{(-k_2-\\sqrt{k_2^2+4k_1})t/2}]$。",
    "analysisMd": "以初速度方向为正向，令 $v_0>0$。外力为 $+k_1x$，阻力为 $-k_2x'$，所以 $x''+k_2x'-k_1x=0$，$x(0)=0,x'(0)=v_0$。特征根 $r_\\pm=(-k_2\\pm\\sqrt{k_2^2+4k_1})/2$，初值给 $x=v_0(e^{r_+t}-e^{r_-t})/(r_+-r_-)$。因 $r_+>0,r_-<0$，$x'(t)>0$，故 $t\\ge0$ 的位移就是路程。若用带符号的原坐标速度，路程公式将 $v_0$ 换成 $|v_0|$。",
    "knowledgePoints": [
      "物理模型"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      314
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-52a3dbd8a68ab660064a5338",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-5",
    "sectionId": "6-5",
    "number": "4",
    "title": "习题6-5 第4题",
    "stemMd": "写出下列方程一个特解的形式：$(1)y''-3y=3x^2+1$；$(2)y''-3y'+2y=3e^{2x}$；$(3)y''-3y'+2y=x^2e^x$；$(4)y''-6y'+9y=xe^{3x}$；$(5)y''-2y'+10y=e^{2x}\\sin3x$；$(6)y''-2y'+10y=xe^x\\cos x$。",
    "answerMd": "$(1)Ax^2+Bx+C$；$(2)Axe^{2x}$；$(3)x(Ax^2+Bx+C)e^x$；$(4)x^2(Ax+B)e^{3x}$；$(5)e^{2x}(A\\cos3x+B\\sin3x)$；$(6)e^x[(Ax+B)\\cos x+(Cx+D)\\sin x]$。",
    "analysisMd": "先求齐次特征根，再按右端类型设待定形式；若指数或三角频率与齐次根共振，乘以相应$x$次方。$(2)$右端$e^{2x}$对应根$2$，故乘$x$；$(4)$根$3$为二重根，故乘$x^2$。",
    "knowledgePoints": [
      "待定系数法"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      314
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-29ca4557e1dab4d86aadc556",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-5",
    "sectionId": "6-5",
    "number": "5",
    "title": "习题6-5 第5题",
    "stemMd": "求下列通解：$(1)y''-6y'+8y=3x+1$；$(2)y''-8y'+7y=14$；$(3)2y''+y'-y=2e^x$；$(4)y''-2y'+y=xe^x$；$(5)y''+y=3\\cos2x$；$(6)y''-2y'+5y=e^x\\sin2x$；$(7)y''-y=2x\\sin x$；$(8)y''-2y'+2y=xe^x\\cos x$；$(9)y''+2y'+y=e^x+e^{-x}$；$(10)y''-3y'=x+\\cos x$。",
    "answerMd": "$(1)C_1e^{2x}+C_2e^{4x}+3x/8+13/32$；$(2)C_1e^{7x}+C_2e^x+2$；$(3)C_1e^{-x}+C_2e^{x/2}+e^x$；$(4)(C_1+C_2x)e^x+\\frac16x^3e^x$；$(5)C_1\\cos x+C_2\\sin x-\\cos2x$；$(6)e^x(C_1\\cos2x+C_2\\sin2x)-\\frac14xe^x\\cos2x$；$(7)C_1e^x+C_2e^{-x}-x\\sin x-\\cos x$；$(8)e^x(C_1\\cos x+C_2\\sin x)+\\frac14xe^x(\\cos x+x\\sin x)$；$(9)(C_1+C_2x)e^{-x}+\\frac12x^2e^{-x}+\\frac14e^x$；$(10)C_2+C_1e^{3x}-x^2/6-x/9-(\\cos x+3\\sin x)/10$。",
    "analysisMd": "先取齐次解，再将下面的特解相加。\n\n(1)设 $y_p=Ax+B$，比较系数得 $8A=3,8B-6A=1$，故 $A=3/8,B=13/32$。\n\n(2)设常数 $y_p=A$，$7A=14$，故 $A=2$。\n\n(3)设 $y_p=Ae^x$，左端为 $(2+1-1)Ae^x$，得 $A=1$。\n\n(4)令 $y=e^xu$，方程化为 $u''=x$，可取 $u=x^3/6$。\n\n(5)设 $y_p=A\\cos2x$，得 $-3A\\cos2x=3\\cos2x$，故 $A=-1$。\n\n(6)令 $y=e^xu$，得 $u''+4u=\\sin2x$。因共振，取 $u=Ax\\cos2x$，左端为 $-4A\\sin2x$，故 $A=-1/4$。\n\n(7)设 $y_p=(Ax+B)\\sin x+(Cx+D)\\cos x$。比较系数给 $A=-1,B=C=0,D=-1$，得 $-x\\sin x-\\cos x$。\n\n(8)令 $y=e^xu$，得 $u''+u=x\\cos x$。可取 $u=(x\\cos x+x^2\\sin x)/4$：第一项代入给 $-\\sin x/2$，第二项给 $\\sin x/2+x\\cos x$，恰好相消。\n\n(9)右端分开处理。$e^x$ 给特解 $e^x/4$；$e^{-x}$ 与二重根共振，令 $y=e^{-x}u$ 得 $u''=1$，给 $x^2e^{-x}/2$。\n\n(10)多项式特解取 $Ax^2+Bx$，得 $A=-1/6,B=-1/9$。三角特解取 $C\\cos x+D\\sin x$，比较得 $-C-3D=1,3C-D=0$，所以 $C=-1/10,D=-3/10$。",
    "knowledgePoints": [
      "非齐次常系数方程"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      314,
      315
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-a97122633f201cd01323abaa",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-5",
    "sectionId": "6-5",
    "number": "6",
    "title": "习题6-5 第6题",
    "stemMd": "求初值问题：$(1)y''-10y'+9y=e^{2x},y(0)=6/7,y'(0)=33/7$；$(2)y''-4y'=5,y(0)=1,y'(0)=0$；$(3)y''+4y=\\sin x\\cos x,y(0)=y'(0)=0$；$(4)y'''+2y''+y'+2e^{-2x}=0,y(0)=2,y'(0)=y''(0)=1$。",
    "answerMd": "$(1)y=\\frac12(e^{9x}+e^x)-\\frac17e^{2x}$；$(2)y=11/16+5e^{4x}/16-5x/4$；$(3)y=\\frac1{16}\\sin2x-\\frac18x\\cos2x$；$(4)y=4-3e^{-x}+e^{-2x}$。",
    "analysisMd": "(1)通解 $C_1e^x+C_2e^{9x}-e^{2x}/7$，初值给 $C_1+C_2=1,C_1+9C_2=5$，所以两常数均为 $1/2$。\n\n(2)通解 $A+Be^{4x}-5x/4$，由 $4B-5/4=0$ 得 $B=5/16$，再由 $A+B=1$ 得 $A=11/16$。特解为一次函数，常数不能单独作为特解。\n\n(3)右端为 $\\sin2x/2$，共振特解为 $-x\\cos2x/8$。通解再加 $A\\cos2x+B\\sin2x$；初值给 $A=0,2B-1/8=0$，故 $B=1/16$。\n\n(4)齐次特征式 $r(r+1)^2$，特解 $e^{-2x}$，通解 $A+(B+Cx)e^{-x}+e^{-2x}$。初值给 $A+B=1,C-B=3,B-2C=-3$，解得 $A=4,B=-3,C=0$。",
    "knowledgePoints": [
      "高阶初值问题"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      315
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-7f33bf5230a237c6ba3910b0",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-5",
    "sectionId": "6-5",
    "number": "7",
    "title": "习题6-5 第7题",
    "stemMd": "长$6$m的链条从桌边无摩擦下滑，开始时垂下$1$m，问多久全部滑离桌面。",
    "answerMd": "$t=\\ln(6+\\sqrt{35})\\sqrt{6/g}$秒。",
    "analysisMd": "设链条均匀，线密度为 $\\lambda$，从静止开始释放。整个链条的运动质量为 $6\\lambda$，驱动力是垂下部分重力 $\\lambda gx$，因此 $6\\lambda x''=\\lambda gx$，即 $x''=(g/6)x$。令 $\\omega=\\sqrt{g/6}$，由 $x(0)=1,x'(0)=0$ 得 $x=\\cosh(\\omega t)$。全部滑出时 $x=6$，于是 $t=\\operatorname{arcosh}(6)/\\omega=\\sqrt{6/g}\\ln(6+\\sqrt{35})$。",
    "knowledgePoints": [
      "物理模型"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      315
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-9e168497d636d3512a15e5fd",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-5",
    "sectionId": "6-5",
    "number": "8",
    "title": "习题6-5 第8题",
    "stemMd": "已知曲线与$x$轴相切于原点且$f(x)=2+\\sin x-f''(x)$，求$f(x)$。",
    "answerMd": "$f(x)=\\frac12(\\sin x-x\\cos x)+2(1-\\cos x)$。",
    "analysisMd": "改写为$f''+f=2+\\sin x$，齐次解$A\\cos x+B\\sin x$；因右端$\\sin x$共振，特解取$-(x/2)\\cos x+2$，代$f(0)=f'(0)=0$确定常数。",
    "knowledgePoints": [
      "边值条件"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      315
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-c3a415b4d635aeb76365f4d2",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-5",
    "sectionId": "6-5",
    "number": "9",
    "title": "习题6-5 第9题",
    "stemMd": "设连续函数$\\varphi$满足$\\varphi(x)=e^x+\\int_0^x(t-x)\\varphi(t)dt$，求$\\varphi(x)$。",
    "answerMd": "$\\varphi(x)=\\frac12(\\cos x+\\sin x+e^x)$。",
    "analysisMd": "对积分方程求导：$\\varphi'=e^x-\\int_0^x\\varphi(t)dt$，再求导得$\\varphi''=e^x-\\varphi$，即$\\varphi''+\\varphi=e^x$；由原式得$\\varphi(0)=1$，由一阶式得$\\varphi'(0)=1$，解初值问题即得答案。",
    "knowledgePoints": [
      "积分方程化微分方程"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      315
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-946a82d3da65ccb3e750a48c",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-5",
    "sectionId": "6-5",
    "number": "10",
    "title": "习题6-5 第10题",
    "stemMd": "求下列欧拉方程通解：$(1)x^2y''+xy'-y=0(x>0)$；$(2)x^3y'''+3x^2y''-2xy'+2y=0(x>0)$；$(3)x^2y''+xy'-4y=x^3(x<0)$；$(4)x^2y''-3xy'+4y=x+x^2\\ln x$。",
    "answerMd": "$(1)C_1x+C_2/x$；$(2)C_1x+C_2x\\ln x+C_3x^{-2}$；$(3)C_1x^2+C_2x^{-2}+x^3/5$；$(4)C_1x^2+C_2x^2\\ln x+x+x^2\\ln^3x/6$。",
    "analysisMd": "令 $t=\\ln|x|$，$Y(t)=y(x)$，记 $D=d/dt$，则 $xy'=DY$，$x^2y''=D(D-1)Y$，$x^3y^{\\prime\\prime\\prime}=D(D-1)(D-2)Y$。\n\n(1)化为 $(D^2-1)Y=0$，根 $\\pm1$，还原得 $C_1x+C_2/x$。\n\n(2)算子为 $D^3-3D+2=(D-1)^2(D+2)$，所以 $Y=(C_1+C_2t)e^t+C_3e^{-2t}$，还原得答案。\n\n(3)算子为 $D^2-4$，齐次幂为 $x^{\\pm2}$；试特解 $Ax^3$，有 $(9-4)A=1$，故 $A=1/5$。这在 $x<0$ 同样成立。\n\n(4)算子为 $(D-2)^2$，右端为 $e^t+te^{2t}$。第一项特解 $e^t$；第二项令 $Y=e^{2t}U$，得 $U''=t$，可取 $U=t^3/6$。还原并加齐次解，得到 $C_1x^2+C_2x^2\\ln x+x+x^2\\ln^3x/6$，其中 $x>0$。",
    "knowledgePoints": [
      "欧拉方程"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      315
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-0c1e040cd340d60babff3a07",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-6",
    "sectionId": "6-6",
    "number": "1",
    "title": "习题6-6 第1题",
    "stemMd": "求差分：$(1)y=x^2$；$(2)y=3^x$；$(3)y=\\sin(ax)$。 取步长1，即 $\\Delta y=f(x+1)-f(x)$。",
    "answerMd": "$(1)\\Delta y=2x+1$；$(2)\\Delta y=2\\cdot3^x$；$(3)\\Delta y=2\\cos[a(x+1/2)]\\sin(a/2)$。",
    "analysisMd": "按$\\Delta y=y_{x+1}-y_x$直接代入；$(1)$展开平方差，$(2)$提出$3^x$，$(3)$用正弦差化积公式。",
    "knowledgePoints": [
      "差分"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      323
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-786c3f37a1161f15a396098a",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-6",
    "sectionId": "6-6",
    "number": "2",
    "title": "习题6-6 第2题",
    "stemMd": "确定差分方程阶：$(1)y_{x+2}-x^2y_{x+1}+3y_x=2$；$(2)y_{x-2}-y_{x-4}=y_{x+2}$。",
    "answerMd": "$(1)$2阶；$(2)$6阶。",
    "analysisMd": "阶数是最大与最小下标之差：$(1)2-0=2$；$(2)(x+2)-(x-4)=6$。",
    "knowledgePoints": [
      "差分方程阶数"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      323
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-9596446bc60965d6af19c8b4",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-6",
    "sectionId": "6-6",
    "number": "3",
    "title": "习题6-6 第3题",
    "stemMd": "求通解：$(1)y_{x+1}-5y_x=-8$；$(2)y_{x+1}-3y_x=2$；$(3)y_{x+1}+2y_x=5x^2$；$(4)2y_{x+1}-6y_x=3^x$。",
    "answerMd": "$(1)y_x=C5^x+2$；$(2)y_x=C3^x-1$；$(3)y_x=C(-2)^x+\\frac53x^2-\\frac{10}9x-\\frac5{27}$；$(4)y_x=\\frac16x3^x+C3^x$。",
    "analysisMd": "(1)齐次解 $C5^x$，常数特解 $A$ 满足 $A-5A=-8$，得 $A=2$。\n\n(2)齐次解 $C3^x$，常数特解满足 $A-3A=2$，得 $A=-1$。\n\n(3)齐次解 $C(-2)^x$；设特解 $Ax^2+Bx+D$，代入左端得到 $3Ax^2+(2A+3B)x+A+B+3D$。比较系数得 $A=5/3,B=-10/9,D=-5/27$。\n\n(4)齐次根3与右端共振，设 $y_p=Ax3^x$，则 $2y_{x+1}-6y_x=6A3^x$，得 $A=1/6$。下标 $x$ 取整数。",
    "knowledgePoints": [
      "一阶常系数差分方程"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      323
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-0e5b4678c1f83b110a857fef",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-6",
    "sectionId": "6-6",
    "number": "4",
    "title": "习题6-6 第4题",
    "stemMd": "求特解：$(1)y_{x+1}-3y_x=0,y_0=5$；$(2)2y_{x+1}+5y_x=0,y_0=3$；$(3)y_{x+1}+4y_x=2x^2+x-1,y_0=1$。",
    "answerMd": "$(1)y_x=5\\cdot3^x$；$(2)y_x=3(-5/2)^x$；$(3)y_x=-36/125+ x/25+2x^2/5+161(-4)^x/125$。",
    "analysisMd": "(1)齐次通解 $C3^x$，由 $y_0=5$ 得 $C=5$。\n\n(2)递推比为 $-5/2$，通解 $C(-5/2)^x$，初值给 $C=3$。\n\n(3)设多项式特解 $Ax^2+Bx+D$，代入得 $5A=2,2A+5B=1,A+B+5D=-1$，所以 $A=2/5,B=1/25,D=-36/125$。加齐次项 $C(-4)^x$，再由 $y_0=1$ 得 $C=161/125$。",
    "knowledgePoints": [
      "差分初值问题"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      323
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-7f1f80cbd096ea151e5f354b",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-6",
    "sectionId": "6-6",
    "number": "5",
    "title": "习题6-6 第5题",
    "stemMd": "商品供给$S_t=3+2P_t$、需求$D_t=4-3P_{t-1}$，每期$S_t=D_t$且$P_0$已知，求价格规律。",
    "answerMd": "$P_t=\\frac15+(P_0-\\frac15)(-3/2)^t$。",
    "analysisMd": "令$S_t=D_t$得$3+2P_t=4-3P_{t-1}$，即$P_t=1/2-3P_{t-1}/2$；其不动点为$1/5$，所以偏差按$-3/2$的$t$次方变化。",
    "knowledgePoints": [
      "经济模型"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      323
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-cc1d8b8745f9a8367afc3e74",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "习题6-6",
    "sectionId": "6-6",
    "number": "6",
    "title": "习题6-6 第6题",
    "stemMd": "若$S_t=2P_t+1,D_t=-4P_t+5,S_t=D_t$，证明$P_{t+1}+2P_t=2$并求给定$P_0$时的解。",
    "answerMd": "(1)按原题同一期供需平衡只能得到 $P_t=2/3$，此常数序列满足所列递推；(2)单独求解递推式时，$P_t=2/3+(P_0-2/3)(-2)^t$。若还要求原供需关系，则必须 $P_0=2/3$。",
    "analysisMd": "原题确实写 $S_t=2P_t+1,D_t=-4P_t+5,S_t=D_t$。因此 $6P_t=4$，每期只能是 $2/3$，于是 $P_{t+1}+2P_t=2$ 成立，但只能描述这条常数轨道。\n\n第二问若只解给定的差分方程，令 $Q_t=P_t-2/3$，则 $Q_{t+1}=-2Q_t$，故 $Q_t=(-2)^t(P_0-2/3)$，得到书后公式。对任意 $P_0$，这个公式解的是递推方程；它并不自动满足前面同时期的供需平衡。若将模型改成 $S_{t+1}=D_t$ 才能直接推出该动态递推，但这是一种修订，不能冒充原题。",
    "knowledgePoints": [
      "差分初值问题"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      323
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-2716a8aecbd04e613cf41c35",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "复习题六",
    "sectionId": "review-6",
    "number": "1",
    "title": "复习题六 第1题",
    "stemMd": "填空：$(1)$质量$m$物体静止下落，阻力$R=k\\sqrt v$，写出$s$的微分方程和初始条件；$(2)y''-2y'+y=6xe^x$的特解形式；$(3)$若$y_1=x^2,y_2=x^2+e^{2x},y_3=x^2+e^{2x}+e^{5x}$均为同一非齐次二阶方程的解，写通解。",
    "answerMd": "$(1)s''+\\frac{k}{m}\\sqrt{s'}-g=0,s(0)=0,s'(0)=0$；$(2)x^2(Ax+B)e^x$；$(3)C_1e^{2x}+C_2e^{5x}+x^2$。",
    "analysisMd": "按牛顿第二定律写位移方程；右端$xe^x$与重根$1$共振，特解多乘$x^2$；非齐次解之差满足齐次方程，取差得到$e^{2x},e^{5x}$为基解。",
    "knowledgePoints": [
      "综合填空"
    ],
    "difficulty": "综合",
    "type": "填空",
    "sourcePages": [
      323,
      324
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-d5e070a32a673f7b6c49057b",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "复习题六",
    "sectionId": "review-6",
    "number": "2",
    "title": "复习题六 第2题",
    "stemMd": "选择题。\n\n(1)$y=C_1e^{2x+C_2}$（$C_1,C_2$ 为任意常数）是 $y''-y'-2y=0$ 的哪一种？A：通解；B：特解；C：不是解；D：是解，但不是通解，也不是特解。\n\n(2)$y''-2y'=2\\sin^22x$ 用待定系数法设特解，应选哪项？A：$A+B\\cos4x+C\\sin4x$；B：$A+Bx\\cos4x+Cx\\sin4x$；C：$Ax+B\\cos4x+C\\sin4x$；D：$Ax+Bx\\cos4x+Cx\\sin4x$。\n\n(3)$(2x-y)dy=(5x+4y)dx$ 属于哪一类？A：一阶线性齐次方程；B：一阶线性非齐次方程；C：齐次方程；D：可分离变量方程。",
    "answerMd": "(1)D；(2)C；(3)C。",
    "analysisMd": "(1)注意 $C_2$ 在指数内部。令 $A=C_1e^{C_2}$，它只是 $Ae^{2x}$ 这一族，代回确为解，但只有一个独立常数；二阶方程的通解还需要 $Be^{-x}$。按题目对‘特解’指常数已确定的约定，选D。\n\n(2)右端为 $1-\\cos4x$，齐次根为0、2。常数特解与根0共振，需要乘 $x$；三角项不共振，选C。\n\n(3)整理为 $y'=(5+4y/x)/(2-y/x)$，右端只依赖 $y/x$，所以为一阶齐次型方程，选C；它不属于线性齐次方程。",
    "knowledgePoints": [
      "综合判断"
    ],
    "difficulty": "综合",
    "type": "选择",
    "sourcePages": [
      324
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-bf7cbe9f70f6b0d70c068693",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "复习题六",
    "sectionId": "review-6",
    "number": "3",
    "title": "复习题六 第3题",
    "stemMd": "求通解：$(1)xy'+y=2\\sqrt{xy}$；$(2)dy/dx=y/[2(\\ln y-x)]$；$(3)xy'\\ln x+y=ax(\\ln x+1)$；$(4)y'+xy-x^3y^3=0$；$(5) yy''-(y')^2-1=0$；$(6)y'''+y''-2y'=x(e^x+4)$；$(7)x^2y''-4xy'+6y=x$；$(8)y'+x=\\sqrt{x^2+y}$。",
    "answerMd": "(1)$x-\\sqrt{xy}=C$，另有 $y=0$；(2)$x=Cy^{-2}+\\ln y-1/2$；(3)$y=ax+C/\\ln x$；(4)$y^{-2}=Ce^{x^2}+x^2+1$，另有 $y=0$；(5)$y=\\varepsilon k^{-1}\\cosh(k(x-b))$，其中 $k>0,b\\in\\mathbb R,\\varepsilon=\\pm1$；(6)$y=C_1+C_2e^x+C_3e^{-2x}+(x^2/6-4x/9)e^x-x^2-x$；(7)$y=C_1x^2+C_2x^3+x/2$；(8)$(x^2+y)^{3/2}=x^3+3xy/2+C$，须 $x^2+y\\ge0$ 并检验可导分支。",
    "analysisMd": "(1)在 $w=\\sqrt{xy}>0$ 处有 $w'=1$，积分得 $x-w=C$，且须 $x-C\\ge0$。零解单列，平方后不能丢掉根号符号条件。\n\n(2)因 $y>0$，将 $x$ 视为 $y$ 的函数，得 $dx/dy+2x/y=2\\ln y/y$。积分因子 $y^2$ 给 $(y^2x)'=2y\\ln y$，故 $y^2x=y^2\\ln y-y^2/2+C$。原方程还要求 $\\ln y-x\\ne0$。\n\n(3)$x>0,x\\ne1$ 时，积分因子 $\\ln x$ 给 $(y\\ln x)'=a(\\ln x+1)=(ax\\ln x)'$，得 $y=ax+C/\\ln x$；$C=0$ 的 $y=ax$ 可延拓通过1。\n\n(4)非零解令 $u=y^{-2}$，得 $u'-2xu=-2x^3$。乘 $e^{-x^2}$ 后积分得 $u=Ce^{x^2}+x^2+1$。右侧为正的区间可取 $y=\\pm u^{-1/2}$，零解另列。\n\n(5)原图为 $yy''-(y')^2=1$。它不允许 $y=0$。乘 $2y'/y^3$ 可知 $[( (y')^2+1)/y^2]'=0$，故 $(y')^2+1=k^2y^2$，$k>0$。再代原方程得 $y''=k^2y$。通解 $y=Ae^{kx}+Be^{-kx}$ 还须 $4k^2AB=1$，等价于答案的正、负双曲余弦形式。直接代回可见 $yy''-(y')^2=\\cosh^2-\\sinh^2=1$。\n\n(6)齐次算子 $D(D-1)(D+2)$，根0、1、$-2$。对 $xe^x$ 令 $y=e^xu$，算子变成 $D(D+1)(D+3)u$；试 $u=Ax^2+Bx$，得 $6Ax+8A+3B=x$，所以 $A=1/6,B=-4/9$。对 $4x$ 取特解 $-x^2-x$，代入即得 $4x$。\n\n(7)欧拉特征多项式为 $m(m-1)-4m+6=(m-2)(m-3)$。特解试 $Ax$，得 $2Ax=x$，所以 $A=1/2$。解区间先取 $x\\ne0$。\n\n(8)令 $z=\\sqrt{x^2+y}$。在 $z>0$ 处有 $2zz'=x+z$。计算 $H=z^3+\\frac12x^3-\\frac32xz^2$ 的导数，得 $H'=\\frac32(z-x)[2zz'-(x+z)]=0$，因此 $H=C$，换回 $y$ 即答案。反过来选隐式分支时需代回原方程，特别注意平方根非负和零点可导性；$y=0,x\\ge0$ 与 $y=-3x^2/4,x\\le0$ 是常数 $C=0$ 的两支。",
    "knowledgePoints": [
      "综合求解"
    ],
    "difficulty": "综合",
    "type": "综合",
    "sourcePages": [
      324
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-cdc862a07e90b23054caaf0f",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "复习题六",
    "sectionId": "review-6",
    "number": "4",
    "title": "复习题六 第4题",
    "stemMd": "求满足初始条件的特解：$(1)y^3dx+2(x^2-xy^2)dy=0,y(1)=1$；$(2)y''-ay'^2=0,y(0)=0,y'(0)=-1$；$(3)2y''-\\sin2y=0,y(0)=\\pi/2,y'(0)=-1$；$(4)y''+2y'+y=\\cos x,y(0)=0,y'(0)=3/2$。",
    "answerMd": "(1)书后隐式关系为 $x(1+2\\ln y)-y^2=0$，可用 $y>0$ 作参数；在 $(1,1)$ 处是竖直切线，不能作为该点附近可微的 $y(x)$ 初值解。\n\n(2)$a\\ne0$ 时 $y=-\\ln(1+ax)/a$（$1+ax>0$）；$a=0$ 时 $y=-x$。\n\n(3)$y=2\\arctan e^{-x}$；(4)$y=xe^{-x}+\\sin x/2$。",
    "analysisMd": "(1)改求 $x(y)$，方程为 $x'-2x/y=-2x^2/y^3$，这是伯努利方程。令 $u=1/x$，得 $u'+2u/y=2/y^3$，所以 $(y^2u)'=2/y$，积分后 $y^2/x=2\\ln y+C$。代 $(1,1)$ 得 $C=1$。原微分形式在该点系数为 $dx+0dy=0$；若坚持有限的 $dy/dx$，便得到 $1=0$，故题目的 $y(1)=1$ 只能描述通过该点的隐式积分曲线，不能声称存在经典初值解。\n\n(2)令 $p=y'$，得 $p'=ap^2$，由 $p(0)=-1$ 得 $p=-1/(1+ax)$。积分并用 $y(0)=0$ 得答案；$a=0$ 单独积分。\n\n(3)两边乘 $y'$ 积分得 $(y')^2+\\cos(2y)/2=C$，初值给 $C=1/2$，所以 $(y')^2=\\sin^2y$。取符合初值的 $y'=-\\sin y$，得 $\\ln\\tan(y/2)=-x+C_2$；初值给 $C_2=0$，即答案。\n\n(4)特解 $\\sin x/2$，齐次解 $(A+Bx)e^{-x}$，代初值得 $A=0,B=1$。",
    "knowledgePoints": [
      "综合初值问题"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      324
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-3c1ff16c7d2f4d59a58fa7dc",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "复习题六",
    "sectionId": "review-6",
    "number": "5",
    "title": "复习题六 第5题",
    "stemMd": "连续函数$p(x)$满足$p(x)\\cos x+2\\int_0^x p(t)\\sin t\\,dt=x+1$，求$p(x)$。",
    "answerMd": "$p(x)=\\cos x+\\sin x$ 是全局解，并是在包含0、避开 $\\cos x=0$ 的区间内的唯一解。若仅要求全实轴连续，跨过这些点时还允许不同的余弦系数。",
    "analysisMd": "在 $\\cos x\\ne0$ 的区间，积分方程保证 $p$ 可导。求导得 $p'\\cos x+p\\sin x=1$，于是 $(p/\\cos x)'=\\sec^2x$，得到 $p=\\sin x+C\\cos x$。原式在0给 $p(0)=1$，因此包含0的区间上 $C=1$。将 $p=\\sin x+\\cos x$ 直接代回原积分等式也成立。\n\n仅有连续性时，相邻两个余弦零点之间可选不同的常数 $C$，因为各段在零点都连接到 $p=\\sin x$；原等式两边之差连续、在各开区间导数为0，并由0处常数为0，所以这些拼接也满足原式。因此书后的全局光滑解是自然的一支，但全局连续解并不唯一。若另要求 $p$ 在连接点可导，各段系数才必须相同。",
    "knowledgePoints": [
      "积分方程"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      324
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-c44cc262645aed7cce3e718e",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "复习题六",
    "sectionId": "review-6",
    "number": "6",
    "title": "复习题六 第6题",
    "stemMd": "过 $(0,0),(1,1)$ 的连续曲线 $y=f(x)\\ge0$，与 $x$ 轴从原点到 $x$ 的线段及该点的竖线围成曲边三角形。面积与 $f(x)^{n+1}$ 成正比，$n$ 为正整数，求曲线方程（在 $x\\ge0$ 讨论）。",
    "answerMd": "若曲线在每个 $x>0$ 都位于横轴上方，书后答案为 $y^n=x$，即 $y=x^{1/n}$。按原题只要求非负连续，还可先沿横轴一段：任意 $0\\le a<1$，$f(x)=0$（$0\\le x\\le a$），$f(x)=[(x-a)/(1-a)]^{1/n}$（$x>a$）。",
    "analysisMd": "设 $\\int_0^xf(t)dt=Kf(x)^{n+1}$，$K>0$。在 $f>0$ 的区间求导并约去 $f$，得 $1=K(n+1)f^{n-1}f'$，所以 $(f^n)'=n/[K(n+1)]$。\n\n若 $f$ 从0开始立即为正，积分并用两个端点得 $f^n=x$，同时 $K=n/(n+1)$。\n\n原题的非负条件容许从0到某个 $a<1$ 始终为0。此后积分给 $f^n=n(x-a)/[K(n+1)]$，由 $f(1)=1$ 得 $K=n(1-a)/(n+1)$，即答案中的家族。直接计算正支的面积为 $n(x-a)^{(n+1)/n}/[(n+1)(1-a)^{1/n}]$，等于 $Kf^{n+1}$，所以这确实是原条件允许的解。$a=0$ 恢复书后答案。这里 $y^n$ 是幂，不能误写为 $y^{(n)}$（第 $n$ 阶导数）。",
    "knowledgePoints": [
      "几何建模"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      324
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  },
  {
    "id": "Q-9075b8da102bf97e27a61405",
    "chapter": "06",
    "chapterTitle": "微分方程",
    "section": "复习题六",
    "sectionId": "review-6",
    "number": "7",
    "title": "复习题六 第7题",
    "stemMd": "池塘最多养1000尾鱼，鱼数变化率与$y(1000-y)$成正比，$y(0)=100,y(3)=250$，求$y(t)$及$y(6)$。",
    "answerMd": "$y(t)=\\frac{1000\\cdot3^{t/3}}{9+3^{t/3}}$ 尾，$y(6)=500$ 尾（$t$ 的单位为月）。",
    "analysisMd": "建立Logistic方程$y'=k y(1000-y)$。分离得$\\ln[y/(1000-y)]=1000kt+C$，代$y(0)=100$得比值$1/9$，代$y(3)=250$得比值$1/3$，从而$e^{3000k}=3$；代$t=6$比值变为$1$，故$y(6)=500$。",
    "knowledgePoints": [
      "Logistic模型"
    ],
    "difficulty": "综合",
    "type": "计算或证明",
    "sourcePages": [
      325
    ],
    "status": "verified",
    "source": "天大课程资源 · 微积分I（S106）"
  }
];
