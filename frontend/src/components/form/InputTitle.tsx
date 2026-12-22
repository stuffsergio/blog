import { SquircleField } from "../SquircleField";

interface InputTitleProps {
  valor: string;
  manejarCambio: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function InputTitle({ valor, manejarCambio }: InputTitleProps) {
  return (
    <div className="w-full flex flex-col justify-start items-start gap-2">
      <label htmlFor="titulo" className="text-xl w-full">
        Título
      </label>
      {/* Squircle exterior: simula el anillo (ring) al hacer foco */}
      <SquircleField radius={22}>
        <input
          type="text"
          name="titulo"
          id="titulo"
          autoComplete="off"
          autoCorrect="off"
          maxLength={200}
          value={valor}
          onChange={manejarCambio}
          className="w-full text-xl bg-transparent outline-none"
        />
      </SquircleField>
    </div>
  );
}
