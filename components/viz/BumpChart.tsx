"use client";

import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { COLORS } from "@/lib/constants";
import exitosData from "@/data/exitos-top20.json";

interface BumpChartProps {
  subStep: number;
  width: number;
  height: number;
}

const COMPANY_COLORS = [
  "#e85d3a",
  "#3a8ee8",
  "#d4a853",
  "#6ecf8a",
  "#c477db",
  "#e8823a",
  "#3acbe8",
  "#e8d43a",
];

export default function BumpChart({ subStep, width, height }: BumpChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || width === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const isMobile = width < 500;
    const margin = { top: 50, right: 20, bottom: 30, left: 20 };
    const w = width - margin.left - margin.right;
    const h = height - margin.top - margin.bottom;

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const top8 = (exitosData as Array<{
      empresa: string;
      apariciones: number;
      anios: number[];
    }>).slice(0, 8);

    svg
      .append("text")
      .attr("x", width / 2)
      .attr("y", 20)
      .attr("text-anchor", "middle")
      .attr("fill", COLORS.text)
      .attr("font-size", isMobile ? 12 : 14)
      .attr("font-weight", 600)
      .text(isMobile ? "Mismos nombres, 45 a\u00f1os" : "Los mismos nombres dominan desde hace 45 a\u00f1os");

    const allYears = Array.from(
      new Set(top8.flatMap((c) => c.anios))
    ).sort();
    const minYear = d3.min(allYears) ?? 1975;
    const maxYear = d3.max(allYears) ?? 2020;

    const x = d3.scaleLinear().domain([minYear, maxYear]).range([0, w]);
    const bandH = h / top8.length;

    // X axis
    g.append("g")
      .attr("transform", `translate(0,${h})`)
      .call(
        d3
          .axisBottom(x)
          .tickFormat((d) => String(d))
          .ticks(8)
      )
      .selectAll("text")
      .attr("fill", COLORS.textMuted)
      .attr("font-size", 10);

    if (subStep >= 1) {
      top8.forEach((company, i) => {
        const yPos = i * bandH + bandH * 0.15;
        const barH = bandH * 0.7;
        const color = COMPANY_COLORS[i % COMPANY_COLORS.length];

        // Company name
        g.append("text")
          .attr("x", 4)
          .attr("y", yPos - 2)
          .attr("fill", color)
          .attr("font-size", 10)
          .attr("font-weight", 600)
          .attr("opacity", 0)
          .transition()
          .delay(i * 80)
          .duration(400)
          .attr("opacity", 1)
          .text(`${company.empresa} (${company.apariciones} a\u00f1os)`);

        // Segments for years present
        const sortedYears = [...company.anios].sort((a, b) => a - b);
        let segStart = sortedYears[0];

        for (let j = 1; j <= sortedYears.length; j++) {
          if (
            j === sortedYears.length ||
            sortedYears[j] - sortedYears[j - 1] > 2
          ) {
            const segEnd = sortedYears[j - 1];
            g.append("rect")
              .attr("x", x(segStart))
              .attr("y", yPos)
              .attr("width", 0)
              .attr("height", barH)
              .attr("fill", color)
              .attr("opacity", 0.6)
              .attr("rx", 2)
              .transition()
              .delay(i * 80)
              .duration(800)
              .attr("width", Math.max(x(segEnd) - x(segStart), 2));

            if (j < sortedYears.length) segStart = sortedYears[j];
          }
        }
      });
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
