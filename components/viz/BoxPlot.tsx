"use client";

import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { COLORS } from "@/lib/constants";
import strataData from "@/data/noesnormal-income-strata.json";

interface BoxPlotProps {
  subStep: number;
  width: number;
  height: number;
}

export default function BoxPlot({ subStep, width, height }: BoxPlotProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || width === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const isMobile = width < 500;
    const margin = { top: 50, right: isMobile ? 20 : 40, bottom: 20, left: isMobile ? 90 : 140 };
    const w = width - margin.left - margin.right;
    const h = height - margin.top - margin.bottom;

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    svg
      .append("text")
      .attr("x", width / 2)
      .attr("y", 20)
      .attr("text-anchor", "middle")
      .attr("fill", COLORS.text)
      .attr("font-size", isMobile ? 12 : 14)
      .attr("font-weight", 600)
      .text(isMobile ? "La brecha que nos separa" : "Dos pa\u00edses en uno: la brecha que nos separa");

    const data = strataData;

    const y = d3
      .scaleBand()
      .domain(data.map((d) => d.estrato))
      .range([0, h])
      .padding(0.35);

    const x = d3
      .scaleLog()
      .domain([800, 150000])
      .range([0, w]);

    // X axis
    g.append("g")
      .attr("transform", `translate(0,${h})`)
      .call(
        d3
          .axisBottom(x)
          .ticks(4)
          .tickFormat((d) => `$${d3.format(",")(d as number)}`)
      )
      .selectAll("text")
      .attr("fill", COLORS.textMuted)
      .attr("font-size", 10);

    // Labels
    g.selectAll(".label")
      .data(data)
      .join("text")
      .attr("x", -8)
      .attr("y", (d) => (y(d.estrato) ?? 0) + y.bandwidth() / 2)
      .attr("dy", "0.35em")
      .attr("text-anchor", "end")
      .attr("fill", COLORS.textMuted)
      .attr("font-size", 11)
      .text((d) => d.estrato);

    if (subStep >= 1) {
      data.forEach((d, i) => {
        const yPos = y(d.estrato) ?? 0;
        const bh = y.bandwidth();

        // Whisker line
        g.append("line")
          .attr("x1", x(d.Q25))
          .attr("y1", yPos + bh / 2)
          .attr("x2", x(d.Q25))
          .attr("y2", yPos + bh / 2)
          .attr("stroke", d.color)
          .attr("stroke-width", 1.5)
          .transition()
          .delay(i * 100)
          .duration(600)
          .attr("x2", x(d.Q75));

        // Box
        g.append("rect")
          .attr("x", x(d.Q25))
          .attr("y", yPos)
          .attr("width", 0)
          .attr("height", bh)
          .attr("fill", d.color)
          .attr("opacity", 0.25)
          .attr("rx", 3)
          .transition()
          .delay(i * 100)
          .duration(600)
          .attr("width", x(d.Q75) - x(d.Q25));

        // Median line
        g.append("line")
          .attr("x1", x(d.Q50))
          .attr("y1", yPos)
          .attr("x2", x(d.Q50))
          .attr("y2", yPos + bh)
          .attr("stroke", d.color)
          .attr("stroke-width", 2.5)
          .attr("opacity", 0)
          .transition()
          .delay(i * 100 + 400)
          .duration(300)
          .attr("opacity", 1);

        // Median label
        g.append("text")
          .attr("x", x(d.Q50))
          .attr("y", yPos - 4)
          .attr("text-anchor", "middle")
          .attr("fill", d.color)
          .attr("font-size", 10)
          .attr("font-family", "var(--font-geist-mono)")
          .attr("opacity", 0)
          .transition()
          .delay(i * 100 + 500)
          .duration(300)
          .attr("opacity", 1)
          .text(`$${d3.format(",")(d.Q50)}`);
      });

      // Character indicators
      const sofiaY = y("Pobreza alta") ?? 0;
      const rodrigoY = y("Clase alta") ?? 0;

      g.append("circle")
        .attr("cx", x(3500))
        .attr("cy", sofiaY + y.bandwidth() / 2)
        .attr("r", 8)
        .attr("fill", COLORS.d1)
        .attr("opacity", 0)
        .transition()
        .delay(800)
        .attr("opacity", 1);

      g.append("text")
        .attr("x", x(3500))
        .attr("cy", sofiaY + y.bandwidth() / 2)
        .attr("y", sofiaY + y.bandwidth() / 2)
        .attr("dy", "0.35em")
        .attr("text-anchor", "middle")
        .attr("fill", "white")
        .attr("font-size", 9)
        .attr("font-weight", 700)
        .attr("opacity", 0)
        .transition()
        .delay(800)
        .attr("opacity", 1)
        .text("S");

      g.append("circle")
        .attr("cx", x(55000))
        .attr("cy", rodrigoY + y.bandwidth() / 2)
        .attr("r", 8)
        .attr("fill", COLORS.d10)
        .attr("opacity", 0)
        .transition()
        .delay(800)
        .attr("opacity", 1);

      g.append("text")
        .attr("x", x(55000))
        .attr("y", rodrigoY + y.bandwidth() / 2)
        .attr("dy", "0.35em")
        .attr("text-anchor", "middle")
        .attr("fill", "white")
        .attr("font-size", 9)
        .attr("font-weight", 700)
        .attr("opacity", 0)
        .transition()
        .delay(800)
        .attr("opacity", 1)
        .text("R");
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
