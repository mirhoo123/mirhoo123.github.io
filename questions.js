const QUESTIONS = [
  {
    "id": "2026-q01",
    "year": 2026,
    "number": 1,
    "statement": "L’ensemble des réels x tels que |x −1| + |x + 2| = 1 est",
    "context": "",
    "options": {
      "A": "{0}.",
      "B": "∅.",
      "C": "{2}.",
      "D": "{1}."
    },
    "correct": [
      "B"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": false,
      "D": false
    },
    "explanation": "Pour tout réel x, |x + 2| + |x − 1| = d(x, −2) + d(x, 1) ≥ d(−2, 1) = 3. En particulier, pour tout réel x,\n|x + 2| + |x − 1| ≠ 1. Donc, S = ∅. B est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": null
  },
  {
    "id": "2026-q02",
    "year": 2026,
    "number": 2,
    "statement": "L’ensemble des réels x tels que |x −1| + |x + 2| ⩾1 est",
    "context": "",
    "options": {
      "A": "] −∞, 2] S[0, 1].",
      "B": "∅.",
      "C": "R.",
      "D": "] −∞, −2[."
    },
    "correct": [
      "C"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "Pour tout réel x, |x + 2| + |x − 1| ≥ 3 et donc pour tout réel x, |x + 2| + |x − 1| ≥ 1. Par suite, S = R.\nC est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": null
  },
  {
    "id": "2026-q03",
    "year": 2026,
    "number": 3,
    "statement": "Une racine carrée du nombre 4 + 3i est",
    "context": "On note i le nombre complexe tel que i2 = −1.",
    "options": {
      "A": "−3 −i\n√\n2\n.",
      "B": "−3 + i\n√\n2\n.",
      "C": "3 + i\n√\n2 .",
      "D": "9 + i."
    },
    "correct": [
      "A",
      "C"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "( 1√\n2\n(3 + i)\n)2\n= 1 2 (9 + 6i − 1) = 4 + 3i. ℂ est vrai et donc A est vrai. B et D sont nécessairement faux.\nEn eﬀet,\n( 1√\n2\n(−3 + i)\n)2\n= 4 − 3i et (9 + i)2 = 80 + 18i",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q02.webp"
  },
  {
    "id": "2026-q04",
    "year": 2026,
    "number": 4,
    "statement": "L’ensemble des solutions de l’équation z2 −\nr3\n2(1 + i)z −1 = 0 est",
    "context": "On note i le nombre complexe tel que i2 = −1.",
    "options": {
      "A": "(√\n3 −1\n2\n√\n2\n(√\n3 −i\n)\n, −1 +\n√\n3\n2\n√\n2\n(√\n3 + i\n))\n.",
      "B": "constitué de deux nombres, l’un positif, l’autre négatif.",
      "C": "constitué des deux nombres complexes conjugués.",
      "D": "(√\n3 −1\n2\n√\n2\n(√\n3 + i\n)\n, −1 +\n√\n3\n2\n√\n2\n(√\n3 + i\n))\n."
    },
    "correct": [],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "La somme des deux nombres z1 =\n√\n3 − 1\n2\n√\n2\n(√\n3 − i\n)\net z2 = − 1 +\n√\n3\n2\n√\n2\n(√\n3 + i\n)\nest\nz1 + z2 =\n3 −\n√\n3 −\n√\n3 − 3 +\n(\n−\n√\n3 + 1 − 1 −\n√\n3\n)\ni\n2\n√\n2\n= −\n√\n3√\n2\n(1 + i) ≠\n√\n3\n2 (1 + i) = − b a .\nDonc, A est faux. De même avec les nombres de D, z1 + z2 = −\n√\n3 + i√\n2\n≠ − b a . D est faux.\nSi les deux solutions z1 et z2 sont conjuguées, alors\n√\n3\n2 (1 + i) = z1 + z2 = 2Re (z1) ∈ ℝ ce qui est faux. Donc, ℂ est faux.\nEnfin, on ne peut dire qu’un complexe non réel est positif ou négatif et donc B est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q02.webp"
  },
  {
    "id": "2026-q05",
    "year": 2026,
    "number": 5,
    "statement": "On considère l’ensemble Et des solutions de l’équation z2 −t(1 + i)z −1 = 0.",
    "context": "On note i le nombre complexe tel que i2 = −1.",
    "options": {
      "A": "Pour tout t réel, l’ensemble Et est constitué de deux nombres complexes distincts.",
      "B": "Il existe un nombre complexe t0 tel que l’ensemble Et est un singleton si et seulement si\nt ∈{−t0, t0}.",
      "C": "Pour tout t réel, les solutions de Et sont deux nombres complexes conjugués.",
      "D": "Lorsque t =\n1\n√\n2 et z ∈Et, alors 1 > |z|(|z| + 1)."
    },
    "correct": [
      "A",
      "B"
    ],
    "truth": {
      "A": true,
      "B": true,
      "C": false,
      "D": false
    },
    "explanation": "Soit t ∈ C. Le discriminant de l’équation proposée est\n∆ = ((1 + i)t)2 + 4 = ((1 + i)t)2 − (2i)2 = ((1 + i)t − 2i)((1 + i)t + 2i)\npuis\n∆ = 0 ⇔ t = 2i 1 + i ou t = − 2i 1 + i ⇔ t = 2i(1 − i) (1 + i)(1 − i) ou t = − 2i(1 − i) (1 + i)(1 − i) ⇔ t = 1 + i ou t = −(1 + i).\nSi t0 = 1 + i, Et est un singleton ⇔ ∆ = 0 ⇔ t ∈ {t0, −t0} puis B est vrai. D’autre part, si t est réel, alors ∆ ≠ 0 et Et est\nconstitué de deux nombres complexes distincts. A est vrai.\nC et D sont donc nécessairement faux. ℂ est faux car z1 + z2 = t(1 + i) /∈ ℝ si t ∈ ℝ* et D est faux car\nz2 − 1 + i√\n2\nz − 1 = 0 ⇒ 1 = z\n(\nz − e\niπ\n4\n)\n⇒ 1 = |z|\n⏐⏐⏐z − e iπ 4 ⏐⏐⏐\n⇒ 1 ⩽ |z|\n(\n|z| +\n⏐⏐⏐e iπ 4 ⏐⏐⏐ ) = |z|(|z| + 1).\nPARTIE 2",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q02.webp"
  },
  {
    "id": "2026-q06",
    "year": 2026,
    "number": 6,
    "statement": "I1 est égal à",
    "context": "Pour tout n entier naturel, on définit\nIn =\nZ 1\n0\n(\n1 −t3)n dt",
    "options": {
      "A": "−3\n4.",
      "B": "1.",
      "C": "1\n2.",
      "D": "−2."
    },
    "correct": [],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "I1 =\n∫ 1\n0\n(\n1 − t3) dt = 1 − 1 4 = 3 4 . Tout est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q05.webp"
  },
  {
    "id": "2026-q07",
    "year": 2026,
    "number": 7,
    "statement": "Soit n in N. La quantité\nZ 1\n0\nt3 (\n1 −t3)n dt est égale à",
    "context": "Pour tout n entier naturel, on définit\nIn =\nZ 1\n0\n(\n1 −t3)n dt",
    "options": {
      "A": "In+1 −In.",
      "B": "3In + In+1.",
      "C": "In+1 −2In.",
      "D": "In −In+1."
    },
    "correct": [
      "D"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": true
    },
    "explanation": "Soit n ∈ N.\n∫ 1\n0\nt3 ( 1 − t3)n dt = ∫ 1\n0\n(\nt3 − 1 + 1 )( 1 − t3)n dt = − ∫ 1\n0\n(\n1 − t3)n+1 dt + ∫ 1\n0\n(\n1 − t3)n dt = In − In+1.\nDonc, D est vrai et A est faux. Ensuite,\n∫ 1\n0\nt3 ( 1 − t3)0 dt = 1 4 mais 3I0 + I1 = 3 + 3 4 ≠ 1 4 et I1 − 2I0 = 3 4 − 2 ≠ 1 4 . Donc,\nB et ℂ sont faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q05.webp"
  },
  {
    "id": "2026-q08",
    "year": 2026,
    "number": 8,
    "statement": "Soit n ∈N. À l’aide d’une intégration par parties, on montre que",
    "context": "Pour tout n entier naturel, on définit\nIn =\nZ 1\n0\n(\n1 −t3)n dt",
    "options": {
      "A": "In+1 = 3(n + 1)\n(3n + 4)In.",
      "B": "In+1 =\n1 −t3 In.",
      "C": "In+1 = 3(n + 1)\n3n + 2 In.",
      "D": "In+1 = 3In."
    },
    "correct": [
      "A"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "Les deux fonctions t ↦→ t et t ↦→ − 1 3(n + 1) ( 1 − t3)n+1 sont de classe C1 sur le segment [0, 1]. On peut\neﬀectuer une intégration par parties qui fournit\nIn − In+1 =\n∫ 1\n0\nt × t2 ( 1 − t2)n dt = [ t × − 1 3(n + 1) ( 1 − t3)n+1 ]1 0 − ∫ 1 0 − 1 3(n + 1) ( 1 − t3)n+1 dt\n= 1 3(n + 1) In+1\npuis\n(\n1 + 1 3(n + 1) ) In+1 = In et donc In+1 = 3(n + 1) 3n + 4 In. A est vrai et le reste est faux",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q05.webp"
  },
  {
    "id": "2026-q09",
    "year": 2026,
    "number": 9,
    "statement": "Pour tout n entier naturel non nul, la fonction fn est une fonction polynôme de degré",
    "context": "Pour tout n entier naturel, on définit\nIn =\nZ 1\n0\n(\n1 −t3)n dt\n\nPour tout x réel, on pose fn(x) =\nZ 1\n0\n(\n1 −xt3)n dt.",
    "options": {
      "A": "3n.",
      "B": "1.",
      "C": "3n.",
      "D": "n."
    },
    "correct": [
      "D"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": true
    },
    "explanation": "Pour tout réel x, d’après la formule du binôme de Newton,\nfn(x) =\nn∑\nk=0\n(−1)k\n(n\nk\n)(∫ 1\n0\nt3k dt\n)\nxk.\nDonc, fn est une fonction polynomiale de degré n. D est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q08.webp"
  },
  {
    "id": "2026-q10",
    "year": 2026,
    "number": 10,
    "statement": "Pour tout n entier naturel non nul, le coeﬃcient dominant de fn est",
    "context": "Pour tout n entier naturel, on définit\nIn =\nZ 1\n0\n(\n1 −t3)n dt\n\nPour tout x réel, on pose fn(x) =\nZ 1\n0\n(\n1 −xt3)n dt.",
    "options": {
      "A": "1\n3n + 1.",
      "B": "1\n3.",
      "C": "−1\n3.",
      "D": "(−1)n\n3n + 1."
    },
    "correct": [
      "D"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": true
    },
    "explanation": "Le coeﬃcient dominant de fn est\ndom (fn) = (−1)n\n(n\nn\n) ∫ 1\n0\nt3n dt = (−1)n\n3n + 1 .\nD est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q08.webp"
  },
  {
    "id": "2026-q11",
    "year": 2026,
    "number": 11,
    "statement": "Pour tout n entier naturel non nul, on peut montrer que In vaut",
    "context": "Pour tout n entier naturel, on définit\nIn =\nZ 1\n0\n(\n1 −t3)n dt\n\nPour tout x réel, on pose fn(x) =\nZ 1\n0\n(\n1 −xt3)n dt.",
    "options": {
      "A": "n\nX\nk=0\n(−1)k\n3k + 1.",
      "B": "n−1\nX\nk=1\n(−1)k\n3k + 1.",
      "C": "n\nX\nk=0\n(−1)k\n3k + 1\n\nn\nk\n!\n.",
      "D": "n−1\nX\nk=1\n\n3n\nk\n!\n(−1)k+1\n3k + 1 ."
    },
    "correct": [
      "C"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "Soit n ∈ N. In = fn(1) =\nn∑\nk=0\n(−1)k\n(n\nk\n)(∫ 1\n0\nt3k dt\n)\n=\nn∑\nk=0\n(n\nk\n) (−1)k\n3k + 1 . ℂ est vrai et le reste est faux.\nPARTIE 3",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q08.webp"
  },
  {
    "id": "2026-q12",
    "year": 2026,
    "number": 12,
    "statement": "La somme S + T est égale à",
    "context": "On note S =\n+∞\nX\nn=0\n1\n(2n)! et T =\n+∞\nX\nn=0\n1\n(2n + 1)!.",
    "options": {
      "A": "e\n2.",
      "B": "√e.",
      "C": "e.",
      "D": "ee."
    },
    "correct": [
      "C"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "S + T =\n+∞∑\nn=0\n1\nn! = e. ℂ est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q11.webp"
  },
  {
    "id": "2026-q13",
    "year": 2026,
    "number": 13,
    "statement": "La somme S est égale à",
    "context": "On note S =\n+∞\nX\nn=0\n1\n(2n)! et T =\n+∞\nX\nn=0\n1\n(2n + 1)!.",
    "options": {
      "A": "e + e−1.",
      "B": "e −e−1\n2\n.",
      "C": "e.",
      "D": "e\n2."
    },
    "correct": [],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "S − T =\n+∞∑\nn=0\n( 1\n(2n)! − 1 (2n + 1)! ) = +∞∑ n=0 (−1)n n! = e−1 puis\nS = 1 2 (S + T + S − T ) = e + e−1 2 .\nTout est faux. (Les élèves en 2ème année de classes préparatoires savent que pour tout x,\n+∞∑\nn=0\nx2n\n(2n)! = ch(x).)",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q11.webp"
  },
  {
    "id": "2026-q14",
    "year": 2026,
    "number": 14,
    "statement": "On suppose dans cette question que\nlim\nn→+∞un = 0",
    "context": "On note S =\n+∞\nX\nn=0\n1\n(2n)! et T =\n+∞\nX\nn=0\n1\n(2n + 1)!.\n\nSoit (un)n⩾0 une suite de réels positifs.",
    "options": {
      "A": "X\nun converge.",
      "B": "X\n(un+1 −un) converge.",
      "C": "X\nln(1 + un) diverge.",
      "D": "un = o\n( 1\nn\n)\n."
    },
    "correct": [
      "B"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": false,
      "D": false
    },
    "explanation": "A est faux car un = 1 n + 1 → n→0 0 mais ∑ un diverge.\nEnsuite, si un → n→0 0, alors,\nn∑\nk=0\n(uk+1 − uk) = un+1 − u0 → −u0. B est vrai.\nSi un = 1 (n + 1)2 , alors un → n→0 0 puis ln (1 + un) ∼ n→+∞ un = 1 (n + 1)2 ∼ n→+∞ 1 n2 > 0 puis ∑ ln (1 + un) converge. C\nest faux.\nSi un = 1 n , un → n→0 0 mais un n’est pas négligeable devant 1 n . D est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q13.webp"
  },
  {
    "id": "2026-q15",
    "year": 2026,
    "number": 15,
    "statement": "On suppose dans cette question que\nX\nun converge.",
    "context": "On note S =\n+∞\nX\nn=0\n1\n(2n)! et T =\n+∞\nX\nn=0\n1\n(2n + 1)!.\n\nSoit (un)n⩾0 une suite de réels positifs.",
    "options": {
      "A": "X un + un+1\n2\nconverge.",
      "B": "X un + un+1\n2\ndiverge.",
      "C": "X √unun+1 converge.",
      "D": "X √unun+1 diverge."
    },
    "correct": [
      "A",
      "C"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "Si on pose Sn =\nn∑\nk=0\nuk et S =\n+∞∑\nk=0\nuk, alors\nn∑\nk=0\nuk + uk+1\n2 = 1 2\n( n∑\nk=0\nuk +\nn+1∑\nk=1\nuk\n)\n= 1 2 (Sn + Sn+1 − u0) → n→+∞ S − u0 2 .\nDonc, A est vrai et B est faux. Ensuite, pour tout n ∈ N, un − 2√unun+1 + un+1 = (√un − √un+1 )2 ≥ 0 et donc\n0 ⩽ √unun+1 ⩽ un + un+1 2 .\nPar suite,\n∑ √unun+1 converge. ℂ est vrai et D est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q13.webp"
  },
  {
    "id": "2026-q16",
    "year": 2026,
    "number": 16,
    "statement": "On suppose dans cette question que\nX\nu2\nn converge.",
    "context": "On note S =\n+∞\nX\nn=0\n1\n(2n)! et T =\n+∞\nX\nn=0\n1\n(2n + 1)!.\n\nSoit (un)n⩾0 une suite de réels positifs.",
    "options": {
      "A": "X\nun\nn + 1 converge.",
      "B": "X\nun converge.",
      "C": "X\nu3\nn diverge.",
      "D": "X\nu3\nn converge."
    },
    "correct": [
      "A",
      "D"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": false,
      "D": true
    },
    "explanation": "Puisque\n∑\nu2 n converge, u2 n → n→+∞ 0 puis un = √ u2n → n→+∞ 0 et donc un → n→+∞ 0. Mais alors,\nu3 n = n→+∞ o ( u2 n ) puis ∑ u3 n converge. D est vrai et ℂ est faux.\nSi u=\n1\n(n + 1)\n2\n3\n, alors\n∑\nu2 n converge mais ∑ un diverge. Donc, B est faux.\nEnfin,\n(\nun − 1 n + 1 )2 ≥ 0 fournit 0 ⩽ un n + 1 ⩽ 1 2 ( u2 n + 1 (n + 1)2 ) . Ainsi, si ∑ u2 n converge, puisque d’autre part\n∑ 1\n(n + 1)2 converge, on en déduit que\n∑ un\nn + 1 converge. A est vrai.\nPARTIE 4",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q13.webp"
  },
  {
    "id": "2026-q17",
    "year": 2026,
    "number": 17,
    "statement": "Le reste de la division euclidienne de P par\nX2 + 2\n est",
    "context": "On pose P(X) = X5 −3X4 +5X3 −7X2 +10X +1 et F =\nX2 + 2\n × Q | Q ∈R[X]\n\t. On note\nR1[X] l’ensemble des polynômes à coeﬃcients réels de degré inférieur ou égal à 1.",
    "options": {
      "A": "4X + 3.",
      "B": "2X + 5.",
      "C": "4X −3.",
      "D": "2X −5."
    },
    "correct": [
      "A"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "P = X5 + 2X3 − 3X4 − 6X2 + 3X3 + 6X − X2 − 2 + 4X + 3 = ( X3 − 3X2 + 3X − 1 )( X2 + 2 ) + 4X + 3\n= (X − 1)3 ( X2 + 2 ) + 4X + 3.\navec deg(4X + 3) < deg\n(\nX2 + 2 ) . Le quotient et le reste de la division euclidienne de P par X2 + 2 sont respectivement\nQ0 = (X − 1)3 et R0 = 4X + 3. A est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q16.webp"
  },
  {
    "id": "2026-q18",
    "year": 2026,
    "number": 18,
    "statement": "",
    "context": "On pose P(X) = X5 −3X4 +5X3 −7X2 +10X +1 et F =\nX2 + 2\n × Q | Q ∈R[X]\n\t. On note\nR1[X] l’ensemble des polynômes à coeﬃcients réels de degré inférieur ou égal à 1.",
    "options": {
      "A": "P ∈F.",
      "B": "X2 + 2\n |P.",
      "C": "R[X] = Vect{P} ⊕F.",
      "D": "R[X] = F ⊕R1[X]."
    },
    "correct": [
      "D"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": true
    },
    "explanation": "R ≠ 0. Donc, X2 + 2 ne divise pas P ou encore P n’est pas multiple de X2 + 2. A et B sont faux.\nLes éléments non nuls de F sont de degré supérieur ou égal à 2. Donc, F ∩ R1[X] = {0}. D’autre part, pour tout Π ∈ R[X],\nla division euclidienne de Π par X2 + 2 s’écrit Π = Q ( X2 + 2 ) + ℝ où Q ∈ R[X] et ℝ ∈ R1[X]. Donc, R[X] = F + R1[X].\nFinalement, R[X] = F ⊕ R1[X]. D est vrai.\nSupposons qu’il existe (λ, Q) ∈ ℝ × R[X] tel que 1 = λP +\n(\nX2 + 2 ) Q = λ(4X + 3) + (λQ0 + Q) ( X2 + 2 ) . Si λQ0 + Q ≠ 0,\nalors deg\n(\nλP +\n(\nX2 + 2 ) Q ) ≥ 2 > deg(1). Donc, λQ0 + Q = 0 puis λ(4X + 3) = 1 ce qui est impossible. ℂ est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q16.webp"
  },
  {
    "id": "2026-q19",
    "year": 2026,
    "number": 19,
    "statement": "Le polynôme R(X) = P(X) −(4X + 3)",
    "context": "On pose P(X) = X5 −3X4 +5X3 −7X2 +10X +1 et F =\nX2 + 2\n × Q | Q ∈R[X]\n\t. On note\nR1[X] l’ensemble des polynômes à coeﬃcients réels de degré inférieur ou égal à 1.",
    "options": {
      "A": "possède une racine d’ordre 3.",
      "B": "possède 4 racines distinctes.",
      "C": "est divisible par 4X + 3.",
      "D": "est scindé sur R."
    },
    "correct": [
      "A"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "D’après la question 17, P − (4X + 3) = (X − 1)3 ( X2 + 2 ) . Donc, A est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q16.webp"
  },
  {
    "id": "2026-q20",
    "year": 2026,
    "number": 20,
    "statement": "On suppose dans cette question que dimE < dimF. Alors,",
    "context": "On pose P(X) = X5 −3X4 +5X3 −7X2 +10X +1 et F =\nX2 + 2\n × Q | Q ∈R[X]\n\t. On note\nR1[X] l’ensemble des polynômes à coeﬃcients réels de degré inférieur ou égal à 1.\n\nOn considère E et F deux espaces vectoriels de dimension finie non nulle et L (E, F) l’ensemble\ndes applications linéaires de E dans F.",
    "options": {
      "A": "∀f ∈L (E, F), f est surjective.",
      "B": "∀f ∈L (E, F), f est injective.",
      "C": "il existe un isomorphisme de E dans F.",
      "D": "il existe une application linéaire injective de E dans F."
    },
    "correct": [
      "D"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": true
    },
    "explanation": "Soit f ∈ L (E, F). D’après le théorème du rang, rg(f) ⩽ dim(E) < dim(F) puis Im(f) ≠ F. f n’est jamais\nsurjective. A est faux.\nPuisque E ≠ {0}, l’application nulle de E vers F n’est pas injective. B est faux.\nS’il existe un isomorphisme de E sur F, alors dim(E) = dim(F) ce qui est faux. Donc, ℂ est faux.\nSoient B = (e1, . . . , en) et B ′ = ( e ′ 1, . . . , e ′ p ) des bases de E et F respectivement (avec n < p). Soit f l’application linéaire\nde E vers F définie par : pour tout i ∈ /llbracket1, n/rrbracket, f (ei) = e ′ i. Soit x =\nn∑\nk=1\nxiei ∈ E.\nx ∈ Ker(f) ⇒ f(x) = 0 ⇒\nn∑\ni=1\nxif (ei) = 0 ⇒\nn∑\ni=1\nxie ′ i = 0\n⇒ ∀i ∈ /llbracket1, n/rrbracket, xi = 0 (car (e ′ i)1⩽i⩽n est libre)\n⇒ x = 0.\nDonc, Ker(f) = {0} puis f est injective. D est vrai.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q19.webp"
  },
  {
    "id": "2026-q21",
    "year": 2026,
    "number": 21,
    "statement": "",
    "context": "On pose P(X) = X5 −3X4 +5X3 −7X2 +10X +1 et F =\nX2 + 2\n × Q | Q ∈R[X]\n\t. On note\nR1[X] l’ensemble des polynômes à coeﬃcients réels de degré inférieur ou égal à 1.\n\nOn considère E et F deux espaces vectoriels de dimension finie non nulle et L (E, F) l’ensemble\ndes applications linéaires de E dans F.",
    "options": {
      "A": "∀f, g ∈L (E, F), rg(f + g) ⩽rg(f) + rg(g).",
      "B": "∀f ∈L (E, F), E = Ker f ⊕Im f.",
      "C": "∃f, g ∈L (E, F), rg(f + g) = rg(f) + rg(g).",
      "D": "∀f ∈L (E, F), dim (Kerf) ⩽rg f."
    },
    "correct": [
      "A",
      "C"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "im(f) est un sous-espace vectoriel de F et donc B est faux. Ensuite,\nIm(f + g) = {f(x) + g(x), x ∈ E} ⊂\n{\nf(x) + g(x ′), (x, x ′) ∈ E2} = Im(f) + Im(g)\net donc\nrg(f + g) = dim(Im(f + g))\n⩽ dim(Im(f) + Im(g))\n⩽ dim(Im(f)) + dim(Im(g)) = rg(f) + rg(g).\nA est vrai. Ensuite, on prend f = g = 0. Alors, rg(f + g) = 0 = rg(f) + rg(g). Donc, ℂ est vrai. Enfin, si f = 0,\ndim(Ker(f)) = dim(E) > 0 = rg(f). Donc, D est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q19.webp"
  },
  {
    "id": "2026-q22",
    "year": 2026,
    "number": 22,
    "statement": "La quantité 1 + j + j2 est égale à",
    "context": "On pose P(X) = X5 −3X4 +5X3 −7X2 +10X +1 et F =\nX2 + 2\n × Q | Q ∈R[X]\n\t. On note\nR1[X] l’ensemble des polynômes à coeﬃcients réels de degré inférieur ou égal à 1.\n\nOn considère E et F deux espaces vectoriels de dimension finie non nulle et L (E, F) l’ensemble\ndes applications linéaires de E dans F.\n\nOn note i le nombre complexe défini par i2 = −1 et on pose j = ei2π\n3 . On pose ℂ =\n⎛\n⎜\n⎝\n1\nj\nj2\n⎞\n⎟\n⎠et\nA = CCT , où CT désigne la transposée de C.",
    "options": {
      "A": "1.",
      "B": "j.",
      "C": "0.",
      "D": "j2."
    },
    "correct": [
      "C"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "On sait que 1 + j + j2 = 0. Par exemple, 1 + j + j2 = 1 + e 2iπ 3 + e− 2iπ 3 = 1 + 2 cos ( 2π 3 ) = 0. Donc, C\nest vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q21.webp"
  },
  {
    "id": "2026-q23",
    "year": 2026,
    "number": 23,
    "statement": "La matrice A vaut",
    "context": "On pose P(X) = X5 −3X4 +5X3 −7X2 +10X +1 et F =\nX2 + 2\n × Q | Q ∈R[X]\n\t. On note\nR1[X] l’ensemble des polynômes à coeﬃcients réels de degré inférieur ou égal à 1.\n\nOn considère E et F deux espaces vectoriels de dimension finie non nulle et L (E, F) l’ensemble\ndes applications linéaires de E dans F.\n\nOn note i le nombre complexe défini par i2 = −1 et on pose j = ei2π\n3 . On pose ℂ =\n⎛\n⎜\n⎝\n1\nj\nj2\n⎞\n⎟\n⎠et\nA = CCT , où CT désigne la transposée de C.",
    "options": {
      "A": "1 + j + j2.",
      "B": "⎛\n⎜\n⎝\n1\nj\nj2\nj\nj2\n0\nj2\n0\n0\n⎞\n⎟\n⎠.",
      "C": "⎛\n⎜\n⎝\n1\nj\nj2\nj\nj2\n1\nj2\n1\nj\n⎞\n⎟\n⎠.",
      "D": "⎛\n⎜\n⎝\n1\nj\nj2\nj\nj2\n1\nj2\n1\n−j\n⎞\n⎟\n⎠."
    },
    "correct": [
      "C"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "A = CCT =\n⎛\n⎝\n1\nj\nj2\n⎞\n⎠(1 j j2) =\n⎛\n⎝\n1 j j2\nj j2 1\nj2 1 j\n⎞\n⎠. ℂ est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q21.webp"
  },
  {
    "id": "2026-q24",
    "year": 2026,
    "number": 24,
    "statement": "La matrice A2 vaut",
    "context": "On pose P(X) = X5 −3X4 +5X3 −7X2 +10X +1 et F =\nX2 + 2\n × Q | Q ∈R[X]\n\t. On note\nR1[X] l’ensemble des polynômes à coeﬃcients réels de degré inférieur ou égal à 1.\n\nOn considère E et F deux espaces vectoriels de dimension finie non nulle et L (E, F) l’ensemble\ndes applications linéaires de E dans F.\n\nOn note i le nombre complexe défini par i2 = −1 et on pose j = ei2π\n3 . On pose ℂ =\n⎛\n⎜\n⎝\n1\nj\nj2\n⎞\n⎟\n⎠et\nA = CCT , où CT désigne la transposée de C.",
    "options": {
      "A": "((1 + j + j2)2).",
      "B": "⎛\n⎜\n⎝\n1 + j + j2\n1 + j\nj2\n1 + j\n1 + j2\n1\nj2\n1\n1\n⎞\n⎟\n⎠.",
      "C": "(1 + j + j2)\n⎛\n⎜\n⎝\n1\n1\n1\n1\n1\n1\n1\n1\n1\n⎞\n⎟\n⎠.",
      "D": "⎛\n⎜\n⎝\n1 + j + j2\n1 + j + j2\n−1 + j + j2\n1 + j\n1 + j + j2\n1 −j + j2\n−1 + j + j2\n1 −j + j2\n1 + j −j2\n⎞\n⎟\n⎠."
    },
    "correct": [
      "C"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "CT ℂ = 1 × 1 + j × j + j2 × j2 = 1 + j2 + j4 = 1 + j2 + j = 0 et donc A2 = CCT CCT = 0. Donc, ℂ est\nvrai (car 1 + j + j2 = 0) et B et D sont faux. A est faux car A2 n’est pas un nombre mais une matrice (3, 3).",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q21.webp"
  },
  {
    "id": "2026-q25",
    "year": 2026,
    "number": 25,
    "statement": "Le rang de A2 est égal à",
    "context": "On pose P(X) = X5 −3X4 +5X3 −7X2 +10X +1 et F =\nX2 + 2\n × Q | Q ∈R[X]\n\t. On note\nR1[X] l’ensemble des polynômes à coeﬃcients réels de degré inférieur ou égal à 1.\n\nOn considère E et F deux espaces vectoriels de dimension finie non nulle et L (E, F) l’ensemble\ndes applications linéaires de E dans F.\n\nOn note i le nombre complexe défini par i2 = −1 et on pose j = ei2π\n3 . On pose ℂ =\n⎛\n⎜\n⎝\n1\nj\nj2\n⎞\n⎟\n⎠et\nA = CCT , où CT désigne la transposée de C.",
    "options": {
      "A": "0.",
      "B": "1.",
      "C": "2.",
      "D": "3."
    },
    "correct": [
      "A"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "A2 = 0 puis rg ( A2) = 0. A est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q21.webp"
  },
  {
    "id": "2026-q26",
    "year": 2026,
    "number": 26,
    "statement": "La famille (e1, e2, e3) est",
    "context": "On pose P(X) = X5 −3X4 +5X3 −7X2 +10X +1 et F =\nX2 + 2\n × Q | Q ∈R[X]\n\t. On note\nR1[X] l’ensemble des polynômes à coeﬃcients réels de degré inférieur ou égal à 1.\n\nOn considère E et F deux espaces vectoriels de dimension finie non nulle et L (E, F) l’ensemble\ndes applications linéaires de E dans F.\n\nOn note i le nombre complexe défini par i2 = −1 et on pose j = ei2π\n3 . On pose ℂ =\n⎛\n⎜\n⎝\n1\nj\nj2\n⎞\n⎟\n⎠et\nA = CCT , où CT désigne la transposée de C.\n\nOn pose e1 = (1, −2, 5), e2 = (−1, 2, 1) et e3 = (2, 1, 0). On munit ℝ³ de son produit scalaire\ncanonique.",
    "options": {
      "A": "une base orthonormée de ℝ³.",
      "B": "une base de ℝ³.",
      "C": "une famille de vecteurs orthogonaux de ℝ³.",
      "D": "engendre un espace vectoriel de dimension 2."
    },
    "correct": [
      "B",
      "C"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": true,
      "D": false
    },
    "explanation": "Le déterminant de la famille (e1, e2, e3) dans la base canonique de ℝ³ est\n∆ =\n⏐⏐⏐⏐⏐⏐ 1 −1 2 −2 2 1 5 1 0 ⏐⏐⏐⏐⏐⏐\n= 2(−2 − 10) − (1 + 5) (en développant suivant la dernière colonne)\n= −30 /∈ {−1, 0, 1}.\nDonc, B est vrai mais A est faux. Puis D est faux car la famille (e1, e2, e3) engendre ℝ³.\n⟨e1, e2⟩ = −1 − 4 + 5 = 0, ⟨e1, e3⟩ = 2 − 2 = 0 et ⟨e2, e3⟩ = −2 + 2 = 0. Donc, ℂ est vrai.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q25.webp"
  },
  {
    "id": "2026-q27",
    "year": 2026,
    "number": 27,
    "statement": "Soit F = Vect{e1, e2}.",
    "context": "On pose P(X) = X5 −3X4 +5X3 −7X2 +10X +1 et F =\nX2 + 2\n × Q | Q ∈R[X]\n\t. On note\nR1[X] l’ensemble des polynômes à coeﬃcients réels de degré inférieur ou égal à 1.\n\nOn considère E et F deux espaces vectoriels de dimension finie non nulle et L (E, F) l’ensemble\ndes applications linéaires de E dans F.\n\nOn note i le nombre complexe défini par i2 = −1 et on pose j = ei2π\n3 . On pose ℂ =\n⎛\n⎜\n⎝\n1\nj\nj2\n⎞\n⎟\n⎠et\nA = CCT , où CT désigne la transposée de C.\n\nOn pose e1 = (1, −2, 5), e2 = (−1, 2, 1) et e3 = (2, 1, 0). On munit ℝ³ de son produit scalaire\ncanonique.",
    "options": {
      "A": "Tout supplémentaire orthogonal de F est un espace vectoriel de dimension 2.",
      "B": "F possède plusieurs supplémentaires orthogonaux.",
      "C": "L’unique supplémentaire orthogonal de F est Vect{(0, 0, 1)}.",
      "D": "Tout supplémentaire orthogonal de F est un hyperplan de ℝ³."
    },
    "correct": [],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "(e1, e2) est libre puis dim(F) = 2 et donc dim\n(\nF⊥) = 1. A est faux. Il est d’autre part connu que B est\nfaux. D est faux car F⊥ n’est pas de dimension 3 − 1 = 2.\nEnfin, F⊥ = (e1, e2)⊥ = Vect (e3). Puisque (1, 0, 0) n’est pas colinéaire à e3, ℂ est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q25.webp"
  },
  {
    "id": "2026-q28",
    "year": 2026,
    "number": 28,
    "statement": "La matrice dans la base canonique de la projection sur Vect{e1, e2} parallèlement à e3 est",
    "context": "On pose P(X) = X5 −3X4 +5X3 −7X2 +10X +1 et F =\nX2 + 2\n × Q | Q ∈R[X]\n\t. On note\nR1[X] l’ensemble des polynômes à coeﬃcients réels de degré inférieur ou égal à 1.\n\nOn considère E et F deux espaces vectoriels de dimension finie non nulle et L (E, F) l’ensemble\ndes applications linéaires de E dans F.\n\nOn note i le nombre complexe défini par i2 = −1 et on pose j = ei2π\n3 . On pose ℂ =\n⎛\n⎜\n⎝\n1\nj\nj2\n⎞\n⎟\n⎠et\nA = CCT , où CT désigne la transposée de C.\n\nOn pose e1 = (1, −2, 5), e2 = (−1, 2, 1) et e3 = (2, 1, 0). On munit ℝ³ de son produit scalaire\ncanonique.",
    "options": {
      "A": "⎛\n⎜\n⎝\n−1\n2\n0\n2\n−4\n0\n0\n0\n−10\n⎞\n⎟\n⎠.",
      "B": "⎛\n⎜\n⎝\n1\n−2\n0\n−2\n4\n0\n0\n0\n5\n⎞\n⎟\n⎠.",
      "C": "−1\n5\n⎛\n⎜\n⎝\n1\n−2\n0\n−2\n4\n0\n0\n0\n5\n⎞\n⎟\n⎠.",
      "D": "1\n5\n⎛\n⎜\n⎝\n1\n−2\n0\n−2\n4\n0\n0\n0\n10\n⎞\n⎟\n⎠."
    },
    "correct": [],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "Soit u = (x, y, z) ∈ ℝ³.\npF⊥ (u) = pe3 (u) = ⟨u, e3 ⟩ ‖e3‖2 e3 = 2x + y 5 (2, 1, 0)\npuis\npF(u) = u − pF⊥ (u) = (x, y, z) − 2x + y 5 (2, 1, 0) = 1 5 (x − 2y, −2x + 4y, 5z).\nLa matrice demandée est donc 1 5\n⎛\n⎝\n1 −2 0\n−2 4 0\n0 0 5\n⎞\n⎠. Tout est faux. (Si on sait que la trace de la matrice doit être le rang de\npF à savoir 2, on élimine immédiatement les quatre matrices proposées.)\nPARTIE 5",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q25.webp"
  },
  {
    "id": "2026-q29",
    "year": 2026,
    "number": 29,
    "statement": "La loi de la variable aléatoire X est",
    "context": "Soit n un entier naturel supérieur ou égal à 2. Alice et Bob disposent chacun d’une pièce de\nmonnaie équilibrée qui renvoie Pile avec probabilité 1\n2 et Face avec probabilité 1\n2. Ils eﬀectuent,\nchacun de leur côté, une série de n lancers indépendants de cette pièce. On note X le nombre\nde Piles obtenus par Alice et Y le nombre de Piles obtenus par Bob. Les variables aléatoires X\net Y sont supposées définies sur un même espace probabilisé (Ω, A , P).",
    "options": {
      "A": "une loi de Bernouilli de paramètre 1\n2.",
      "B": "une loi uniforme sur {0, 1, ..., n}.",
      "C": "une loi binomiale de paramètres n et 1\n2.",
      "D": "de même loi que la variable aléatoire Y ."
    },
    "correct": [
      "C",
      "D"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": true
    },
    "explanation": "X et Y suivent la loi binomiale de paramètres n et 1 2 . ℂ et D sont vrais et A et B sont faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q28.webp"
  },
  {
    "id": "2026-q30",
    "year": 2026,
    "number": 30,
    "statement": "La probabilité qu’Alice et Bob aient obtenu le même nombre de Piles est égal à",
    "context": "Soit n un entier naturel supérieur ou égal à 2. Alice et Bob disposent chacun d’une pièce de\nmonnaie équilibrée qui renvoie Pile avec probabilité 1\n2 et Face avec probabilité 1\n2. Ils eﬀectuent,\nchacun de leur côté, une série de n lancers indépendants de cette pièce. On note X le nombre\nde Piles obtenus par Alice et Y le nombre de Piles obtenus par Bob. Les variables aléatoires X\net Y sont supposées définies sur un même espace probabilisé (Ω, A , P).",
    "options": {
      "A": "n\nX\nk=0\n(P(X = k) + P(Y = k)).",
      "B": "n\nX\nk=0\nP(X = k|Y = k).",
      "C": "1\n2.",
      "D": "1."
    },
    "correct": [],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "P(X = Y) =\nn∑\nk=0\nP({X = k} ∩ {Y = k})\n=\nn∑\nk=0\nP(X = k) × P(Y = k) (car X et Y sont indépendantes)\n=\nn∑\nk=0\n(P(X = k))2 =\nn∑\nk=0\n1\n22k\n(n\nk\n)2\n.\nPour n = 2, on obtient en particulier 2 + 1 16 . Donc, ℂ et D sont faux. A est faux car la somme proposée vaut\n2\nn∑\nk=0\nP(X = k) = 2. B est faux car la somme proposée est\nn∑\nk=0\nP(X = k) = 1.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q28.webp"
  },
  {
    "id": "2026-q31",
    "year": 2026,
    "number": 31,
    "statement": "La probabilité que la première boule tirée soit rouge est égale à",
    "context": "Soit n un entier naturel supérieur ou égal à 2. Alice et Bob disposent chacun d’une pièce de\nmonnaie équilibrée qui renvoie Pile avec probabilité 1\n2 et Face avec probabilité 1\n2. Ils eﬀectuent,\nchacun de leur côté, une série de n lancers indépendants de cette pièce. On note X le nombre\nde Piles obtenus par Alice et Y le nombre de Piles obtenus par Bob. Les variables aléatoires X\net Y sont supposées définies sur un même espace probabilisé (Ω, A , P).\n\nSoit n un entier naturel supérieur ou égal à 2. On considère n urnes numérotées de 1 à n telles\nque l’urne numéro k contient k boules rouges et n −k boules noires. On choisit, selon une loi\nuniforme, un entier i0 entre 1 et n puis on tire successivement et sans remise des boules dans\nl’urne i0.",
    "options": {
      "A": "n + 1\n2n .",
      "B": "1\n2.",
      "C": "n −1\nn\n.",
      "D": "1\nn."
    },
    "correct": [
      "A"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "Pour k ∈ /llbracket1, n/rrbracket, on note Ek l’événement « on choisit l’urne numéro k » et on note R1 l’événement « on\nobtient une boule rouge au premier tirage ». D’après la formule des probabilités totales, en tenant compte du fait que\n(Ek)1⩽k⩽n est un système complet d’événements,\nP (R1) =\nn∑\nk=1\nP (Ek) PEk (R1) =\nn∑\nk=1\n1\nn × k n = 1 n2\nn∑\nk=1\nk\n= 1 n2 × n(n + 1) 2 = n + 1 2n .\nA est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q30.webp"
  },
  {
    "id": "2026-q32",
    "year": 2026,
    "number": 32,
    "statement": "Sachant que la première boule tirée est rouge, la probabilité que la seconde boule tirée soit rouge\nest égale à",
    "context": "Soit n un entier naturel supérieur ou égal à 2. Alice et Bob disposent chacun d’une pièce de\nmonnaie équilibrée qui renvoie Pile avec probabilité 1\n2 et Face avec probabilité 1\n2. Ils eﬀectuent,\nchacun de leur côté, une série de n lancers indépendants de cette pièce. On note X le nombre\nde Piles obtenus par Alice et Y le nombre de Piles obtenus par Bob. Les variables aléatoires X\net Y sont supposées définies sur un même espace probabilisé (Ω, A , P).\n\nSoit n un entier naturel supérieur ou égal à 2. On considère n urnes numérotées de 1 à n telles\nque l’urne numéro k contient k boules rouges et n −k boules noires. On choisit, selon une loi\nuniforme, un entier i0 entre 1 et n puis on tire successivement et sans remise des boules dans\nl’urne i0.",
    "options": {
      "A": "n + 1\n3n .",
      "B": "2\n3.",
      "C": "1\n2.",
      "D": "1\n2n."
    },
    "correct": [
      "B"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": false,
      "D": false
    },
    "explanation": "PR1 (ℝ²) = P (R1 ∩ ℝ²) P (R1) = 2n n + 1 P (R1 ∩ ℝ²)\n= 2n n + 1\nn∑\nk=1\n1\nn\nk(k − 1)\nn(n − 1) (y compris quand k = 1)\n= 2 n(n − 1)(n + 1)\n( n∑\nk=1\nk2 −\nn∑\nk=1\nk\n)\n= 2 n(n − 1)(n + 1) ( n(n + 1)(2n + 1) 6 − n(n + 1) 2 ) = 2 n(n − 1)(n + 1) × n(n + 1)(2n + 1 − 3) 6\n= 2 3 .\nB est vrai et le reste est faux.\nPARTIE 6",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q30.webp"
  },
  {
    "id": "2026-q33",
    "year": 2026,
    "number": 33,
    "statement": "Le gradient ∇f(1, 0) au point de coordonnées (1, 0) vaut",
    "context": "On considère la fonction f définie pour tout (x, y) ∈ℝ² par\nf(x, y) = x2 −xy + 3.",
    "options": {
      "A": "−2\n0\n!\n.",
      "B": "3.",
      "C": "2\n−1\n!\n.",
      "D": "(−2 1)."
    },
    "correct": [
      "C"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "∇(f)(x, y) =\n(\n2x − y\n−x\n)\net en particulier ∇(f)(1, 0) =\n(\n2\n−1\n)\n. ℂ est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q32.webp"
  },
  {
    "id": "2026-q34",
    "year": 2026,
    "number": 34,
    "statement": "Le plan tangent en (3, 2) à la surface d’équation z = f(x, y) a pour équation",
    "context": "On considère la fonction f définie pour tout (x, y) ∈ℝ² par\nf(x, y) = x2 −xy + 3.",
    "options": {
      "A": "z = −4x + 3y −6.",
      "B": "z = −4x + 3y.",
      "C": "z = 4x −3y + 6.",
      "D": "z = 4x −3y."
    },
    "correct": [
      "D"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": true
    },
    "explanation": "Une équation du plan tangent P à la surface d’équation z = f(x, y) en le point (x0, y0, z0) tel que\nz0 = f (x0, y0), est\nz = z0 + ∂f ∂x (x0, y0) (x − x0) + ∂f ∂y (x0, y0) (y − y0) .\nIci, x0 = 3, y0 = 2 puis z0 = f(3, 2) = 9 − 6 + 3 = 6. Ensuite, ∂f ∂x (3, 2) = 2 × 3 − 2 = 4 et ∂f ∂y (3, 2) = −3. Une équation de\nP est donc z = 6 + 4(x − 3) − 3(y − 2) ou encore z = 4x − 3y. D est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q32.webp"
  },
  {
    "id": "2026-q35",
    "year": 2026,
    "number": 35,
    "statement": "La fonction f possède",
    "context": "On considère la fonction f définie pour tout (x, y) ∈ℝ² par\nf(x, y) = x2 −xy + 3.",
    "options": {
      "A": "0 point critique.",
      "B": "1 point critique.",
      "C": "2 points critiques.",
      "D": "3 points critiques."
    },
    "correct": [
      "B"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": false,
      "D": false
    },
    "explanation": "Soit (x, y) ∈ ℝ². ∇(f)(x, y) = 0 ⇔ 2x − y = −x = 0 ⇔ x = y = 0. f possède exactement un point\ncritique à savoir le point (x0, y0) = (0, 0). B est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q32.webp"
  },
  {
    "id": "2026-q36",
    "year": 2026,
    "number": 36,
    "statement": "La fonction f",
    "context": "On considère la fonction f définie pour tout (x, y) ∈ℝ² par\nf(x, y) = x2 −xy + 3.",
    "options": {
      "A": "ne possède pas d’extremum local.",
      "B": "possède un maximum local.",
      "C": "possède un mininum local.",
      "D": "est bornée.\nannales-epl.fr\n10"
    },
    "correct": [
      "A"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "f est de classe C1 sur ℝ² qui est un ouvert de ℝ². Si f a un extremum local en un point de ℝ², ce ne\npeut être qu’en le point critique (0, 0).\nf(0, 0) = 3 puis f(x, y) − f(0, 0) = x(x − y). En particulier, pour tout réel non nul x, f(x, 0) − f(0, 0) = x2 > 0 et\nf(x, 2x) − f(0, 0) = −x2 < 0. f − f(0, 0) change de signe dans tout voisinage de (0, 0) et donc f n’a pas d’extremum local\nen (0, 0). Finalement, f n’admet pas d’extremum local sur ℝ². A est vrai et B et ℂ sont faux.\nEnfin, f(x, 0) = x2 + 3 →\nx→+∞\n+∞. f n’est pas bornée puis D est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf",
    "contextImage": "contexts/2026-q32.webp"
  },
  {
    "id": "2025-q01",
    "year": 2025,
    "number": 1,
    "statement": "",
    "context": "On définit une suite de polynômes (Tn)∈N par T0 = 1, T1 = X et\n∀n ∈N,\nTn+2 = 2XTn+1 −Tn.",
    "options": {
      "A": "Pour tout n ∈N, Tn(−X) = −Tn(X).",
      "B": "Pour tout n ∈N, Tn(−X) = Tn(X).",
      "C": "Pour tout n ∈N, Tn(−X) = (−1)nTn(X).",
      "D": "Pour tout n ∈N, Tn(−X) = T ′\nn(X)."
    },
    "correct": [
      "C"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "T0(−X) = 1 ≠ −1 = −T0(X) et T1(−X) = −X ≠ X = T1(X). Donc, A et B sont faux. T1(−X) = −X ≠ 1 =\nT ′ 1(X). Donc, D est faux.\nMontrons par récurrence double que pour tout n ∈ N, Tn(−X) = (−1)nTn(X).\n• Le résultat est vrai quand n = 0 et n = 1.\n• Soit n ≥ 0. Supposons que Tn(−X) = (−1)nTn(X) et Tn+1(−X) = (−1)n+1Tn+1(X). Alors\nTn+2(−X) = 2(−X)Tn+1(−X) − Tn(−X) = −2X × (−1)n+1Tn+1(X) − (−1)nTn(X)\n= (−1)n+22XTn+1 (X) − (−1)n+2Tn(X) ((−1)n+2 = (−1)n car (−1)2 = 1)\n= (−1)n+2 (2XTn+1 (X) − Tn(X)) = (−1)n+2 Tn+2(X).\nLe résultat est démontré par récurrence. Tn a la parité de n. ℂ est vrai.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-initial.webp"
  },
  {
    "id": "2025-q02",
    "year": 2025,
    "number": 2,
    "statement": "",
    "context": "On définit une suite de polynômes (Tn)∈N par T0 = 1, T1 = X et\n∀n ∈N,\nTn+2 = 2XTn+1 −Tn.",
    "options": {
      "A": "Pour tout n ∈N et θ ∈R, Tn(sin(θ)) = sin(nθ).",
      "B": "Pour tout n ∈N et θ ∈R, Tn(sin(θ)) = (sin(θ))n.",
      "C": "Pour tout n ∈N et θ ∈R, Tn(cos(θ)) = cos(nθ).",
      "D": "Pour tout n ∈N et θ ∈R, Tn(cos(θ)) = (cos(θ))n."
    },
    "correct": [
      "C"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "T0(sin θ) = 1 ≠ 0 sin(0 × θ). Donc, A est faux. T0(sin(0)) = 1 ≠ 0 = (sin(0))9 . Donc, B est faux.\nPour tout réel θ, T2(cos(θ)) = 2 cos(θ)T1(cos(θ)) − T0(cos(θ)) = 2 cos2(θ) − 1. Mais alors, l’égalité D est fausse pour θ = π 2par exemple. D est faux.\nMontrons par récurrence double que pour tout n ∈ N, pour tout θ ∈ R, Tn(cos(θ)) = cos(nθ).\n• Le résultat est vrai quand n = 0 et n = 1.\n• Soit n ≥ 0. Supposons que pour tout réel θ, Tn(cos(θ)) = cos(nθ) et Tn+1(cos(θ)) = cos((n + 1)θ). Alors, pour tout\nréel θ (on rappelle que 2 cos(a) cos(b) = cos(a + b) + cos(a − b))\nTn+2(cos(θ)) = 2 cos(θ)Tn+1(cos(θ)) − Tn(cos(θ)) = 2 cos(θ) cos((n + 1)θ) − cos(nθ)\n= cos((n + 2)θ) + cos(nθ) − cos(nθ) = cos((n + 2)θ).\nLe résultat est démontré par récurrence : ∀n ∈ N, ∀θ ∈ R, Tn(cos(θ)) = cos(nθ). ℂ est vrai.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-initial.webp"
  },
  {
    "id": "2025-q03",
    "year": 2025,
    "number": 3,
    "statement": "On suppose que n ∈ℕ*et on note α1, . . . , αn les racines complexes de Tn comptées avec leur\nordre de multiplicité.",
    "context": "On définit une suite de polynômes (Tn)∈N par T0 = 1, T1 = X et\n∀n ∈N,\nTn+2 = 2XTn+1 −Tn.",
    "options": {
      "A": "Pour tout k ∈[[1, n]], on peut avoir αk = cos\n((2k + 1)π\n2n\n)\n.",
      "B": "Pour tout k ∈[[1, n]], on peut avoir αk = cos\n((2k −1)π\n2n\n)\n.",
      "C": "Pour tout k ∈[[1, n]], on peut avoir αk = sin\n((2k + 1)π\n2n\n)\n.",
      "D": "Pour tout k ∈[[1, n]], on peut avoir αk = sin\n((2k −1)π\n2n\n)\n."
    },
    "correct": [
      "B"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": false,
      "D": false
    },
    "explanation": "Montrons par récurrence double que pour tout n ∈ N, deg (Tn) = n.\n• Le résultat est vrai quand n = 0 et n = 1.\n• Soit n ≥ 0. Supposons que deg (Tn) = n et deg (Tn+1) = n + 1. Alors,\ndeg (Tn+2) = deg (2XTn+1 − Tn) = deg (XTn+1) = 1 + deg (Tn+1) = n + 2.\nLe résultat est démontré par récurrence : ∀n ∈ N, deg (Tn) = n.\nSoit n ∈ ℕ*. D’après la question 2, pour tout k ∈ /llbracket1, n/rrbracket,\nTn\n(\ncos\n( (2k − 1)π\n2n\n))\n= cos\n(\nn × (2k − 1)π 2n ) = cos ( (2k − 1)π 2 ) = cos ( − π 2 + kπ ) = 0.\nDe plus,\n0 < (2 − 1)π 2n < (4 − 1)π 2n < . . . < (2n − 1)π 2n < 2nπ 2n = π.\nPar stricte décroissance de la fonction x ↦→ cos(x) sur [0, π], les n nombres cos\n( (2k − 1)π\n2n\n)\n, k ∈ /llbracket1, n/rrbracket, sont deux à deux\ndistincts. Puisque Tn est de degré n, ce sont toutes les racines de Tn, toutes simples. B est est vrai et on peut poser\n∀k ∈ /llbracket1, n/rrbracket, αk = cos\n( (2k − 1)π\n2n\n)\n.\ncos\n( (2(n − 1) + 1)π\n2n\n)\n= cos\n(\nπ − π 2n ) = cos ( −π + π 2n ) = cos ( π + π 2n ) = cos ( (2n + 1)π 2n ) . Dans A, les nombres\nobtenus pour k = n − 1 et k = n sont les mêmes. Donc, A est faux puisque Tn est à racines simples.\nsin\n( (2 × 1 − 1)π\n2\n)\n= 1 n’est pas racine de T1 et sin\n( (2 × 1 + 1)π\n2\n)\n= −1 n’est pas racine de T1. Donc, ℂ et D sont faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-initial.webp"
  },
  {
    "id": "2025-q04",
    "year": 2025,
    "number": 4,
    "statement": "On suppose que n ∈ℕ*et on note α1, . . . , αn les racines complexes de Tn comptées avec leur\nordre de multiplicité.",
    "context": "On définit une suite de polynômes (Tn)∈N par T0 = 1, T1 = X et\n∀n ∈N,\nTn+2 = 2XTn+1 −Tn.",
    "options": {
      "A": "n\nY\nk=1\nαk = (−1)n.",
      "B": "n\nY\nk=1\nαk = 1.",
      "C": "n\nY\nk=1\nαk = 0 si n est pair et\nn\nY\nk=1\nαk = (−1)(n−1)/2 si n est impair.",
      "D": "n\nY\nk=1\nαk = (−1)n/2 si n est pair et\nn\nY\nk=1\nαk = 0 si n est impair."
    },
    "correct": [],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "Tout est faux. Par exemple, quand n = 1 A et B sont faux et quand n = 2, α1α2 = cos\n( π\n4\n)\ncos\n( 3π\n4\n)\n=\n− 1 2 puis ℂ et D sont faux.\nPlus précisément, pour tout n ∈ ℕ*, n ∈ ℕ*. Tn = dom (Tn)\nn∏\nk=1\n(X − αk). De plus, dom (T1) = 1 et pour n ≥ 1,\ndom (Tn+1) = dom (2XTn − Tn−1) = 2dom (Tn) .\nDonc, pour tout n ∈ ℕ*, dom (Tn) = 2n−1 puis\n∀n ∈ ℕ*, Tn = 2n−1\nn∏\nk=1\n(X − αk) .\nPour tout n ∈ ℕ*, Tn(0) = 2n−1\nn∏\nk=1\n(−αk) = (−1)n2n−1\nn∏\nk=1\nαk puis\nn∏\nk=1\nαk = (−1)n 2n−1 Tn(0) = (−1)n 2n−1 Tn ( cos ( π 2 )) = (−1)n 2n−1 cos ( nπ 2 ) .",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-initial.webp"
  },
  {
    "id": "2025-q05",
    "year": 2025,
    "number": 5,
    "statement": "",
    "context": "On définit une suite de polynômes (Tn)∈N par T0 = 1, T1 = X et\n∀n ∈N,\nTn+2 = 2XTn+1 −Tn.",
    "options": {
      "A": "Pour tout n ∈N, Tn(X) =\n⌊n/2⌋\nX\nk=0\n\nn\n2k\n!\n(X2 −1)kXn−2k.",
      "B": "Pour tout n ∈N, Tn(X) =\n⌊n/2⌋\nX\nk=0\n\nn\n2k\n!\n(1 −X2)kXn−2k.",
      "C": "Pour tout n ∈N, Tn(X) =\n⌊n/2⌋\nX\nk=0\n\nn\n2k\n!\n(X2 −1)kX2n−k.",
      "D": "Pour tout n ∈N, Tn(X) =\n⌊n/2⌋\nX\nk=0\n\nn\n2k\n!\n(1 −X2)kX2n−k."
    },
    "correct": [
      "A"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "Soit n ∈ N. Pour tout réel θ,\nTn(cos(θ)) = cos(nθ)) = Re\n(\neinθ) = Re ( (cos(θ) + i sin(θ))n)\nRe\n( n∑\nk=0\n(n\nk\n)\ncosn−k(θ)(i sin(θ))k\n)\n=\n∑\n0⩽2k⩽n\n( n\n2k\n)\ncosn−2k(θ)i2k sin2k(θ)\n=\n∑\n0⩽k⩽ n 2\n(−1)k\n( n\n2k\n)\ncosn−2k(θ) ( 1 − cos2(θ) )k = ⌊n/2⌋∑\nk=0\n(−1)k\n( n\n2k\n)\ncosn−2k(θ) ( 1 − cos2(θ) )k .\nLes deux polynômes Tn et\n⌊n/2⌋∑\nk=0\n(−1)k\n( n\n2k\n)\nXn−2k ( 1 − X2)k coïncident en une infinité de valeurs de la variable (tout\nl’intervalle [−1, 1]) et sont donc égaux. Donc\n∀n ∈ N, Tn =\n⌊n/2⌋∑\nk=0\n(−1)k\n( n\n2k\n)\nXn−2k ( 1 − X2)k = ⌊n/2⌋∑\nk=0\n( n\n2k\n)\nXn−2k ( X2 − 1 )k .\nA est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-initial.webp"
  },
  {
    "id": "2025-q06",
    "year": 2025,
    "number": 6,
    "statement": "",
    "context": "On définit une suite de polynômes (Tn)∈N par T0 = 1, T1 = X et\n∀n ∈N,\nTn+2 = 2XTn+1 −Tn.",
    "options": {
      "A": "Pour tout n ∈N et tout x ∈[−1, 1] :\nTn(x) = 1\n2\nh\n(x + i\np\n1 −x2)n + (x −\np\n1 −x2)ni",
      "B": "Pour tout n ∈N et tout x ∈[−1, 1] :\nTn(x) = 1\n2\nh\n(x +\np\n1 −x2)n + (x −i\np\n1 −x2)ni",
      "C": "Pour tout n ∈N et tout x ∈[−1, 1] :\nTn(x) = 1\n2\nh\n(x +\np\n1 −x2)n + (x −\np\n1 −x2)ni",
      "D": "Pour tout n ∈N et tout x ∈[−1, 1] :\nTn(x) = 1\n2\nh\n(x + i\np\n1 −x2)n + (x −i\np\n1 −x2)ni"
    },
    "correct": [
      "D"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": true
    },
    "explanation": "Soit n ∈ N. Soit x ∈ [−1, 1]. Soit θ = Arccos(x) de sorte que θ ∈ [0, π], x = cos(θ), sin(θ) ≥ 0 puis\nsin(θ) =\n√\nsin2(θ) = √ 1 − cos2(θ) = √ 1 − x2.\nTn(x) = Tn(cos(θ)) = cos(nθ) = Re ((cos(θ) + i sin(θ))n) = Re (( x + i √ 1 − x2 )n)\n= 1 2 (( x + i √ 1 − x2 )n + ( x − i √ 1 − x2 )n) .\nD est vrai et le reste est faux.\nPARTIE 2",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-initial.webp"
  },
  {
    "id": "2025-q07",
    "year": 2025,
    "number": 7,
    "statement": "Dans cette question l’entier naturel n est supposé supérieur ou égal à 2.",
    "context": "Si n ∈ℕ*on note Un = {z ∈C | zn = 1}.\nOn rappelle que Un = {1, ω, ω2, . . . , ωn−1} où ω = ei2π/n.",
    "options": {
      "A": "n−1\nX\nk=0\n(k + 1)ωk =\n1\nω −1.",
      "B": "n−1\nX\nk=0\n(k + 1)ωk =\nn\nω −1.",
      "C": "n−1\nX\nk=0\n(k + 1)ωk = n(k + 1)ωk.",
      "D": "n−1\nX\nk=0\n(k + 1)ωk =\nk\nω −1."
    },
    "correct": [
      "B"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": false,
      "D": false
    },
    "explanation": "C et D sont faux car la somme proposée n’est pas une fonction de k.\nSoit n ≥ 2.\n( n∑\nk=0\nXk\n) ′\n=\nn∑\nk=1\nkXk−1 =\nn−1∑\nk=0\n(k + 1)Xk puis\nn−1∑\nk=0\n(k + 1)Xk =\n( Xn+1 − 1\nX − 1\n) ′\n= (n + 1)Xn(X − 1) − ( Xn+1 − 1 ) (X − 1)2 = nXn+1 − (n + 1)Xn + 1 (X − 1)2 .\nEnsuite, en tenant compte de ωn = 1.\nn−1∑\nk=0\n(k + 1)ωk = nωn+1 − (n + 1)ωn + 1 (ω − 1)2 = n(ω − 1) (ω − 1)2 = n ω − 1 .\nB est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q06.webp"
  },
  {
    "id": "2025-q08",
    "year": 2025,
    "number": 8,
    "statement": "Soit n ∈ℕ*.",
    "context": "Si n ∈ℕ*on note Un = {z ∈C | zn = 1}.\nOn rappelle que Un = {1, ω, ω2, . . . , ωn−1} où ω = ei2π/n.",
    "options": {
      "A": "X\nz∈Un\n|z −1| = −1.",
      "B": "X\nz∈Un\n|z −1| = arctan\n( π\n2n\n)\n.",
      "C": "X\nz∈Un\n|z −1| =\n1\ntan\n( π\n2n\n).",
      "D": "X\nz∈Un\n|z −1| = tan\n( π\n2n\n)\n."
    },
    "correct": [],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "Soit n ∈ ℕ*. Soit k ∈ /llbracket0, n − 1/rrbracket. ωk − 1 = e 2ikπ n − 1 = ei kπ n\n(\nei kπ n − e−i kπ n\n)\n= 2iei kπ n sin ( kπ n ) puis\n⏐⏐ωk − 1 ⏐⏐ = 2 sin ( kπ n ) ,\ncar pour tout k ∈ /llbracket0, n − 1/rrbracket, 0 ⩽ kπ n ⩽ π puis sin ( kπ n ) ≥ 0. Ensuite, en tenant compte de e iπ n ≠ 1 car 0 < π n ⩽ π < 2π,\n∑\nz∈Un\n|z − 1| =\nn−1∑\nk=0\n⏐⏐ωk − 1 ⏐⏐ = 2 n−1∑\nk=0\nsin\n( kπ\nn\n)\n= 2Im\n(n−1∑\nk=0\ne\nikπ\nn\n)\n= 2Im\n⎛\n⎜⎝ 1 −\n(\ne\niπ\nn\n)n\n1 − e\niπ\nn\n⎞\n⎟⎠ = 2Im\n⎛\n⎝ 1 − eiπ\ne\niπ\n2n\n(\ne− iπ 2n − e iπ 2n\n)\n⎞\n⎠\n= 4Im\n⎛\n⎝ e− iπ 2n\n−2i sin\n( π\n2n\n)\n⎞\n⎠ = 2\nsin\n( π\n2n\n) × Im\n(\nie− iπ 2n\n)\n=\n2 cos\n( π\n2n\n)\nsin\n( π\n2n\n)\n= 2\ntan\n( π\n2n\n) .\nTout est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q06.webp"
  },
  {
    "id": "2025-q09",
    "year": 2025,
    "number": 9,
    "statement": "Soit (n, m) ∈(ℕ*)2.",
    "context": "Si n ∈ℕ*on note Un = {z ∈C | zn = 1}.\nOn rappelle que Un = {1, ω, ω2, . . . , ωn−1} où ω = ei2π/n.",
    "options": {
      "A": "Si (z, z′) ∈(Un)2 alors z + z′ ∈Un.",
      "B": "Si z ∈Un et si z′ ∈Um alors z × z′ ∈Umax(n,m).",
      "C": "Si z ∈Un et si z′ ∈Um alors z\nz′ ∈Umin(n,m).",
      "D": "Dans C[X] on a :\nY\nz∈Un\n(X −z) = Xn + 1."
    },
    "correct": [],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "1 ∈ U2 et −1 ∈ U2. Mais 1 − 1 = 0 /∈ U2. Donc, A est faux. −1 ∈ U2 et j ∈ U3 mais (−1) × j = −j /∈ U3\net j −1 = −j /∈ U2. Donc, B et ℂ sont faux. ∏ z∈Un (X − z) = Xn − 1 et donc D est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q06.webp"
  },
  {
    "id": "2025-q10",
    "year": 2025,
    "number": 10,
    "statement": "Soit z = 3 + 4i\n5\n. Pour tout n ∈ℕ*, on note xn = Re ((3 + 4i)n) et yn = Im ((3 + 4i)n).",
    "context": "Si n ∈ℕ*on note Un = {z ∈C | zn = 1}.\nOn rappelle que Un = {1, ω, ω2, . . . , ωn−1} où ω = ei2π/n.",
    "options": {
      "A": "Pour tout n ∈ℕ*, xn+1 = 3xn + 4yn et yn+1 = 4xn + 3yn.",
      "B": "Pour tout n ∈ℕ*, il existe (kn, k′\nn) ∈Z2 tel que xn = 3 + 5kn et yn = 4 + 5k′\nn.",
      "C": "Pour tout n ∈ℕ*, il existe (kn, k′\nn) ∈Z2 tel que xn = 4 + 5kn et yn = 3 + 5k′\nn.",
      "D": "On a |z| = 1 donc il existe n ∈ℕ*tel que z ∈Un."
    },
    "correct": [
      "B"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": false,
      "D": false
    },
    "explanation": "Pour tout n ∈ ℕ*,\nxn+1 + iyn+1 = (3 + 4i)n+1 = (3 + 4i)(3 + 4i)n = (3 + 4i) (xn + iyn) = 3xn − 4yn + i (4xn + 3yn )\npuis , par identification des parties réelles et imaginaires, xn+1 = 3xn − 4yn et yn+1 = 4xn + 3yn. A est faux. Puisque\nx1 = 3 et y1 = 4, ℂ est faux. Montrons alors par récurrence que pour tout n ∈ ℕ*, xn ≡ 3 [5] et yn ≡ 4 [5].\n• Le résultat est vrai quand n = 1.\n• Soit n ≥ 1. Supposons que xn ≡ 3 [5] et yn ≡ 4 [5]. Alors, modulo 5,\nxn+1 = 3xn − 4yn ≡ 3 × 3 − 4 × 4 = −7 ≡ −7 + 10 = 3\net\nyn+1 = 4xn + 3yn ≡ 4 × 3 + 3 × 4 = 24 ≡ 4.\nOn a montré par récurrence que pour tout n ∈ ℕ*, xn ≡ 3 [5] et yn ≡ 4 [5]. B est vrai. Ensuite, pour tout n ∈ ℕ*,\nzn = xn + iyn\n5n = 3 + 5kn + i (4 + 5k ′ n) 5n .\n4 ⁄≡ 0 [5] et donc, pour tout n ∈ ℕ*, 4 + 5k ′ n ≠ 0 puis zn /∈ R. En particulier, pour tout n ∈ ℕ*, zn ≠ 1 puis z /∈ Un. D\nest faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q06.webp"
  },
  {
    "id": "2025-q11",
    "year": 2025,
    "number": 11,
    "statement": "Soit n ∈ℕ*. On pose ω = exp(i2π/(n + 1)).\nOn se donne aussi P =\nn\nX\np=0\napXp ∈Cn[X] quelconque et on note M le réel défini par\nM = max\nn\n|P(ωk)|\n\f\f\f k ∈[[0, n]]\no\n.",
    "context": "Si n ∈ℕ*on note Un = {z ∈C | zn = 1}.\nOn rappelle que Un = {1, ω, ω2, . . . , ωn−1} où ω = ei2π/n.",
    "options": {
      "A": "On a M > 0.",
      "B": "Pour tout p ∈Z on a\nn\nX\nk=0\n(ωk)p = 0.",
      "C": "On a\n\nn\nX\nk=0\nP(ωk)\n\f\f\f\f\f ≤(n + 1)M.",
      "D": "On a |a0| ≤M."
    },
    "correct": [
      "C",
      "D"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": true
    },
    "explanation": "Si les ap sont tous nuls, alors P = 0 puis M = 0. A est faux. Soit p ∈ Z. Si p ∈ (n + 1)Z, ωp = 1 puis\nn∑\nk=0\n(\nωk)p = n∑\nk=0\n(ωp)k =\nn∑\nk=0\n1 = n + 1.\nDonc, B est faux. Si p /∈ (n + 1)Z, ωp ≠ 1 puis\nn∑\nk=0\n(ωp)k = 1 − (ωp)n+1\n1 − ωp = 1 − e2ipπ 1 − ωp = 0.\nEnsuite,\n⏐⏐⏐⏐⏐ n∑ k=0 P ( ωk) ⏐⏐⏐⏐⏐ ⩽ n∑ k=0 ⏐⏐P ( ωk)⏐⏐ ⩽ n∑ k=0 M = (n + 1)M. ℂ est vrai. Ensuite,\nn∑\nk=0\nP\n(\nωk) = n∑\nk=0\nn∑\np=0\nap (ωp)k =\nn∑\np=0\nap\n( n∑\nk=0\n(ωp)k\n)\n= (n + 1)a0\ncar, pour p ∈ /llbracket1, n/rrbracket, p /∈ (n + 1)Z. Par suite,\n(n + 1) |a0| =\n⏐⏐⏐⏐⏐ n∑ k=0 P ( ωk) ⏐⏐⏐⏐⏐ ⩽ (n + 1)M\npuis |a0| ⩽ M. D est vrai.\nPARTIE 3",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q06.webp"
  },
  {
    "id": "2025-q12",
    "year": 2025,
    "number": 12,
    "statement": "",
    "context": "Soit la suite (un)n≥0 telle que u0 = 1 et ∀n ∈N, un+1 = 3 + 2un\n2 + un\n.",
    "options": {
      "A": "(un)n≥0 est une suite croissante.",
      "B": "(un)n≥0 est une suite décroissante.",
      "C": "(un)n≥0 est une suite bornée.",
      "D": "(un)n≥0 n’est pas une suite majorée."
    },
    "correct": [
      "A",
      "C"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "Par récurrence, pour tout n ∈ N, un existe et est strictement positif. Ensuite, pour n ∈ N,\nun+1 − un = 3 + 2un 2 + un − un = 3 − u2 n 2 + un = √ 3 + un 2 + un × (√ 3 − un ) ,\net donc sgn (un+1 − un) = sgn\n(√\n3 − un\n)\n. Montrons alors par récurrence que pour tout n ∈ N, un <\n√\n3.\n• L’inégalité est vraie quand n = 0.\n• Soit n ≥ 0. Supposons que un <\n√\n3. Alors,\nun+1 −\n√\n3 = 3 + 2un\n2 + un\n−\n√\n3 =\n3 − 2\n√\n3 +\n(\n2 −\n√\n3\n)\nun\n2 + un\n=\n(\n2 −\n√\n3\n)(\n−\n√\n3 + un\n)\n2 + un\n< 0.\nDonc, pour tout n ∈ N, un <\n√\n3 puis un+1 > un. La suite (un)n∈N est strictement croissante et majorée par\n√\n3 (et\nminorée par 1). A et ℂ sont vrais et B et D sont faux. Notons que la suite (un)n∈N converge vers un réel ℓ ∈\n]\n1,\n√\n3\n]\n.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q11.webp"
  },
  {
    "id": "2025-q13",
    "year": 2025,
    "number": 13,
    "statement": "On définit aussi une suite (vn)n≥0 telle que ∀n ∈N, vn = un −\n√\n3\nun +\n√\n3.",
    "context": "Soit la suite (un)n≥0 telle que u0 = 1 et ∀n ∈N, un+1 = 3 + 2un\n2 + un\n.",
    "options": {
      "A": "(vn)n≥0 est une suite arithmétique.",
      "B": "(vn)n≥0 est une suite convergente.",
      "C": "Si ℓ=\nlim\nn→+∞un alors un −ℓ\n∼\nn→+∞2\n√\n3(2 −\n√\n3)n.",
      "D": "Si ℓ=\nlim\nn→+∞un alors un −ℓ\n∼\nn→+∞−2\n√\n3(2 −\n√\n3)n."
    },
    "correct": [
      "B"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": false,
      "D": false
    },
    "explanation": "Soit n ∈ N.\nvn+1 = un+1 −\n√\n3\nun+1 +\n√\n3\n=\n3 + 2un\n2 + un\n−\n√\n3\n3 + 2un\n2 + un\n+\n√\n3\n=\n3 − 2\n√\n3 +\n(\n2 −\n√\n3\n)\nun\n3 + 2\n√\n3 +\n(\n2 +\n√\n3\n)\nun\n= 2 −\n√\n3\n2 +\n√\n3\n× un −\n√\n3\nun +\n√\n3\n=\n(\n2 −\n√\n3\n)2\n(\n2 +\n√\n3\n)(\n2 −\n√\n3\n) vn =\n(\n7 − 4\n√\n3\n)\nvn.\nLa suite (vn) est géométrique de raison q = 7 − 4\n√\n3 ∈]0, 1[. Donc, la suite (vn) est convergente. A est faux et B est vrai.\nv0 = u0 −\n√\n3\nu0 +\n√\n3\n= 1 −\n√\n3\n1 +\n√\n3\n=\n(\n1 −\n√\n3\n)2\n(\n1 +\n√\n3\n)(\n1 −\n√\n3\n) = − 1 2 ( 4 − 2 √ 3 ) = − ( 2 − √ 3 ) puis, pour n ∈ N,\nvn = −\n(\n2 −\n√\n3\n)(\n7 − 4\n√\n3\n)n\n.\nlim\nn→+∞\nvn = 0 et donc en faisant tendre n vers +∞, on obtient ℓ −\n√\n3\nℓ +\n√\n3\n= 0 puis ℓ =\n√\n3.\nMais alors, vn ∼ n→+∞\n1\n2\n√\n3\n(\nun −\n√\n3\n)\npuis un −\n√\n3 ∼\nn→+∞\n−2\n√\n3\n(\n2 −\n√\n3\n)(\n7 − 4\n√\n3\n)n\n= −2\n(\n2\n√\n3 − 3\n)(\n7 − 4\n√\n3\n)n\n.\nC et D sont faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q11.webp"
  },
  {
    "id": "2025-q14",
    "year": 2025,
    "number": 14,
    "statement": "",
    "context": "Soit la suite (un)n≥0 telle que u0 = 1 et ∀n ∈N, un+1 = 3 + 2un\n2 + un\n.\n\nPour n ∈ℕ*on pose un = ln(n) −\nn\nX\nk=1\n1\nk",
    "options": {
      "A": "un+1 −un\n=\nn→+∞−1\n2n2 + o\n( 1\nn2\n)\n.",
      "B": "un+1 −un\n=\nn→+∞\n1\n2n2 + o\n( 1\nn2\n)\n.",
      "C": "(un) est une suite convergente.",
      "D": "un\n∼\nn→+∞ln(n)"
    },
    "correct": [
      "B",
      "C"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": true,
      "D": false
    },
    "explanation": "un+1 − un = n→+∞ ln(n + 1) − ln(n) − 1 n + 1 = ln ( 1 + 1 n ) − 1 n × 1 1 + 1 n\n=\nn→+∞\n1\nn − 1 2n2 + o ( 1 n2 ) − 1 n ( 1 − 1 n + o ( 1 n ))\n=\nn→+∞\n1\n2n2 + o\n( 1\nn2\n)\n.\nA est faux et B est vrai. Ensuite, la série de terme général un, n ∈ ℕ*, est donc convergente et on sait qu’il en est de\nmême de la suite (un)n∈ℕ* . ℂ est vrai et D est donc faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q13.webp"
  },
  {
    "id": "2025-q15",
    "year": 2025,
    "number": 15,
    "statement": "Si f est une fonction de classe C2 sur ℝ*\n+, et k ∈ℕ*on pose :\nJk = 1\n2\nZ k+1\nk\n(\nt −k −1\n2\n)2\nf′′(t) dt. On se donne n ∈ℕ*.",
    "context": "Soit la suite (un)n≥0 telle que u0 = 1 et ∀n ∈N, un+1 = 3 + 2un\n2 + un\n.\n\nPour n ∈ℕ*on pose un = ln(n) −\nn\nX\nk=1\n1\nk",
    "options": {
      "A": "n\nX\nk=1\nf(k) = f(1) −f(n)\n2\n+ f′(n) −f′(1)\n8\n+\nZ n\n1\nf(t) dt −\nn−1\nX\nk=1\nJk.",
      "B": "n\nX\nk=1\nf(k) = f(1) + f(n)\n2\n+ f′(n) −f′(1)\n8\n−\nZ n\n1\nf(t) dt −\nn−1\nX\nk=1\nJk.",
      "C": "n\nX\nk=1\nf(k) = f(1) + f(n)\n2\n+ f′(n) −f′(1)\n8\n+\nZ n\n1\nf(t) dt +\nn−1\nX\nk=1\nJk.",
      "D": "n\nX\nk=1\nf(k) = f(1) + f(n)\n2\n+ f′(n) −f′(1)\n8\n+\nZ n\n1\nf(t) dt −\nn−1\nX\nk=1\nJk."
    },
    "correct": [
      "D"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": true
    },
    "explanation": "Soit k ∈ ℕ*. Deux intégrations par parties fournissent\nJk = 1 2 ∫ k+1 k ( t − k − 1 2 )2 f ′′(t) dt = 1 2 [( t − k − 1 2 )2 f ′(t) ]k+1 k − ∫ k+1 k ( t − k − 1 2 ) f ′(t) dt\n= f ′(k + 1) − f ′(k) 8 − ([( t − k − 1 2 ) f(t) ]k+1 k − ∫ k+1 k f(t) dt )\n= f ′(k + 1) − f ′(k) 8 − f(k) + f(k + 1) 2 + ∫ k+1 k f(t) dt\npuis, en sommant, pour k variant de 1 à n − 1, ≥ 2 donné,\nn−1∑\nk=1\nJk = 1 8\nn−1∑\nk=1\n(f ′(k + 1) − f ′(k)) − 1 2\nn−1∑\nk=1\n(f(k) + f(k + 1)) +\nn−1∑\nk=1\n∫ k+1\nk\nf(t) dt\n= 1 8 (f ′(n) − f ′(1)) − 1 2\n(n−1∑\nk=1\nf(k) +\nn−1∑\nk=1\nf(k + 1)\n)\n+\n∫ n\n1\nf(t) dt\n= −\nn∑\nk=1\nf(k) + f(1) + f(n) 2 + f ′(n) − f ′(1) 8 + ∫ n 1 f(t) dt\net donc\nn∑\nk=1\nf(k) = f(1) + f(n) 2 + f ′(n) − f ′(1) 8 + ∫ n 1 f(t) dt − n−1∑ k=1 Jk.\nD est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q13.webp"
  },
  {
    "id": "2025-q16",
    "year": 2025,
    "number": 16,
    "statement": "On se donne (n, p) ∈(ℕ*)2 tel que n ≤p et on pose f : t 7−→1\nt .",
    "context": "Soit la suite (un)n≥0 telle que u0 = 1 et ∀n ∈N, un+1 = 3 + 2un\n2 + un\n.\n\nPour n ∈ℕ*on pose un = ln(n) −\nn\nX\nk=1\n1\nk",
    "options": {
      "A": "0 ≤\np\nX\nk=n\nJk ≤1\n8\n( 1\nn2 −\n1\n(p + 1)2\n)\n.",
      "B": "0 ≤\np\nX\nk=n\nJk ≤1\n8\n(\n1\n(n + 1)2 −1\np2\n)\n.",
      "C": "0 ≤\np\nX\nk=n\nJk ≤1\n4\n( 1\nn2 −\n1\n(p + 1)2\n)\n.",
      "D": "0 ≤\np\nX\nk=n\nJk ≤1\n4\n(\n1\n(n + 1)2 −1\np2\n)\n."
    },
    "correct": [
      "A",
      "C"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "Soient n ∈ ℕ* puis k ∈ /llbracket1, n − 1/rrbracket. Pour tout t ∈ [k, k + 1],\n(\nt − k − 1 2 )2 ⩽ ( 1 2 )2 = 1 4 puis, en tenant\ncompte de f ′′(t) = 2 t3 ≥ 0, on a ( t − k − 1 2 )2 f ′′(t) ⩽ 1 4 f ′′(t). En intégrant, on obtient\n0 ⩽ Jk = 1 2 ∫ k+1 k ( t − k − 1 2 )2 f ′′(t) dt ⩽ 1 8 ∫ k+1 k f ′′(t) dt.\nEn sommant, on obtient\n0 ⩽\np∑\nk=n\nJk ⩽ 1 8\np∑\nk=n\n∫ k+1\nk\nf ′′(t) dt = 1 8 ∫ p+1 n f ′′(t) dt = f ′(p + 1) − f ′(n) 8 = 1 8 ( 1 n2 − 1 (p + 1)2 ) .\nA et donc ℂ sont vrais et B et D sont faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q13.webp"
  },
  {
    "id": "2025-q17",
    "year": 2025,
    "number": 17,
    "statement": "",
    "context": "Soit la suite (un)n≥0 telle que u0 = 1 et ∀n ∈N, un+1 = 3 + 2un\n2 + un\n.\n\nPour n ∈ℕ*on pose un = ln(n) −\nn\nX\nk=1\n1\nk",
    "options": {
      "A": "Il existe un réel α tel que un\n=\nn→+∞α + 1\n2n + O\n( 1\nn2\n)\n.",
      "B": "Il existe un réel α tel que un\n=\nn→+∞α −1\n2n + O\n( 1\nn2\n)\n.",
      "C": "Il existe un réel α tel que un\n=\nn→+∞α + 1\n2n + o\n( 1\nn2\n)\n.",
      "D": "Il existe un réel α tel que un\n=\nn→+∞α −1\n2n + o\n( 1\nn2\n)\n."
    },
    "correct": [
      "B"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": false,
      "D": false
    },
    "explanation": "Soit n ≥ 2. En appliquant la formule de la question 15 à la fonction f : t ↦→ 1 t ,\nun = ln(n) −\nn∑\nk=1\n1\nk =\n∫ n\n1\nf(t) dt −\nn∑\nk=1\nf(k) = − f(1) + f(n) 2 − f ′(n) − f ′(1) 8 + n−1∑ k=1 Jk\n= − 1 2 ( 1 + 1 n ) − 1 8 ( − 1 n2 + 1 ) + n−1∑ k=1 Jk\n= − 5 8 +\n+∞∑\nk=1\nJk − 1 2n + 1 8n2 −\n+∞∑\nk=n\nJk\n(la suite u et les suite (f(n)) et (f ′(n)) convergent et donc la série de terme général Jk converge).\nEnfin, 0 ⩽\np∑\nk=n\nJk ⩽ 1 8 ( 1 n2 − 1 (p + 1)2 ) fournit quand p tend vers +∞, 0 ⩽ +∞∑ k=n Jk ⩽ 1 8n2 et donc 1 8n2 − +∞∑ k=n Jk = n→+∞\nO\n( 1\nn2\n)\n. En posant α = − 5 8 +\n+∞∑\nk=1\nJk, on a\nun = n→+∞ α − 1 2n + O ( 1 n2 ) .\nB est vrai et le reste est faux.\nPARTIE 4",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q13.webp"
  },
  {
    "id": "2025-q18",
    "year": 2025,
    "number": 18,
    "statement": "On suppose que la série\nX\nun converge.",
    "context": "Soit (un)n≥0 une suite de réels strictement positifs. On pose, pour n ∈N,\nSn =\nn\nX\nk=0\nuk.",
    "options": {
      "A": "La série\nX un\nSn\nconverge.",
      "B": "La série\nX un\nSn\ndiverge.",
      "C": "La série\nX un\nS2n\nconverge.",
      "D": "La série\nX un\nS2n\ndiverge."
    },
    "correct": [
      "A",
      "C"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "Puisque la série de terme général un converge, on peut poser S =\n+∞∑\nk=0\nuk. Puisque la suite u est\nstrictement positive, S est un réel strictement positif. Mais alors, un\nSn\n∼\nn→+∞\nun\nS et un S2n ∼ n→+∞ un S2 . On en déduit que les\nséries de termes généraux respectifs un\nSn\net un\nS2n sont convergentes. A et ℂ sont vrais et B et D sont faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q17.webp"
  },
  {
    "id": "2025-q19",
    "year": 2025,
    "number": 19,
    "statement": "On suppose que la série\nX\nun diverge.",
    "context": "Soit (un)n≥0 une suite de réels strictement positifs. On pose, pour n ∈N,\nSn =\nn\nX\nk=0\nuk.",
    "options": {
      "A": "Si\nlim\nn→+∞\nSn−1\nSn\n= 1 alors un\nSn\n∼\nn→+∞ln\n(Sn−1\nSn\n)\n.",
      "B": "Si\nlim\nn→+∞\nSn−1\nSn\n= 1 alors la série\nX un\nSn\ndiverge.",
      "C": "Si\nlim\nn→+∞\nSn−1\nSn\n= 1 alors la série\nX un\nSn\nconverge.",
      "D": "Si la suite\n(Sn−1\nSn\n)\nn≥1\nne converge pas vers 1 alors la série\nX un\nSn\nconverge."
    },
    "correct": [
      "B"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": false,
      "D": false
    },
    "explanation": "Puisque la suite u est strictement positive, la suite (Sn) est strictement croissante. Puisque la série de\nterme général un diverge, lim n→+∞ Sn = +∞.\nSi Sn−1\nSn\n→\nn→+∞\n1, ln\n( Sn−1\nSn\n)\n∼\nn→+∞\nSn−1\nSn\n− 1 = Sn−1 − Sn\nSn\n= − un\nSn\n. Donc, A est faux.\nPuisque 0 < un\nSn\n∼\nn→+∞\nln (Sn) − ln (Sn−1), la série de terme général un Sn est de même nature que la série télescopique de\nterme général ln (Sn) − ln (Sn−1). Or\nn∑\nk=1\n(ln (Sk) − ln (Sk−1)) = ln (Sn) − ln (S0) → n→+∞ +∞.\nDonc, la série de terme général un\nSn\ndiverge. B est vrai et ℂ est faux.\nPour n ∈ N, posons un = 2n de sorte que la série de terme général un diverge. On a Sn = 2n+1 − 1 puis Sn−1 Sn ∼ n→+∞\n2n\n2n+1 = 1 2 ≠ 1. Enfin, un Sn = 2n 2n+1 − 1 ∼ n→+∞ 1 2 ≠ 0 et la série de terme général un Sn diverge grossièrement. D est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q17.webp"
  },
  {
    "id": "2025-q20",
    "year": 2025,
    "number": 20,
    "statement": "On suppose que la série\nX\nun diverge.",
    "context": "Soit (un)n≥0 une suite de réels strictement positifs. On pose, pour n ∈N,\nSn =\nn\nX\nk=0\nuk.",
    "options": {
      "A": "La série\nX (\n1\nSn−1\n−1\nSn\n)\nconverge.",
      "B": "La série\nX (\n1\nSn−1\n−1\nSn\n)\ndiverge.",
      "C": "La série\nX un\nS2n\nconverge.",
      "D": "La série\nX un\nS2n\ndiverge."
    },
    "correct": [
      "A",
      "C"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "n∑\nk=1\n( 1\nSk−1\n− 1 Sk\n)\n= 1 S0 − 1 Sn → n→+∞ 1 S0 (car Sn tend vers +∞). Donc, A est vrai et B est faux.\nPour tout n ∈ ℕ*, 1 Sn−1 − 1 Sn = Sn − Sn−1 Sn−1Sn = un Sn−1Sn ≥ un S2n et donc,\n0 ⩽ un\nS2n ⩽ 1 Sn−1 − 1 Sn .\nPuisque la série de terme général 1 Sn−1 − 1 Sn converge, il en est de même de la série de terme général un S2n . ℂ est vrai et D est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q17.webp"
  },
  {
    "id": "2025-q21",
    "year": 2025,
    "number": 21,
    "statement": "Après linéarisation :",
    "context": "Soit (un)n≥0 une suite de réels strictement positifs. On pose, pour n ∈N,\nSn =\nn\nX\nk=0\nuk.\n\nSoient x ∈R et, pour n ∈N, un = 3n sin3\n( x\n3n\n)\n.",
    "options": {
      "A": "sin3(x) = 3\n4 cos(x) −3\n4 cos(3x).",
      "B": "sin3(x) = 1\n4 sin(3x) −3\n4 sin(x).",
      "C": "sin3(x) = 3\n4 sin(x) + 1\n4 sin(3x).",
      "D": "sin3(x) = 3\n4 sin(x) −1\n4 sin(3x)."
    },
    "correct": [
      "D"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": true
    },
    "explanation": "Pour x ∈ R,\nsin3(x) =\n( eix − e−ix\n2i\n)3\n= − 1 8i ( e3ix − 3eix + 3e−ix − e−3ix) = − 1 8i (2i sin(3x) − 3 × 2i sin(x))\n= 3 4 sin(x) − 1 4 sin(3x).\nD est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q20.webp"
  },
  {
    "id": "2025-q22",
    "year": 2025,
    "number": 22,
    "statement": "",
    "context": "Soit (un)n≥0 une suite de réels strictement positifs. On pose, pour n ∈N,\nSn =\nn\nX\nk=0\nuk.\n\nSoient x ∈R et, pour n ∈N, un = 3n sin3\n( x\n3n\n)\n.",
    "options": {
      "A": "La série\nX\nun diverge.",
      "B": "La série\nX\nun converge et\n+∞\nX\nn=0\nun = −1\n4 sin(x).",
      "C": "La série\nX\nun converge et\n+∞\nX\nn=0\nun = 3x\n4 −1\n4 sin(3x).",
      "D": "La série\nX\nun converge et\n+∞\nX\nn=0\nun = x\n4 −1\n4 sin(x)."
    },
    "correct": [
      "C"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "Pour tout n ∈ N,\nun = 3n sin3\n( x\n3n\n)\n= 3n\n( 3\n4 sin\n( x\n3n\n)\n− 1 4 sin ( 3x 3n )) = 3 4 ( 3n sin ( x 3n ) − 3n−1 sin ( x 3n−1 )) ,\npuis, pour tout n ∈ N, par télescopage,\nn∑\nk=0\nuk = 3 4\nn∑\nk=0\n(\n3k sin ( x 3k ) − 3k−1 sin ( x 3k−1 )) = 3 4 ( 3n sin ( x 3n ) − 1 3 sin(3x) ) .\nEnsuite, 3n sin ( x 3n ) = n→+∞ 3n ( x 3n + o ( 1 3n )) = n→+∞ x + o(1) et donc\nn∑\nk=0\nuk = n→+∞\n3x\n4 − 1 4 sin(3x) + o(1).\nLa série de terme général un converge et\n+∞∑\nn=0\nun = 3x 4 − 1 4 sin(3x). ℂ est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q20.webp"
  },
  {
    "id": "2025-q23",
    "year": 2025,
    "number": 23,
    "statement": "Soit θ ∈R. On pose pour tout n ∈N : un = sin2(nθ)\nn!\n.",
    "context": "Soit (un)n≥0 une suite de réels strictement positifs. On pose, pour n ∈N,\nSn =\nn\nX\nk=0\nuk.\n\nSoient x ∈R et, pour n ∈N, un = 3n sin3\n( x\n3n\n)\n.",
    "options": {
      "A": "La série\nX\nun diverge.",
      "B": "La série\nX\nun converge et\n+∞\nX\nn=0\nun = e\n2 −1\n2ecos(2θ) cos(sin(2θ)).",
      "C": "La série\nX\nun converge et\n+∞\nX\nn=0\nun = e\n2 −1\n2ecos(2θ).",
      "D": "La série\nX\nun converge et\n+∞\nX\nn=0\nun = e\n2 −1\n2ecos(2θ) cos(2θ)."
    },
    "correct": [
      "B"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": false,
      "D": false
    },
    "explanation": "Soit θ ∈ R. Pour tout n ∈ N, 0 ⩽ un ⩽ 1 n! . La série de terme général 1 n! , n ∈ N, converge (et a pour\nsomme e) et donc la série de terme général un converge.\nPour tout n ∈ N,\nn∑\nk=0\nuk = 1 2\nn∑\nk=0\n1 − cos(2kθ)\nk! = 1 2\nn∑\nk=0\n1\nk! − 1 2 Re\n( n∑\nk=0\n(\ne2iθ)k\nk!\n)\n→\nn→+∞\ne\n2 − 1 2 Re ( e(e2iθ)) = e 2 − 1 2 Re ( ecos(2θ)(cos(sin(2θ)) + i sin(sin(2θ)) )\n= e 2 − 1 2 ecos(2θ) cos(sin(2θ)).\nB est vrai et le reste est faux.\nPARTIE 5",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q20.webp"
  },
  {
    "id": "2025-q24",
    "year": 2025,
    "number": 24,
    "statement": "Soit n un entier naturel non nul.",
    "context": "K désigne indifféremment ℝ ou C.",
    "options": {
      "A": "(X, X4) est une base de F = {aX4 + (a + b)X | (a, b) ∈ℝ²}.",
      "B": "Si (P1, . . . , Pn) est une famille de polynômes de Kn[X] de degrés deux à deux distincts\nalors elle est une base de Kn[X].",
      "C": "Si G = {P ∈K[X] | X3 divise P} alors K[X] = G ⊕K3[X].",
      "D": "La famille (Xk(X −1)n−k)0≤k≤n est libre dans K[X]."
    },
    "correct": [
      "A",
      "D"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": false,
      "D": true
    },
    "explanation": "F =\n{\na\n(\nX4 + X ) + bX, (a, b) ∈ ℝ²} = Vect ( X4 + X, X ) = Vect ( X4 + X − X, X ) = Vect ( X, X4) . Donc,\nF est un sous-espace vectoriel de R[X],\n(\nX, X4) est une famille génératrice de F et une famille libre (en tant que sous-famille\nde la famille libre\n(\nXk) k∈N). Finalement, ( X, X4) est une base de F. A est vrai.\ncard (P1, . . . , Pn) = n ≠ n + 1 = dim (Kn[X]). Donc, B est faux.\nX3 ∈ G ∩ K3[X] et donc G ∩ K3[X] ≠ {0}. ℂ est faux (mais par contre, K[X] = G ⊕ K2[X]).\nLa famille\n(\nXk(1 − X)n−k) 0⩽k⩽n est une famille de n + 1 éléments de Kn[X]. La matrice de cette famille dans la base\n(1, X, . . . , Xn) de Kn[X] est triangulaire inférieure, à coeﬃcients diagonaux tous égaux à 1. Cette matrice est de déterminant\n1 ≠ 0 et donc D est vrai.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q23.webp"
  },
  {
    "id": "2025-q25",
    "year": 2025,
    "number": 25,
    "statement": "Soit n est un entier naturel non nul.",
    "context": "K désigne indifféremment ℝ ou C.",
    "options": {
      "A": "Si F = Vect((0, 1, 1), (1, 0, 2)) et G = Vect((0, 1, 2)) alors ℝ³ = F ⊕G.",
      "B": "Si E est un espace vectoriel de dimension finie et au moins égale à 2 et si H est un\nhyperplan de E, alors pour tout vecteur x ∈E non nul on a E = H ⊕Vect(x).",
      "C": "Si F est l’ensemble des matrices symétriques de Mn(R) et si G est l’ensemble des matrices\ndiagonales de Mn(R) alors Mn(R) = F ⊕G.",
      "D": "Si E est un espace vectoriel de dimension finie au moins égale à 2 et si x et y sont des\nvecteurs distincts de E alors Vect(x, y) = Vect(x) ⊕Vect(y)."
    },
    "correct": [
      "A"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "Soient u = (0, 1, 1), v = (1, 0, 2) et w = (0, 1, 2). Le déterminant de la famille (u, v, w) dans la base\ncanonique de ℝ³ est (en développant suivant la première ligne)\n⏐⏐⏐⏐⏐⏐ 0 1 0 1 0 1 1 2 2 ⏐⏐⏐⏐⏐⏐ = − ⏐⏐⏐⏐ 1 1 1 2 ⏐⏐⏐⏐ = −1 ≠ 0.\nLa famille (u, v, w) est libre puis une base de ℝ³ et on sait alors que A est vrai.\nB est faux car si x ∈ H \\ {0} (qui est non vide car dim(E) ≥ 2), alors H ∩ Vect(x) = Vect(x) ≠ {0}.\nC est faux car Sn(R) ∩ Dn(R) = Dn(R) ≠ {0}.\nD est faux car si x et y sont colinéaires et non nuls, Vect(x) ∩ Vect(y) = Vect(x) ≠ {0}.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q23.webp"
  },
  {
    "id": "2025-q26",
    "year": 2025,
    "number": 26,
    "statement": "Soit f l’application linéaire de ℝ² vers ℝ³ dont la matrice relativement aux bases canoniques\nest\n⎛\n⎜\n⎝\n1\n2\n2\n4\n4\n3\n⎞\n⎟\n⎠. On note H l’ensemble des applications linéaires g de ℝ³ vers ℝ² telles que f ◦g◦f =\n0.",
    "context": "K désigne indifféremment ℝ ou C.",
    "options": {
      "A": "f est surjective.",
      "B": "f est injective.",
      "C": "Il existe g ∈H telle que g est injective.",
      "D": "H est un sous-espace vectoriel de L (ℝ³, ℝ²) de dimension 2."
    },
    "correct": [
      "B",
      "D"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": false,
      "D": true
    },
    "explanation": "On note A la matrice de l’énoncé. rg(f) = rg(A) = 2 (les deux colonnes sont non colinéaires). Par suite,\ndim(Im(f)) = 2 < 3 = dim\n(\nℝ³) . f n’est pas surjective puis A est faux.\nD’après le théorème du rang, dim(Ker(f)) = dim\n(\nℝ²) − rg(f) = 0 puis Ker(f) = {0}. f est injective puis B est vrai.\nD’après le théorème du rang, pour toute g ∈ L\n(\nℝ³, ℝ²) , dim(Ker(g)) = dim ( ℝ³) − rg(g) ≥ 3 − 2 = 1 > 0. Donc,\nKer(g) ≠ {0} puis g n’est pas injective. ℂ est faux.\nSoit g ∈ L\n(\nℝ³, ℝ²) . Puisque f est injective, f ◦ g ◦ f = 0 ⇔ ∀x ∈ E, f(g(f(x))) = 0 ⇔ ∀x ∈ E, g(f(x)) = 0 ⇔ g ◦ f = 0\nSoit g ∈ L\n(\nℝ³, ℝ²) . Notons B = (a b c d e f ) (tant pis pour la lettre f) la matrice de g relativement aux bases canoniques\nde ℝ³ et ℝ².\ng ∈ H ⇔ BA = 0 ⇔\n(a b c\nd e f\n)⎛\n⎝\n1 2\n2 4\n4 3\n⎞\n⎠ =\n(0 0\n0 0\n)\n⇔\n(a + 2b + 4c 2a + 4b + 3c\nd + 2e + 4f 2d + 4e + 3f\n)\n=\n(0 0\n0 0\n)\npuis\ng ∈ H ⇔\n\n\n\na + 2b + 4c = 0\n2a + 4b + 3c = 0\nd + 2e + 4f = 0\n2d + 4e + 3f = 0\n⇔\n\n\n\na = −2b − 4c\n2(−2b − 4c) + 4b + 3c = 0\nd = −2e − 4f\n2(−2e − 4f) + 4e + 3f = 0\n⇔\n\n\n\nc = 0\na = −2b\nf = 0\nd = −2e\nEn identifiant applications linéaires et matrices, H =\n{(−2b b 0\n−2e e 0\n)\n, (b, e) ∈ ℝ²\n}\n= Vect(C, D) où ℂ =\n(−2 1 0\n0 0 0\n)\net D =\n(\n0 0 0\n−2 1 0\n)\n. La famille (C, D) est libre et donc D est vrai.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q23.webp"
  },
  {
    "id": "2025-q27",
    "year": 2025,
    "number": 27,
    "statement": "Soit E un espace vectoriel non réduit à {0E}. Soit f un endomorphisme de E.",
    "context": "K désigne indifféremment ℝ ou C.",
    "options": {
      "A": "Si x ∈E et f(x) = 0E alors x = 0E puisque f est linéaire.",
      "B": "Ker(f) ∩Im(f) = Ker(f2).",
      "C": "E = Ker(f) + Im(f).",
      "D": "Comme f est un endomorphisme on a Im(f) ⊆Im(f2)."
    },
    "correct": [],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "Dans le cas d’une application non injective (une projection distincte de Id par exemple), l’égalité\nf(x) = 0 n’entraine pas x = 0. A est faux.\nSi f est une projection distincte de l’identité, Ker(f) ∩ Im(f) = {0} et Ker\n(\nf2) = Ker(f) ≠ {0}. Donc, B est faux.\nSi par exemple, f est l’endomorphisme de ℝ² de matrice\n(0 1\n0 0\n)\ndans la base canonique (e1, e2) de ℝ², alors\nKer(f) = Im(f) = Vect (e1) puis ℝ² ≠ Ker(f) + Im(f). ℂ est faux.\nf étant l’endomorphisme précédent, Im\n(\nf2) = {0} ⊂\n≠\nVect (e1) = Im(f). D est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q23.webp"
  },
  {
    "id": "2025-q28",
    "year": 2025,
    "number": 28,
    "statement": "Soit D =\n\n−1\n0\n0\n4\n!\n.",
    "context": "K désigne indifféremment ℝ ou C.",
    "options": {
      "A": "Soit M ∈M2(C). Alors : MD = DM ⇔M est triangulaire.",
      "B": "L’équation M3 −2M = D d’inconnue M ∈M2(C) a 3 solutions.",
      "C": "L’équation M3 −2M = D d’inconnue M ∈M2(C) a 6 solutions.",
      "D": "L’équation M3 −2M = D d’inconnue M ∈M2(C) a 9 solutions."
    },
    "correct": [
      "D"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": true
    },
    "explanation": "Posons M =\n(\na c\nb d\n)\n∈ M2(C).\nAlors MD =\n(a c\nb d\n)(−1 0\n0 4\n)\n=\n(−a 4c\n−b 4d\n)\net DM =\n(−1 0\n0 4\n)(a c\nb d\n)\n=\n(−a −c\n4b 4d\n)\npuis\nMD = DM ⇔\n\n\n\n−a = −a\n−b = 4b\n4c = −c\n4d = 4d\n⇔ b = c = 0 ⇔ M ∈ D2(R).\nDonc, A est faux. Ensuite, si M3 − 2M = D, alors MD = M4 − 3M2 = DM puis M est diagonale d’après ci-dessus.\nPosons alors M = diag(λ, µ). On a M3 − 2M = diag ( λ3 − 2λ, µ3 − 2µ ) puis\nM3 − 2M = D ⇔ λ3 − 2λ = −1 et µ3 − 2µ = 4.\nX3 − 2X + 1 = (X − 1) ( X2 + X − 1 ) = (X − 1)\n(\nX − −1 +\n√\n5\n2\n)(\nX − −1 −\n√\n5\n2\n)\npuis l’équation P(z) = 0 admet trois\nsolutions deux à deux distinctes dans C. On a ainsi 3 solutions deux à deux distinctes pour λ.\nSoit P = X3 − 2X − 4. Alors P ′ = 3X2 − 2 = 3\n(\nX −\n√\n2\n3\n)(\nX +\n√\n2\n3\n)\n. Ensuite, pour ε ∈ {−1, 1},\nP\n(\nε\n√\n2\n3\n)\n= 2 3\n√\n2\n3 ε − 2\n√\n2\n3 ε − 4 = − 4 3\n√\n2\n3 ε − 4 ≠ 0.\nP et P ′ n’ont pas de racine commune dans ℂ et donc P est à racines simples. De nouveau, on a 3 solutions deux à deux\ndistinctes pour µ et finalement 9 solutions pour le couple (λ, µ). D est vrai et B et ℂ sont faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q23.webp"
  },
  {
    "id": "2025-q29",
    "year": 2025,
    "number": 29,
    "statement": "Soit E un espace vectoriel non réduit à {0E}.\nSoient p et q des projecteurs de E.",
    "context": "K désigne indifféremment ℝ ou C.",
    "options": {
      "A": "p + q est un projecteur.",
      "B": "Il existe un réel α̸ = 0 tel que αp est un projecteur.",
      "C": "On a Im(p) = Ker(q) et Ker(q) = Im(p).",
      "D": "Im(p) = Im(q) si et seulement si p ◦q = q et q ◦p = p."
    },
    "correct": [
      "B",
      "D"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": false,
      "D": true
    },
    "explanation": "Si par exemple, q = p ≠ 0, alors (p + q)2 = (2p)2 = 4p ≠ 2p = p + q et p + q n’est pas un projecteur.\nA est faux. D’autre part, si q = p, Im(p) = Im(q) ≠ Ker(q). ℂ est faux.\nSoit α = 1 ≠ 0 Alors αp est un projecteur. B est vrai.\nEnfin, (p ◦ q = q et q ◦ p = p) ⇔ ((Id − p) ◦ q = 0 et (Id − q) ◦ p = 0) ⇔ (Im(q) ⊂ Ker(Id − p) et Im(p) ⊂ Ker(Id − q)\n⇔ (Im(q) ⊂ Im(p) et Im(p) ⊂ Im(q)) ⇔ Im(p) = Im(q). D est vrai.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q23.webp"
  },
  {
    "id": "2025-q30",
    "year": 2025,
    "number": 30,
    "statement": "On considère ℝ³ muni de sa structure euclidienne canonique et on note p la projection orthogo-\nnale sur le plan F d’équation x + y + z = 0. On note M la matrice de p dans la base canonique.",
    "context": "K désigne indifféremment ℝ ou C.",
    "options": {
      "A": "M = 1\n3\n⎛\n⎜\n⎝\n2\n−1\n−1\n−1\n2\n−1\n−1\n−1\n2\n⎞\n⎟\n⎠",
      "B": "M = 1\n3\n⎛\n⎜\n⎝\n2\n1\n1\n1\n2\n1\n1\n1\n2\n⎞\n⎟\n⎠",
      "C": "Si u = (1, 2, 3) alors la distance de u à F est d(u, F) = 6.",
      "D": "Si u = (1, 2, 3) alors la distance de u à F est d(u, F) = 2."
    },
    "correct": [
      "A"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "F est le plan de vecteur normal unitaire n = 1√\n3\n(1, 1, 1). Pour tout u = (x, y, z) ∈ ℝ³, (en notant pn\nla projection orthogonale sur n)\np(u) = (Id − pn) (u) = u − ⟨u, n⟩n = (x, y, z) − 1√ 3 (x + y + z). 1√ 3 (1, 1, 1) = (x, y, z) − 1 3 (x + y + z)(1, 1, 1)\n= 1 3 (2x − y − z, −x + 2y − z, −x − y + 2z).\nDonc, M = 1 3\n⎛\n⎝\n2 −1 −1\n−1 2 −1\n−1 −1 2\n⎞\n⎠. A est vrai et B est faux.\nd(u, F) = ‖u − p(u)‖ = ‖pn(u)‖ = ‖⟨u, n⟩n‖ = 1√ 3 (1 + 2 + 3) = 2 √ 3. ℂ et D sont faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q23.webp"
  },
  {
    "id": "2025-q31",
    "year": 2025,
    "number": 31,
    "statement": "On considère ℝ³ muni de sa structure euclidienne canonique et on note f l’endomorphisme de\nℝ³ dont la matrice dans la base canonique est M = 1\n2\n⎛\n⎜\n⎝\n2\n−1\n1\n0\n0\n2\n0\n0\n2\n⎞\n⎟\n⎠",
    "context": "K désigne indifféremment ℝ ou C.",
    "options": {
      "A": "f est un projecteur orthogonal.",
      "B": "f est une symétrie orthogonale.",
      "C": "La symétrie orthogonale par rapport à Im(f) est représentée dans la base canonique\npar\n⎛\n⎜\n⎝\n1\n0\n0\n0\n0\n1\n0\n1\n0\n⎞\n⎟\n⎠",
      "D": "La symétrie orthogonale par rapport à Im(f) est représentée dans la base canonique\npar\n⎛\n⎜\n⎝\n1\n−1\n1\n0\n−1\n2\n0\n0\n1\n⎞\n⎟\n⎠"
    },
    "correct": [
      "C"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "Si on sait que la matrice d’une projection orthogonale ou d’une symétrie orthogonale dans une base\northonormée est toujours symétrique, il est immédiat que A, B et D sont faux.\nDorénavant, on note (e1, e2, e3) la base canonique de ℝ³.\nM2 = 1 4\n⎛\n⎝\n2 −1 1\n0 0 2\n0 0 2\n⎞\n⎠\n⎛\n⎝\n2 −1 1\n0 0 2\n0 0 2\n⎞\n⎠ = 1 4\n⎛\n⎝\n4 −2 2\n0 0 4\n0 0 4\n⎞\n⎠ = 1 2\n⎛\n⎝\n2 −1 1\n0 0 2\n0 0 2\n⎞\n⎠ = M. Donc, f est une projection et pas une\nsymétrie. B est faux.\nLe noyau de f est la droite d’équations\n\n\n\n2x − y + z = 0\n2z = 0\n2z = 0\nou encore\n{ z = 0\ny = 2x . Ainsi, Ker(f) est la droite Vect(t) où\nt = (1, 2, 0). Le vecteur u = f (e1) = e1 = (1, 0, 0) est un vecteur de Im(f) et d’autre part, ⟨u, t⟩ = 1 ≠ 0. Donc, Ker(f)\nn’est pas orthogonal à Im(f) puis f n’est pas une projection orthogonale. A est faux.\nNotons s la symétrie orthogonale par rapport à Im(f). rg(M) = 2 et donc Im(f) est un plan. u = (1, 0, 0) et v = 2f (e3) =\n(1, 2, 2) sont deux vecteurs non colinéaires de Im(f) et donc (u, v) est une base de Im(f). Le vecteur w = (0, 1, −1) est\northogonal à u et v et donc est un vecteur normal à Im(f) (ou encore Im(f) est le plan d’équation y − z = 0). De plus,\n(u, v, w) est une base de ℝ³ car (u, v) est libre et w ∈ (u, v)⊥ \\ {0}.\nNotons s ′ l’endomorphisme de matrice\n⎛\n⎝\n1 0 0\n0 0 1\n0 1 0\n⎞\n⎠ dans la base canonique de ℝ³.\n⎛\n⎝\n1 0 0\n0 0 1\n0 1 0\n⎞\n⎠\n⎛\n⎝\n1\n0\n0\n⎞\n⎠ =\n⎛\n⎝\n1\n0\n0\n⎞\n⎠ et donc s ′(u) = u = s(u).\n⎛\n⎝\n1 0 0\n0 0 1\n0 1 0\n⎞\n⎠\n⎛\n⎝\n1\n2\n2\n⎞\n⎠ =\n⎛\n⎝\n1\n2\n2\n⎞\n⎠ et donc s ′(v) = v = s(v).\n⎛\n⎝\n1 0 0\n0 0 1\n0 1 0\n⎞\n⎠\n⎛\n⎝\n0\n1\n−1\n⎞\n⎠ =\n⎛\n⎝\n0\n−1\n1\n⎞\n⎠ et donc s ′(w) = −w = s(w).\nLes endomorphismes s et s ′ coïncident sur une base de ℝ³ et donc s = s ′. Par suite, ℂ est vrai et donc D est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q23.webp"
  },
  {
    "id": "2025-q32",
    "year": 2025,
    "number": 32,
    "statement": "Soit E un K-espace vectoriel de dimension finie notée n et non réduit à {0E}. Soit f un endo-\nmorphisme de E tel que f2 −3f + 2idE = 0 et f̸ = idE.",
    "context": "K désigne indifféremment ℝ ou C.",
    "options": {
      "A": "f est un projecteur.",
      "B": "Ker(f)̸ = {0E}.",
      "C": "dim(Ker(f −idE)) + dim(Ker(f −2idE)) ≥n.",
      "D": "E̸ = Ker(f −idE) + Ker(f −2idE)."
    },
    "correct": [
      "C"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "Si f est un projecteur, l’égalité f2 − 3f + 2IdE = 0 fournit −2f + 2IdE = 0 puis f = IdE ce qui n’est pas.\nDonc, f n’est pas un projecteur et A est faux.\nSoit x ∈ Ker(f). Alors, 0 = 2x − 3f(x) + f2(x) = 2x puis x = 0. Par suite, Ker(f) = {0} et B est faux.\nf2 − 3f + 2IdE = 0 ⇒ (f − IdE) ◦ (f − 2IdE) = 0 ⇒ Im (f − 2IdE) ⊂ Ker (f − IdE)\n⇒ dim (Im (f − 2IdE)) ⩽ dim (Ker (f − IdE)) ⇒ n − dim (Ker (f − 2IdE)) ⩽ dim (Ker (f − IdE))\n⇒ dim (Ker (f − IdE)) + dim (Ker (f − 2IdE)) ≥ n.\nC est vrai. Soit x ∈ Ker (f − IdE) ∩ Ker (f − 2IdE). Alors f(x) = x = 2x puis 2x − x = 0 puis x = 0.\nDonc, Ker (f − IdE) ∩ Ker (f − 2IdE) = {0}. Mais alors,\nn ≥ dim (Ker (f − IdE) + Ker (f − 2IdE)) = dim (Ker (f − IdE)) + dim (Ker (f − 2IdE)) ≥ n\npuis dim (Ker (f − IdE) + Ker (f − 2IdE)) = n et donc Ker (f − IdE) + Ker (f − 2IdE) = E. D est faux.\nPARTIE 6",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q23.webp"
  },
  {
    "id": "2025-q33",
    "year": 2025,
    "number": 33,
    "statement": "Soit n ∈ℕ*. On lance 2n fois une pièce de monnaie équilibrée.",
    "context": "",
    "options": {
      "A": "La probabilité d’avoir autant de « pile » que de « face » est égale à\n\n2n\nn\n!\n1\n2n .",
      "B": "La probabilité d’avoir une alternance de « pile » et de « face » commençant par « pile\n» (i.e. PFPFPF...PF) est égale à 1\n2n .",
      "C": "La probabilité d’avoir au plus un « pile » est égale à n + 1\n2n\n.",
      "D": "En moyenne le nombre de « pile » obtenu est égal à n."
    },
    "correct": [
      "D"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": true
    },
    "explanation": "Les lancers étant bien sûr indépendants, la probabilité de l’événement (PFPF . . . PF) est 1 22n . B est faux. Notons X la variable aléatoire égale au nombre de piles obtenus en 2n lancers. X sui la loi binomiale de paramètres 2n et\np = 1 2 . Donc,\n∀k ∈ /llbracket0, 2n/rrbracket, P(X = k) =\n(2n\nk\n) 1\n2k × 1 22n−k = (2n k ) 1 22n .\nLa probabilité d’obtenir autant de « pile » que de « face » est P(X = n) =\n(2n\nn\n) 1\n22n . A est faux.\nLa probabilité d’obtenir au plus un « pile » est P(X ⩽ 1) = P(X = 0) + P(X = 1) = 1 2n + 2n 22n = 2n + 1 22n . ℂ est faux.\nLe nombre moyen de « pile » est E(X) = 2n × p = n. D est vrai.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q32.webp"
  },
  {
    "id": "2025-q34",
    "year": 2025,
    "number": 34,
    "statement": "On dispose de 2 dés A et B. Le dé A a 4 faces rouges et 2 faces blanches. Le dé B a 2 faces\nrouges et 4 faces blanches. On commence par lancer une pièce de monnaie truquée telle que la\nprobabilité d’obtenir « pile » soit 1/3.\n— Si on obtient « pile » on décide de jouer uniquement avec le dé A ;\n— Si on obtient « face » on décide de jouer uniquement avec le dé B.",
    "context": "",
    "options": {
      "A": "La probabilité d’avoir une face rouge au premier lancer de dé est égale à 2\n9.",
      "B": "La probabilité d’avoir deux faces rouges aux deux premiers lancers est égale à 2\n9.",
      "C": "Les évènements « avoir une face rouge au premier lancer de dé » et « avoir une face\nrouge au second lancer de dé » sont indépendants.",
      "D": "Sachant que les deux premiers lancers de dé ont donné deux faces rouges, la probabilité\nd’avoir une face rouge au troisième lancer de dé est égale à 2\n9."
    },
    "correct": [
      "B"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": false,
      "D": false
    },
    "explanation": "Notons P l’événement : « obtenir un pile après un lancer de pièce ». Alors, P(P) = 1 3 et P ( P ) = 2 3 .\nNotons ℝ l’événement : « obtenir une face rouge après un lancer de dé ». Alors, PP (R) = 2 3 , PP ( ℝ ) = 1 3 , PP (R) = 1 3 et\nPP\n(\nR\n)\n= 2 3 .\nD’après la formule des probabilités totales,\nP(R) = P(P) × PP (R) + P\n(\nP\n)\n× PP (R) = 1 3 × 2 3 + 2 3 × 1 3 = 4 9 .\nDonc, A est faux. Quand on sait que l’on a obtenu « pile » au lancer de pièce, les événements « obtenir rouge au 1er\nlancer » et « obtenir rouge au deuxième lancer » sont bien sûr indépendants. De même, si on a obtenu « face ». Donc, la\nprobabilité d’obtenir deux faces rouges aux deux premiers lancers est\n1\n3 ×\n( 2\n3\n)2\n+ 2 3 × ( 1 3 )2 = 6 27 = 2 9 .\nB est vrai. Mais le produit des probabilités d’obtenir rouge aux premiers et deuxième lancers est 4 9 × 4 9 = 16 81 ≠ 2 9 . Donc les événements « avoir une face rouge au premier lancer » et « avoir une face rouge au deuxième lancer » ne sont pas\nindépendants. ℂ est faux.\nEn notant Rn l’événement « obtenir rouge au n-ème lancer », la probabilité demandée est\nPR1∩ℝ² (ℝ³) = P (R1 ∩ ℝ² ∩ ℝ³) P (R1 ∩ ℝ²) =\n1\n3\n( 2\n3\n)3\n+ 2 3 × ( 1 3 )3\n2\n9\n= 10 81 × 9 2 = 5 9 .\nD est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q32.webp"
  },
  {
    "id": "2025-q35",
    "year": 2025,
    "number": 35,
    "statement": "Soient U1 et U2 deux variables aléatoires définies sur le même espace probabilisé, indépendantes\net suivant toutes deux une loi de Bernoulli de paramètre p ∈]0, 1[. On pose T = U1 −U2 et\nV = U1 + U2.",
    "context": "",
    "options": {
      "A": "T et V suivent une loi binomiale.",
      "B": "Il existe un p ∈]0, 1[ pour lequel T et V suivent une loi uniforme.",
      "C": "Cov(T, V ) = 0.",
      "D": "T et V sont indépendantes."
    },
    "correct": [
      "C"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "T (Ω) = {−1, 0, 1} et donc A est faux. Puisque U1 et U2 sont indépendantes,\nP(T = −1) = P ({U1 = 0} ∩ {U2 = 1}) = (1 − p)p. De même, P(T = 1) = p(1 − p) puis\nP(T = 0) = 1 − P(T = −1) − P(T = 1) = 1 − 2p(1 − p) = 2p2 − 2p + 1.\nDe même, P(V = 0) = P ({U1 = 0} ∩ {U2 = 0}) = (1 − p)2, P(V = 2) = p2 et P(V = 1) = 2p(1 − p). Ensuite, E(T ) =\n−P(T = −1) + P(T = 1) = 0 et\nE(V) = P(V = 1) + 2P(V = 2) = 2p(1 − p) + 2p2 = 2p.\nT suit une loi uniforme si et seulement si p(1 − p) = 1 3 ou encore p2 − p + 1 3 = 0. Le discriminant du trinôime x2 − x + 1 3\nest ∆ = 1 − 4 3 = − 1 3 < 0. L’équation x2 − x + 1 3 = 0 n’a pas de solution dans ℝ et donc B est faux.\nTV = U2 1 − U2 2 = U1 − U2 = T puis E(TV) = E(T ) = 0. Mais alors cov(T, V) = E(TV) − E(T )E(V) = 0 − 0 = 0. ℂ est vrai\net donc, D est nécessairement faux. Vérifions le explicitement.\nP({T = −1} ∩ {V = 0}) = P ({U1 = 0} ∩ {U2 = 1} ∩ {U1 = 0} ∩ {U2 = 0}) = P(∅) = 0 ≠ P(T = −1) × P(V = 0),\net donc les variables T et V ne sont pas indépendantes, bien que de covariance nulle.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q32.webp"
  },
  {
    "id": "2025-q36",
    "year": 2025,
    "number": 36,
    "statement": "On considère b boules (b ≥2) numérotées de 1 à b réparties dans deux urnes A et B. Lors de\nchaque étape on tire au hasard un entier entre 1 et b, et on change d’urne la boule portant ce\nnuméro. On note Xn la variable aléatoire correspondant au nombre de boules dans l’urne A à\nl’étape n (pour tout n ∈N). Initialement il y a donc X0 boules dans l’urne A et b −X0 boules\ndans l’urne B.",
    "context": "",
    "options": {
      "A": "La variable aléatoire Xn+1 −Xn prend ses valeurs dans {−1, 1}.",
      "B": "Pour tout n ∈N on a P(Xn+1 −Xn = 1) = 1 −2\nbE(Xn).",
      "C": "Pour tout n ∈N on a E(Xn+1) =\n(\n1 −1\nb\n)\nE(Xn) + 1.",
      "D": "lim\nn→+∞E(Xn) = b\n2.\nannales-epl.fr\n14"
    },
    "correct": [
      "A",
      "D"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": false,
      "D": true
    },
    "explanation": "Si l’urne A récupère une boule, Xn+1 − Xn = 1 et si l’urne A pers une boule, Xn+1 − Xn = −1. A est\nvrai.\nLa probabilité de l’événement {Xn+1 − Xn = 1} est la probabilité d’avoir tiré un numéro dans l’urne B à l’étape n à savoir\nb − Xn\nb = 1 − Xn b .\nEn passant à l’espérance, par linéarité, on a encore P (Xn+1 − Xn = 1) = 1 − 1 b E (Xn). B est faux. Ensuite,\nP (Xn+1 − Xn = −1) = Xn b puis\nE (Xn+1) − E (Xn) = E (Xn+1 − Xn) = −\n( Xn\nb\n)\n+\n(\n1 − Xn\nb\n)\n= 1 − 2Xn\nb .\nEn prenant l’espérance des deux membres, on a E (Xn+1) − E (Xn) = 1 − 2 b E (Xn) puis\nE (Xn+1) =\n(\n1 − 2 b ) E (Xn) + 1.\nC est faux.\nSoit u la suite définie par : u0 = E (X0) et pour tout n ∈ N, un+1 = 1 +\n(\n1 − 2 b ) un (de sorte que pour tout n ∈ N,\nun = E (Xn)). La suite u est une suite arithmético-géométrique. Puisque b ≥ 2, 0 ⩽ 1 − 2 b < 1 puis\nx =\n(\n1 − 2 b ) x + 1 ⇔ 2 b x = 1 ⇔ x = b 2 .\nOn sait que la suite\n(\nun − b 2 ) n∈N est géométrique de raison q = 1 − 2 b ∈ [0, 1[. Donc, la suite ( un − b 2 ) n∈N tend vers\n0 quand n tend vers +∞ puis lim\nn→+∞\nun = b 2 . D est vrai.",
    "source": "https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf",
    "contextImage": "contexts/2025-q32.webp"
  },
  {
    "id": "2024-q01",
    "year": 2024,
    "number": 1,
    "statement": "Pour n ∈ℕ*, on pose Sn =\nn\nX\nk=1\n(−1)kk2 et un = S2n. Pour tout n ∈ℕ*on a :",
    "context": "",
    "options": {
      "A": "Si n est pair, Sn =\nn\nX\nk=1\nk2",
      "B": "un =\nn\nX\nk=1\n(2k)2 −\nn\nX\nk=1\n(2k + 1)2",
      "C": "S2n > 0 et S2n+1 < 0",
      "D": "un+1 = un −(2n + 1)2"
    },
    "correct": [
      "C"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "S2 = −12 + 22 = 3 et\n2∑\nk=1\nk2 = 12 + 22 = 5. Donc, A est faux. u1 = S2 = 3 et\n1∑\nk=1\n(2k)2 −\n1∑\nk=1\n(2k + 1)2 =\n22 − 32 = −5. Donc, B est faux. Ensuite, pour n ∈ ℕ*,\nun+1 = S2(n+1) = S2n+2 =\n2n+2∑\nk=1\n(−1)kk2 =\n2n∑\nk=1\n(−1)kk2 − (2n + 1)2 + (2n + 2)2 = un − (2n + 1)2 + (2n + 2)2.\nDonc, D est faux. Enfin, pour n ∈ ℕ*,\nS2n =\n2n∑\nk=1\n(−1)kk2 =\nn∑\np=1\n(−1)2p (2p)2 +\nn∑\np=1\n(−1)2p−1 (2p − 1)2 =\nn∑\nk=1\n(2k)2 −\nn∑\nk=1\n(2k − 1)2\n=\nn∑\nk=1\n(\n(2k)2 − (2k − 1)2) > 0,\net\nS2n+1 =\n2n+1∑\nk=1\n(−1)kk2 =\nn∑\np=1\n(2p)2 −\nn∑\np=0\n(2p + 1)2 = −1 +\nn∑\nk=1\n(2k)2 −\nn∑\nk=1\n(2k + 1)2\n= −1 −\nn∑\nk=1\n(\n(2k + 1)2 − (2k)2) < 0.\nDonc, ℂ est vrai.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": null
  },
  {
    "id": "2024-q02",
    "year": 2024,
    "number": 2,
    "statement": "",
    "context": "",
    "options": {
      "A": "Pour tout n ⩾1,\nn\nX\nk=0\n\n2n + 1\nk\n!\n=\n2n+1\nX\nk=n+1\n\n2n + 1\nk\n!\n= 22n−1",
      "B": "Il existe n ∈N tel que\n\n2n\nn\n!\n>\n\n2n + 1\nn + 1\n!",
      "C": "Pour tout n ⩾3 et tout 2 ⩽k ⩽n −2 on a\n\nn −2\nk\n!\n+ 2\n\nn −2\nk −1\n!\n+\n\nn −2\nk −2\n!\n=\n\nn −1\nk\n!",
      "D": "Pour tout n ∈ℕ*,\n\n2n\nn\n!\n< 4n"
    },
    "correct": [
      "D"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": true
    },
    "explanation": "1∑\nk=0\n(2 × 1 + 1\nk\n)\n=\n(3\n0\n)\n+\n(3\n1\n)\n= 4 et 22×1−1 = 2. Donc, A est faux. Pour n ∈ N,\n(2n+1\nn+1\n)\n(2n\nn\n) = (2n + 1)! (n + 1)!n! × n!2 (2n)! = 2n + 1 n + 1 = n + n + 1 n + 1 = 1 + n n + 1 ≥ 1.\nDonc, pour tout n ∈ N,\n(2n\nn\n)\n⩽\n(2n + 1\nn + 1\n)\n. B est faux. Ensuite, pour n ∈ ℕ*, d’après la formule du binôme de Newton,\n(2n\nn\n)\n<\n2n∑\nk=0\n(2n\nk\n)\n= (1 + 1)2n = 22n = 4n.\nDonc, D est vrai. Enfin, pour C, il n’y a rien à vérifier quand n = 3 puis pour n ≥ 4 et k ∈ /llbracket2, n − 2/rrbracket,\n(n − 2\nk\n)\n+ 2\n(n − 2\nk − 1\n)\n+\n(n − 2\nk − 2\n)\n= (n − 2)! k!(n − k − 2)! + 2 (n − 2)! (k − 1)!(n − k − 1)! + (n − 2)! (k − 2)!(n − k)!\n= (n − 2)! k!(n − k)! ((n − k)(n − k − 1) + 2k(n − k) + k(k − 1))\n= (n − 2)! k!(n − k)! ( n2 − n ) = n! k!(n − k)! = (n k ) .\nC est faux.\nPARTIE II",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": null
  },
  {
    "id": "2024-q03",
    "year": 2024,
    "number": 3,
    "statement": "Soit l’équation d’inconnue z ∈C : z2 −4z −4 = 0",
    "context": "",
    "options": {
      "A": "Cette équation admet exactement deux solutions",
      "B": "Cette équation n’admet pas de solution dans R",
      "C": "Cette équation admet une unique solution dans ℂ \\ R",
      "D": "z solution implique (z −z)(z + z + 4) = 0"
    },
    "correct": [
      "D"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": true
    },
    "explanation": "On note (E) l’équation proposée. Soit z ∈ ℂ une éventuelle solution de (E). Donc, z2 − 4z − 4 = 0 puis en\nconjuguant z2 − 4z − 4 = 0. En retranchant membre à membre, on obtient ( z2 − z2) + 4 (z − z) = 0 puis nécessairement,\n(z − z) (z + z + 4) = 0. D est vrai.\nAinsi, si z est solution, nécessairement z = z et donc z est réel, ou bien z + z + 4 = 0 puis 2Re(z) + 4 = 0 puis Re(z) = −2.\nSoit x un réel. x est solution de (E) si et seulement si x2 − 4x − 4 = 0 ou encore (x − 2)2 − 8 = 0 ou encore(\nx − 2 − 2\n√\n2\n)(\nx − 2 + 2\n√\n2\n)\n= 0. L’équation (E) admet les deux solutions réelles distinctes z1 = 2−2\n√\n2 et z2 = 2+2\n√\n2.\nB est faux.\nSoient x un réel puis z = −2 + ix. Alors, z2 − 4z − 4 = (−2 + ix)2 − 4(−2 − ix) − 4 = −x2 + 8 puis z est solution si et\nseulement si x = ±2\n√\n2 si et seulement si z = −2 ± 2i\n√\n2. A et ℂ sont faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-q02.webp"
  },
  {
    "id": "2024-q04",
    "year": 2024,
    "number": 4,
    "statement": "L’ensemble des solutions de l’équation précédente est",
    "context": "",
    "options": {
      "A": "{2 −2\n√\n2 ; 2 + 2\n√\n2}",
      "B": "{2 −2\n√\n2 ; 2 + 2\n√\n2 ; 2 −2\n√\n2i ; 2 + 2\n√\n2i}",
      "C": "{2 −2\n√\n2 ; 2 + 2\n√\n2 ; −2 −2\n√\n2i ; −2 + 2\n√\n2i}",
      "D": "{−2 −2\n√\n2i ; −2 + 2\n√\n2i}"
    },
    "correct": [
      "C"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "D’après la question précédente, l’ensemble des solutions de (E) est\n{\n2 − 2\n√\n2, 2 + 2\n√\n2, −2 − 2i\n√\n2, −2 + 2i\n√\n2\n}\n.\nC est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-statement-q03.webp"
  },
  {
    "id": "2024-q05",
    "year": 2024,
    "number": 5,
    "statement": "Pour n ∈ℕ*on pose wn = ei π\nn",
    "context": "",
    "options": {
      "A": "{w k\nn | k ∈J0, nK} est l’ensemble des racines du polynôme X2n −1",
      "B": "wn ∈Un pour tout n ∈ℕ*",
      "C": "Pour tout n ∈ℕ*pair, P =\nn\nY\nk=1\n(\nX −w k\nn\n)\nappartient à R[X]",
      "D": "Il existe k ∈N tel que w k\nn soit racine de Xn + 1"
    },
    "correct": [
      "D"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": true
    },
    "explanation": "L’ensemble des racines du polynôme X2n − 1 est\n{\ne\n2ikπ\n2n , k ∈ /llbracket0, 2n − 1/rrbracket\n}\n=\n{\ne\nikπ\nn , k ∈ /llbracket0, 2n − 1/rrbracket\n}\n=\n{\nωk n, k ∈ /llbracket0, 2n − 1/rrbracket } .\nA est faux. Ensuite, pour n ∈ ℕ*, ωn n = ( e iπ n )n = eiπ = −1 ≠ 1. Donc, ωn /∈ Un puis B est faux. Mais, ωn n + 1 = 0 et\ndonc ω1 n est racine du polynôme Xn + 1. D est vrai.\nSi n = 2, P =\n(\nX − ei π 2 )( X − eiπ) = (X − i)(X + 1) = X2 + (1 − i)X − i /∈ R[X]. Donc, ℂ est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-q02.webp"
  },
  {
    "id": "2024-q06",
    "year": 2024,
    "number": 6,
    "statement": "Pour tout n ⩾1 :",
    "context": "",
    "options": {
      "A": "n\nX\nk=1\nw k\nn = 0",
      "B": "n\nX\nk=1\nw k\nn = 1 −w n\nn\n1 −wn",
      "C": "(\n1 −w k\nn\n) (\n1 −w k\nn\n)\n= 2 −2 cos\n(kπ\nn\n)",
      "D": "n\nY\nk=1\nw k\nn = (−1)n"
    },
    "correct": [
      "C"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "Pour n ≥ 1, 0 < π n ⩽ π < 2π et donc ωn ≠ 1 puis, en tenant compte de ωn n = eiπ = −1,\nn∑\nk=1\nωk n = ωn 1 − ωn n 1 − ωn = 2ωn 1 − ωn .\npuis A et B sont faux. Ensuite, pour k ∈ /llbracket1, n/rrbracket,\n(\n1 − ωk n )( 1 − ωnk) = ( 1 − e ikπ n )( 1 − e− ikπ n ) = 1 − ( e ikπ n + e− ikπ n ) + 1 = 2 − 2 cos ( kπ n ) .\nC est vrai. Enfin,\nn∏\nk=1\nωk n = ( e iπ n )1+2+...+n = e iπ n × n(n+1) 2 = ( e iπ 2 )n+1 = in+1\net donc D est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-statement-q05.webp"
  },
  {
    "id": "2024-q07",
    "year": 2024,
    "number": 7,
    "statement": "Pour tout n ∈ℕ*:",
    "context": "",
    "options": {
      "A": "2wn\n1 −wn\n=\n2wn\n1 −wn\nsi et seulement si n = 1",
      "B": "2wn\n1 −wn\n+\n2wn\n1 −wn\n= 2",
      "C": "2wn\n1 −wn\n×\n2wn\n1 −wn\n= 4",
      "D": "2wn\n1 −wn\n=\niei π\n2n\nsin\n( π\n2n\n)"
    },
    "correct": [
      "A",
      "D"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": false,
      "D": true
    },
    "explanation": "2ωn\n1 − ωn\n= 2ωn\n1 − ωn\n⇔ 2ωn − 2ωnωn = 2ωn − 2ωnωn ⇔ ωn = ωn ⇔ e\niπ\nn ∈ R\n⇔ π n ∈ πZ ⇔ 1 ∈ nZ ⇔ n = 1.\nA est vrai. Ensuite,\n2ωn\n1 − ωn\n+ 2ωn\n1 − ωn\n= 2 (ωn + ωn) − 4 (1 − ωn) (1 − ωn) = 4 cos\n( π\nn\n)\n− 4\n1 − e\niπ\nn − e− iπ n + 1 =\n−4\n(\n1 − cos\n( π\nn\n))\n2\n(\n1 − cos\n( π\nn\n)) = −2.\nB est faux. Ensuite,\n2ωn\n1 − ωn\n× 2ωn\n1 − ωn\n= 4 (1 − ωn) (1 − ωn) = 4 2 ( 1 − cos ( π n )) = 2 1 − cos ( π n ) .\nC est faux. Enfin, 2ωn\n1 − ωn\n= 2e\niπ\nn\n1 − e\niπ\nn\n= 2e\niπ\nn\ne\niπ\n2n\n(\ne− iπ 2n − e iπ 2n\n) = 2e\niπ\n2n\n−2i sin\n( π\n2n\n) = ie\niπ\n2n\nsin\n( π\n2n\n) et donc D est vrai.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-statement-q05.webp"
  },
  {
    "id": "2024-q08",
    "year": 2024,
    "number": 8,
    "statement": "Pour n ∈ℕ*on pose Sn =\nn\nX\nk=1\n|1 −w k\nn |2. Pour tout n ⩾1 :",
    "context": "",
    "options": {
      "A": "Sn ⩽2n",
      "B": "Sn = 2n −\n2wn\n1 −wn\n−\n2wn\n1 −wn",
      "C": "Sn =\nn\nX\nk=1\n(1 −w k\nn ) ×\nn\nX\nk=1\n(1 −w k\nn )",
      "D": "Sn+1 = Sn + |1 −w n+1\nn\n|2"
    },
    "correct": [
      "B"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": false,
      "D": false
    },
    "explanation": "S2 = |1 − i|2 + |1 + 1|2 = 6 > 4 = 2 × 2. Donc, A est faux. Ensuite,\n2∑\nk=1\n(\n1 − ωk 2 ) × 2∑\nk=1\n(\n1 − ω2k) = (1 − i + 1 + 1)(1 + i + 1 + 1) = (3 − i)(3 + i) = 10 ≠ S2.\nDonc, ℂ est faux. S1 +\n⏐⏐1 − ω2 1 ⏐⏐2 = 4 + 4 = 8 ≠ S2. Donc, D est faux. Enfin, pour n ≥ 1,\nn∑\nk=1\n⏐⏐1 − ωk n ⏐⏐2 = n∑\nk=1\n(\n1 − ωk n )( 1 − ωnk) = n∑\nk=1\n(\n2 − ωk n − ωnk)\n= 2n − 2ωn\n1 − ωn\n− 2ωn\n1 − ωn\n.\nB est vrai.\nPARTIE III",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-statement-q05.webp"
  },
  {
    "id": "2024-q09",
    "year": 2024,
    "number": 9,
    "statement": "Soit l’équation (E1) : ⌊2x⌋= x",
    "context": "Pour un réel a quelconque ⌊a⌋désigne la partie entière de a.",
    "options": {
      "A": "(E1) a les mêmes solutions que ⌊2x⌋= ⌊x⌋",
      "B": "(E1) admet plusieurs solutions",
      "C": "x solution de (E1) implique x ∈Z",
      "D": "x solution de (E1) implique 2x −1 ⩽x < 2x"
    },
    "correct": [
      "C"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "Le décimal 0, 1 est solution de l’équation ⌊2x⌋ = ⌊x⌋ et pas de l’équation ⌊2x⌋ = x. A est faux. Ensuite,\nsi pour x ∈ R, x = ⌊2x⌋, alors x ∈ Z puis 2x = x puis x = 0 qui réciproquement convient. B et D sont faux et ℂ est vrai.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-q08.webp"
  },
  {
    "id": "2024-q10",
    "year": 2024,
    "number": 10,
    "statement": "Soit l’équation (E2) : ⌊2x⌋= x2",
    "context": "Pour un réel a quelconque ⌊a⌋désigne la partie entière de a.",
    "options": {
      "A": "(E2) admet une infinité de solutions",
      "B": "x solution de (E2) implique x ∈[0; 2]",
      "C": "x solution de (E2) est équivalent à x2 ∈{0 ; 1 ; 2 ; 3 ; 4}",
      "D": "x solution de (E2) implique x ⩾0"
    },
    "correct": [
      "B",
      "D"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": false,
      "D": true
    },
    "explanation": "Si x > 2, et ⌊2x⌋ ⩽ 2x < x2 car x2 − 2x = x(x − 2) > 0. Dans ce cas, x n’est pas solution. Si x < 0,\n⌊2x⌋ < 0 ⩽ x2 et x n’est pas solution. Donc, si x solution alors x ∈ [0, 2]. B et D sont vrais. Mais alors x2 est un entier,\nélément de {0; 1; 2; 3; 4}, ce qui implique x ∈\n{\n0; 1;\n√\n2;\n√\n3, 2\n}\net donc A est faux. Enfin, ⌊2 × 1⌋ = 2 ≠ 12 puis x2 ≠ 1 si x\nest solution. Donc, ℂ est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-q08.webp"
  },
  {
    "id": "2024-q11",
    "year": 2024,
    "number": 11,
    "statement": "Soit pour n ∈ℕ*, l’équation (En) : ⌊2x⌋= xn et Sn l’ensemble de ses solutions",
    "context": "Pour un réel a quelconque ⌊a⌋désigne la partie entière de a.",
    "options": {
      "A": "x solution de (En) implique 2x −1 < xn ⩽2x",
      "B": "Si n est pair et n ⩾4 : Sn =\n\u001a\n0 ; 2\n1\nn ; 3\n1\nn\n\u001b",
      "C": "Il existe un entier n ⩾4 pair tel que (En) admette au moins une solution dans ]−∞; 0[",
      "D": "Il existe une suite (xn)n avec xn ∈Sn telle que lim\nn→∞|xn| = +∞"
    },
    "correct": [
      "A"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "On sait que pour tout réel x, 2x − 1 < ⌊2x⌋ ⩽ 2x et donc, si x est solution, 2x − 1 < xn ⩽ 2x. A est vrai.\nSi n est pair, si x > 2, xn ≥ x2 > 2x ≥ ⌊2x⌋ et si x < 0, ⌊2x⌋ < 0 ⩽ xn. Donc, Sn ⊂ [0, 2] puis ℂ est faux. De même, D\nest faux car si (xn) est une suite telle, pour tout n ∈ ℕ*, xn ∈ Sn, alors la suite (x2n) est bornée puis la suite (|xn|) ne\ntend pas vers +∞.\nOn se place toujours dans le cas où n est pair.\nSi x ∈\n[\n0, 1 2 [ , ⌊2x⌋ = 0 puis xn = ⌊2x⌋ ⇔ xn = 0 ⇔ x = 0 ∈ [ 0, 1 2 [ .\nSi x ∈\n[ 1\n2 , 1\n[\n, ⌊2x⌋ = 1 puis xn = ⌊2x⌋ ⇔ xn = 1 ⇔ x = 1 /∈\n[ 1\n2 , 1\n[\n.\nSi x ∈\n[\n1, 3 2 [ , ⌊2x⌋ = 2 puis xn = ⌊2x⌋ ⇔ xn = 2 ⇔ x = 2 1 n ∈ [ 1, √ 2 [ ⊂ [ 1, 3 2 [ .\nSi x ∈\n[ 3\n2 , 2\n[\n, ⌊2x⌋ = 3 puis xn = ⌊2x⌋ ⇔ xn = 3 ⇔ x = 3 1 n /∈ [ 3 2 , 2 [ pour n ≥ 3.\nSi x = 2, xn = 2n > 4 = ⌊2x⌋ pour n ≥ 3. Pour n pair tel que n ≥ 4, Sn = { 0, 2 1 n } . Donc, B est faux.\nPARTIE IV",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-q08.webp"
  },
  {
    "id": "2024-q12",
    "year": 2024,
    "number": 12,
    "statement": "Soit l’équation différentielle xy′ + y = 0 d’ensemble de solutions SH sur ]0 ; +∞[",
    "context": "",
    "options": {
      "A": "SH =\n\u001a\nfλ : x 7→λ\nxe−x | λ ∈R\n\u001b",
      "B": "SH est un espace vectoriel de dimension 2",
      "C": "Si y ∈SH alors lim\nx→0y(x) = 0",
      "D": "y ∈SH ⇔xy′′ + 2y′ = 0"
    },
    "correct": [],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "Soit f une fonction dérivable sur ]0, +∞[.\n∀x > 0, xf ′(x) + f(x) = 0 ⇔ ∀x > 0, (xf) ′(x) = 0 ⇔ ∃λ ∈ R/ ∀x > 0, xf(x) = λ\n⇔ ∃λ ∈ R/ ∀x > 0, f(x) = λ x .\nSH =\n{\nx ↦→ λ x , λ ∈ ℝ } . A et B sont faux. Pour tout λ ∈ ℝ*, λ x ne tend pas vers 0 quand x tend vers 0. Donc, ℂ est faux.\nEnfin, sur ]0, +∞[, une constante non nulle vérifie xy ′′ + 2y ′ = 0 et ne vérifie pas xy ′ + y = 0. Donc, D est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-q11.webp"
  },
  {
    "id": "2024-q13",
    "year": 2024,
    "number": 13,
    "statement": "Soit f définie sur ] −2 ; 2[ par f(x) = arcsin\n(x\n2\n)\n. Une primitive F de f est définie sur ] −2 ; 2[\npar :",
    "context": "",
    "options": {
      "A": "F(x) = 2 arccos\n(x\n2\n)",
      "B": "F(x) =\n1\n2\ns\n1 −x2\n4",
      "C": "F(x) = x arcsin\n(x\n2\n)\n−2\ns\n1 + x2\n4",
      "D": "F(x) = x arcsin\n(x\n2\n)\n+ 2\ns\n1 −x2\n4"
    },
    "correct": [
      "D"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": true
    },
    "explanation": "Une intégration par parties fournit\n∫\nArcsin\n( x\n2\n)\ndx = x Arcsin\n( x\n2\n)\n−\n∫ x/2√\n1 − x2\n4\ndx = x Arcsin\n( x\n2\n)\n+ 2\n√\n1 − x2\n4 + C.\nD est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-q11.webp"
  },
  {
    "id": "2024-q14",
    "year": 2024,
    "number": 14,
    "statement": "Si y est une solution quelconque de xy′ + y = arcsin\n(x\n2\n)\nsur ]0 ; 2[ alors il existe λ ∈R tel que,\nau voisinage de 0, on ait",
    "context": "",
    "options": {
      "A": "y(x) = λ + 1\nx\n+ 3\n8x + o\nx2",
      "B": "y(x) = λ + 2\nx\n+ λ + λ\n2 x + λ2\n4 x2 + o\nx2",
      "C": "y(x) = λ + 2\nx\n+ 1\n4x + o\nx2",
      "D": "y(x) = λ + x + 1\n2x2 + o\nx2"
    },
    "correct": [
      "C"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "Soit f une fonction dérivable sur ]0, 2[.\n∀x ∈]0, 2[, xf ′(x) + f(x) = Arcsin ( x 2 ) ⇔ ∀x ∈]0, 2[, (xf) ′(x) = Arcsin ( x 2 )\n⇔ ∃λ ∈ R/ ∀x ∈]0, 2[, xf ′(x) = x Arcsin ( x 2 ) + 2 √ 1 − x2 4 + λ\n⇔ ∃λ ∈ R/ ∀x ∈]0, 2[, f ′(x) = Arcsin ( x 2 ) + 2 x √ 1 − x2 4 + λ x\nEnsuite, Arcsin\n( x\n2\n)\n=\nx→0\nx\n2 + o\n(\nx2) (la fonction x ↦→ Arcsin ( x 2 ) est impaire) et √ 1 − x2 4 = x→0 1 − x2 8 + o ( x3) . Donc,\nf(x) =\nx→0\nx\n2 + o\n(\nx2) + 2 x ( 1 − x2 8 + o ( x3)) + λ x = x→0 λ + 2 x + x 4 + o ( x2) .\nC est vrai et le reste est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-q11.webp"
  },
  {
    "id": "2024-q15",
    "year": 2024,
    "number": 15,
    "statement": "On en déduit que pour l’équation xy′ + y = arcsin\n(x\n2\n)",
    "context": "",
    "options": {
      "A": "Il n’y a aucune solution définie sur ] −2 ; 2[",
      "B": "Il y a une infinité de solutions définies sur ] −2 ; 2[",
      "C": "Il y a une unique solution définie sur R",
      "D": "Toute solution y définie ] −2 ; 2[ vérifie y′(0) = 1\n4"
    },
    "correct": [
      "D"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": true
    },
    "explanation": "De même, les solutions sur ] − 2, 0[ sont les fonctions de la forme x ↦→ Arcsin\n( x\n2\n)\n+ 2 x\n√\n1 − x2\n4 + λ x ,\nλ ∈ R. Soit f une éventuelle solution sur ] − 2, 2[. Nécessairement, il existe (λ, µ) ∈ ℝ² tel que\n∀x ∈] − 2, 2[, f(x) =\n\n\n\nArcsin\n( x\n2\n)\n+ 2 x\n√\n1 − x2\n4 + λ x si λ ∈]0, 2[\n0 si x = 0 (fourni par l’équation)\nArcsin\n( x\n2\n)\n+ 2 x\n√\n1 − x2\n4 + µ x si x ∈] − 2, 0[\n.\nRéciproquement, une telle fonction est solution de l’équation sur ] − 2, 2[ si et seulement si cette fonction est dérivable en\n0. Si λ ≠ −2, d’après la question précédente, |f(x)| ∼\nx→0+\n|λ + 2|\nx puis lim x→0+ |f(x)| = +∞. Dans ce cas, f n’est pas dérivable\nen 0. Donc, nécessairement λ = −2. De même, µ = −2 puis f est nécessairement la fonction f0 définie par :\n∀x ∈] − 2, 2[, f0(x) =\n\n\n\nArcsin\n( x\n2\n)\n+ 2 x\n(√\n1 − x2\n4 − 1\n)\nsi λ ∈] − 2, 0[∪]0, 2[\n0 si x = 0\n= Arcsin\n( x\n2\n)\n− x 2 1\n1 +\n√\n1 − x2\n4\n.\nLa fonction f0 étant dérivable en 0, f0 est solution de l’équation sur ] − 2, 2[. A et B sont faux. ℂ est faux car l’équation\nn’a pas de sens sur R. Enfin, d’après la question précédente, f0(x) = x→0\nx\n4 + o\n(\nx2) puis f ′ 0(0) = 1 4 . D est vrai.\nPARTIE V",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-q11.webp"
  },
  {
    "id": "2024-q16",
    "year": 2024,
    "number": 16,
    "statement": "Pour toute suite (un)n à termes dans ]0 ; 1[",
    "context": "",
    "options": {
      "A": "Les séries\nX\nn\nun et\nX\nn\nln(1 + un) sont de même nature",
      "B": "La série\nX\nn\nln(1−un) converge si et seulement si la suite des sommes partielles\nn\nX\nk=1\nln(1−\nuk) est majorée",
      "C": "Les séries\nX\nn\nun et\nX\nn\nun(1 −un) sont de même nature",
      "D": "Si\nX\nn\nun et\nX\nn\nln(1 + un) convergent alors\n+∞\nX\nn=0\nun =\n+∞\nX\nn=0\nln(1 + un)"
    },
    "correct": [
      "A"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "Pour n ∈ N, posons vn = ln (1 + un) de sorte que un = evn − 1. Si lim n→+∞ un = 0, alors lim n→+∞ vn =\nln(1 + 0) = 0 et si lim\nn→+∞\nvn = 0, alors lim n→+∞ un = e0 − 1 = 0.\nAinsi, si un ne tend pas vers 0, alors vn ne tend pas vers 0 et dans ce cas, les séries de termes généraux respectifs un et\nvn sont grossièrement divergentes et en particulier de même nature.\nSi un tend vers 0, alors vn ∼ n→+∞ un > 0 et encore une fois les séries de termes généraux respectifs un et vn sont de\nmême nature. A est vrai.\nPour tout n ∈ N, ln (1 − un) < 0 et donc la suite des sommes partielles\n( n∑\nk=0\nln (1 − uk)\n)\nn∈N\nest strictement décroissante.\nDonc, la série de terme général ln (1 − un) converge si et seulement si la suite des sommes partielles\n( n∑\nk=0\nln (1 − uk)\n)\nn∈N\nest minorée. B est faux.\nPour n ∈ ℕ*, posons un = 1 − 1 n2 . un ne tend pas vers 0 et donc la série de terme général un diverge grossièrement. Mais,\nun (1 − un) =\n(\n1 − 1 n2\n) 1\nn2 ∼ n→+∞\n1\nn2 > 0\npuis la série de terme général un (1 − un) converge. Donc, ℂ est faux. D est évidemment faux car pour x > 0, ln(1+x) < x.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-q15.webp"
  },
  {
    "id": "2024-q17",
    "year": 2024,
    "number": 17,
    "statement": "Pour a ∈]0 ; 1[ on pose pn(a) =\nn\nY\nk=0\n(\n1 + a2k)\net qn(a) =\nn\nY\nk=0\n(\n1 −a2k)",
    "context": "",
    "options": {
      "A": "lim\nn→+∞pn(a) = +∞car pn+1(a)\npn(a)\n> 1 pour tout n ∈N",
      "B": "(pn(a))n converge vers une limite l(a) ∈]1 ; +∞[ car (ln(pn(a)))n converge vers une\nlimite L(a) > 0",
      "C": "(qn(a)) tend vers 0",
      "D": "(qn(a)) tend vers une limite m(a) > 0"
    },
    "correct": [
      "B",
      "D"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": false,
      "D": true
    },
    "explanation": "Soit a ∈]0, 1[. Pour n ∈ N, pn+1(a) pn(a) = 1 + a2n+1 > 1. La suite (pn(a))n∈N est donc strictement\ncroissante. Mais ceci n’impose pas lim\nn→+∞\npn(a) = +∞. A est faux.\nPour n ∈ N, posons un = ln (pn+1(a)) − ln (pn(a)) = ln\n( pn+1(a)\npn(a)\n)\n= ln\n(\n1 + a2n+1\n)\n> 0. Puisque a ∈]0, 1[, a2n+1 =\ne−2n+1 ln(a) →\nn→+∞\n0\nln\n(\n1 + a2n+1 ) ∼\nn→+∞\na2n+1 =\nn→+∞\no\n( 1\nn2\n)\nd’après un théorème de croissances comparées car n2a2n+1 = e2n+1 ln(a)2 ln(n).\nDonc, la série de terme général ln (pn+1(a)) − ln (pn(a)) converge. On sait alors que la suite (ln (pn(a)))n∈N converge\nvers un certain réel que l’on note L(a). De plus, la suite (pn(a))n∈N étant strictement croissante,\nL(a) ≥ ln (p0(a)) = ln(1 + a) > 0.\nMais alors pn(a) = eln(pn (a)) → n→+∞ l(a) = eL(a) > 1. B est vrai.\nPar un raisonnement analogue, la suite (ln (qn(a))) converge vers un réel M(a) < 0 puis la suite (qn(a)) converge vers\nun réel m(a) = eM(a) ∈]0, 1[. ℂ est faux et D est vrai.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-q15.webp"
  },
  {
    "id": "2024-q18",
    "year": 2024,
    "number": 18,
    "statement": "",
    "context": "Pour a ∈]0 ; 1[ on pose pn(a) =\nn\nY\nk=0\n(\n1 + a2k)\net qn(a) =\nn\nY\nk=0\n(\n1 −a2k)",
    "options": {
      "A": "pn(a) × qn(a) = qn+1(a)",
      "B": "lim\nn→+∞pn(a) = 1 + a\n1 −a",
      "C": "Pour tout n ⩾3, qn(a) admet un développement limité à l’ordre 5 lorsque a tend vers\n0 qui s’écrit qn(a) = 1 −a −a2 + a3 −a4 + a5 + o(a5)",
      "D": "Pour tout n ⩾3, qn(a) admet un développement limité à l’ordre 5 lorsque a tend vers\n0 qui s’écrit qn(a) = 1 −a + a2 −a3 + a4 −a5 + o(a5)"
    },
    "correct": [
      "C"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "pn(a) × qn(a) =\nn∏\nk=0\n(\n1 + a2k )( 1 − a2k ) = n∏\nk=0\n(\n1 −\n(\na2k )) = n∏\nk=0\n(\n1 − a2k+1 ) = n+1∏\nk=1\n(\n1 − a2k ) =\nqn+1(a)\n1 − a . A est faux. Ensuite, pour tout n ∈ N, pn(a) = qn+1(a) qn(a) × 1 1 − a . Puisque lim n→+∞ qn(a) = m(a) > 0,\nlim\nn→+∞\npn(a) = m(a) m(a) × 1 1 − a = 1 1 − a .\nB est faux. Soit n ≥ 3.\nqn(a) = a→0 (1 − a)\n(\n1 − a2)( 1 − a4) n∏\nk=3\n(\n1 + o\n(\na5)) =\na→0\n(1 − a)\n(\n1 − a2)( 1 − a4)( 1 + o ( a5))\n=\na→0\n(1 − a)\n(\n1 − a2)( 1 − a4) + o ( a5) =\na→0\n(\n1 − a − a2 + a3)( 1 − a4) + o ( a5)\n=\na→0\n1 − a − a2 + a3 − a4 + a5 + o ( a5) .\nC est vrai et D est faux.\nPARTIE VI",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-statement-q17.webp"
  },
  {
    "id": "2024-q19",
    "year": 2024,
    "number": 19,
    "statement": "Soit P = X5 −3X4 + 5X3 −7X2 + 6X −2",
    "context": "",
    "options": {
      "A": "1 est racine de P avec une multiplicité de 3",
      "B": "P admet plusieurs racines réelles distinctes",
      "C": "Le reste de la division euclidienne de P par X2 −1 est ℝ = 12X −12",
      "D": "Le reste de la division euclidienne de P par X2 −1 est ℝ = 2X2 −3X + 1"
    },
    "correct": [
      "A",
      "C"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": true,
      "D": false
    },
    "explanation": "P(1) = 1 − 3 + 5 − 7 + 6 − 2 = 0, P ′(1) = 5 − 12 + 15 − 14 + 6 = 0 et P ′′(1) = 20 − 36 + 30 − 14 = 0.\nDonc, 1 est racine de P d’ordre au moins 3. P(4)(1) = 120 − 72 = 48 ≠ 0. Donc, 1 est racine de P d’ordre 3 exactement.\nA est vrai. Ensuite, (X − 1)3 = X3 − 3X2 + 3X − 1 puis\nP =\n(\nX3 − 3X2 + 3X − 1 )( X2 + 2 ) .\nLe polynôme X2 + 2 n’a pas de racine réelle et donc 1 est l’unique racine réelle de P. B est faux. Ensuite,\nX5 − 3X4 + 5X3 − 7X2 + 6X − 2 = ( X2 − 1 )( X3 − 3X2 + 6X − 10 ) + 12X − 12\navec deg(12X − 12) < deg\n(\nX2 − 1 ) . ℂ est vrai et D est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-q18.webp"
  },
  {
    "id": "2024-q20",
    "year": 2024,
    "number": 20,
    "statement": "Pour n ∈N on pose En = {P ∈R[X] | ∀k ∈J0 ; nK P k(1) = 1}",
    "context": "",
    "options": {
      "A": "Pour tout n ∈ℕ*, P ∈En ⇔En−1",
      "B": "P ∈En si et seulement si le reste ℝ de la division euclidienne de P par (X −1)n+1\nappartient à En",
      "C": "P0 =\nn\nX\nk=0\n(X −1)k\nk!\nest l’unique élément de En",
      "D": "Fn = {P −P0 | P ∈En} est un espace vectoriel"
    },
    "correct": [
      "B",
      "C",
      "D"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": true,
      "D": true
    },
    "explanation": "Soit P ∈ R[X]. La division euclidienne de P par (X − 1)n+1 s’écrit P = Q × (X − 1)n+1 + ℝ avec\n(Q, R) ∈ (R[X])2 et deg(R) ⩽ n. Le nombre 1 est racine d’ordre n + 1 du polynôme Q × (X − 1)n+1 est donc racine au\nmoins une fois des polynômes\n(\nQ × (X − 1)n+1)(k) pour 0 ⩽ k ⩽ n. Par suite,\n∀k ∈ /llbracket0, n/rrbracket, Pk(1) = ( Q × (X − 1)n+1)(k) (1) + R(k)(1) = R(k)(1)\npuis\n(\n∀k ∈ /llbracket0, n/rrbracket, P(k)(1) = 1 ) ⇔ ( ∀k ∈ /llbracket0, n/rrbracket, R(k)(1) = 1 ) . B est vrai.\nD’après la formule de Taylor, si P est un polynôme de degré inférieur ou égal à n, P =\nn∑\nk=0\nP(k)(1)\nk! (X − 1)k puis, la\nfamille\n(\n(X − 1)k) 0⩽k⩽n étant libre,\nP ∈ En ⇔ ∀k ∈ /llbracket0, n/rrbracket, P(k)(1) k! = 1 k! ⇔ P = P0.\nC est donc vrai. A et D sont donc nécessairement faux. A est faux car P ′ ∈ En−1 ⁄⇒ P(0)(1) = 1.Mais malheureusement\nD est vrai. En eﬀet, 0 = P0 − P0 ∈ Fn et si (P, Q) ∈ (En)2 et (λ, µ) ∈ ℝ² car\nλ (P − P0) + µ (Q − P0) = λP + µQ − (λ + µ − 1)P0 − P0\noù de plus le polynôme λP + µQ − (λ + µ − 1)P0 est dans En car, pour tout k ∈ /llbracket0, n/rrbracket,\n(λP + µQ − (λ + µ − 1)P0)(k) (1) = λ + µ − (λ + µ − 1) = 1.\nPARTIE VII",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-q18.webp"
  },
  {
    "id": "2024-q21",
    "year": 2024,
    "number": 21,
    "statement": "Soit F = {(x; y; z) ∈ℝ³ | x −y −z = 0} et G = {(x; y; z) ∈ℝ³ | x + y −z = 0}",
    "context": "Dans cette partie E est un espace vectoriel non trivial. Pour une famille (x1, x2, ..., xn) de\nvecteurs de E, on note V ect(x1, x2, ..., xn) l’espace vectoriel engendré par cette famille ; L(E)\nest l’ensemble des endomorphismes de E et IdE est l’application identité de E dans E. On note\nMn(R) l’ensemble des matrices carrées d’ordre n à coefficients réels et GLn(R) l’ensemble des\nmatrices de Mn(R) qui sont inversibles. Pour toute M ∈Mn(R), det(M) est le déterminant de\nM et rg(M) est le rang de M. La matrice In est la matrice identité de Mn(R).",
    "options": {
      "A": "F ∪G est un espace vectoriel de dimension 3",
      "B": "F ∩G est un espace vectoriel de base ((2; 0; 2))",
      "C": "F + G = ℝ³",
      "D": "Pour tout (a; b; c) ∈F \\ {0}, V ect((a; b; c)) et G sont supplémentaires dans ℝ³"
    },
    "correct": [
      "B",
      "C"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": true,
      "D": false
    },
    "explanation": "Soit u = (1, 1, 0) ∈ F ⊂ F ∪ G et v = (0, 1, 1) ∈ G ⊂ F ∪ G. u + v = (1, 2, 1) /∈ F car 1 − 2 − 1 ≠ 0 et\nu + v /∈ G car 1 + 2 − 1 ≠ 0. Donc, u + v /∈ F ∪ G. F ∪ G n’est pas un sous-espace vectoriel de ℝ³ et donc A est faux.\nSoit (x, y, z) ∈ ℝ³. (x, y, z) ∈ F ∩ G ⇔\n{\nx − y − z = 0\nx + y − z = 0 ⇔\n{\n2y = 0 (II − I)\nx − z = 0 ⇔\n{\ny = 0 (II − I)\nz = x . Donc,\nF ∩ G = {(x, 0, x), x ∈ R}. F ∩ G est une droite vectorielle. Cette droite est engendrée par n’importe quel vecteur non nul\nde F ∩ G comme (2, 0, 2) par exemple. B est vrai.\nF et G sont des plans vectoriels. D’après la relation de Grassman, dim(F+G) = dim(F)+dim(G)−dim(F∩G) = 2+2−1 =\n3 = dim\n(\nℝ³) < +∞. Donc, F + G = ℝ³. ℂ est vrai.\nu = (1, 0, 1) est un vecteur non nul de F. Soit D = Vect(u). Puisque u ∈ G, D ∩ G ≠ {0} et donc D et G ne sont pas\nsupplémentaires. D est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-q20.webp"
  },
  {
    "id": "2024-q22",
    "year": 2024,
    "number": 22,
    "statement": "Pour t ∈R, Mt =\n⎛\n⎜\n⎝\n1\nt\n2\n1\n2\nt\nt\n4\n4\n⎞\n⎟\n⎠",
    "context": "Dans cette partie E est un espace vectoriel non trivial. Pour une famille (x1, x2, ..., xn) de\nvecteurs de E, on note V ect(x1, x2, ..., xn) l’espace vectoriel engendré par cette famille ; L(E)\nest l’ensemble des endomorphismes de E et IdE est l’application identité de E dans E. On note\nMn(R) l’ensemble des matrices carrées d’ordre n à coefficients réels et GLn(R) l’ensemble des\nmatrices de Mn(R) qui sont inversibles. Pour toute M ∈Mn(R), det(M) est le déterminant de\nM et rg(M) est le rang de M. La matrice In est la matrice identité de Mn(R).",
    "options": {
      "A": "det(Mt) = 0 ⇔t = −4",
      "B": "∀t ∈R, rg(Mt) ∈{2 ; 3}",
      "C": "Si t = 0, Mt est inversible",
      "D": "Il existe un réel t tel que dim(Ker(Mt)) = 2"
    },
    "correct": [
      "C",
      "D"
    ],
    "truth": {
      "A": false,
      "B": false,
      "C": true,
      "D": true
    },
    "explanation": "En développant suivant la première colonne,\ndet (Mt) =\n⏐⏐⏐⏐⏐⏐ 1 t 2 1 2 t t 4 4 ⏐⏐⏐⏐⏐⏐ = 1 × (8 − 4t) − (4t − 8) + t ( t2 − 4 ) = −8(t − 2) + t(t − 2)(t + 2)\n= (t − 2)(t(t + 2) − 8) = (t − 2)\n(\nt2 + 2t − 8 ) = (t − 2)(t + 4)(t − 2) = (t − 2)2(t + 4).\nPar suite, det (Mt) = 0 ⇔ t ∈ {2, −4}. A est faux. Si t = 0, det (Mt) ≠ 0 et donc M0 ∈ GL3(R). ℂ est vrai.\nrg (M2) = rg\n⎛\n⎝\n1 2 2\n1 2 2\n2 4 4\n⎞\n⎠ = 1 car C1 ≠ 0, C2 = 2C1 et C3 = 2C1 (en notant C1, C2 et C3 les colonnes de M2). B est\nfaux. D’après le théorème du rang, dim (Ker (M2)) = 3 − rg (M2) = 2. Donc D est vrai.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-q20.webp"
  },
  {
    "id": "2024-q23",
    "year": 2024,
    "number": 23,
    "statement": "Le système d’inconnues x, y, z :\n\n\n\n\n\n\n\nx + ty + 2z = a\nx + 2y + tz = b\ntx + 4y + 4z = c",
    "context": "Dans cette partie E est un espace vectoriel non trivial. Pour une famille (x1, x2, ..., xn) de\nvecteurs de E, on note V ect(x1, x2, ..., xn) l’espace vectoriel engendré par cette famille ; L(E)\nest l’ensemble des endomorphismes de E et IdE est l’application identité de E dans E. On note\nMn(R) l’ensemble des matrices carrées d’ordre n à coefficients réels et GLn(R) l’ensemble des\nmatrices de Mn(R) qui sont inversibles. Pour toute M ∈Mn(R), det(M) est le déterminant de\nM et rg(M) est le rang de M. La matrice In est la matrice identité de Mn(R).",
    "options": {
      "A": "admet une solution unique ou une infinité de solutions suivant la valeur de t",
      "B": "admet des solutions lorsque t = −4 si et seulement si 2a + 2b + c = 0",
      "C": "admet des solutions lorsque t = 2 si et seulement si a = b = 1 et c = 2",
      "D": "admet un ensemble de solutions qui est toujours un espace vectoriel s’il est non vide"
    },
    "correct": [
      "B"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": false,
      "D": false
    },
    "explanation": "Le déterminant du système (S) est det (Mt). det(S) ≠ 0 ⇔ t /∈ {2, −4}. Si t /∈ {2, −4}, (S) est un système\nde Cramer et donc (S) admet un triplet solution et un seul.\nSi t = 2, (S) ⇔\n\n\n\nx + 2y + 2z = a\nx + 2y + 2z = b\nx + 2y + 2z = c 2 ⇔ x + 2y + 2z = a et a = b = c 2 . Si les égalités a = b = c 2 ne sont pas vérifiées (c’est\nle cas par exemple pour (a, b, c) = (1, 0, 0)), alors (S) n’a pas de solution. Donc, A est faux. Si les égalités sont vérifiées,\n(c’est le cas pour (a, b, c) = (0, 0, 0) par exemple), alors l’ensemble des solutions de (S) est le plan aﬃne d’équation\nx + 2y + 2z = a. ℂ est faux.\nD est faux car l’ensemble des solutions de (S) n’est un espace vectoriel que quand (a, b, c) = (0, 0, 0) (sinon le triplet\n(0, 0, 0) n’est pas solution de (S)) et pour (a, b, c) = (1, 1, 2) par exemple, l’ensemble des solutions n’est ni vide, ni un\nespace vectoriel.\nSi t = −4,\n(S) ⇔\n\n\n\nx − 4y + 2z = a\nx + 2y − 4z = b\n−4x + 4y + 4z = c\n⇔\n\n\n\nx = 4y − 2z + a\n(4y − 2z + a) + 2y − 4z = b\n−4(4y − 2z + a) + 4y + 4z = c\n⇔\n\n\n\nx = 4y − 2z + a\n6y − 6z = −a + b\n−12y + 12z = 4a + c\n⇔\n\n\n\nz = y + a − b 6\nx = 4y − 2\n(\ny + a − b 6 ) + a\n2(a − b) = 4a + c\n(S) a des solutions ⇔ 2(a − b) = 4a + c ⇔ 2a + 2b + c = 0. B est vrai.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-statement-q22.webp"
  },
  {
    "id": "2024-q24",
    "year": 2024,
    "number": 24,
    "statement": "Pour tous hyperplans H1, H2, H3 deux à deux distincts d’un espace vectoriel E de dimension\nd > 3",
    "context": "Dans cette partie E est un espace vectoriel non trivial. Pour une famille (x1, x2, ..., xn) de\nvecteurs de E, on note V ect(x1, x2, ..., xn) l’espace vectoriel engendré par cette famille ; L(E)\nest l’ensemble des endomorphismes de E et IdE est l’application identité de E dans E. On note\nMn(R) l’ensemble des matrices carrées d’ordre n à coefficients réels et GLn(R) l’ensemble des\nmatrices de Mn(R) qui sont inversibles. Pour toute M ∈Mn(R), det(M) est le déterminant de\nM et rg(M) est le rang de M. La matrice In est la matrice identité de Mn(R).",
    "options": {
      "A": "H1 ⊕H2 = H1 ⊕H3 = H2 ⊕H3 = E",
      "B": "H1 + (H2 ∩H3) = E",
      "C": "dim(H1 ∩H2 ∩H3) = d −3",
      "D": "dim(H1 ∩H2 ∩H3) = d −2"
    },
    "correct": [],
    "truth": {
      "A": false,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "H1 ⊂ H1 + H2 ⊂ E puis dim (H1 + H2) ∈ {d − 1, d}. Plus précisément,\ndim (H1 + H2) = d − 1 ⇔ H1 + H2 = H1 ⇔ H2 ⊂ H1 ⇔ H1 = H2\n(car H1 et H2 ont mêmes dimensions finies). Puisque H1 et H2 sont distincts, dim (H1 + H2) = d = dim(E) < +∞ puis\nH1 + H2 = E (et de même, E = H1 + H3 = H2 + H3). Mais alors,\ndim (H1 ∩ H2) = dim (H1) + dim (H2) − dim (H1 + H2) = 2(d − 1) − d = d − 2,\n(et de même dim (H1 ∩ H3) = dim (H2 ∩ H3) = d − 2). En particulier , dim (H1 ∩ H2) > 0 puis H1 ∩ H2 ≠ {0}. Donc, A\nest faux.\nB et ℂ sont équivalents car :\nE = H1 + (H2 ∩ H3) ⇔ dim(E) = dim (H1 + (H2 ∩ H3)) ⇔ d = d − 1 + d − 2 − dim (H1 ∩ H2 ∩ H3)\n⇔ dim (H1 ∩ H2 ∩ H3) = d − 3.\nSi E = Rn, si H1 (rep. H2, H3) est l’hyperplan d’équation x1 = 0 (resp. x2 = 0, x3 = 0) alors H1, H2 et H3 sont trois\nhyperplans deux à deux distincts et H1 ∩ H2 ∩ H3, qui a pour système d’équations x1 = x2 = x3 = 0, est de dimension\nd − 3. Donc, D est faux.\nSi E = Rn, si H1 (rep. H2, H3) est l’hyperplan d’équation x1 = 0 (resp. x2 = 0, x1 + x2 = 0) alors H1, H2 et H3 sont trois\nhyperplans deux à deux distincts et H1 ∩ H2 ∩ H3, qui a pour système d’équations x1 = x2 = 0, est de dimension d − 2.\nDonc, B et ℂ sont faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-q20.webp"
  },
  {
    "id": "2024-q25",
    "year": 2024,
    "number": 25,
    "statement": "f ∈L(E) vérifie f̸ = 0 et f ◦f = 2f",
    "context": "Dans cette partie E est un espace vectoriel non trivial. Pour une famille (x1, x2, ..., xn) de\nvecteurs de E, on note V ect(x1, x2, ..., xn) l’espace vectoriel engendré par cette famille ; L(E)\nest l’ensemble des endomorphismes de E et IdE est l’application identité de E dans E. On note\nMn(R) l’ensemble des matrices carrées d’ordre n à coefficients réels et GLn(R) l’ensemble des\nmatrices de Mn(R) qui sont inversibles. Pour toute M ∈Mn(R), det(M) est le déterminant de\nM et rg(M) est le rang de M. La matrice In est la matrice identité de Mn(R).",
    "options": {
      "A": "Cela revient à f = 2IdE",
      "B": "Ker(f) ∩Im(f) = {0}",
      "C": "f(x) = x ⇔x ∈Im(f)",
      "D": "Il existe un réel λ̸ = 0 tel que λf soit une projection"
    },
    "correct": [
      "B",
      "D"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": false,
      "D": true
    },
    "explanation": "Soit p = 1 2 f. p2 = ( 1 2 f ) ◦ ( 1 2 f ) = 1 4 f2 = 1 2 f = p. Donc, D est vrai. On sait que Ker(p) ∩ Im(p) = {0}.\nMais alors, puisque Ker(f) = Ker(2p) = Ker(p) et Im(f) = Im(2p) = Im(p), Ker(f) ∩ Im(f) = {0}. B est vrai.\nEn prenant pour p une projection non nulle distincte de l’identité de E (ce qui est possible si dim(E) ≥ 2), f2 = 4p2 =\n4p = 2f mais f = 2p ≠ 2IdE. Donc, A est faux. Ensuite, pour tout x de E, f(f(x)) = 2f(x) ou encore, pour tout y ∈ Im(f),\nf(y) = 2y. Comme Im(f) ≠ {0}, il existe y ≠ 0 dans Im(f). Pour cet y, f(y) = 2y ≠ y. ℂ est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-q20.webp"
  },
  {
    "id": "2024-q26",
    "year": 2024,
    "number": 26,
    "statement": "Soit ℕ ∈Mn(R) telle que N̸ = 0, N3 = 0 et A = In + N",
    "context": "Dans cette partie E est un espace vectoriel non trivial. Pour une famille (x1, x2, ..., xn) de\nvecteurs de E, on note V ect(x1, x2, ..., xn) l’espace vectoriel engendré par cette famille ; L(E)\nest l’ensemble des endomorphismes de E et IdE est l’application identité de E dans E. On note\nMn(R) l’ensemble des matrices carrées d’ordre n à coefficients réels et GLn(R) l’ensemble des\nmatrices de Mn(R) qui sont inversibles. Pour toute M ∈Mn(R), det(M) est le déterminant de\nM et rg(M) est le rang de M. La matrice In est la matrice identité de Mn(R).",
    "options": {
      "A": "Pour tout k ∈ℕ*, Ak ∈V ect(In, A, A2)",
      "B": "A est inversible et A−1 = A2 + 3A + In",
      "C": "A4 = In + 4N + 8N2",
      "D": "Il existe un unique X =\n⎛\n⎜\n⎝\nx1\n...\nxn\n⎞\n⎟\n⎠∈Mn,1(R) tel que AX = X"
    },
    "correct": [
      "A"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "A = In + ℕ fournit A2 = In + 2N + N2 (car In et ℕ commutent). Donc, Vect ( In, A, A2) ⊂\nVect\n(\nIn, N, N2) . Mais on a aussi ℕ = A − In puis N2 = A2 − 2A + In et donc Vect ( In, N, N2) ⊂ Vect ( In, A, A2) .\nFinalement, Vect\n(\nIn, A, A2) = Vect ( In, N, N2) .\nPuisque In et ℕ commutent, pour k ∈ ℕ*, le binôme de Newton fournit Ak =\nk∑\ni=0\n(k\ni\n)\nNi = In + kN + k(k − 1) 2 N2 car\npour i ≥ 3, Ni = 0. Donc, pour k ∈ ℕ*, Ak ∈ Vect ( In, N, N2) = Vect ( In, A, A2) . A est vrai. Ensuite,\nA4 = (In + N)4 = In + 4N + 6N2 + 4N3 + N4 = In + 4N + 6N2 ≠ In + 4N + 8N2 si N2 ≠ 0.\nDonc, ℂ est faux. Ensuite, A\n(\nIn − ℕ + N2) = (In + N) ( In − ℕ + N2) = In + N3 = In. Donc, A est inversible et\nA−1 = In − ℕ + N2 = In − (A − In) + ( A2 − 2A + In ) = A2 − 3A + 3In.\nEnsuite, A2 − 3A + 3In = A2 + 3A + In ⇔ 6A = 2In ⇔ 3 (In + N) = In ⇔ ℕ = − 2 3 In. − 2 3 In n’est pas nilpotente et donc\nA2 − 3A + 3In ≠ A2 + 3A + In puis B est faux.\nSoit X ∈ Mn,1(R). AX = X ⇔ (A − In) X = 0 ⇔ NX = 0 ⇔ X ∈ Ker(N). Ker(N) est un sous-espace vectoriel diﬀérent\n{0} (N étant nilpotente et en particulier non inversible) de Mn,1(R). Ker(N) est donc constitué d’une infinité de vecteurs\npuis D est faux.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-q20.webp"
  },
  {
    "id": "2024-q27",
    "year": 2024,
    "number": 27,
    "statement": "Soit A = P\n⎛\n⎜\n⎝\n1\n−1\n2\n0\n1\n1\n0\n0\n1\n⎞\n⎟\n⎠P −1 où P ∈GL3(R)",
    "context": "Dans cette partie E est un espace vectoriel non trivial. Pour une famille (x1, x2, ..., xn) de\nvecteurs de E, on note V ect(x1, x2, ..., xn) l’espace vectoriel engendré par cette famille ; L(E)\nest l’ensemble des endomorphismes de E et IdE est l’application identité de E dans E. On note\nMn(R) l’ensemble des matrices carrées d’ordre n à coefficients réels et GLn(R) l’ensemble des\nmatrices de Mn(R) qui sont inversibles. Pour toute M ∈Mn(R), det(M) est le déterminant de\nM et rg(M) est le rang de M. La matrice In est la matrice identité de Mn(R).",
    "options": {
      "A": "(A −I3)2 = 0",
      "B": "Il existe un unique k ∈ℕ*tel que Ak = P\n⎛\n⎜\n⎝\n1\na\n0\n0\n1\nb\n0\n0\n1\n⎞\n⎟\n⎠P −1 avec a et b non nuls",
      "C": "Si M = P(A −I3)P −1 alors M3 = 0",
      "D": "Pour tout k ∈ℕ*, Ak = P\n⎛\n⎜\n⎝\n1\n−k\nk + 1\n0\n1\nk\n0\n0\n1\n⎞\n⎟\n⎠P −1"
    },
    "correct": [
      "B",
      "C"
    ],
    "truth": {
      "A": false,
      "B": true,
      "C": true,
      "D": false
    },
    "explanation": "Soit T =\n⎛\n⎝\n1 −1 2\n0 1 1\n0 0 1\n⎞\n⎠ de sorte que A = PTP−1 puis P (T − I3) P−1 = PTP−1 − I3 = A − I3.\n(T − I3)2 = (−E1,2 + 2E1,3 + E2,3) (−E1,2 + 2E1,3 + E2,3) = −E1,3\npuis (T − I3)3 = −E1,3 (−E1,2 + 2E1,3 + E2,3) = 0. Ensuite, (A − I3)2 = ( P (T − I3) P−1)2 = P (T − I3)2 P−1. (T − I3)2 ≠\n0 (car P et P−1 sont inversibles) et donc (A − I3)2 ≠ 0. A est faux.\nSi M = P (A − I3) P−1 = P2 (T − I3) P−2, alors M3 = ( P2 (T − I3) P−2)3 = P2 (T − I3)3 P−2 = 0. ℂ est vrai.\nPosons ℕ = T − I3 de sorte que T = I3 + ℕ avec N2 = −E1,3 et N3 = 0. Pour k ∈ ℕ*, Ak = PT kP−1 avec\nT k = I3 + kN + k(k − 1) 2 N2 =\n⎛\n⎝\n1 0 0\n0 1 0\n0 0 1\n⎞\n⎠ + k\n⎛\n⎝\n0 −1 2\n0 0 1\n0 0 0\n⎞\n⎠ + k(k − 1) 2\n⎛\n⎝\n0 0 −1\n0 0 0\n0 0 0\n⎞\n⎠\n=\n⎛\n⎝\n1 −k 2k − k(k−1) 2\n0 1 k\n0 0 1\n⎞\n⎠ =\n⎛\n⎝\n1 −k k(5−k) 2\n0 1 k\n0 0 1\n⎞\n⎠ .\nDonc, D est faux. Enfin, pour k ∈ ℕ*, le coeﬃcient ligne 1, colonne 3 de Ak est nul si et seulement si k = 5. Donc, B est\nvrai.",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-q20.webp"
  },
  {
    "id": "2024-q28",
    "year": 2024,
    "number": 28,
    "statement": "Soit le déterminant D(a, b, c) =\n\na\nb\nab\na\nc\nac\nb\nc\nbc\n\n. Pour tous réels a, b, c on a :",
    "context": "Dans cette partie E est un espace vectoriel non trivial. Pour une famille (x1, x2, ..., xn) de\nvecteurs de E, on note V ect(x1, x2, ..., xn) l’espace vectoriel engendré par cette famille ; L(E)\nest l’ensemble des endomorphismes de E et IdE est l’application identité de E dans E. On note\nMn(R) l’ensemble des matrices carrées d’ordre n à coefficients réels et GLn(R) l’ensemble des\nmatrices de Mn(R) qui sont inversibles. Pour toute M ∈Mn(R), det(M) est le déterminant de\nM et rg(M) est le rang de M. La matrice In est la matrice identité de Mn(R).",
    "options": {
      "A": "D(a, b, c) = D(c, b, a)",
      "B": "D(a, b, c) = 0 ⇔a = b ou b = c",
      "C": "D(a, b, c) = (a −c)(b −c)c",
      "D": "D(a, b, c) = (a −b)(b −c)(c −a)"
    },
    "correct": [
      "A"
    ],
    "truth": {
      "A": true,
      "B": false,
      "C": false,
      "D": false
    },
    "explanation": "En développant suivant la première colonne,\nD(a, b, c) =\n⏐⏐⏐⏐⏐⏐ a b ab a c ac b c bc ⏐⏐⏐⏐⏐⏐ = a ( bc2 − ac2) − a ( b2c − abc ) = ac2(b − a) − abc(b − a)\n= ac(b − a)(c − b).\nC et D sont faux. Ensuite, si a = 0, b ≠ 0 et c ≠ b (et donc a ≠ b et c ≠ b), D(a, b, c) = 0. Donc, B est faux. Enfin,\nD(c, b, a) = ca(b − c)(a − b) = ac(b − a)(c − b) = D(a, b, c). Donc, A est vrai.\nPARTIE VIII",
    "source": "https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf",
    "contextImage": "contexts/2024-q20.webp"
  }
];
