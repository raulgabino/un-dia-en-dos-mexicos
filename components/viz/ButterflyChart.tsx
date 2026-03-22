"use client";

import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { COLORS } from "@/lib/constants";
import laborData from "@/data/fieston-labor-share.json";

interface ButterflyChartProps {
  subStep: number;
  width: number;
  height: number;
}

export default function ButterflyChart({
  subStep,
  width,
  height,
}: ButterflyChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || width === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const isMobile = width < 500;
    const data = laborData.filter((d) => d.codigo !== 0).slice(0, 10);
    const margin = { top: 40, right: isMobile ? 10 : 20, bottom: 20, left: isMobile ? 10 : 20 };
    const centerX = width / 2;
    const barMaxW = (width - margin.left - margin.right) / 2 - (isMobile ? 60 : 80);
    const h = height - margin.top - margin.bottom;

    const g = svg
      .append("g")
      .attr("transform", `translate(0,${margin.top})`);

    const y = d3
      .scaleBand()
      .domain(data.map((d) => d.sector))
      .range([0, h])
      .padding(0.25);

    const xLeft = d3.scaleLinear().domain([0, 1]).range([0, barMaxW]);
    const xRight = d3.scaleLinear().domain([0, 1]).range([0, barMaxW]);

    // Title
    svg
      .append("text")
      .attr("x", width / 2)
      .attr("y", 20)
      .attr("text-anchor", "middle")
      .attr("fill", COLORS.text)
      .attr("font-size", isMobile ? 12 : 14)
      .attr("font-weight", 600)
      .text(isMobile ? "Trabajo sin red de seguridad" : "La mitad del pa\u00eds trabaja sin red de seguridad");

    // Column headers
    g.append("text")
      .attr("x", centerX - barMaxW / 2)
      .attr("y", -8)
      .attr("text-anchor", "middle")
      .attr("fill", COLORS.d1)
      .attr("font-size", isMobile ? 9 : 11)
      .text(isMobile ? "\u2190 Informal" : "\u2190 Informalidad");

    g.append("text")
      .attr("x", centerX + barMaxW / 2)
      .attr("y", -8)
      .attr("text-anchor", "middle")
      .attr("fill", COLORS.d10)
      .attr("font-size", isMobile ? 9 : 11)
      .text(isMobile ? "Particip. \u2192" : "Participaci\u00f3n laboral \u2192");

    const show = subStep >= 1;

    data.forEach((d) => {
      const yPos = y(d.sector) ?? 0;
      const bh = y.bandwidth();

      // Sector label
      g.append("text")
        .attr("x", centerX)
        .attr("y", yPos + bh / 2)
        .attr("dy", "0.35em")
        .attr("text-anchor", "middle")
        .attr("fill", COLORS.textMuted)
        .attr("font-size", 10)
        .text(d.sector);

      if (show) {
        // Left bar (informality)
        g.append("rect")
          .attr("x", centerX - 70)
          .attr("y", yPos)
          .attr("width", 0)
          .attr("height", bh)
          .attr("fill", COLORS.d1)
          .attr("rx", 3)
          .attr("opacity", 0.8)
          .transition()
          .duration(600)
          .attr("x", centerX - 70 - xLeft(d.informal))
          .attr("width", xLeft(d.informal));

        // Right bar (labor share)
        g.append("rect")
          .attr("x", centerX + 70)
          .attr("y", yPos)
          .attr("width", 0)
          .attr("height", bh)
          .attr("fill", COLORS.d10)
          .attr("rx", 3)
          .attr("opacity", 0.8)
          .transition()
          .duration(600)
          .attr("width", xRight(d.PS));
      }
    });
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
