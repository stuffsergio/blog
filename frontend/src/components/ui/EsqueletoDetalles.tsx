import { Squircle } from "@squircle-js/react";
import { AsciiSkeleton } from "ascii-reveal";

export default function EsqueletoDetalles() {
  return (
    <Squircle
      cornerRadius={18}
      cornerSmoothing={1}
      className="flex flex-col items-center gap-10"
    >
      <Squircle
        cornerRadius={18}
        cornerSmoothing={1}
        className="flex flex-col gap-4"
      >
        <AsciiSkeleton rows={6} width={"700px"} height={60} seed={2 + 1} />
        <AsciiSkeleton rows={3} width={"700px"} height={60} seed={5 + 1} />
      </Squircle>
      <Squircle cornerRadius={20} cornerSmoothing={1}>
        <AsciiSkeleton rows={20} width={"700px"} />
      </Squircle>
    </Squircle>
  );
}
