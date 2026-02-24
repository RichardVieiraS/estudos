import Post from "@/components/Post";

export default function Home() {
    const content2 = `
# Exemplo estrutural

A equação da linha elástica:

$$
EI \\frac{d^2 v}{dx^2} = M(x)
$$

Equação famosa:

$E = mc^2$

Integral:

$$
\\int_0^L q(x) dx
$$
nova
$$
\\mathbf{K} =
\\begin{bmatrix}
2 & -1 & 0 \\
-1 & 2 & -1 \\
0 & -1 & 1
\\end{bmatrix}
$$

$$
\\begin{bmatrix}
a_{11} & a_{12} & a_{13} \\
a_{21} & a_{22} & a_{23} \\
a_{31} & a_{32} & a_{33}
\\end{bmatrix}
$$

`;

    const content = `
$$
\\begin{bmatrix}
1 & 2 & 3 \\\\
4 & 5 & 6 \\\\
7 & 8 & 9
\\end{bmatrix}
$$
`;

console.log(content)

    return (
        <main style={{ padding: "40px" }}>
            <Post content={content} />
        </main>
    );
}
