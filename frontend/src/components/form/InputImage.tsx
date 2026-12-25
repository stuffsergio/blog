import { Squircle } from "@squircle-js/react";
import { ImageUp, Trash } from "../../assets/svg/Icons";
import { useEffect, useRef, useState } from "react";

interface InputImageProps {
  imagen: File | null;
  manejarCambio: (archivo: File | null) => void;
}

export default function InputImage({ imagen, manejarCambio }: InputImageProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!imagen) {
      setPreview(null);
      return;
    }

    const url = URL.createObjectURL(imagen);
    setPreview(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [imagen]);

  const handleChangeImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const archivo = e.target.files?.[0];
    if (!archivo) return;

    manejarCambio(archivo);
  };

  const handleDeleteImage = () => {
    manejarCambio(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <Squircle
      cornerRadius={22}
      cornerSmoothing={1}
      className="w-full flex flex-col justify-center items-center gap-2 border border-(--gray-900)"
    >
      <label
        htmlFor="imagen"
        className="min-w-full min-h-full flex flex-col justify-center items-center hover:cursor-pointer"
      >
        {preview ? (
          <img
            src={preview}
            alt="preview imagen seleccionada"
            className="w-full px-6 py-8"
          />
        ) : (
          <ImageUp className="my-16" />
        )}
      </label>
      <input
        ref={inputRef}
        type="file"
        name="imagen"
        id="imagen"
        accept="image/*"
        onChange={handleChangeImage}
        className="hidden"
      />
      <div className="w-full flex flex-row justify-center items-center pb-2">
        {imagen ? (
          <button
            type="button"
            onClick={handleDeleteImage}
            className="rounded-full p-1 bg-(--gray-300) text-(--shade-800)/70"
          >
            <Trash size={16} />
          </button>
        ) : (
          <p>Seleccionar</p>
        )}
      </div>
    </Squircle>
  );
}
