import { useState } from "react";
import { PillNav } from "./PillNav";
import { type Articulo } from "../modelos/Articulo";
import { crearArticulo } from "../api/articles";
import { InputTitle } from "./form/InputTitle";
import InputSubtitle from "./form/InputSubtitle";
import InputImage from "./form/InputImage";
import ButtonSubmit from "./form/ButtonSubmit";
import InputBody from "./form/InputBody";
import InputResume from "./form/InputResume";

export default function Form() {
  const initialForm = {
    titulo: "",
    subtitulo: "",
    cuerpo: "",
    resumen: "",
    imagen: null as File | null,
    estado: "borrador",
  };
  const [form, setForm] = useState(initialForm);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const isPreparado =
    form.titulo === "" ||
    form.subtitulo === "" ||
    form.cuerpo === "" ||
    form.resumen === "";

  const submitForm = async (e: any) => {
    e.preventDefault();
    console.log("Empieza el envío del form...");

    try {
      const formData = new FormData();
      formData.append("title", form.titulo);
      formData.append("subtitle", form.subtitulo);
      formData.append("body", form.cuerpo);
      formData.append("resume", form.resumen);
      if (form.imagen) formData.append("image", form.imagen as File);
      formData.append("status", form.estado);

      const data: Articulo = await crearArticulo(formData);

      console.log("DATA: ", data);

      console.log("Submitting...");

      return form;
    } catch (err) {
      console.log("Error en el envío del formulario", err);
    }
  };

  return (
    <>
      <form onSubmit={submitForm} className="grid grid-cols-2 gap-30 px-10">
        {/* PRIMERA PARTE - IZQ */}
        <div className="grid grid-col-4 justify-baseline items-start gap-4 px-8 py-2">
          <InputTitle valor={form.titulo} manejarCambio={handleChange} />
          <InputSubtitle valor={form.subtitulo} manejarCambio={handleChange} />
          <InputImage
            imagen={form.imagen}
            manejarCambio={(archivo) => {
              setForm((prev) => ({
                ...prev,
                imagen: archivo,
              }));
            }}
          />
          {/* SELECT ESTADOS */}
          <PillNav
            defaultValue="borrador"
            onValueChange={(val) => {
              console.log("Seleccionado:", val);
              setForm((prev) => ({ ...prev, estado: val }));
            }}
          >
            <PillNav.Item value="borrador">Borrador</PillNav.Item>
            <PillNav.Item value="revision">Revisión</PillNav.Item>
            <PillNav.Item value="publicar">Publicar</PillNav.Item>
            <PillNav.Item value="archivar">Archivar</PillNav.Item>
          </PillNav>

          <ButtonSubmit preparado={isPreparado} labelActual={form.estado} />
        </div>

        {/* SEGUNDA PARTE - DCHA */}
        <div className="w-full flex flex-col gap-4 px-8 py-2">
          <InputBody valor={form.cuerpo} manejarCambio={handleChange} />
          <InputResume valor={form.resumen} manejarCambio={handleChange} />
        </div>
      </form>
    </>
  );
}
