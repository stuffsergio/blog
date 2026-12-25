import { SquircleField } from "../SquircleField";

interface InputBodyProps {
  valor: string;
  manejarCambio: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export default function InputBody({ valor, manejarCambio }: InputBodyProps) {
  return (
    <div className="flex-3 w-full h-full flex flex-col justify-start items-start gap-2">
      <label htmlFor="cuerpo" className="text-xl">
        Cuerpo
      </label>
      <SquircleField radius={28} className="size-full">
        <textarea
          name="cuerpo"
          id="cuerpo"
          autoComplete="off"
          autoCorrect="off"
          value={valor}
          rows={8}
          onChange={manejarCambio}
          className="resize-none size-full outline-none"
        ></textarea>
      </SquircleField>
    </div>
  );
}
