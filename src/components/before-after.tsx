import { useRef, useState, type PointerEvent, type KeyboardEvent, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, PawPrint } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Makeover } from "@/data/makeovers";

function valueFromPointer(event: PointerEvent<HTMLDivElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();
  return Math.min(100, Math.max(0, ((event.clientX - bounds.left) / bounds.width) * 100));
}

export function BeforeAfterSlider({ makeover, compact = false }: { makeover: Makeover; compact?: boolean }) {
  const [position, setPosition] = useState(50);
  const dragging = useRef(false);
  const style = { "--compare-position": `${position}%` } as CSSProperties;

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      setPosition((value) => Math.max(0, value - 2));
    }
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      setPosition((value) => Math.min(100, value + 2));
    }
    if (event.key === "Home") setPosition(0);
    if (event.key === "End") setPosition(100);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    setPosition(valueFromPointer(event));
  };

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={`Compare before and after ${makeover.breed} grooming example`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      aria-valuetext={`${Math.round(position)} percent before view`}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={(event) => { if (dragging.current) setPosition(valueFromPointer(event)); }}
      onPointerUp={() => { dragging.current = false; }}
      onPointerCancel={() => { dragging.current = false; }}
      className={`before-after-frame relative cursor-ew-resize touch-none select-none overflow-hidden border-2 border-ink bg-sky-mist outline-none focus-visible:ring-4 focus-visible:ring-coastal-blue/40 ${compact ? "aspect-[4/3]" : "aspect-[4/3]"}`}
      style={style}
    >
      <img src={makeover.beforeSrc} alt={`${makeover.breed} before grooming, illustrative example`} draggable={false} className="before-after-left" />
      <div className="before-after-right-clip" aria-hidden="true">
        <img src={makeover.afterSrc} alt="" draggable={false} className="before-after-right" />
      </div>
      <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-sand">Before</span>
      <span className="absolute right-3 top-3 rounded-full bg-ink px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-sand">After</span>
      <div aria-hidden="true" className="before-after-divider">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-amber text-ink shadow-md"><PawPrint className="h-5 w-5" /></span>
      </div>
    </div>
  );
}

export function MakeoverSpotlight({ makeovers }: { makeovers: Makeover[] }) {
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState<"slider" | "side-by-side">("slider");
  const current = makeovers[active];
  if (!current) return null;

  const change = (direction: number) => setActive((index) => (index + direction + makeovers.length) % makeovers.length);

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm font-bold text-ink">Illustrative grooming examples</p>
        <div className="flex rounded-full border-2 border-ink p-1" role="group" aria-label="Makeover viewing mode">
          {(["slider", "side-by-side"] as const).map((value) => (
            <button key={value} type="button" aria-pressed={mode === value} onClick={() => setMode(value)} className={`rounded-full px-3 py-2 text-xs font-bold capitalize ${mode === value ? "bg-ink text-sand" : "text-ink"}`}>
              {value === "slider" ? "Slider" : "Side by side"}
            </button>
          ))}
        </div>
      </div>
      {mode === "slider" ? (
        <BeforeAfterSlider makeover={current} />
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="relative aspect-[4/3] overflow-hidden border-2 border-ink bg-sky-mist"><img src={current.beforeSrc} alt={`${current.breed} before grooming, illustrative example`} className="before-after-left" /><span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-[10px] font-bold uppercase text-sand">Before</span></div>
          </div>
          <div>
            <div className="relative aspect-[4/3] overflow-hidden border-2 border-ink bg-sky-mist"><img src={current.afterSrc} alt={`${current.breed} after grooming, illustrative example`} className="before-after-right" /><span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-[10px] font-bold uppercase text-sand">After</span></div>
          </div>
        </div>
      )}
      <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h3 className="font-display text-2xl font-bold text-ink">{current.dogName}</h3>
          <p className="mt-1 text-sm text-muted">{current.breed} · {current.service}</p>
          <p className="mt-2 text-xs text-muted">{current.note}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" aria-label="Previous makeover" onClick={() => change(-1)} className="rounded-full border-2 border-ink"><ArrowLeft /></Button>
          <div className="flex gap-1.5">
            {makeovers.map((item, index) => <button key={item.id} type="button" aria-label={`Show ${item.breed} example`} aria-pressed={index === active} onClick={() => setActive(index)} className={`h-2.5 w-2.5 rounded-full border border-ink ${index === active ? "bg-coastal-blue" : "bg-transparent"}`} />)}
          </div>
          <Button variant="outline" size="icon" aria-label="Next makeover" onClick={() => change(1)} className="rounded-full border-2 border-ink"><ArrowRight /></Button>
        </div>
      </div>
    </div>
  );
}