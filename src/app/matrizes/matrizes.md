# 1 Matrizes e Sistemas Lineares
## 1.1 Matrizes
### 1.1.1 Operações com Matrizes
<b style="color: red;">Definição 1.3:</b> O produto de duas matrizes, tais que o número de colunas da primeira matriz é igual ao número de linhas da segunda, $A = (a_{ij})_{m\times p}$ e $B = (b_{ij})_{p\times n}$ é definido pela matriz $m\times n$
$$
C=AB
$$
obtida da seguinte forma:
$$
c_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+...+a_{ip}b_{pj} \tag{1.1}
$$
para $i=1,...,m$ e $j=1,...,n$, Escrevemos também $[AB]_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+...+a_{i\mathbf{p}}b_{\mathbf{p}j}$.
A equação (1.1) pode ser escrita de forma compacta usando a notação de somatório.
$$
[AB]_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+...+a_{ip}b_{p}j=\sum_{k=1}^pa_{ik}b_{kj}
$$
<b style="color: red;">Definição 1.4:</b> A transposta de uma matriz $A=(a_{ij})_{m\times n}$ é definida pela matriz $n\times m$
$$
B=A^t
$$
obtida trocando-se as linhas com as colunas, ou seja,
$$
b_{ij}=a{ji}
$$
para $i=1,...,n$ e $j=1,...m$. Escrevemos também $[A^t]_{ij}=a{ji}$

### 1.1.3 Propriedades da Álgebra Matricial

<b style="color: red;">Teorema 1.1:</b> Sejam, $A$, $B$ e $C$ matrizes com tamanhos apropriados, $\alpha$ e $\beta$ escalares, São válidas as seguintes propriedades para as operações matriciais:

<b style="color: red;">(a)</b> (comutatividade) $A+B=B+A$

<b style="color: red;">(b)</b> (comutatividade) $A+(B+B)=(A+B)+C$

<b style="color: red;">(c)</b> (elemento neutro) A matriz $\overline{0}, m|\times n$, definida por $[\overline{0}]_{ij}=0$, para $i=1,...,m$, $j=1,...,n$ é tal que
$$
A+\overline{0}=A
$$

<b style="color: red;">(d)</b> (elemento simétrico) Para cada matriz $A$, existe uma única matriz $-A$, definida por $[-A]_{ij}=-a_{ij}$ tal que
$$
A+(-A)=\overline{0}
$$

<b style="color: red;">(e)</b> (associatividade) $\alpha (\beta A)=(\alpha \beta )A$

<b style="color: red;">(f)</b> (distribuitividade) $(\alpha +\beta )A=\alpha A+\beta A$

<b style="color: red;">(g)</b> (distribuitividade) $\alpha(A+B)=\alpha A+\alpha B$

<b style="color: red;">(h)</b> (associatividade) $A(BC)=(AB)C$

<b style="color: red;">(i)</b> (elemento neutro) Para cada inteiro positivo $p$ a matriz, $p\times p$
$$
I_p=\begin{bmatrix}
1 & 0 & \ldots & 0 \\
0 & 1 & \ldots & 0 \\
\vdots &   & \ddots & \vdots \\
0 & 0 & \ldots & 1
\end{bmatrix}
$$
chamada <b>matriz identidade</b> é tal que
$$
AI_n=I_mA=A, \text{ para toda matriz }A=(a_{ij})_{m\times n}
$$

<b style="color: red;">(j)</b> (distributividade) $A(B+C)=AB+AC$ e $(B+C)A=BA+CA$

<b style="color: red;">(k)</b> $\alpha (AB)=(\alpha A)B=A(\alpha B)$

<b style="color: red;">(l)</b> $(A^t)^t=A$ 

<b style="color: red;">(m)</b> $(A+B)^t=A^t+B^t$

<b style="color: red;">(n)</b> $(\alpha A)^t=\alpha A^t$

<b style="color: red;">(o)</b> $(AB)^t=B^tA^t$

## 1.2 Sistema de Equações Lineares
<b style="color: red;">Definição 1.5:</b> Uma <b>operação elementar sobre as linhas</b> de uma matriz é uma das seguintes operações:

<b style="color: red;">(a)</b> Trocar a posição de duas linhas da matriz

<b style="color: red;">(a)</b> Multiplicar uma linha da matriz por um escalar diferente de zero

<b style="color: red;">(a)</b> Somar a uma linha da matriz um múltiplo escalar de outra linha

### 1.2.1 Método de Gauss-Jordan

<b style="color: red;">Definição 1.6:</b> Uma matriz $A=(a_{ij})_{m\times n}$ está na forma escalonada reduzida quando satisfaz as seguintes condições:

<b style="color: red;">(a)</b> Todas as linhas nulas (formadas inteiramente por zeros) ocorrem abaixo das linhas não nulas

<b style="color: red;">(a)</b> O <b>pivô</b> (1° Elemento não nulo de uma linha) de cada linha não nula é igual a 1

<b style="color: red;">(a)</b> O pivô de cada linha não nula ocorre à direita do pivô da linha anterior

<b style="color: red;">(a)</b> Se uma coluna contém um pivô, então todos os seus outros elementos são iguais a zero.

### 1.2.2 Matrizes Equivalentes por Linhas
<b style="color: red;">Definição 1.7:</b> Uma matriz $A = (a_{ij})_{m\times n}$ é equivalente por linhas a uma matriz $B = (b_{ij})_{m\times n}$, se $B$ pode ser obtida de $A$ aplicando-se uma seq¨uˆencia de operações elementares sobre as suas linhas.

### Apêndice I: Notação de Somatório
<b style="color: red;">(a)</b> O índice do somatório é uma varíaval muda que pode ser substituída por qualquer letra:
$$
\sum_{i=1}^nf_i=\sum_{j=i}^nf_i
$$ 
<b style="color: red;">(b)</b> O somatório de uma soma pode ser escrito como uma soma de dois somatórios:
$$
\sum_{i=1}^n(f_i+g_i)=\sum_{i=1}^nf_i+\sum_{i=1}^ng_i
$$
<b style="color: red;">(c)</b> Se no termo geral do somatório aparece um produto, em que um fator não depende do índice do somatório, então este fator pode "sair" do somatório:
$$
\sum_{i=1}^nf_ig_k=g_k\sum_{i=1}^nf_i
$$
<b style="color: red;">(d)</b> Num somatório duplo, a ordem dos somatórios pode ser trocada:
$$
\sum_{i=1}^n\sum_{j=1}^nf_{ij}=\sum_{j=1}^n\sum_{i=1}^nf_{ij}
$$

# 2 Inversão de Matrizes e Determinantes

## 2.1 Matriz Inversa