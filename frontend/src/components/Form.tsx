import { useState, useEffect } from "react";
import { Trash, ImageUp } from "../assets/svg/Icons";
import { PillNav } from "./SelectNav";
import { Squircle } from "@squircle-js/react";
import { SquircleField } from "./SquircleField";

export default function Form() {
  const initialForm = {
    titulo: "",
    subtitulo: "",
    cuerpo: "",
    resumen: "",
    imagen: null as File | null,
    estado: "borrador",
  };
  const [nombreArchivo, setNombreArchivo] = useState("Seleccionar");
  const [preview, setPreview] = useState<string | null>(null);
  const [form, setForm] = useState(initialForm);

  const handleChange = (e: any) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleChangeImage = (e: any) => {
    const archivo = e.target.files?.[0];

    if (!archivo) return;
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    const url = URL.createObjectURL(archivo);
    setPreview(url);
    setForm((prev) => ({ ...prev, imagen: archivo }));
    setNombreArchivo(!archivo ? "Seleccionar" : archivo.name);
    console.log("Archivo: ", archivo);
    console.log("Preview: ", preview);
  };

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleDeleteImage = () => {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    setNombreArchivo("Seleccionar");
    setForm((prev) => ({ ...prev, imagen: null }));
  };

  const isPreparado =
    form.titulo === "" ||
    form.subtitulo === "" ||
    form.cuerpo === "" ||
    form.resumen === "";

  const submitForm = (e: any) => {
    e.preventDefault();

    console.log("Submitting...");

    return form;
  };

  return (
    <>
      <form onSubmit={submitForm} className="grid grid-cols-2 gap-30 px-10">
        {/* PRIMERA PARTE - IZQ */}
        <div className="grid grid-col-4 justify-baseline items-start gap-4 px-8 py-2">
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
                maxLength={200}
                value={form.titulo}
                onChange={handleChange}
                className="w-full text-xl bg-transparent outline-none"
              />
            </SquircleField>
          </div>
          <div className="w-full flex flex-col justify-start items-start gap-2">
            <label htmlFor="subtitulo" className="text-xl w-full">
              Subtítulo
            </label>
            <SquircleField radius={22}>
              <input
                type="text"
                name="subtitulo"
                id="subtitulo"
                maxLength={255}
                value={form.subtitulo}
                onChange={handleChange}
                className="w-full text-xl bg-transparent outline-none"
              />
            </SquircleField>
          </div>
          <Squircle
            cornerRadius={22}
            cornerSmoothing={1}
            className="flex flex-col justify-center items-center gap-2 border border-(--gray-900)"
          >
            <label
              htmlFor="imagen"
              className="min-w-full min-h-full flex flex-col justify-center items-center"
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
              type="file"
              name="imagen"
              id="imagen"
              onChange={handleChangeImage}
              className="hidden"
            />
            <div className="w-full flex flex-row justify-center items-center pb-2">
              {preview ? (
                <button
                  type="button"
                  onClick={handleDeleteImage}
                  className="rounded-full p-1 bg-(--gray-300) text-(--shade-800)/70"
                >
                  <Trash size={16} />
                </button>
              ) : (
                <p className="">{nombreArchivo}</p>
              )}
            </div>
          </Squircle>
          {/* SELECT ESTADOS */}
          <PillNav
            defaultValue="borrador"
            onValueChange={(val) => console.log("Seleccionado:", val)}
          >
            <PillNav.Item value="borrador">Borrador</PillNav.Item>
            <PillNav.Item value="revision">Revisión</PillNav.Item>
            <PillNav.Item value="publicar">Publicar</PillNav.Item>
            <PillNav.Item value="archivar">Archivar</PillNav.Item>
          </PillNav>
          {/* BOTÓN SUBMIT */}
          <Squircle
            cornerRadius={20}
            cornerSmoothing={1}
            className="w-full border border-(--gray-900)"
          >
            <button
              type="submit"
              disabled={isPreparado}
              className="
                w-full text-xl font-bold px-8 py-2 
                disabled:cursor-not-allowed disabled:opacity-40"
            >
              {form.estado === "borrador" || form.estado === "revision"
                ? "Guardar"
                : form.estado === "publicar"
                  ? "Publicar"
                  : "Archivar"}
            </button>
          </Squircle>
        </div>

        {/* SEGUNDA PARTE - DCHA */}
        <div className="w-full flex flex-col gap-4 px-8 py-2">
          <div className="flex-3 w-full flex flex-col justify-start items-start gap-2">
            <label htmlFor="cuerpo" className="text-xl">
              Cuerpo
            </label>
            <SquircleField radius={28} className="size-full">
              <textarea
                name="cuerpo"
                id="cuerpo"
                value={form.cuerpo}
                onChange={handleChange}
                className="resize-none size-full outline-none"
              ></textarea>
            </SquircleField>
          </div>
          <div className="flex-1 w-full flex flex-col justify-start items-start gap-2">
            <label htmlFor="resumen" className="text-xl">
              Resumen
            </label>
            <SquircleField radius={22} className="size-full">
              <textarea
                name="resumen"
                id="resumen"
                rows={2}
                value={form.resumen}
                onChange={handleChange}
                className="resize-none size-full outline-none"
              ></textarea>
            </SquircleField>
          </div>
        </div>
      </form>
    </>
  );
}
