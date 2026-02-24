"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const ReactECharts = dynamic(() => import("echarts-for-react"), {
  ssr: false,
});

type Topic = {
  name: string;
  total: number;
  completed: boolean;
};

export default function PortugueseStudyTreemap() {
  const [topics, setTopics] = useState<Record<string, Topic[]>>({
    Fonologia: [
      { name: "Fonemas", total: 1, completed: false },
      { name: "Encontros Vocálicos", total: 1, completed: false },
      { name: "Dígrafos", total: 1, completed: false },
      { name: "Sílaba", total: 1, completed: false },
    ],
    Morfologia: [
      { name: "Substantivo", total: 1, completed: false },
      { name: "Adjetivo", total: 1, completed: false },
      { name: "Verbo", total: 1, completed: false },
      { name: "Pronome", total: 1, completed: false },
    ],
  });

  const toggleTopic = (area: string, topicName: string) => {
    setTopics((prev) => ({
      ...prev,
      [area]: prev[area].map((t) =>
        t.name === topicName ? { ...t, completed: !t.completed } : t
      ),
    }));
  };

  const buildData = () => {
    return Object.entries(topics).map(([area, items]) => {
      const completedCount = items.filter((i) => i.completed).length;
      const percentage = completedCount / items.length;

      return {
        name: area,
        value: items.length,
        itemStyle: {
          color:
            percentage === 1
              ? "#4caf50"
              : percentage > 0.5
              ? "#8bc34a"
              : "#ffc107",
        },
        children: items.map((item) => ({
          name: item.name,
          value: 1,
          itemStyle: {
            color: item.completed ? "#4caf50" : "#e0e0e0",
          },
        })),
      };
    });
  };

  const option = {
    tooltip: {
      formatter: (params: any) => params.name,
    },
    series: [
      {
        type: "treemap",
        roam: true,
        nodeClick: "zoomToNode",
        breadcrumb: { show: true },
        label: { show: true },
        upperLabel: {
          show: true,
          height: 28,
          fontWeight: "bold",
        },
        data: buildData(),
      },
    ],
  };

  return (
    <ReactECharts
      option={option}
      style={{ height: "80vh" }}
      onEvents={{
        click: (params: any) => {
          if (params.treePathInfo.length === 3) {
            const area = params.treePathInfo[1].name;
            const topic = params.name;
            toggleTopic(area, topic);
          }
        },
      }}
    />
  );
}