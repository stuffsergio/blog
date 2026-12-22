import { SquircleField } from "../SquircleField";

interface InputSubtitleProps {
  valor: string;
  manejarCambio: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function InputSubtitle({
  valor,
  manejarCambio,
}: InputSubtitleProps) {
  return (
    <div className="w-full flex flex-col justify-start items-start gap-2">
      <label htmlFor="subtitulo" className="text-xl w-full">
        Subtítulo
      </label>
      <SquircleField radius={22}>
        <input
          type="text"
          name="subtitulo"
          id="subtitulo"
          autoComplete="off"
          autoCorrect="off"
          maxLength={255}
          value={valor}
          onChange={manejarCambio}
          className="w-full text-xl bg-transparent outline-none"
        />
      </SquircleField>
    </div>
  );
}
