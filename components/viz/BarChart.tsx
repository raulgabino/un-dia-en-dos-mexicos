"use client";

import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { COLORS } from "@/lib/constants";
import markupsData from "@/data/vendercaro-markups.json";

interface BarChartProps {
  subStep: number;
  width: number;
  height: number;
}

export default function BarChart({ subStep, width, height }: BarChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || width === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const isMobile = width < 500;
    const margin = { top: 40, right: isMobile ? 45 : 60, bottom: 20, left: isMobile ? 100 : 140 };
    const w = width - margin.left - margin.right;
    const h = height - margin.top - margin.bottom;

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const data = markupsData.categories;
    const visibleCount =
      subStep === 0 ? 0 : subStep === 1 ? 3 : data.length;
    const visible = data.slice(0, visibleCount);

    const y = d3
      .scaleBand()
      .domain(data.map((d) => d.label))
      .range([0, h])
      .padding(0.3);

    const x = d3.scaleLinear().domain([0, 0.35]).range([0, w]);

    // Title
    svg
      .append("text")
      .attr("x", width / 2)
      .attr("y", 24)
      .attr("text-anchor", "middle")
      .attr("fill", COLORS.text)
      .attr("font-size", isMobile ? 13 : 16)
      .attr("font-weight", 600)
      .text(isMobile ? "Sobreprecio por falta de competencia" : "Lo que pagas de m\u00e1s por falta de competencia");

    // Y axis labels
    g.selectAll(".label")
      .data(data)
      .join("text")
      .attr("x", -8)
      .attr("y", (d) => (y(d.label) ?? 0) + y.bandwidth() / 2)
      .attr("dy", "0.35em")
      .attr("text-anchor", "end")
      .attr("fill", COLORS.textMuted)
      .attr("font-size", isMobile ? 10 : 13)
      .text((d) => isMobile && d.label.length > 15 ? d.label.slice(0, 14) + "\u2026" : d.label);

    // Bars
    g.selectAll(".bar")
      .data(visible)
      .join("rect")
      .attr("class", "bar")
      .attr("x", 0)
      .attr("y", (d) => y(d.label) ?? 0)
      .attr("height", y.bandwidth())
      .attr("rx", 4)
      .attr("fill", (d) =>
        d.markup > 0.2 ? COLORS.d1 : d.markup > 0.1 ? COLORS.gold : COLORS.d10
      )
      .attr("width", 0)
      .transition()
      .duration(600)
      .delay((_, i) => i * 100)
      .attr("width", (d) => x(d.markup));

    // Value labels
    g.selectAll(".value")
      .data(visible)
      .join("text")
      .attr("class", "value")
      .attr("x", (d) => x(d.markup) + 8)
      .attr("y", (d) => (y(d.label) ?? 0) + y.bandwidth() / 2)
      .attr("dy", "0.35em")
      .attr("fill", COLORS.text)
      .attr("font-size", isMobile ? 11 : 14)
      .attr("font-weight", 700)
      .attr("font-family", "var(--font-geist-mono)")
      .attr("opacity", 0)
      .transition()
      .duration(400)
      .delay((_, i) => i * 100 + 400)
      .attr("opacity", 1)
      .text((d) => `${(d.markup * 100).toFixed(1)}%`);
  }, [subStep, width, height]);

  return (
    <svg
      ref={svgRef}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ maxWidth: "100%", height: "auto" }}
    />
  );
}
