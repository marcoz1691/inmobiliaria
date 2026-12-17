"use client";

import { useRef, useState } from "react";

function Block({
  x,
  y,
  z,
  w,
  h,
  d,
  material,
}: {
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  d: number;
  material: string;
}) {
  return (
    <div className={"na-block " + material} style={{ transform: `translate3d(${x}px,${y}px,${z}px)` }}>
      {[0, 90, 180, 270, 90, -90].map((angle, i) => {
        const top = i >= 4;
        const side = !top && i % 2 === 1;
        const width = side ? d : w;
        const height = top ? d : h;
        return (
          <i
            key={i}
            style={{
              width,
              height,
              left: -width / 2,
              top: -height / 2,
              transform: `rotate${top ? "X" : "Y"}(${angle}deg) translateZ(${(top ? h : side ? w : d) / 2}px)`,
            }}
          />
        );
      })}
    </div>
  );
}

export function Villa() {
  const modal = useRef<HTMLDialogElement>(null);
  const drag = useRef<number | null>(null);
  const [angle, rotate] = useState(-32);
  return (
    <>
      <button className="na-view" type="button" onClick={() => modal.current?.showModal()}>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="21"
          height="21"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10" />
        </svg>
        Ver modelo 3D
      </button>
      <dialog ref={modal} className="na-modal" aria-labelledby="na-model">
        <button type="button" className="na-close" aria-label="Cerrar" onClick={() => modal.current?.close()}>
          ×
        </button>
        <h2 id="na-model">Casa andina</h2>
        <p>Maqueta conceptual · Sin oferta comercial</p>
        <div
          className="na-stage"
          aria-hidden="true"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = e.clientX;
          }}
          onLostPointerCapture={() => {
            drag.current = null;
          }}
          onPointerMove={(e) => {
            if (drag.current === null) return;
            const delta = e.clientX - drag.current;
            drag.current = e.clientX;
            rotate((a) => a + delta * 0.65);
          }}
        >
          <div className="na-scene" style={{ transform: `rotateX(-21deg) rotateY(${angle}deg)` }}>
            <Block x={0} y={69} z={0} w={320} h={12} d={236} material="stone" />
            <Block x={0} y={62} z={82} w={266} h={3} d={54} material="pool" />
            <Block x={0} y={33} z={-36} w={236} h={60} d={130} material="windows" />
            <Block x={-85} y={33} z={-36} w={48} h={60} d={142} material="wood" />
            <Block x={0} y={0} z={-34} w={282} h={7} d={158} material="stone" />
            <Block x={22} y={-32} z={-40} w={188} h={58} d={110} material="windows" />
            <Block x={102} y={-32} z={-40} w={40} h={58} d={122} material="wood" />
            <Block x={20} y={-64} z={-36} w={232} h={8} d={148} material="stone" />
            <Block x={-119} y={-12} z={38} w={38} h={18} d={10} material="green" />
            <Block x={-118} y={-13} z={-78} w={40} h={20} d={42} material="green" />
          </div>
        </div>
        <div className="na-controls">
          <button type="button" aria-label="Girar a la izquierda" onClick={() => rotate((a) => a - 30)}>
            ←
          </button>
          Arrastra para girar
          <button type="button" aria-label="Girar a la derecha" onClick={() => rotate((a) => a + 30)}>
            →
          </button>
        </div>
      </dialog>
    </>
  );
}
