"use client";

import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { COLORS } from "@/lib/constants";
import bancaData from "@/data/banca-intereses.json";

interface DualAxisTimeProps {
  subStep: number;
  width: number;
  height: number;
}

export default function DualAxisTime({
  subStep,
  width,
  height,
}: DualAxisTimeProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || width === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const isMobile = width < 500;
    const margin = { top: 50, right: isMobile ? 40 : 60, bottom: 40, left: isMobile ? 50 : 70 };
    const w = width - margin.left - margin.right;
    const h = height - margin.top - margin.bottom;

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const data = bancaData;

    svg
      .append("text")
      .attr("x", width / 2)
      .attr("y", 20)
      .attr("text-anchor", "middle")
      .attr("fill", COLORS.text)
      .attr("font-size", isMobile ? 13 : 14)
      .attr("font-weight", 600)
      .text("Los bancos ganan m\u00e1s, t\u00fa no");

    const x = d3
      .scaleLinear()
      .domain(d3.extent(data, (d) => d.anio) as [number, number])
      .range([0, w]);

    const yLeft = d3
      .scaleLinear()
      .domain([0, d3.max(data, (d) => d.margenFinanciero)! * 1.1])
      .range([h, 0]);

    const yRight = d3
      .scaleLinear()
      .domain([0, d3.max(data, (d) => d.comisionesNetas)! * 1.1])
      .range([h, 0]);

    // X axis
    g.append("g")
      .attr("transform", `translate(0,${h})`)
      .call(
        d3
          .axisBottom(x)
          .tickFormat((d) => String(d))
          .ticks(6)
      )
      .selectAll("text")
      .attr("fill", COLORS.textMuted);

    // Left Y axis
    g.append("g")
      .call(d3.axisLeft(yLeft).ticks(5).tickFormat(d3.format("~s")))
      .selectAll("text")
      .attr("fill", COLORS.d1);

    // Right Y axis
    g.append("g")
      .attr("transform", `translate(${w},0)`)
      .call(d3.axisRight(yRight).ticks(5).tickFormat(d3.format("~s")))
      .selectAll("text")
      .attr("fill", COLORS.d10);

    // Axis labels
    g.append("text")
      .attr("x", -10)
      .attr("y", -10)
      .attr("fill", COLORS.d1)
      .attr("font-size", 10)
      .text("Margen financiero");

    g.append("text")
      .attr("x", w + 10)
      .attr("y", -10)
      .attr("fill", COLORS.d10)
      .attr("font-size", 10)
      .attr("text-anchor", "end")
      .text("Comisiones netas");

    if (subStep >= 1) {
      // Area for margin
      const area = d3
        .area<(typeof data)[0]>()
        .x((d) => x(d.anio))
        .y0(h)
        .y1((d) => yLeft(d.margenFinanciero))
        .curve(d3.curveMonotoneX);

      g.append("path")
        .datum(data)
        .attr("d", area)
        .attr("fill", COLORS.d1)
        .attr("opacity", 0)
        .transition()
        .duration(800)
        .attr("opacity", 0.15);

      // Margin line
      const marginLine = d3
        .line<(typeof data)[0]>()
        .x((d) => x(d.anio))
        .y((d) => yLeft(d.margenFinanciero))
        .curve(d3.curveMonotoneX);

      const path1 = g
        .append("path")
        .datum(data)
        .attr("d", marginLine)
        .attr("fill", "none")
        .attr("stroke", COLORS.d1)
        .attr("stroke-width", 2.5);

      const len1 = path1.node()?.getTotalLength() ?? 500;
      path1
        .attr("stroke-dasharray", `${len1} ${len1}`)
        .attr("stroke-dashoffset", len1)
        .transition()
        .duration(1200)
        .attr("stroke-dashoffset", 0);

      // Commissions line
      const commLine = d3
        .line<(typeof data)[0]>()
        .x((d) => x(d.anio))
        .y((d) => yRight(d.comisionesNetas))
        .curve(d3.curveMonotoneX);

      const path2 = g
        .append("path")
        .datum(data)
        .attr("d", commLine)
        .attr("fill", "none")
        .attr("stroke", COLORS.d10)
        .attr("stroke-width", 2.5);

      const len2 = path2.node()?.getTotalLength() ?? 500;
      path2
        .attr("stroke-dasharray", `${len2} ${len2}`)
        .attr("stroke-dashoffset", len2)
        .transition()
        .duration(1200)
        .attr("stroke-dashoffset", 0);
    }
  }, [subStep, width, height]);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${width} ${height}`}
      className="max-w-full max-h-full"
      preserveAspectRatio="xMidYMid meet"
    />
  );
}
