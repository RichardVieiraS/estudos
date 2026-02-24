"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import * as echarts from "echarts";

const ReactECharts = dynamic(() => import("echarts-for-react"), {
  ssr: false,
});

export default function TreemapDiskUsage() {
  const [option, setOption] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("/data/disk.tree.json");

      if (!response.ok) {
        console.error("Erro ao carregar JSON");
        return;
      }

      const diskData = await response.json();

      setOption({
        title: {
          text: "Disk Usage",
          left: "center",
        },
        tooltip: {
          formatter: function (info: any) {
            const value = info.value;
            const treePath = info.treePathInfo
              .slice(1)
              .map((item: any) => item.name)
              .join("/");

            return `
              <div><strong>${echarts.format.encodeHTML(treePath)}</strong></div>
              Disk Usage: ${echarts.format.addCommas(value)} KB
            `;
          },
        },
        series: [
          {
            name: "Disk Usage",
            type: "treemap",
            visibleMin: 300,
            label: { show: true },
            upperLabel: { show: true, height: 30 },
            itemStyle: { borderColor: "#fff" },
            data: diskData,
          },
        ],
      });
    };

    fetchData();
  }, []);

  if (!option) {
    return <p>Carregando...</p>;
  }

  return (
    <ReactECharts
      option={option}
      style={{ height: "80vh", width: "100%" }}
    />
  );
}