# Matriz de Rigidez

A **matriz de rigidez** é o elemento central do **Método dos Elementos
Finitos (FEM)**.

Ela representa, de forma matricial, **como uma estrutura resiste às
deformações quando submetida a forças**.

------------------------------------------------------------------------

## 📌 Conceito Fundamental

A matriz de rigidez relaciona:

-   **Forças aplicadas**
-   **Deslocamentos resultantes**

Matematicamente:

F = K u

Onde:

-   **F** → vetor de forças nodais\
-   **K** → matriz de rigidez\
-   **u** → vetor de deslocamentos nodais

------------------------------------------------------------------------

## 🔎 Intuição Física

Quando aplicamos uma força em um ponto da estrutura:

-   O ponto se desloca
-   O deslocamento depende da **rigidez do sistema**

Quanto maior a rigidez → menor o deslocamento.

------------------------------------------------------------------------

## 📐 Exemplo 1 --- Mola 1D

Para uma mola linear:

F = k u

Onde:

-   k = constante da mola

A matriz de rigidez é:

K = \[k\]

------------------------------------------------------------------------

## 📐 Exemplo 2 --- Barra 1D (Tração/Compressão)

Para uma barra com:

-   Área A\
-   Módulo de elasticidade E\
-   Comprimento L

A matriz de rigidez do elemento é:

K_e = (AE/L) \* \[\[1, -1\], \[-1, 1\]\]

### Interpretação:

-   Se um nó se desloca, influencia o outro.
-   A rigidez depende de:
    -   Propriedade do material (E)
    -   Geometria (A e L)

------------------------------------------------------------------------

## 🏗 Tipos de Elementos e Graus de Liberdade

  Elemento      Graus de Liberdade            Comportamento
  ------------- ----------------------------- -----------------------
  Barra 1D      Deslocamento axial            Tração/Compressão
  Viga (Beam)   Deslocamento + rotação        Flexão
  Frame 2D/3D   Translação + rotação          Flexão + Axial
  Shell         Deslocamentos em superfície   Placas / Cascas
  Sólido 3D     3 deslocamentos por nó        Estado tridimensional

------------------------------------------------------------------------

## 🧠 Montagem da Matriz Global

No FEM:

1.  Cada elemento possui sua matriz K_e
2.  Todas são combinadas na matriz de rigidez global
3.  Aplicam-se as condições de contorno
4.  Resolve-se o sistema:

K_global \* u = F

------------------------------------------------------------------------

## ⚙ Propriedades Matemáticas

Para problemas lineares elásticos:

-   A matriz é **simétrica**
-   É **definida positiva** (se a estrutura estiver estável)
-   Geralmente é **esparsa** (muitos termos iguais a zero)

------------------------------------------------------------------------

## 🎯 Formulação Energética

A matriz de rigidez pode ser derivada a partir da energia de deformação
da estrutura.

K = ∫ Bᵀ D B dV

Onde:

-   B → matriz deformação-deslocamento\
-   D → matriz constitutiva do material\
-   V → volume do elemento

------------------------------------------------------------------------

## 💡 Aplicação Numérica

Em softwares como:

-   Karamba3D\
-   Ansys\
-   Abaqus\
-   Solvers em Python

O que o solver faz essencialmente é:

1.  Montar K\
2.  Aplicar vínculos\
3.  Resolver o sistema linear

## Matriz 3x3

$$
\begin{bmatrix}
2 & -1 & 0 \\
-1 & 2 & -1 \\
0 & -1 & 1
\end{bmatrix}
$$
