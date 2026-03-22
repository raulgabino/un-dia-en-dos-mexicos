"use client";

import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { COLORS } from "@/lib/constants";
import welfareData from "@/data/vendercaro-welfare-loss.json";

interface GapChartProps {
  subStep: number;
  width: number;
  height: number;
}

export default function GapChart({
  subStep,
  width,
  height,
}: GapChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || width === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const isMobile = width < 500;
    const margin = { top: 60, right: isMobile ? 50 : 80, bottom: 50, left: isMobile ? 40 : 60 };
    const w = width - margin.left - margin.right;
    const h = height - margin.top - margin.bottom;

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const years = [...new Set(welfareData.map((d) => d.anio))].sort();
    const d1Data = welfareData.filter((d) => d.decil === "D1");
    const d10Data = welfareData.filter((d) => d.decil === "D10");

    // Title
    svg
      .append("text")
      .attr("x", width / 2)
      .attr("y", 18)
      .attr("text-anchor", "middle")
      .attr("fill", COLORS.text)
      .attr("font-size", isMobile ? 13 : 15)
      .attr("font-weight", 700)
      .text("Los m\u00e1s pobres siempre pierden m\u00e1s");

    svg
      .append("text")
      .attr("x", width / 2)
      .attr("y", 38)
      .attr("text-anchor", "middle")
      .attr("fill", COLORS.textMuted)
      .attr("font-size", isMobile ? 9 : 11)
      .text(isMobile ? "P\u00e9rdida por sobreprecios (% ingreso)" : "P\u00e9rdida de bienestar por sobreprecios (% del ingreso)");

    const x = d3
      .scaleLinear()
      .domain(d3.extent(years) as [number, number])
      .range([0, w]);

    const y = d3.scaleLinear().domain([0, 0.065]).range([h, 0]);

    // X axis
    g.append("g")
      .attr("transform", `translate(0,${h})`)
      .call(d3.axisBottom(x).tickFormat((d) => String(d)).ticks(years.length))
      .selectAll("text")
      .attr("fill", COLORS.textMuted);

    // Y axis
    g.append("g")
      .call(d3.axisLeft(y).ticks(5).tickFormat((d) => `${((d as number) * 100).toFixed(1)}%`))
      .selectAll("text")
      .attr("fill", COLORS.textMuted);

    if (subStep >= 1) {
      // Area between D1 and D10 (the gap)
      const areaGen = d3
        .area<number>()
        .x((_, i) => x(years[i]))
        .y0((_, i) => y(d10Data[i]?.PB ?? 0))
        .y1((_, i) => y(d1Data[i]?.PB ?? 0))
        .curve(d3.curveMonotoneX);

      g.append("path")
        .datum(years)
        .attr("d", areaGen)
        .attr("fill", COLORS.d1)
        .attr("opacity", 0)
        .transition()
        .duration(800)
        .attr("opacity", 0.15);

      // D1 line
      const lineD1 = d3
        .line<(typeof d1Data)[0]>()
        .x((d) => x(d.anio))
        .y((d) => y(d.PB))
        .curve(d3.curveMonotoneX);

      const pathD1 = g
        .append("path")
        .datum(d1Data)
        .attr("d", lineD1)
        .attr("fill", "none")
        .attr("stroke", COLORS.d1)
        .attr("stroke-width", 3);

      const lenD1 = pathD1.node()?.getTotalLength() ?? 500;
      pathD1
        .attr("stroke-dasharray", `${lenD1} ${lenD1}`)
        .attr("stroke-dashoffset", lenD1)
        .transition()
        .duration(1200)
        .attr("stroke-dashoffset", 0);

      // D10 line
      const lineD10 = d3
        .line<(typeof d10Data)[0]>()
        .x((d) => x(d.anio))
        .y((d) => y(d.PB))
        .curve(d3.curveMonotoneX);

      const pathD10 = g
        .append("path")
        .datum(d10Data)
        .attr("d", lineD10)
        .attr("fill", "none")
        .attr("stroke", COLORS.d10)
        .attr("stroke-width", 3);

      const lenD10 = pathD10.node()?.getTotalLength() ?? 500;
      pathD10
        .attr("stroke-dasharray", `${lenD10} ${lenD10}`)
        .attr("stroke-dashoffset", lenD10)
        .transition()
        .duration(1200)
        .attr("stroke-dashoffset", 0);

      // End labels
      const lastD1 = d1Data[d1Data.length - 1];
      const lastD10 = d10Data[d10Data.length - 1];

      g.append("text")
        .attr("x", x(lastD1.anio) + 8)
        .attr("y", y(lastD1.PB))
        .attr("dy", "-0.2em")
        .attr("fill", COLORS.d1)
        .attr("font-size", 13)
        .attr("font-weight", 700)
        .attr("opacity", 0)
        .transition().delay(1000).duration(400).attr("opacity", 1)
        .text(`${(lastD1.PB * 100).toFixed(1)}%`);

      g.append("text")
        .attr("x", x(lastD1.anio) + 8)
        .attr("y", y(lastD1.PB))
        .attr("dy", "1.2em")
        .attr("fill", COLORS.d1)
        .attr("font-size", 10)
        .attr("opacity", 0)
        .transition().delay(1000).duration(400).attr("opacity", 0.8)
        .text("M\u00e1s pobres");

      g.append("text")
        .attr("x", x(lastD10.anio) + 8)
        .attr("y", y(lastD10.PB))
        .attr("dy", "-0.2em")
        .attr("fill", COLORS.d10)
        .attr("font-size", 13)
        .attr("font-weight", 700)
        .attr("opacity", 0)
        .transition().delay(1000).duration(400).attr("opacity", 1)
        .text(`${(lastD10.PB * 100).toFixed(1)}%`);

      g.append("text")
        .attr("x", x(lastD10.anio) + 8)
        .attr("y", y(lastD10.PB))
        .attr("dy", "1.2em")
        .attr("fill", COLORS.d10)
        .attr("font-size", 10)
        .attr("opacity", 0)
        .transition().delay(1000).duration(400).attr("opacity", 0.8)
        .text("M\u00e1s ricos");

      // Gap annotation in the middle
      const midYear = years[Math.floor(years.length / 2)];
      const midD1 = d1Data.find((d) => d.anio === midYear);
      const midD10 = d10Data.find((d) => d.anio === midYear);
      if (midD1 && midD10) {
        const midY = (y(midD1.PB) + y(midD10.PB)) / 2;
        g.append("text")
          .attr("x", x(midYear))
          .attr("y", midY)
          .attr("text-anchor", "middle")
          .attr("fill", COLORS.gold)
          .attr("font-size", 13)
          .attr("font-weight", 700)
          .attr("opacity", 0)
          .transition().delay(1400).duration(600).attr("opacity", 1)
          .text(`${((midD1.PB - midD10.PB) * 100).toFixed(1)}% de brecha`);

        // Arrow lines
        g.append("line")
          .attr("x1", x(midYear)).attr("y1", midY - 12)
          .attr("x2", x(midYear)).attr("y2", y(midD1.PB) + 4)
          .attr("stroke", COLORS.gold).attr("stroke-width", 1)
          .attr("opacity", 0)
          .transition().delay(1400).duration(600).attr("opacity", 0.5);

        g.append("line")
          .attr("x1", x(midYear)).attr("y1", midY + 12)
          .attr("x2", x(midYear)).attr("y2", y(midD10.PB) - 4)
          .attr("stroke", COLORS.gold).attr("stroke-width", 1)
          .attr("opacity", 0)
          .transition().delay(1400).duration(600).attr("opacity", 0.5);
      }

      // Dots
      [d1Data, d10Data].forEach((dataset, di) => {
        g.selectAll(`.dot-${di}`)
          .data(dataset)
          .join("circle")
          .attr("cx", (d) => x(d.anio))
          .attr("cy", (d) => y(d.PB))
          .attr("r", 4)
          .attr("fill", di === 0 ? COLORS.d1 : COLORS.d10)
          .attr("opacity", 0)
          .transition().delay(800).duration(400).attr("opacity", 1);
      });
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
