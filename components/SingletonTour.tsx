"use client";

import React, { useEffect, useRef } from "react";
import {
  PRESENTERS,
  ROOT_ID,
  SLIDE_NODES,
  type IconKey,
  type SlideNode,
} from "@/lib/singleton-slides";
import { renderSlideVisual, wingMotifSvg } from "@/lib/slide-visuals";

const ICONS: Record<IconKey | "sun" | "moon" | "prev" | "next", string> = {
  crown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l3.5 6 5.5-3-2 11H5L3 6l5.5 3L12 3z"/><path d="M5 20h14"/></svg>`,
  box: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  spark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"/></svg>`,
  git: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>`,
  rocket: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  prev: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
  next: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getOrder(mode: "dfs" | "bfs"): string[] {
  const out: string[] = [];
  if (mode === "dfs") {
    const dfs = (id: string) => {
      out.push(id);
      SLIDE_NODES[id].children.forEach(dfs);
    };
    dfs(ROOT_ID);
  } else {
    const q = [ROOT_ID];
    while (q.length) {
      const id = q.shift()!;
      out.push(id);
      q.push(...SLIDE_NODES[id].children);
    }
  }
  return out;
}

function getRailGroups(mode: "dfs" | "bfs", order: string[]): number[] {
  if (mode === "bfs") return order.map((id) => SLIDE_NODES[id].rank);
  const branches = SLIDE_NODES[ROOT_ID].children;
  return order.map((id) => {
    if (id === ROOT_ID) return 0;
    let cur = id;
    while (SLIDE_NODES[cur].parentId && SLIDE_NODES[cur].parentId !== ROOT_ID) {
      cur = SLIDE_NODES[cur].parentId!;
    }
    return branches.indexOf(cur) + 1;
  });
}

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

function computeLayout() {
  const padX = 90;
  const padY = 84;
  const colW = 404;
  const rootSize = { w: 540, h: 156 };
  const r2Size = { w: 348, h: 136 };
  const r3Size = { w: 318, h: 86 };
  const y1 = 0;
  const y2 = 240;
  const y3Start = 432;
  const dy3 = 104;
  const indent3 = 28;

  const boxes: Record<string, Box> = {};
  const branches = SLIDE_NODES[ROOT_ID].children;
  const branchCenters: number[] = [];

  branches.forEach((bId, colIdx) => {
    const colCenter = colIdx * colW + r2Size.w / 2;
    boxes[bId] = {
      x: colCenter - r2Size.w / 2,
      y: y2,
      w: r2Size.w,
      h: r2Size.h,
    };
    branchCenters.push(colCenter);

    SLIDE_NODES[bId].children.forEach((cId, rowIdx) => {
      boxes[cId] = {
        x: boxes[bId].x + indent3,
        y: y3Start + rowIdx * dy3,
        w: r3Size.w,
        h: r3Size.h,
      };
    });
  });

  const rootCenter =
    (branchCenters[0] + branchCenters[branchCenters.length - 1]) / 2;
  boxes[ROOT_ID] = {
    x: rootCenter - rootSize.w / 2,
    y: y1,
    w: rootSize.w,
    h: rootSize.h,
  };

  const edges: Record<string, [number, number][]> = {};
  Object.values(SLIDE_NODES).forEach((node) => {
    if (!node.parentId) return;
    const p = boxes[node.parentId];
    const c = boxes[node.id];
    const px = p.x + p.w / 2;
    const py = p.y + p.h;
    if (node.rank === 3) {
      const spineX = p.x + 8;
      const midY = py + 24;
      const cy = c.y + c.h / 2;
      edges[node.id] = [
        [px, py],
        [px, midY],
        [spineX, midY],
        [spineX, cy],
        [c.x, cy],
      ];
    } else {
      const cx = c.x + c.w / 2;
      const midY = py + (c.y - py) / 2;
      edges[node.id] = [
        [px, py],
        [px, midY],
        [cx, midY],
        [cx, c.y],
      ];
    }
  });

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  Object.values(boxes).forEach((b) => {
    minX = Math.min(minX, b.x);
    minY = Math.min(minY, b.y);
    maxX = Math.max(maxX, b.x + b.w);
    maxY = Math.max(maxY, b.y + b.h);
  });
  Object.values(edges).forEach((pts) =>
    pts.forEach(([x, y]) => {
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
    })
  );

  const shiftX = padX - minX;
  const shiftY = padY - minY;
  Object.values(boxes).forEach((b) => {
    b.x += shiftX;
    b.y += shiftY;
  });
  Object.values(edges).forEach((pts) =>
    pts.forEach((pt) => {
      pt[0] += shiftX;
      pt[1] += shiftY;
    })
  );

  return {
    boxes,
    edges,
    width: maxX + shiftX + padX,
    height: maxY + shiftY + padY,
  };
}

function roundedPath(pts: [number, number][], radius = 14): string {
  if (!pts || pts.length < 2) return "";
  const clean: [number, number][] = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const prev = clean[clean.length - 1];
    if (Math.hypot(pts[i][0] - prev[0], pts[i][1] - prev[1]) > 0.5) {
      clean.push(pts[i]);
    }
  }
  if (clean.length < 2) return "";
  if (clean.length === 2) {
    return `M${clean[0][0]},${clean[0][1]} L${clean[1][0]},${clean[1][1]}`;
  }

  let d = `M${clean[0][0]},${clean[0][1]}`;
  for (let i = 1; i < clean.length - 1; i++) {
    const [x0, y0] = clean[i - 1];
    const [x1, y1] = clean[i];
    const [x2, y2] = clean[i + 1];
    const dx1 = x1 - x0;
    const dy1 = y1 - y0;
    const dx2 = x2 - x1;
    const dy2 = y2 - y1;
    const l1 = Math.hypot(dx1, dy1);
    const l2 = Math.hypot(dx2, dy2);
    const r = Math.min(radius, l1 / 2, l2 / 2);
    if (r < 0.5) {
      d += ` L${x1},${y1}`;
    } else {
      const ax = x1 - (dx1 / l1) * r;
      const ay = y1 - (dy1 / l1) * r;
      const bx = x1 + (dx2 / l2) * r;
      const by = y1 + (dy2 / l2) * r;
      d += ` L${ax.toFixed(1)},${ay.toFixed(1)} Q${x1},${y1} ${bx.toFixed(1)},${by.toFixed(1)}`;
    }
  }
  const last = clean[clean.length - 1];
  d += ` L${last[0]},${last[1]}`;
  return d;
}

function chainToRoot(id: string): string[] {
  const chain: string[] = [];
  let cur: string | null = id;
  while (cur) {
    chain.unshift(cur);
    cur = SLIDE_NODES[cur].parentId;
  }
  return chain;
}

function routePoints(
  layout: ReturnType<typeof computeLayout>,
  fromId: string,
  toId: string
): [number, number][] {
  if (fromId === toId) return [];
  const c1 = chainToRoot(fromId);
  const c2 = chainToRoot(toId);
  let lcaIdx = 0;
  while (
    lcaIdx < c1.length &&
    lcaIdx < c2.length &&
    c1[lcaIdx] === c2[lcaIdx]
  ) {
    lcaIdx++;
  }
  lcaIdx--;

  const pts: [number, number][] = [];
  for (let i = c1.length - 1; i > lcaIdx; i--) {
    const edge = layout.edges[c1[i]];
    if (edge) pts.push(...([...edge].reverse() as [number, number][]));
  }
  for (let i = lcaIdx + 1; i < c2.length; i++) {
    const edge = layout.edges[c2[i]];
    if (edge) pts.push(...edge);
  }
  return pts;
}

export function SingletonTour() {
  const appRef = useRef<HTMLDivElement | null>(null);
  const worldRef = useRef<HTMLDivElement | null>(null);
  const chartSvgRef = useRef<SVGSVGElement | null>(null);
  const cellsLayerRef = useRef<HTMLDivElement | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const overlaySvgRef = useRef<SVGSVGElement | null>(null);
  const cardLayerRef = useRef<HTMLDivElement | null>(null);
  const cardFrameRef = useRef<HTMLElement | null>(null);
  const cardShellRef = useRef<HTMLDivElement | null>(null);
  const shellFaceRef = useRef<HTMLDivElement | null>(null);
  const cardContentRef = useRef<HTMLDivElement | null>(null);
  const cardStepsRef = useRef<HTMLElement | null>(null);
  const tourRailRef = useRef<HTMLElement | null>(null);
  const scrollHintRef = useRef<HTMLDivElement | null>(null);
  const outroBoxRef = useRef<HTMLDivElement | null>(null);
  const overviewBtnRef = useRef<HTMLButtonElement | null>(null);
  const themeBtnRef = useRef<HTMLButtonElement | null>(null);
  const modeDfsBtnRef = useRef<HTMLButtonElement | null>(null);
  const modeBfsBtnRef = useRef<HTMLButtonElement | null>(null);
  const replayBtnRef = useRef<HTMLButtonElement | null>(null);
  const switchOutroBtnRef = useRef<HTMLButtonElement | null>(null);
  const treeOutroBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const appEl = appRef.current!;
    const worldEl = worldRef.current!;
    const chartSvg = chartSvgRef.current!;
    const cellsLayer = cellsLayerRef.current!;
    const scrimEl = scrimRef.current!;
    const overlayEl = overlayRef.current!;
    const overlaySvg = overlaySvgRef.current!;
    const cardLayerEl = cardLayerRef.current!;
    const cardFrameEl = cardFrameRef.current!;
    const cardShellEl = cardShellRef.current!;
    const shellFaceEl = shellFaceRef.current!;
    const cardContentEl = cardContentRef.current!;
    const cardStepsEl = cardStepsRef.current!;
    const tourRailEl = tourRailRef.current!;
    const scrollHintEl = scrollHintRef.current!;
    const outroBoxEl = outroBoxRef.current!;
    const overviewBtn = overviewBtnRef.current!;
    const themeBtn = themeBtnRef.current!;
    const modeDfsBtn = modeDfsBtnRef.current!;
    const modeBfsBtn = modeBfsBtnRef.current!;
    const replayBtn = replayBtnRef.current!;
    const switchOutroBtn = switchOutroBtnRef.current!;
    const treeOutroBtn = treeOutroBtnRef.current!;

    if (!appEl || !chartSvg || !cellsLayer || !overlaySvg) return;

    // Reset DOM containers cleanly on mount
    chartSvg.innerHTML = "";
    cellsLayer.innerHTML = "";
    overlaySvg.innerHTML = "";
    tourRailEl.innerHTML = "";

    const layout = computeLayout();
    worldEl.style.width = `${layout.width}px`;
    worldEl.style.height = `${layout.height}px`;
    overlayEl.style.width = `${layout.width}px`;
    overlayEl.style.height = `${layout.height}px`;
    chartSvg.setAttribute("width", String(layout.width));
    chartSvg.setAttribute("height", String(layout.height));
    chartSvg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    overlaySvg.setAttribute("width", String(layout.width));
    overlaySvg.setAttribute("height", String(layout.height));
    overlaySvg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);

    const svgNS = "http://www.w3.org/2000/svg";
    const elSvg = <K extends keyof SVGElementTagNameMap>(
      tag: K,
      attrs: Record<string, string | number> = {}
    ): SVGElementTagNameMap[K] => {
      const el = document.createElementNS(svgNS, tag);
      for (const [k, v] of Object.entries(attrs)) {
        el.setAttribute(k, String(v));
      }
      return el;
    };

    const baseEdgesGroup = elSvg("g");
    const trailGroup = elSvg("g", { class: "trail" });
    const portsGroup = elSvg("g");
    chartSvg.append(baseEdgesGroup, trailGroup, portsGroup);

    const edgeEls: Record<string, SVGPathElement> = {};
    Object.entries(layout.edges).forEach(([id, pts]) => {
      const path = elSvg("path", { class: "edge", d: roundedPath(pts, 14) });
      baseEdgesGroup.appendChild(path);
      edgeEls[id] = path;
      const end = pts[pts.length - 1];
      portsGroup.appendChild(
        elSvg("circle", { class: "port", cx: end[0], cy: end[1], r: 3.5 })
      );
    });

    const previewPathEl = elSvg("path", {
      class: "preview-route",
      d: "",
      style: "display:none",
    });
    const previewRectEl = elSvg("rect", {
      class: "preview-target",
      rx: 18,
      style: "display:none",
    });
    const glidePathEl = elSvg("path", { fill: "none", stroke: "none" });
    const releasePulseEl = elSvg("circle", {
      class: "release-pulse",
      r: 4,
    });
    const cometEl = elSvg("g", { class: "comet" });
    const tail1 = elSvg("path", { class: "tail t1" });
    const tail2 = elSvg("path", { class: "tail t2" });
    const tail3 = elSvg("path", { class: "tail t3" });
    const headG = elSvg("g", { class: "head" });
    headG.appendChild(elSvg("circle", { class: "head-glow", r: 9 }));
    headG.appendChild(
      elSvg("path", { d: "M 9 0 L -5 -6 L -2 0 L -5 6 Z" })
    );
    cometEl.append(tail1, tail2, tail3, headG);
    overlaySvg.append(
      previewPathEl,
      previewRectEl,
      glidePathEl,
      releasePulseEl,
      cometEl
    );

    function renderDiscMedia(node: SlideNode, allowPhoto: boolean) {
      if (!allowPhoto || node.wing === "root") {
        return { hasPhoto: false, html: ICONS[node.icon] };
      }
      const p = PRESENTERS[node.wing];
      if (!p?.photoSrc) {
        return { hasPhoto: false, html: ICONS[node.icon] };
      }
      return {
        hasPhoto: true,
        html: `<img class="disc-photo${p.cutout ? " is-cutout" : ""}" src="${p.photoSrc}" alt="${escapeHtml(p.name)} (${p.roll})" draggable="false" />`,
      };
    }

    let mode: "dfs" | "bfs" = "dfs";
    let order = getOrder(mode);
    let trailPaths: SVGPathElement[] = [];
    let trailLengths: number[] = [];
    let activeCardId: string | null = null;
    let revealEls: HTMLElement[] = [];
    let cardTargetRect = { left: 0, top: 0, width: 800, height: 500 };

    const state = {
      intro: true,
      p: -1,
      pt: -1,
      ov: 0,
      mode: "free" as "free" | "anim",
      dirS: 1,
      prevP: -1,
      lastInput: 0,
      inputDir: 1,
      jump: null as null | { from: number; to: number; f: number; L: number },
      cometKey: "",
      lastGlide: null as null | {
        key: string;
        t: number;
        from: number;
        to: number;
      },
      rendered: "",
    };

    const cellEls: Record<string, HTMLButtonElement> = {};
    Object.values(SLIDE_NODES).forEach((node) => {
      const b = layout.boxes[node.id];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cell r${node.rank} w-${node.wing}${
        node.rank === 2 && node.wing !== "root" ? " filled" : ""
      }`;
      btn.style.left = `${b.x}px`;
      btn.style.top = `${b.y}px`;
      btn.style.width = `${b.w}px`;
      btn.style.height = `${b.h}px`;
      const disc = renderDiscMedia(node, node.rank === 2);
      const cellPre =
        node.rank === 1
          ? "OPENING · SLIDE 01"
          : node.rank === 2
            ? node.subCell || `CLOSING · SLIDE ${node.slideNumber}`
            : `SLIDE ${String(node.slideNumber).padStart(2, "0")} · ${node.presenter.roll}`;

      btn.innerHTML = `
        <span class="cell-disc${disc.hasPhoto ? " has-photo" : ""}">${disc.html}</span>
        <span class="cell-title">
          <span class="cell-pre">${escapeHtml(cellPre)}</span>
          <span class="cell-main">${escapeHtml(node.shortTitle)}</span>
          ${
            node.rank === 1
              ? `<span class="cell-sub" style="font-size:13px;opacity:.85;">2024-SE-37 · 2024-SE-08 · 2024-SE-10 · Java</span>`
              : ""
          }
        </span>
      `;
      btn.addEventListener("click", () => {
        if (state.intro) skipIntro();
        const idx = order.indexOf(node.id);
        if (idx >= 0) jumpTo(idx);
      });
      cellsLayer.appendChild(btn);
      cellEls[node.id] = btn;
    });

    function rebuildTrailsAndRail() {
      order = getOrder(mode);
      trailGroup.innerHTML = "";
      trailPaths = [];
      trailLengths = [];

      for (let i = 0; i < order.length - 1; i++) {
        const fromId = order[i];
        const toId = order[i + 1];
        const pts = routePoints(layout, fromId, toId);
        const d = roundedPath(pts, 14);
        const p = elSvg("path", {
          class: `trail-seg w-${SLIDE_NODES[toId].wing}`,
          d,
          stroke: `var(--trail-${SLIDE_NODES[toId].wing})`,
        });
        trailGroup.appendChild(p);
        const L = p.getTotalLength();
        p.style.strokeDasharray = `${L} ${L + 20}`;
        p.style.strokeDashoffset = `${L}`;
        trailPaths.push(p);
        trailLengths.push(L);
      }

      const groups = getRailGroups(mode, order);
      tourRailEl.innerHTML = "";
      order.forEach((id, i) => {
        const node = SLIDE_NODES[id];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `tick w-${node.wing}${
          i > 0 && groups[i] !== groups[i - 1] ? " is-gap" : ""
        }`;
        btn.setAttribute("aria-label", `${i + 1}. ${node.shortTitle}`);
        btn.innerHTML = `<span class="tick-label">${i + 1}. ${escapeHtml(node.shortTitle)}</span>`;
        btn.addEventListener("click", () => {
          if (state.intro) skipIntro();
          jumpTo(i);
        });
        tourRailEl.appendChild(btn);
      });
    }

    function fitCardToViewport() {
      const padStyle = getComputedStyle(cardLayerEl);
      const maxH =
        cardLayerEl.clientHeight -
        parseFloat(padStyle.paddingTop) -
        parseFloat(padStyle.paddingBottom) -
        cardStepsEl.getBoundingClientRect().height -
        14;
      (cardContentEl.style as CSSStyleDeclaration & { zoom: string }).zoom = "1";
      const h = cardContentEl.getBoundingClientRect().height;
      if (h > maxH && maxH > 200) {
        let lo = 0.52;
        let hi = 1;
        for (let i = 0; i < 8; i++) {
          const mid = (lo + hi) / 2;
          (cardContentEl.style as CSSStyleDeclaration & { zoom: string }).zoom =
            String(mid);
          if (cardContentEl.getBoundingClientRect().height <= maxH) lo = mid;
          else hi = mid;
        }
        (cardContentEl.style as CSSStyleDeclaration & { zoom: string }).zoom =
          String(lo);
      }
    }

    function showPreview(fromIdx: number, toIdx: number) {
      if (fromIdx < 0 || toIdx < 0 || toIdx >= order.length) return;
      const fromId = order[fromIdx];
      const toId = order[toIdx];
      const pts = routePoints(layout, fromId, toId);
      const d = roundedPath(pts, 14);
      const box = layout.boxes[toId];
      previewPathEl.setAttribute("d", d);
      previewPathEl.style.display = "block";
      previewRectEl.setAttribute(
        "class",
        `preview-target w-${SLIDE_NODES[toId].wing}`
      );
      previewRectEl.setAttribute("x", String(box.x - 6));
      previewRectEl.setAttribute("y", String(box.y - 6));
      previewRectEl.setAttribute("width", String(box.w + 12));
      previewRectEl.setAttribute("height", String(box.h + 12));
      previewRectEl.style.display = "block";
    }

    function hidePreview() {
      previewPathEl.style.display = "none";
      previewRectEl.style.display = "none";
    }

    function renderCard(id: string) {
      const node = SLIDE_NODES[id];
      const idx = order.indexOf(id);
      cardFrameEl.className = `card-frame pcard ${node.wing}${
        id === ROOT_ID ? " is-root" : ""
      }`;

      const parentChip = node.parentId
        ? `<div class="rel">
            <span class="rel-label">Branch Parent</span>
            <button type="button" class="chip" data-jump-id="${node.parentId}">
              <i class="dot w-${SLIDE_NODES[node.parentId].wing}"></i>${escapeHtml(SLIDE_NODES[node.parentId].shortTitle)}
            </button>
          </div>`
        : "";

      const childChips = node.children.length
        ? `<div class="rel">
            <span class="rel-label">${
              id === ROOT_ID
                ? `${node.children.length} Branches (DFS Order)`
                : "Branch Slides"
            }</span>
            ${node.children
              .map(
                (cid) => `
                <button type="button" class="chip" data-jump-id="${cid}">
                  <i class="dot w-${SLIDE_NODES[cid].wing}"></i>${escapeHtml(SLIDE_NODES[cid].shortTitle)}
                </button>`
              )
              .join("")}
          </div>`
        : "";

      const topDisc = renderDiscMedia(node, node.wing !== "root");
      const avatarHtml = topDisc.hasPhoto
        ? topDisc.html
        : escapeHtml(node.presenter.initials);

      const pointsHtml = node.points.length
        ? `<section class="card-duties">
            <ul>
              ${node.points
                .map(
                  (pt) =>
                    `<li data-reveal>${
                      pt.label
                        ? `<span class="pt-label">${escapeHtml(pt.label)}</span>`
                        : ""
                    }${escapeHtml(pt.text)}</li>`
                )
                .join("")}
            </ul>
          </section>`
        : "";

      const codeHtml = node.codeBlock
        ? `<pre class="card-code" data-reveal><code>${escapeHtml(node.codeBlock)}</code></pre>`
        : "";

      cardContentEl.innerHTML = `
        <header class="card-top" data-reveal>
          <span class="card-disc${topDisc.hasPhoto ? " has-photo" : ""}">${topDisc.html}</span>
          <span class="card-eyebrow">${escapeHtml(node.tier)}</span>
          <span class="card-counter"><b>${String(idx + 1).padStart(2, "0")}</b> / ${order.length}</span>
        </header>
        <div class="card-hero">
          <div class="card-main-col">
            <div class="card-prefix" data-reveal>${
              node.wing === "root"
                ? "SINGLETON DESIGN PATTERN · SOFTWARE ENGINEERING · JAVA"
                : `${escapeHtml(node.presenter.name)} · ${escapeHtml(node.presenter.roll)}`
            }</div>
            <h2 class="card-title" data-reveal>${escapeHtml(node.title)}</h2>
            <div class="card-bar" data-reveal></div>
            <div data-reveal>
              <span class="presenter-pill">
                <span class="presenter-avatar${topDisc.hasPhoto ? " has-photo" : ""}">${avatarHtml}</span>
                <span>${escapeHtml(node.presenter.name)}</span>
                <span class="presenter-roll">${escapeHtml(node.presenter.roll)}</span>
              </span>
            </div>
            <p class="card-desc" data-reveal>${escapeHtml(node.description)}</p>
            ${pointsHtml}
            ${codeHtml}
            ${
              node.takeaway
                ? `<div class="card-takeaway" data-reveal>
                    <small>${escapeHtml(node.takeawayLabel || "KEY TAKEAWAY")}</small>
                    ${escapeHtml(node.takeaway)}
                  </div>`
                : ""
            }
          </div>
          <div class="card-visual-wrap" data-reveal>
            ${wingMotifSvg(node.wing)}
            <div class="visual-panel">
              ${renderSlideVisual(node.visual)}
            </div>
          </div>
        </div>
        <footer class="card-rels" data-reveal>
          ${parentChip}
          ${childChips}
        </footer>
      `;

      cardContentEl.querySelectorAll("[data-jump-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const jumpId = btn.getAttribute("data-jump-id");
          if (!jumpId) return;
          const targetIdx = order.indexOf(jumpId);
          if (targetIdx >= 0) jumpTo(targetIdx);
        });
      });

      const prevId = idx > 0 ? order[idx - 1] : null;
      const nextId = idx < order.length - 1 ? order[idx + 1] : null;

      cardStepsEl.innerHTML = `
        ${
          prevId
            ? `<button type="button" class="step prev" id="btnPrev">
                ${ICONS.prev}
                <span><small>Previous · ${escapeHtml(SLIDE_NODES[prevId].presenter.roll)}</small><b><i class="dot w-${SLIDE_NODES[prevId].wing}"></i>${escapeHtml(SLIDE_NODES[prevId].shortTitle)}</b></span>
              </button>`
            : `<span></span>`
        }
        <button type="button" class="step next" id="btnNext">
          ${ICONS.next}
          ${
            nextId
              ? `<span><small>Next · ${escapeHtml(SLIDE_NODES[nextId].presenter.roll)}</small><b><i class="dot w-${SLIDE_NODES[nextId].wing}"></i>${escapeHtml(SLIDE_NODES[nextId].shortTitle)}</b></span>`
              : `<span><small>End of DFS Tour</small><b>Finish Tour</b></span>`
          }
        </button>
      `;

      const btnPrev = document.getElementById("btnPrev");
      const btnNext = document.getElementById("btnNext");
      if (btnPrev) {
        btnPrev.addEventListener("click", () => stepBy(-1));
        btnPrev.addEventListener("mouseenter", () => showPreview(idx, idx - 1));
        btnPrev.addEventListener("mouseleave", hidePreview);
      }
      if (btnNext) {
        btnNext.addEventListener("click", () => stepBy(1));
        btnNext.addEventListener("mouseenter", () => {
          if (nextId) showPreview(idx, idx + 1);
        });
        btnNext.addEventListener("mouseleave", hidePreview);
      }

      fitCardToViewport();
      const rect = cardFrameEl.getBoundingClientRect();
      cardTargetRect = {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      };
      revealEls = Array.from(cardContentEl.querySelectorAll("[data-reveal]"));
    }

    const onCardPointerMove = (e: PointerEvent) => {
      const r = cardFrameEl.getBoundingClientRect();
      cardFrameEl.style.setProperty(
        "--mx",
        String(((e.clientX - r.left) / r.width - 0.5) * 2)
      );
      cardFrameEl.style.setProperty(
        "--my",
        String(((e.clientY - r.top) / r.height - 0.5) * 2)
      );
    };
    const onCardPointerLeave = () => {
      cardFrameEl.style.setProperty("--mx", "0");
      cardFrameEl.style.setProperty("--my", "0");
    };
    cardFrameEl.addEventListener("pointermove", onCardPointerMove);
    cardFrameEl.addEventListener("pointerleave", onCardPointerLeave);

    const clamp = (v: number, a: number, b: number) =>
      Math.min(b, Math.max(a, v));
    const clamp01 = (v: number) => clamp(v, 0, 1);
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const smooth = (t: number) => t * t * (3 - 2 * t);
    const easeInOut = (t: number) =>
      t < 0.5 ? 2 * t * t : 1 - ((-2 * t + 2) ** 2) / 2;
    const backOut = (t: number) =>
      1 + 1.45 * ((t - 1) ** 3) + 0.45 * ((t - 1) ** 2);
    const camLerp = (
      a: { x: number; y: number; s: number },
      b: { x: number; y: number; s: number },
      t: number
    ) => ({
      x: lerp(a.x, b.x, t),
      y: lerp(a.y, b.y, t),
      s: lerp(a.s, b.s, t),
    });

    const Y_OFF = 26;
    const X1 = 0.28;
    const X2 = 0.66;
    const T_TAIL = [170, 96, 40];

    function getScales() {
      const w = appEl.clientWidth;
      const h = appEl.clientHeight;
      const fit = Math.min((w - 56) / layout.width, (h - 110) / layout.height);
      const focus = clamp(
        Math.min((w * 0.5) / 340, (h * 0.38) / 130),
        0.7,
        1.35
      );
      const travel = clamp(fit * 1.65, fit, focus * 0.9);
      return { fit, focus, travel };
    }

    function camOverview() {
      return { x: layout.width / 2, y: layout.height / 2, s: getScales().fit };
    }

    function camNode(id: string) {
      const b = layout.boxes[id];
      return { x: b.x + b.w / 2, y: b.y + b.h / 2, s: getScales().focus };
    }

    function camAlongGlide(glide: {
      el: SVGPathElement;
      L: number;
      t: number;
      from: number;
      to: number;
    }) {
      const pt = glide.el.getPointAtLength(easeInOut(glide.t) * glide.L);
      const c1 = camNode(order[glide.from]);
      const c2 = camNode(order[glide.to]);
      const f1 = 1 - smooth(clamp01(glide.t / 0.22));
      const f2 = smooth(clamp01((glide.t - 0.78) / 0.22));
      const fm = 1 - f1 - f2;
      const { fit, travel, focus } = getScales();
      const zoomDip =
        glide.L > 520
          ? Math.min(1, (glide.L - 520) / 1400) *
            Math.max(0, travel - Math.max(fit * 1.15, travel * 0.52))
          : 0;
      return {
        x: f1 * c1.x + f2 * c2.x + fm * pt.x,
        y: f1 * c1.y + f2 * c2.y + fm * pt.y,
        s:
          (f1 + f2) * focus +
          fm * travel -
          zoomDip * Math.sin(Math.PI * glide.t),
      };
    }

    function triggerPulse(x: number, y: number, wing: string) {
      releasePulseEl.setAttribute("cx", String(x));
      releasePulseEl.setAttribute("cy", String(y));
      releasePulseEl.style.setProperty("--comet", `var(--trail-${wing})`);
      const start = performance.now();
      const step = (now: number) => {
        const t = clamp01((now - start) / 550);
        const e = 1 - (1 - t) ** 2;
        releasePulseEl.setAttribute("r", String(4 + 34 * e));
        releasePulseEl.setAttribute("opacity", String(0.9 * (1 - t)));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    function triggerArrival(id: string) {
      const cell = cellEls[id];
      if (!cell) return;
      cell.classList.remove("is-arrived");
      void cell.offsetWidth;
      cell.classList.add("is-arrived");
      window.setTimeout(() => cell.classList.remove("is-arrived"), 780);
    }

    function updateComet(
      glide: null | {
        el: SVGPathElement;
        L: number;
        t: number;
        key: string;
        from: number;
        to: number;
      }
    ) {
      const last = state.lastGlide;
      if (glide && (!last || last.key !== glide.key)) {
        const s0 = state.dirS >= 0 ? 0 : glide.L;
        const pt0 = glide.el.getPointAtLength(s0);
        triggerPulse(pt0.x, pt0.y, SLIDE_NODES[order[glide.to]].wing);
      }
      if (!glide && last) {
        if (last.t > 0.5 && state.dirS >= 0) triggerArrival(order[last.to]);
        else if (last.t < 0.5 && state.dirS < 0)
          triggerArrival(order[last.from]);
      }
      state.lastGlide = glide
        ? { key: glide.key, t: glide.t, from: glide.from, to: glide.to }
        : null;

      if (!glide || state.ov > 0) {
        cometEl.style.opacity = "0";
        return;
      }
      if (state.cometKey !== glide.key) {
        const d = glide.el.getAttribute("d") || "";
        [tail1, tail2, tail3].forEach((t, i) => {
          t.setAttribute("d", d);
          t.style.strokeDasharray = `${T_TAIL[i]} ${glide.L + 400}`;
        });
        cometEl.style.setProperty(
          "--comet",
          `var(--trail-${SLIDE_NODES[order[glide.to]].wing})`
        );
        state.cometKey = glide.key;
      }
      const s = easeInOut(glide.t) * glide.L;
      const fwd = state.dirS >= 0;
      const pt = glide.el.getPointAtLength(s);
      const sNext = clamp(s + (fwd ? 10 : -10), 0, glide.L);
      const ptNext = glide.el.getPointAtLength(
        Math.abs(sNext - s) > 0.8
          ? sNext
          : clamp(s - (fwd ? 10 : -10), 0, glide.L)
      );
      let ang =
        (Math.atan2(ptNext.y - pt.y, ptNext.x - pt.x) * 180) / Math.PI;
      if (Math.abs(sNext - s) <= 0.8) ang += 180;

      headG.setAttribute("transform", `translate(${pt.x} ${pt.y}) rotate(${ang})`);
      [tail1, tail2, tail3].forEach((t, i) => {
        t.style.strokeDashoffset = String(fwd ? -(s - T_TAIL[i]) : -s);
      });
      cometEl.style.opacity = String(
        smooth(clamp01(glide.t / 0.08)) * smooth(clamp01((1 - glide.t) / 0.08))
      );
    }

    function updateTrails(p: number) {
      trailPaths.forEach((path, i) => {
        const L = trailLengths[i] || 0;
        let f = easeInOut(clamp01((p - i - X1) / (X2 - X1)));
        if (state.jump) {
          const j = state.jump;
          if (i >= Math.min(j.from, j.to) && i < Math.max(j.from, j.to)) {
            const jf = easeInOut(clamp01((j.f - X1) / (X2 - X1)));
            f = j.to > j.from ? jf : 1 - jf;
          }
        }
        path.style.strokeDashoffset = String(L * (1 - f));
      });
    }

    function updateCardMorph(
      idx: number,
      openAmt: number,
      cam: { x: number; y: number; s: number }
    ) {
      if (idx < 0 || openAmt <= 0.002) {
        cardLayerEl.style.visibility = "hidden";
        cardLayerEl.classList.remove("is-live");
        scrimEl.style.opacity = "0";
        worldEl.style.filter = "";
        return;
      }

      const id = order[idx];
      if (activeCardId !== id) {
        activeCardId = id;
        renderCard(id);
        const cell = cellEls[id];
        if (cell) {
          shellFaceEl.style.background =
            getComputedStyle(cell).backgroundColor;
        }
      }

      const w = appEl.clientWidth;
      const h = appEl.clientHeight;
      const b = layout.boxes[id];
      const tx = w / 2 - cam.x * cam.s;
      const ty = h / 2 + Y_OFF - cam.y * cam.s;
      const cellRect = {
        left: b.x * cam.s + tx,
        top: b.y * cam.s + ty,
        width: b.w * cam.s,
        height: b.h * cam.s,
      };

      const e = backOut(openAmt);
      cardShellEl.style.left = `${lerp(cellRect.left - cardTargetRect.left, 0, e)}px`;
      cardShellEl.style.top = `${lerp(cellRect.top - cardTargetRect.top, 0, e)}px`;
      cardShellEl.style.width = `${lerp(cellRect.width, cardTargetRect.width, e)}px`;
      cardShellEl.style.height = `${lerp(cellRect.height, cardTargetRect.height, e)}px`;
      cardShellEl.style.borderRadius = `${lerp(
        16 * cam.s,
        w < 640 ? 22 : 28,
        clamp01(openAmt * 1.3)
      )}px`;

      shellFaceEl.style.opacity = String(1 - clamp01((openAmt - 0.06) / 0.45));
      cardContentEl.style.visibility = openAmt > 0.42 ? "visible" : "hidden";

      const span = 0.28 / Math.max(1, revealEls.length - 1);
      revealEls.forEach((el, k) => {
        const r = clamp01((openAmt - 0.48 - k * span) / 0.22);
        el.style.opacity = String(r);
        el.style.transform = r < 1 ? `translateY(${(1 - r) * 14}px)` : "";
      });

      const stepOp = clamp01((openAmt - 0.78) / 0.22);
      cardStepsEl.style.opacity = String(stepOp);
      cardStepsEl.style.visibility = stepOp > 0 ? "visible" : "hidden";
      cardStepsEl.style.transform =
        stepOp < 1 ? `translateY(${(1 - stepOp) * 10}px)` : "";

      cardLayerEl.style.visibility = "visible";
      cardLayerEl.classList.toggle("is-live", openAmt >= 0.96);

      const scrimAmt = smooth(clamp01(openAmt));
      scrimEl.style.opacity = String(scrimAmt);
      const blurMax = appEl.dataset.theme === "light" ? 10 : 7;
      worldEl.style.filter =
        scrimAmt > 0.01 ? `blur(${(blurMax * scrimAmt).toFixed(2)}px)` : "";
    }

    function renderFrame() {
      const n = order.length;
      const p = state.p;
      let cam: { x: number; y: number; s: number };
      let focusIdx = -1;
      let openAmt = 0;
      let glide: null | {
        el: SVGPathElement;
        L: number;
        t: number;
        key: string;
        from: number;
        to: number;
      } = null;

      if (state.jump) {
        const j = state.jump;
        if (j.f < X1) {
          focusIdx = j.from;
          openAmt = smooth(1 - clamp01((j.f - 0.04) / 0.24));
          cam = camNode(order[j.from]);
        } else if (j.f < X2) {
          glide = {
            el: glidePathEl,
            L: j.L,
            t: (j.f - X1) / (X2 - X1),
            key: `jump-${j.from}-${j.to}`,
            from: j.from,
            to: j.to,
          };
          cam = camAlongGlide(glide);
        } else {
          focusIdx = j.to;
          openAmt = smooth(clamp01((j.f - X2) / (1 - X2)));
          cam = camNode(order[j.to]);
        }
      } else if (p <= -1) {
        cam = camOverview();
      } else if (p < 0) {
        const f = p + 1;
        cam = camLerp(
          camOverview(),
          camNode(order[0]),
          easeInOut(clamp01(f / 0.62))
        );
        focusIdx = 0;
        openAmt = smooth(clamp01((f - 0.56) / 0.44));
      } else if (p >= n - 1) {
        const f = p - (n - 1);
        focusIdx = n - 1;
        openAmt = smooth(1 - clamp01((f - 0.04) / 0.24));
        cam = camLerp(
          camNode(order[n - 1]),
          camOverview(),
          easeInOut(clamp01((f - X1) / (1 - X1)))
        );
      } else {
        const idx = Math.floor(p);
        const frac = p - idx;
        const seg = trailPaths[idx];
        if (frac < X1 || !seg) {
          focusIdx = idx;
          openAmt = smooth(1 - clamp01((frac - 0.04) / 0.24));
          cam = camNode(order[idx]);
        } else if (frac < X2) {
          glide = {
            el: seg,
            L: trailLengths[idx],
            t: (frac - X1) / (X2 - X1),
            key: `seg-${mode}-${idx}`,
            from: idx,
            to: idx + 1,
          };
          cam = camAlongGlide(glide);
        } else {
          focusIdx = idx + 1;
          openAmt = smooth(clamp01((frac - X2) / (1 - X2)));
          cam = camNode(order[idx + 1]);
        }
      }

      if (state.ov > 0) {
        openAmt *= Math.max(0, 1 - state.ov * 2.2);
        cam = camLerp(cam, camOverview(), easeInOut(state.ov));
      }

      const w = appEl.clientWidth;
      const h = appEl.clientHeight;
      const tx = w / 2 - cam.x * cam.s;
      const ty = h / 2 + Y_OFF - cam.y * cam.s;
      worldEl.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${cam.s})`;
      overlayEl.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${cam.s})`;

      updateComet(glide);
      updateTrails(p);
      updateCardMorph(focusIdx, openAmt, cam);

      const settled =
        Math.abs(p - Math.round(p)) < 0.01 ? Math.round(p) : -1;
      const isOverview = p <= -0.9 && state.ov === 0 && !state.jump;
      const isOutro = p >= n - 0.02 && !state.jump;

      scrollHintEl.classList.toggle("is-visible", isOverview && !state.intro);
      outroBoxEl.style.display = isOutro ? "flex" : "none";
      overviewBtn.disabled = isOverview || openAmt < 0.5;

      const activeIdx = focusIdx >= 0 ? focusIdx : settled;
      Object.entries(cellEls).forEach(([id, el]) =>
        el.classList.toggle("is-active", activeIdx >= 0 && order[activeIdx] === id)
      );

      const railTicks = tourRailEl.querySelectorAll(".tick");
      railTicks.forEach((tk, i) => {
        tk.classList.toggle("is-current", i === activeIdx);
        tk.classList.toggle("is-visited", activeIdx >= 0 && i < activeIdx);
      });
    }

    let animTween: number | null = null;
    function runTween(
      durMs: number,
      onUpdate: (t: number) => void,
      onDone?: () => void
    ) {
      if (animTween) cancelAnimationFrame(animTween);
      const start = performance.now();
      const tick = (now: number) => {
        const t = clamp01((now - start) / durMs);
        onUpdate(t);
        if (t < 1) {
          animTween = requestAnimationFrame(tick);
        } else {
          animTween = null;
          onDone?.();
        }
      };
      animTween = requestAnimationFrame(tick);
    }

    function stepBy(delta: number) {
      if (state.intro) return skipIntro();
      if (state.mode === "anim") return;
      if (state.ov > 0.5 && delta > 0) return flyBackIn();
      const cur = clamp(Math.round(state.p), -1, order.length);
      const next = clamp(cur + delta, -1, order.length);
      if (next === cur) return;

      state.mode = "anim";
      state.pt = next;
      state.dirS = Math.sign(delta) || 1;
      const fromP = state.p;
      const dur = Math.abs(next - fromP) * 1950;
      runTween(
        dur,
        (t) => {
          state.p = lerp(fromP, next, easeInOut(t));
        },
        () => {
          state.p = next;
          state.pt = next;
          state.mode = "free";
        }
      );
    }

    function jumpTo(targetIdx: number) {
      if (state.intro) skipIntro();
      if (
        state.mode === "anim" ||
        targetIdx < 0 ||
        targetIdx >= order.length
      )
        return;
      const cur = Math.round(state.p);
      if (state.p <= -0.5 || state.p >= order.length - 0.5) {
        state.mode = "anim";
        const fromP = state.p <= -0.5 ? -1 : order.length;
        if (targetIdx === 0 && fromP === -1) {
          runTween(
            1400,
            (t) => {
              state.p = lerp(-1, 0, easeInOut(t));
            },
            () => {
              state.p = 0;
              state.pt = 0;
              state.mode = "free";
            }
          );
        } else {
          state.ov = 1;
          state.p = targetIdx;
          state.pt = targetIdx;
          runTween(
            1300,
            (t) => {
              state.ov = 1 - t;
            },
            () => {
              state.ov = 0;
              state.mode = "free";
            }
          );
        }
        return;
      }

      if (targetIdx === cur) return;
      if (Math.abs(targetIdx - cur) === 1) return stepBy(targetIdx - cur);

      const pts = routePoints(layout, order[cur], order[targetIdx]);
      const d = roundedPath(pts, 14);
      glidePathEl.setAttribute("d", d);
      const L = glidePathEl.getTotalLength();
      state.mode = "anim";
      state.dirS = targetIdx > cur ? 1 : -1;
      state.jump = { from: cur, to: targetIdx, f: 0, L };
      runTween(
        Math.min(2400, 1450 + L * 0.35),
        (t) => {
          if (state.jump) state.jump.f = t;
        },
        () => {
          state.jump = null;
          state.p = targetIdx;
          state.pt = targetIdx;
          state.mode = "free";
        }
      );
    }

    function goOverview() {
      if (state.intro || state.mode === "anim" || state.ov > 0) return;
      if (state.p <= -0.5 || state.p >= order.length - 0.5) return;
      state.mode = "anim";
      runTween(
        1000,
        (t) => {
          state.ov = t;
        },
        () => {
          state.p = -1;
          state.pt = -1;
          state.ov = 0;
          state.mode = "free";
        }
      );
    }

    function flyBackIn() {
      if (state.mode === "anim" || state.ov < 0.5) return;
      state.mode = "anim";
      const startOv = state.ov;
      runTween(
        1000,
        (t) => {
          state.ov = lerp(startOv, 0, t);
        },
        () => {
          state.ov = 0;
          state.mode = "free";
        }
      );
    }

    function setRouteMode(newMode: "dfs" | "bfs") {
      if (newMode === mode || state.mode === "anim") return;
      const curId =
        state.p >= 0 && state.p < order.length
          ? order[Math.round(state.p)]
          : null;
      mode = newMode;
      modeDfsBtn.setAttribute("aria-pressed", String(mode === "dfs"));
      modeBfsBtn.setAttribute("aria-pressed", String(mode === "bfs"));
      rebuildTrailsAndRail();
      if (curId) {
        const idx = order.indexOf(curId);
        state.p = idx;
        state.pt = idx;
      } else {
        state.p = -1;
        state.pt = -1;
      }
      state.rendered = "";
    }

    let introTimer: number | null = null;
    function skipIntro() {
      if (!state.intro) return;
      if (introTimer) clearTimeout(introTimer);
      state.intro = false;
      state.lastInput = performance.now();
      Object.values(cellEls).forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "";
      });
      Object.values(edgeEls).forEach((p) => {
        p.style.strokeDasharray = "";
        p.style.strokeDashoffset = "";
      });
      state.rendered = "";
    }

    function playIntro() {
      const r1 = [cellEls[ROOT_ID]];
      const r2 = SLIDE_NODES[ROOT_ID].children.map((id) => cellEls[id]);
      const r3 = Object.values(SLIDE_NODES)
        .filter((n) => n.rank === 3)
        .map((n) => cellEls[n.id]);
      const r2Edges = SLIDE_NODES[ROOT_ID].children.map((id) => edgeEls[id]);
      const r3Edges = Object.values(SLIDE_NODES)
        .filter((n) => n.rank === 3)
        .map((n) => edgeEls[n.id]);

      [...r1, ...r2, ...r3].forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(14px) scale(0.92)";
      });
      [...r2Edges, ...r3Edges].forEach((p) => {
        const L = p.getTotalLength();
        p.style.strokeDasharray = `${L} ${L}`;
        p.style.strokeDashoffset = `${L}`;
      });

      const animGroup = <T,>(
        els: T[],
        dur: number,
        stagger: number,
        delay: number,
        fn: (el: T, t: number) => void
      ) => {
        els.forEach((el, i) => {
          const t0 = performance.now() + delay + i * stagger;
          const step = (now: number) => {
            if (!state.intro) return;
            const t = clamp01((now - t0) / dur);
            fn(el, t);
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      };

      animGroup(r1, 520, 0, 120, (el, t) => {
        const e = backOut(t);
        el.style.opacity = String(t);
        el.style.transform = `translateY(${(1 - e) * 14}px) scale(${lerp(0.86, 1, e)})`;
      });
      animGroup(r2Edges, 450, 50, 380, (p, t) => {
        const L = p.getTotalLength();
        p.style.strokeDashoffset = String(L * (1 - easeInOut(t)));
      });
      animGroup(r2, 420, 65, 620, (el, t) => {
        const e = backOut(t);
        el.style.opacity = String(t);
        el.style.transform = `translateY(${(1 - e) * 16}px) scale(${lerp(0.92, 1, e)})`;
      });
      animGroup(r3Edges, 360, 18, 920, (p, t) => {
        const L = p.getTotalLength();
        p.style.strokeDashoffset = String(L * (1 - easeInOut(t)));
      });
      animGroup(r3, 320, 22, 1080, (el, t) => {
        const e = easeInOut(t);
        el.style.opacity = String(t);
        el.style.transform = `translateX(${(1 - e) * -10}px) scale(1)`;
      });

      introTimer = window.setTimeout(() => {
        skipIntro();
      }, 1780);
    }

    function updateThemeIcon() {
      themeBtn.innerHTML =
        appEl.dataset.theme === "dark" ? ICONS.sun : ICONS.moon;
    }

    const onThemeToggle = (e: MouseEvent) => {
      const next = appEl.dataset.theme === "dark" ? "light" : "dark";
      const apply = () => {
        appEl.dataset.theme = next;
        updateThemeIcon();
        state.rendered = "";
      };
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };
      if (!doc.startViewTransition) {
        apply();
        return;
      }
      const x = e.clientX || window.innerWidth - 60;
      const y = e.clientY || 36;
      const r = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );
      doc
        .startViewTransition(apply)
        .ready.then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${r}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 500,
              easing: "cubic-bezier(.4, 0, .2, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {});
    };
    themeBtn.addEventListener("click", onThemeToggle);

    let wheelCooldown = 0;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      e.preventDefault();
      const now = performance.now();
      if (state.intro) return skipIntro();
      if (now < wheelCooldown || state.mode !== "free" || state.jump) return;
      if (state.ov > 0.5) {
        if (e.deltaY > 0) flyBackIn();
        wheelCooldown = now + 220;
        return;
      }
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      state.pt = clamp(state.pt + dy / 1080, -1, order.length);
      state.inputDir = Math.sign(dy);
      state.lastInput = now;
    };
    appEl.addEventListener("wheel", onWheel, { passive: false });

    let touchStart: null | { x: number; y: number; pt: number } = null;
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      touchStart = { x: t.clientX, y: t.clientY, pt: state.pt };
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!touchStart || state.mode !== "free") return;
      const dy = touchStart.y - e.touches[0].clientY;
      if (Math.abs(dy) > 12) {
        e.preventDefault();
        state.pt = clamp(touchStart.pt + dy / 420, -1, order.length);
        state.inputDir = Math.sign(dy);
        state.lastInput = performance.now();
      }
    };
    appEl.addEventListener("touchstart", onTouchStart, { passive: true });
    appEl.addEventListener("touchmove", onTouchMove, { passive: false });

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "ArrowRight" ||
        e.key === "ArrowDown" ||
        e.key === "PageDown" ||
        e.key === " "
      ) {
        e.preventDefault();
        stepBy(1);
      } else if (
        e.key === "ArrowLeft" ||
        e.key === "ArrowUp" ||
        e.key === "PageUp"
      ) {
        e.preventDefault();
        stepBy(-1);
      } else if (e.key === "Escape") {
        e.preventDefault();
        goOverview();
      } else if (e.key === "Home") {
        e.preventDefault();
        jumpTo(0);
      } else if (e.key === "End") {
        e.preventDefault();
        jumpTo(order.length - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    const onDfsClick = () => setRouteMode("dfs");
    const onBfsClick = () => setRouteMode("bfs");
    const onOverviewClick = () => goOverview();
    const onReplayClick = () => {
      state.p = -1;
      state.pt = -1;
      state.ov = 0;
      jumpTo(0);
    };
    const onSwitchOutro = () => {
      setRouteMode(mode === "dfs" ? "bfs" : "dfs");
      state.p = -1;
      state.pt = -1;
      state.ov = 0;
      jumpTo(0);
    };
    const onTreeOutro = () => {
      state.p = -1;
      state.pt = -1;
      state.ov = 0;
      state.rendered = "";
    };
    const onResize = () => {
      if (activeCardId) {
        fitCardToViewport();
        const rect = cardFrameEl.getBoundingClientRect();
        cardTargetRect = {
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
        };
      }
      state.rendered = "";
    };

    modeDfsBtn.addEventListener("click", onDfsClick);
    modeBfsBtn.addEventListener("click", onBfsClick);
    overviewBtn.addEventListener("click", onOverviewClick);
    replayBtn.addEventListener("click", onReplayClick);
    switchOutroBtn.addEventListener("click", onSwitchOutro);
    treeOutroBtn.addEventListener("click", onTreeOutro);
    window.addEventListener("resize", onResize);

    let lastT = performance.now();
    let rafLoopId = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;

      if (state.mode === "free" && !state.intro) {
        if (
          now - state.lastInput > 260 &&
          Math.abs(state.pt - Math.round(state.pt)) > 1e-4
        ) {
          const fl = Math.floor(state.pt);
          const f = state.pt - fl;
          const snap = (
            state.inputDir > 0
              ? f > 0.28
              : state.inputDir < 0
                ? f > 0.72
                : f >= 0.5
          )
            ? fl + 1
            : fl;
          state.pt = clamp(snap, -1, order.length);
        }
        const diff = state.pt - state.p;
        if (Math.abs(diff) > 1e-4) {
          const maxStep = 0.48 * dt;
          state.p += clamp(
            diff * (1 - Math.exp(-dt / 0.34)),
            -maxStep,
            maxStep
          );
        } else if (state.p !== state.pt) {
          state.p = state.pt;
          state.rendered = "";
        }
      }

      const dp = state.p - state.prevP;
      if (Math.abs(dp) > 1e-6) state.dirS += (Math.sign(dp) - state.dirS) * 0.25;
      state.prevP = state.p;

      const sig = `${state.p.toFixed(4)}|${state.ov.toFixed(4)}|${
        state.jump ? state.jump.f.toFixed(4) : "-"
      }|${state.mode}`;
      if (sig !== state.rendered) {
        state.rendered = sig;
        renderFrame();
      }
      rafLoopId = requestAnimationFrame(loop);
    };

    updateThemeIcon();
    rebuildTrailsAndRail();
    renderFrame();
    playIntro();
    rafLoopId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafLoopId);
      if (animTween) cancelAnimationFrame(animTween);
      if (introTimer) clearTimeout(introTimer);
      cardFrameEl.removeEventListener("pointermove", onCardPointerMove);
      cardFrameEl.removeEventListener("pointerleave", onCardPointerLeave);
      themeBtn.removeEventListener("click", onThemeToggle);
      appEl.removeEventListener("wheel", onWheel);
      appEl.removeEventListener("touchstart", onTouchStart);
      appEl.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
      modeDfsBtn.removeEventListener("click", onDfsClick);
      modeBfsBtn.removeEventListener("click", onBfsClick);
      overviewBtn.removeEventListener("click", onOverviewClick);
      replayBtn.removeEventListener("click", onReplayClick);
      switchOutroBtn.removeEventListener("click", onSwitchOutro);
      treeOutroBtn.removeEventListener("click", onTreeOutro);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div id="app" ref={appRef} className="sp-tour" data-theme="light">
      <div className="tour-bg" aria-hidden="true" />

      <div id="world" ref={worldRef} className="tour-world">
        <svg id="chartSvg" ref={chartSvgRef} className="chart-svg" />
        <div id="cellsLayer" ref={cellsLayerRef} />
      </div>

      <div id="scrim" ref={scrimRef} className="tour-scrim" aria-hidden="true" />

      <div
        id="overlay"
        ref={overlayRef}
        className="tour-overlay"
        aria-hidden="true"
      >
        <svg id="overlaySvg" ref={overlaySvgRef} />
      </div>

      <div id="cardLayer" ref={cardLayerRef} className="card-layer">
        <div className="card-stack">
          <article
            id="cardFrame"
            ref={cardFrameRef}
            className="card-frame pcard root"
          >
            <div id="cardShell" ref={cardShellRef} className="card-shell">
              <div className="blob b1" />
              <div className="blob b2" />
              <div className="blob b3" />
              <div className="grain" />
              <div className="accent-frame" />
              <div
                id="shellFace"
                ref={shellFaceRef}
                className="shell-face"
              />
            </div>
            <div
              id="cardContent"
              ref={cardContentRef}
              className="card-content"
            />
          </article>
          <nav
            id="cardSteps"
            ref={cardStepsRef}
            className="card-steps"
            aria-label="Slide navigation"
          />
        </div>
      </div>

      <header className="tour-top" id="tourTop">
        <div className="brand">
          <span className="brand-mark">SP</span>
          <span className="brand-text">
            <b>Singleton Design Pattern</b>
            <span>Software Engineering · Java · DFS Hierarchy Tour</span>
          </span>
        </div>

        <div className="seg" role="group" aria-label="Traversal route">
          <button
            type="button"
            id="modeDfs"
            ref={modeDfsBtnRef}
            aria-pressed="true"
          >
            DFS · By Presenter
          </button>
          <button
            type="button"
            id="modeBfs"
            ref={modeBfsBtnRef}
            aria-pressed="false"
          >
            By Level
          </button>
        </div>

        <div className="top-actions">
          <a
            className="icon-btn"
            href="/Singleton_Design_Pattern_Java_Visual_Improved.pptx"
            download="Singleton_Design_Pattern_Java_Visual_Improved.pptx"
            title="Download PowerPoint (.pptx)"
            aria-label="Download PowerPoint (.pptx)"
            style={{ textDecoration: "none" }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </a>
          <button
            type="button"
            className="icon-btn"
            id="themeBtn"
            ref={themeBtnRef}
            title="Toggle Light / Dark Theme"
            aria-label="Toggle theme"
          />
          <button
            type="button"
            className="icon-btn"
            id="overviewBtn"
            ref={overviewBtnRef}
            title="Full Tree Overview (Esc)"
            aria-label="Back to full tree"
            disabled
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" />
            </svg>
          </button>
        </div>
      </header>

      <nav
        id="tourRail"
        ref={tourRailRef}
        className="tour-rail"
        aria-label="Tour progress"
      />

      <div id="scrollHint" ref={scrollHintRef} className="scroll-hint">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
        <span>
          Scroll, use ← → keys, or click any node to start the DFS tour
        </span>
      </div>

      <div
        id="outroBox"
        ref={outroBoxRef}
        className="outro"
        style={{ display: "none" }}
      >
        <b>DFS Tour Complete</b>
        <span id="outroDesc">
          All 18 slides visited · 2024-SE-37 → 2024-SE-08 → 2024-SE-10
        </span>
        <div className="outro-actions">
          <button
            type="button"
            className="pill-btn primary"
            id="replayBtn"
            ref={replayBtnRef}
          >
            Replay DFS Tour
          </button>
          <button
            type="button"
            className="pill-btn"
            id="switchOutroBtn"
            ref={switchOutroBtnRef}
          >
            Switch to By Level
          </button>
          <button
            type="button"
            className="pill-btn"
            id="treeOutroBtn"
            ref={treeOutroBtnRef}
          >
            Explore Full Tree
          </button>
        </div>
      </div>
    </div>
  );
}
