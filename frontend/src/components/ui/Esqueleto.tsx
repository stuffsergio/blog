import { Squircle } from "@squircle-js/react";
import { AsciiSkeleton } from "ascii-reveal";

export function Esqueleto({ i }: { i: number }) {
  return (
    <Squircle
      key={i}
      cornerRadius={30}
      cornerSmoothing={1}
      className="w-[50dvw] flex flex-row justify-baseline items-start p-5 gap-4 bg-(--gray-600)"
    >
      {/* Imagen */}
      <Squircle
        cornerRadius={18}
        cornerSmoothing={1}
        className="w-15 h-15 shrink-0 overflow-hidden"
      >
        <AsciiSkeleton rows={4} width={60} height={60} seed={i + 1} />
      </Squircle>

      {/* Información */}
      <div className="w-full flex flex-row justify-between items-start">
        <div className="flex flex-col justify-baseline items-start gap-2">
          <AsciiSkeleton lines={1} widths={["180px"]} seed={i + 10} />

          <AsciiSkeleton lines={1} widths={["280px"]} seed={i + 20} />
        </div>

        {/* Estado y fecha */}
        <Squircle
          cornerRadius={14}
          cornerSmoothing={1}
          className="flex flex-row items-center justify-center gap-4 bg-(--shade-900) p-2 rounded-full"
        >
          <AsciiSkeleton lines={1} widths={["65px"]} seed={i + 30} />

          <AsciiSkeleton lines={1} widths={["75px"]} seed={i + 40} />
        </Squircle>
      </div>
    </Squircle>
  );
}
