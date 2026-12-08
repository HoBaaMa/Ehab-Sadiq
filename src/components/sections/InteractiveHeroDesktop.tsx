import { useCallback, useEffect, useRef, useState } from "react";
import portraitImg from "@/assets/personal-picture.png";

interface Offset {
  x: number;
  y: number;
}

interface DragState {
  panelKey: "photos" | "editor" | null;
  pointerId: number;
  startX: number;
  startY: number;
  originX: number;
  originY: number;
}

const ARROW_STEPS: Record<string, [number, number]> = {
  ArrowLeft: [-20, 0],
  ArrowRight: [20, 0],
  ArrowUp: [0, -20],
  ArrowDown: [0, 20],
};

export const InteractiveHeroDesktop = () => {
  const desktopRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragState | null>(null);

  const [camera, setCamera] = useState({ x: 0, y: 0, scale: 1 });
  const [offsets, setOffsets] = useState<{ photos: Offset; editor: Offset }>({
    photos: { x: 0, y: 0 },
    editor: { x: 0, y: 0 },
  });
  const [zOrder, setZOrder] = useState<{ photos: number; editor: number }>({
    photos: 2,
    editor: 1,
  });
  const topLayerRef = useRef(2);

  const raisePanel = useCallback((key: "photos" | "editor") => {
    topLayerRef.current += 1;
    const nextZ = topLayerRef.current;
    setZOrder((prev) => ({ ...prev, [key]: nextZ }));
  }, []);

  const changeZoom = useCallback((factor: number, originX: number, originY: number) => {
    setCamera((prev) => {
      const nextScale = Math.min(2.2, Math.max(0.45, prev.scale * factor));
      const ratio = nextScale / prev.scale;
      return {
        x: originX - (originX - prev.x) * ratio,
        y: originY - (originY - prev.y) * ratio,
        scale: nextScale,
      };
    });
  }, []);

  // Non-passive wheel listener so scrolling inside the workspace zooms cleanly without scrolling the page
  useEffect(() => {
    const el = desktopRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      const bounds = el.getBoundingClientRect();
      const units = [1, 16, bounds.height][e.deltaMode] ?? 1;
      changeZoom(
        Math.exp(-e.deltaY * units * 0.002),
        e.clientX - bounds.left,
        e.clientY - bounds.top,
      );
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [changeZoom]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current || !e.isPrimary || e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest("[data-gesture-bar]")) return;

    const panelEl = target.closest<HTMLElement>("[data-window-key]");
    if (panelEl && !target.closest("[data-titlebar]")) return;

    const panelKey = (panelEl?.dataset.windowKey as "photos" | "editor" | undefined) ?? null;
    if (panelKey) raisePanel(panelKey);

    const origin = panelKey ? offsets[panelKey] : { x: camera.x, y: camera.y };
    dragRef.current = {
      panelKey,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: origin.x,
      originY: origin.y,
    };
    desktopRef.current?.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || e.pointerId !== drag.pointerId) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (drag.panelKey) {
      const key = drag.panelKey;
      setOffsets((prev) => ({
        ...prev,
        [key]: {
          x: drag.originX + dx / camera.scale,
          y: drag.originY + dy / camera.scale,
        },
      }));
    } else {
      setCamera((prev) => ({
        ...prev,
        x: drag.originX + dx,
        y: drag.originY + dy,
      }));
    }
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId === e.pointerId) {
      dragRef.current = null;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("[data-gesture-bar]")) return;

    const step = ARROW_STEPS[e.key];
    if (step) {
      e.preventDefault();
      const [dx, dy] = step;
      const panelEl = target.closest<HTMLElement>("[data-window-key]");
      const panelKey = panelEl?.dataset.windowKey as "photos" | "editor" | undefined;

      if (panelKey) {
        raisePanel(panelKey);
        setOffsets((prev) => ({
          ...prev,
          [panelKey]: {
            x: prev[panelKey].x + dx / camera.scale,
            y: prev[panelKey].y + dy / camera.scale,
          },
        }));
      } else {
        setCamera((prev) => ({ ...prev, x: prev.x + dx, y: prev.y + dy }));
      }
      return;
    }

    if (e.key === "+" || e.key === "=" || e.key === "-") {
      e.preventDefault();
      const el = desktopRef.current;
      if (!el) return;
      changeZoom(e.key === "-" ? 0.9 : 1.1, el.clientWidth / 2, el.clientHeight / 2);
    }
  };

  const resetView = () => {
    setCamera({ x: 0, y: 0, scale: 1 });
    setOffsets({ photos: { x: 0, y: 0 }, editor: { x: 0, y: 0 } });
    setZOrder({ photos: 2, editor: 1 });
    topLayerRef.current = 2;
  };

  return (
    <div
      ref={desktopRef}
      tabIndex={0}
      role="region"
      aria-label="Interactive developer workspace"
      aria-describedby="hero-workspace-gestures"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={handleKeyDown}
      className="desktop-dots relative hidden min-h-[470px] cursor-grab select-none overflow-hidden rounded-card border border-border active:cursor-grabbing lg:block"
      style={{
        touchAction: "none",
        backgroundPosition: `${camera.x}px ${camera.y}px`,
        backgroundSize: `${22 * camera.scale}px ${22 * camera.scale}px`,
      }}
    >
      {/* Pan/Zoom Scene */}
      <div
        className="pointer-events-none absolute inset-0 origin-top-left"
        style={{
          transform: `translate(${camera.x}px, ${camera.y}px) scale(${camera.scale})`,
        }}
      >
        {/* Window 1: Portrait Photo Window */}
        <figure
          data-window-key="photos"
          style={{
            zIndex: zOrder.photos,
            transform: `translate(${offsets.photos.x}px, ${offsets.photos.y}px)`,
          }}
          className="pointer-events-auto absolute left-[6%] top-[6%] m-0 w-[235px] overflow-hidden rounded-card border border-[#2C2346] bg-[#181228]"
        >
          <div
            data-titlebar
            tabIndex={0}
            aria-label="Portrait window. Drag or use arrow keys to move."
            className="grid cursor-grab grid-cols-[1fr_auto_1fr] items-center border-b border-[#2C2346] bg-[#211A36] px-3 py-2 font-mono text-[11px] text-[#F1EEFA] active:cursor-grabbing"
          >
            <span className="flex gap-1.5" aria-hidden="true">
              <i className="h-2.5 w-2.5 rounded-full bg-[#7048FF]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[#A69DC4]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[#FFD84D]" />
            </span>
            <span>portrait.png</span>
            <span />
          </div>
          <img
            src={portraitImg}
            alt="Ehab Sadiq"
            draggable={false}
            className="block h-[230px] w-full bg-[#0F0B1C] object-cover object-top"
          />
          <figcaption className="border-t border-[#2C2346] bg-[#181228] px-3 py-2 text-center font-mono text-[11px] text-[#A69DC4]">
            Egypt · B.Sc. CS &apos;26
          </figcaption>
        </figure>

        {/* Window 2: .NET Code Editor Window */}
        <section
          data-window-key="editor"
          aria-label="Code editor window"
          style={{
            zIndex: zOrder.editor,
            transform: `translate(${offsets.editor.x}px, ${offsets.editor.y}px)`,
          }}
          className="pointer-events-auto absolute left-[32%] top-[25%] w-[385px] overflow-hidden rounded-card border border-[#2C2346] bg-[#0F0B1C]"
        >
          <div
            data-titlebar
            tabIndex={0}
            aria-label="Code editor window. Drag or use arrow keys to move."
            className="grid cursor-grab grid-cols-[1fr_auto_1fr] items-center border-b border-[#2C2346] bg-[#181228] px-3 py-2 font-mono text-[11px] text-[#F1EEFA] active:cursor-grabbing"
          >
            <span className="flex gap-1.5" aria-hidden="true">
              <i className="h-2.5 w-2.5 rounded-full bg-[#7048FF]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[#A69DC4]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[#FFD84D]" />
            </span>
            <span>Profile.cs</span>
            <span />
          </div>

          <div className="border-b border-[#1F1833] bg-[#140F24] px-3 py-1.5 font-mono text-[11px] text-[#A69DC4]">
            <span className="text-[#A78BFF]">C#</span> · Profile.cs
          </div>

          <pre className="m-0 overflow-x-auto px-3.5 py-3 font-mono text-[13px] font-normal leading-[1.8] text-[#F1EEFA]">
            <code>
              <span className="block">
                <span className="mr-3 inline-block w-3 text-right text-[#5E5578]">1</span>
                <span className="text-[#A69DC4]">{"// .NET Backend & Full-Stack"}</span>
              </span>
              <span className="block">
                <span className="mr-3 inline-block w-3 text-right text-[#5E5578]">2</span>
                <span className="text-[#A78BFF]">public sealed record</span> Developer(
              </span>
              <span className="block">
                <span className="mr-3 inline-block w-3 text-right text-[#5E5578]">3</span>
                {"  "}Name: <span className="text-[#FFD84D]">&quot;Ehab Sadiq&quot;</span>,
              </span>
              <span className="block">
                <span className="mr-3 inline-block w-3 text-right text-[#5E5578]">4</span>
                {"  "}Stack: [<span className="text-[#FFD84D]">&quot;.NET 9&quot;</span>,{" "}
                <span className="text-[#FFD84D]">&quot;EF Core&quot;</span>,{" "}
                <span className="text-[#FFD84D]">&quot;React&quot;</span>],
              </span>
              <span className="block">
                <span className="mr-3 inline-block w-3 text-right text-[#5E5578]">5</span>
                {"  "}Focus: <span className="text-[#FFD84D]">&quot;Clean Architecture&quot;</span>,
              </span>
              <span className="block">
                <span className="mr-3 inline-block w-3 text-right text-[#5E5578]">6</span>
                {"  "}OpenToWork: <span className="text-[#A78BFF]">true</span>
              </span>
              <span className="block">
                <span className="mr-3 inline-block w-3 text-right text-[#5E5578]">7</span>
                );
              </span>
            </code>
          </pre>

          <div className="flex items-center justify-between border-t border-[#1F1833] bg-[#181228] px-3 py-1.5 font-mono text-[11px] text-[#A69DC4]">
            <span>main · CleanArchitecture</span>
            <span className="text-[#FFD84D]">net9.0</span>
          </div>
        </section>
      </div>

      {/* Gesture & Zoom Control Bar */}
      <div
        id="hero-workspace-gestures"
        data-gesture-bar
        className="absolute bottom-3 right-3 z-20 flex items-center gap-2.5 rounded-chip border border-border bg-bg/90 px-3.5 py-1.5 font-mono text-[11px] text-muted backdrop-blur-sm"
      >
        <span>
          Drag to pan <i className="not-italic text-label">·</i> Scroll to zoom
        </span>
        <button
          type="button"
          onClick={resetView}
          className="border-l border-border pl-2.5 text-fg transition-colors hover:text-label"
        >
          Reset
        </button>
        <output aria-label="Zoom level" className="min-w-[3ch] text-right text-label">
          {Math.round(camera.scale * 100)}%
        </output>
      </div>
    </div>
  );
};
