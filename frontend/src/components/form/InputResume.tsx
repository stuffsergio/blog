import { SquircleField } from "../SquircleField";

interface InputResumeProps {
  valor: string;
  manejarCambio: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export default function InputResume({
  valor,
  manejarCambio,
}: InputResumeProps) {
  return (
    <div className="flex-1 w-full h-full flex flex-col justify-start items-start gap-2">
      <label htmlFor="resumen" className="text-xl">
        Resumen
      </label>
      <SquircleField radius={22} className="size-full">
        <textarea
          name="resumen"
          id="resumen"
          autoComplete="off"
          autoCorrect="off"
          value={valor}
          rows={3}
          onChange={manejarCambio}
          className="resize-none size-full outline-none"
        ></textarea>
      </SquircleField>
    </div>
  );
}
