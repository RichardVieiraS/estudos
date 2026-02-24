"use client";

import dynamic from "next/dynamic";

const ReactECharts = dynamic(() => import("echarts-for-react"), {
  ssr: false,
});

const data = [
  {
    name: "Pasta A",
    value: 400,
    children: [
      { name: "file1.mp4", value: 200 },
      { name: "file2.zip", value: 200 },
    ],
  },
  {
    name: "Pasta B",
    value: 300,
    children: [
      { name: "image.png", value: 150 },
      { name: "backup.sql", value: 150 },
    ],
  },
];

export default function TreemapChart() {
  const option = {
    series: [
      {
        type: "treemap",
        data: data,
        label: {
          show: true,
          formatter: "{b}",
        },
        upperLabel: {
          show: true,
          height: 25,
        },
        itemStyle: {
          borderColor: "#fff",
        },
        levels: [
          {
            colorMappingBy: "id",
          },
        ],
      },
    ],
  };

  return <ReactECharts option={option} style={{ height: 500 }} />;
}