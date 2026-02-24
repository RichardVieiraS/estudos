"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";

const ReactECharts = dynamic(() => import("echarts-for-react"), {
  ssr: false,
});

export default function PortugueseTreemapAdvanced() {
  const router = useRouter();

  const option = {
    tooltip: {
      formatter: "{b}",
    },
    series: [
      {
        type: "treemap",
        roam: true,
        nodeClick: "zoomToNode",
        breadcrumb: { show: true },

        label: {
          show: true,
          formatter: "{b}",
          fontSize: 12,
        },

        upperLabel: {
          show: true,
          height: 28,
          fontSize: 14,
          fontWeight: "bold",
        },

        levels: [
          {
            itemStyle: {
              borderColor: "#fff",
              borderWidth: 3,
              gapWidth: 3,
            },
          },
          {
            itemStyle: {
              borderColor: "#fff",
              borderWidth: 2,
              gapWidth: 2,
            },
          },
          {
            itemStyle: {
              borderColor: "#fff",
              borderWidth: 1,
              gapWidth: 1,
            },
          },
        ],

        data: [
          {
            name: "Fonologia",
            value: 20,
            children: [
              {
                name: "Fonemas",
                value: 10,
                children: [
                  { name: "Vogais", value: 3 },
                  { name: "Consoantes", value: 3 },
                  { name: "Classificação dos Fonemas", value: 4 },
                ],
              },
              {
                name: "Sílaba",
                value: 10,
                children: [
                  { name: "Separação Silábica", value: 5 },
                  { name: "Classificação quanto à Tonicidade", value: 5 },
                ],
              },
            ],
          },
          {
            name: "Morfologia",
            value: 20,
            children: [
              {
                name: "Classes de Palavras",
                value: 12,
                children: [
                  { name: "Substantivo", value: 2 },
                  { name: "Adjetivo", value: 2 },
                  { name: "Verbo", value: 2 },
                  { name: "Pronome", value: 2 },
                  { name: "Advérbio", value: 2 },
                  { name: "Preposição", value: 2 },
                ],
              },
              {
                name: "Formação de Palavras",
                value: 8,
                children: [
                  { name: "Derivação", value: 4 },
                  { name: "Composição", value: 4 },
                ],
              },
            ],
          },
        ],
      },
    ],
  };

  return (
    <ReactECharts
      option={option}
      style={{ height: "80vh", width: "100%" }}
      onEvents={{
        click: (params: any) => {
          // Se for 3º nível (conteúdo final)
          if (params.treePathInfo.length === 4) {
            const area = params.treePathInfo[1].name;
            const subarea = params.treePathInfo[2].name;
            const topic = params.name;

            // exemplo de rota dinâmica
            router.push(
              `/estudos/${area}/${subarea}/${topic}`
                .toLowerCase()
                .replace(/\s+/g, "-")
            );
          }
        },
      }}
    />
  );
}