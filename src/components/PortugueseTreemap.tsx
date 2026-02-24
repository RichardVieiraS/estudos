"use client";

import dynamic from "next/dynamic";

const ReactECharts = dynamic(() => import("echarts-for-react"), {
  ssr: false,
});

export default function PortugueseTreemap() {
  const option = {
    tooltip: {
      formatter: "{b}",
    },
    series: [
      {
        type: "treemap",
        roam: true,
        nodeClick: "zoomToNode",
        breadcrumb: {
          show: true,
        },
        label: {
          show: true,
          formatter: "{b}",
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
              borderWidth: 2,
            },
          },
          {
            itemStyle: {
              borderColor: "#fff",
              borderWidth: 1,
            },
          },
        ],
        data: [
          {
            name: "Fonologia",
            value: 20,
            children: [
              { name: "Fonemas", value: 5 },
              { name: "Encontros Vocálicos", value: 5 },
              { name: "Dígrafos", value: 4 },
              { name: "Sílaba", value: 6 },
            ],
          },
          {
            name: "Morfologia",
            value: 30,
            children: [
              { name: "Substantivo", value: 5 },
              { name: "Adjetivo", value: 5 },
              { name: "Verbo", value: 6 },
              { name: "Advérbio", value: 4 },
              { name: "Pronome", value: 4 },
              { name: "Preposição", value: 3 },
              { name: "Conjunção", value: 3 },
            ],
          },
          {
            name: "Sintaxe",
            value: 25,
            children: [
              { name: "Termos da Oração", value: 8 },
              { name: "Período Composto", value: 7 },
              { name: "Concordância", value: 5 },
              { name: "Regência", value: 5 },
            ],
          },
          {
            name: "Semântica",
            value: 15,
            children: [
              { name: "Sinonímia", value: 4 },
              { name: "Antonímia", value: 3 },
              { name: "Polissemia", value: 4 },
              { name: "Denotação/Conotação", value: 4 },
            ],
          },
          {
            name: "Estilística",
            value: 10,
            children: [
              { name: "Figuras de Linguagem", value: 6 },
              { name: "Vícios de Linguagem", value: 4 },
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
    />
  );
}