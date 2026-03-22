"use client";

import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { COLORS } from "@/lib/constants";
import trabajadoresData from "@/data/mejores-trabajadores.json";

interface ScatterPlotProps {
  subStep: number;
  width: number;
  height: number;
}

export default function ScatterPlot({
  subStep,
  width,
  height,
}: ScatterPlotProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || width === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const isMobile = width < 500;
    const margin = { top: isMobile ? 50 : 60, right: isMobile ? 30 : 40, bottom: isMobile ? 50 : 60, left: isMobile ? 50 : 70 };
    const w = width - margin.left - margin.right;
    const h = height - margin.top - margin.bottom;

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Filter outliers: only keep sectors with changes within ±100
    const allData = trabajadoresData as Array<{
      sector: string;
      cambioProd: number;
      cambioCost: number;
      personal: number;
    }>;
    const data = allData.filter(
      (d) =>
        Math.abs(d.cambioProd) <= 100 && Math.abs(d.cambioCost) <= 100
    );

    const x = d3.scaleLinear().domain([-80, 80]).range([0, w]);
    const y = d3.scaleLinear().domain([-80, 80]).range([h, 0]);

    const r = d3
      .scaleSqrt()
      .domain(d3.extent(data, (d) => d.personal) as [number, number])
      .range([4, 16]);

    // Title — tells the story
    svg
      .append("text")
      .attr("x", width / 2)
      .attr("y", 18)
      .attr("text-anchor", "middle")
      .attr("fill", COLORS.text)
      .attr("font-size", isMobile ? 12 : 15)
      .attr("font-weight", 700)
      .text(isMobile ? "Producen m\u00e1s, ganan menos" : "Los trabajadores producen m\u00e1s, pero ganan menos");

    svg
      .append("text")
      .attr("x", width / 2)
      .attr("y", isMobile ? 32 : 38)
      .attr("text-anchor", "middle")
      .attr("fill", COLORS.textMuted)
      .attr("font-size", isMobile ? 9 : 11)
      .text("Cada punto = un sector manufacturero (2005\u20132019)");

    // Axes
    g.append("g")
      .attr("transform", `translate(0,${h})`)
      .call(d3.axisBottom(x).ticks(5).tickFormat((d) => `${Number(d) > 0 ? "+" : ""}${d}`))
      .selectAll("text")
      .attr("fill", COLORS.textMuted);

    g.append("g")
      .call(d3.axisLeft(y).ticks(5).tickFormat((d) => `${Number(d) > 0 ? "+" : ""}${d}`))
      .selectAll("text")
      .attr("fill", COLORS.textMuted);

    // Axis labels
    g.append("text")
      .attr("x", w / 2)
      .attr("y", h + 40)
      .attr("text-anchor", "middle")
      .attr("fill", COLORS.textMuted)
      .attr("font-size", 11)
      .text(isMobile ? "Productividad (%) \u2192" : "Cambio en productividad (%) \u2192");

    g.append("text")
      .attr("x", -h / 2)
      .attr("y", isMobile ? -36 : -52)
      .attr("text-anchor", "middle")
      .attr("transform", "rotate(-90)")
      .attr("fill", COLORS.textMuted)
      .attr("font-size", isMobile ? 9 : 11)
      .text(isMobile ? "\u2191 Salarios (%)" : "\u2191 Cambio en salarios (%)");

    // Zero lines (cross in the center)
    g.append("line")
      .attr("x1", x(0)).attr("y1", 0)
      .attr("x2", x(0)).attr("y2", h)
      .attr("stroke", COLORS.vizAxis)
      .attr("stroke-width", 0.5);

    g.append("line")
      .attr("x1", 0).attr("y1", y(0))
      .attr("x2", w).attr("y2", y(0))
      .attr("stroke", COLORS.vizAxis)
      .attr("stroke-width", 0.5);

    // Quadrant backgrounds (subtle)
    if (subStep >= 1) {
      // Bottom-right quadrant: more productive but lower wages (the problem)
      g.append("rect")
        .attr("x", x(0))
        .attr("y", y(0))
        .attr("width", w - x(0))
        .attr("height", h - y(0))
        .attr("fill", COLORS.d1)
        .attr("opacity", 0)
        .transition()
        .duration(800)
        .attr("opacity", 0.06);

      // Top-right quadrant: more productive AND higher wages (fair)
      g.append("rect")
        .attr("x", x(0))
        .attr("y", 0)
        .attr("width", w - x(0))
        .attr("height", y(0))
        .attr("fill", COLORS.d10)
        .attr("opacity", 0)
        .transition()
        .duration(800)
        .attr("opacity", 0.06);
    }

    // Quadrant labels — positioned in corners, away from data
    if (subStep >= 1) {
      // Bottom-right corner label: the problem
      const brX = w - 8;
      const brY = h - 8;
      const labelW = isMobile ? 70 : 86;
      const labelH = isMobile ? 28 : 34;
      const labelFont = isMobile ? 8 : 10;
      const labelLineH = isMobile ? 12 : 14;
      g.append("rect")
        .attr("x", brX - labelW + 4).attr("y", brY - labelH + 4)
        .attr("width", labelW).attr("height", labelH).attr("rx", 4)
        .attr("fill", "rgba(10,10,15,0.85)")
        .attr("opacity", 0)
        .transition().delay(1200).duration(600).attr("opacity", 1);
      const brCx = brX - labelW / 2 + 4;
      const brLabel = g.append("text")
        .attr("x", brCx).attr("y", brY - labelH + 12)
        .attr("text-anchor", "middle")
        .attr("fill", COLORS.d1)
        .attr("font-size", labelFont)
        .attr("font-weight", 700)
        .attr("opacity", 0);
      brLabel.append("tspan").attr("x", brCx).text("Producen m\u00e1s,");
      brLabel.append("tspan").attr("x", brCx).attr("dy", labelLineH).text("ganan menos \u2193");
      brLabel.transition().delay(1200).duration(600).attr("opacity", 1);

      // Top-right corner label: fair outcome
      const trX = w - 8;
      const trY = 8;
      g.append("rect")
        .attr("x", trX - labelW + 4).attr("y", trY - 2)
        .attr("width", labelW).attr("height", labelH).attr("rx", 4)
        .attr("fill", "rgba(10,10,15,0.85)")
        .attr("opacity", 0)
        .transition().delay(1200).duration(600).attr("opacity", 1);
      const trCx = trX - labelW / 2 + 4;
      const trLabel = g.append("text")
        .attr("x", trCx).attr("y", trY + 10)
        .attr("text-anchor", "middle")
        .attr("fill", COLORS.d10)
        .attr("font-size", labelFont)
        .attr("font-weight", 700)
        .attr("opacity", 0);
      trLabel.append("tspan").attr("x", trCx).text("Producen m\u00e1s,");
      trLabel.append("tspan").attr("x", trCx).attr("dy", labelLineH).text("ganan m\u00e1s \u2191");
      trLabel.transition().delay(1200).duration(600).attr("opacity", 1);
    }

    // Dots
    if (subStep >= 1) {
      g.selectAll("circle")
        .data(data)
        .join("circle")
        .attr("cx", x(0))
        .attr("cy", y(0))
        .attr("r", 0)
        .attr("fill", (d) => {
          // Orange = produces more but earns less (the injustice)
          if (d.cambioProd > 0 && d.cambioCost < 0) return COLORS.d1;
          // Blue = fair (produces more, earns more)
          if (d.cambioProd > 0 && d.cambioCost > 0) return COLORS.d10;
          return COLORS.textMuted;
        })
        .attr("opacity", 0.75)
        .attr("stroke", "rgba(255,255,255,0.15)")
        .attr("stroke-width", 0.5)
        .transition()
        .duration(800)
        .delay((_, i) => i * 8)
        .attr("cx", (d) => x(Math.max(-80, Math.min(80, d.cambioProd))))
        .attr("cy", (d) => y(Math.max(-80, Math.min(80, d.cambioCost))))
        .attr("r", (d) => r(d.personal));

      // Count annotation — positioned below the chart area
      const moreButLess = data.filter((d) => d.cambioProd > 0 && d.cambioCost < 0).length;
      const total = data.filter((d) => d.cambioProd > 0).length;
      const pct = Math.round((moreButLess / total) * 100);

      svg.append("text")
        .attr("x", width / 2)
        .attr("y", height - 6)
        .attr("text-anchor", "middle")
        .attr("fill", COLORS.d1)
        .attr("font-size", 12)
        .attr("font-weight", 700)
        .attr("font-family", "var(--font-geist-mono)")
        .attr("opacity", 0)
        .transition()
        .delay(1500)
        .duration(600)
        .attr("opacity", 1)
        .text(isMobile ? `${pct}% pagaron peor (${moreButLess}/${total})` : `${pct}% de los sectores que crecieron pagaron peor (${moreButLess}/${total})`);
    }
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
