"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import * as echarts from "echarts";

const ReactECharts = dynamic(() => import("echarts-for-react"), {
  ssr: false,
});

export default function TreemapSystem() {
  const [option, setOption] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const load = async () => {
      const res = await fetch("/data/system.tree.json");
      const data = await res.json();

      setOption({
        title: {
          text: "Português",
          left: "center",
        },

        tooltip: {
          formatter: (info: any) => {
            const path = info.treePathInfo
              .slice(1)
              .map((i: any) => i.name)
              .join("/");

            return `
              <strong>${echarts.format.encodeHTML(path)}</strong><br/>
              ${echarts.format.addCommas(info.value)}
            `;
          },
        },

        series: [
          {
            name: "Disk Usage",
            type: "treemap",

            // 🔎 Zoom automático habilitado
            nodeClick: "zoomToNode",
            leafDepth: 1,

            roam: false,
            visibleMin: 1,

            label: {
              show: true,
              formatter: "{b}",
              color: "#ffffff",
              textBorderColor: "transparent",
              textBorderWidth: 0,
              textShadowBlur: 0,
            },

            upperLabel: {
              show: true,
              height: 30,
              color: "rgb(141, 141, 141)",
              textBorderColor: "transparent",
              textBorderWidth: 0,
              textShadowBlur: 0,
            },

            emphasis: {
              label: {
                color: "rgb(0, 38, 255)",
                textBorderColor: "transparent",
                textBorderWidth: 0,
              },
            },

            itemStyle: {
              borderColor: "#fff",
            },

            levels: [
              {
                itemStyle: {
                  borderColor: "#77777700",
                  borderWidth: 0,
                  gapWidth: 1,
                },
                upperLabel: { show: false },
              },
              {
                itemStyle: {
                  borderColor: "#d8d8d800",
                  borderWidth: 1,
                  gapWidth: 1,
                },
                upperLabel: { show: true },
              },
              {
                colorSaturation: [0.3, 0.6],
                itemStyle: {
                  borderWidth: 3,
                  gapWidth: 1,
                  borderColorSaturation: 0.6,
                },
              },
              {
                colorSaturation: [0.2, 0.5],
                itemStyle: {
                  borderWidth: 2,
                  gapWidth: 1,
                },
              },
            ],

            data,
          },
        ],
      });
    };

    load();
  }, []);

  // 🎯 Evento com navegação apenas para leaf
  const onEvents = {
    click: (params: any) => {
      const isLeaf = !params.data?.children;

      if (isLeaf && params.data?.url) {
        router.push(params.data.url);
      }
    },

    mouseover: (params: any) => {
      const isLeaf = !params.data?.children;
      if (isLeaf && params.event?.event?.target) {
        params.event.event.target.style.cursor = "pointer";
      }
    },
  };

  if (!option) return <p>Carregando...</p>;

  return (
    <ReactECharts
      option={option}
      onEvents={onEvents}
      style={{ height: "95vh", width: "100%" }}
    />
  );
}