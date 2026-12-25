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
import { ChevronsLeft, ChevronsRight, Redo } from "../assets/svg/Icons";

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
  const [paso, setPaso] = useState<number>(1);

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
      <form
        onSubmit={submitForm}
        className="flex flex-col items-center px-80 sm:px-20 py-2"
      >
        {/* PRIMERA PARTE - IZQ */}
        {paso === 1 ? (
          <FaseUno
            titulo={form.titulo}
            subtitulo={form.subtitulo}
            imagen={form.imagen}
            handleChange={handleChange}
            setForm={setForm}
            setPaso={setPaso}
          />
        ) : paso === 2 ? (
          // SEGUNDA PARTE - DCHA
          <FaseDos
            cuerpo={form.cuerpo}
            resumen={form.resumen}
            handleChange={handleChange}
            setPaso={setPaso}
          />
        ) : (
          <FaseTres
            isPreparado={isPreparado}
            estado={form.estado}
            setForm={setForm}
            setPaso={setPaso}
          />
        )}
      </form>
    </>
  );
}

interface FaseUnoProps {
  titulo: string;
  subtitulo: string;
  imagen: File | null;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  setForm: (e: any) => void;
  setPaso: (e: any) => void;
}

function FaseUno({
  titulo,
  subtitulo,
  imagen,
  handleChange,
  setForm,
  setPaso,
}: FaseUnoProps) {
  return (
    <div className="min-h-[80dvh] w-full flex flex-col justify-between gap-6">
      <div className="w-full flex flex-col justify-center items-center gap-4">
        <InputTitle valor={titulo} manejarCambio={handleChange} />
        <InputSubtitle valor={subtitulo} manejarCambio={handleChange} />
        <InputImage
          imagen={imagen}
          manejarCambio={(archivo) => {
            setForm((prev: any) => ({
              ...prev,
              imagen: archivo,
            }));
          }}
        />
      </div>
      <div className="flex flex-row justify-between items-center">
        <button
          type="button"
          onClick={() => setPaso(1)}
          className="text-(--shade-900) p-4 rounded-full"
        >
          <Redo />
        </button>
        <button
          type="button"
          onClick={() => setPaso(2)}
          className="bg-(--shade-900) text-white p-4 rounded-full"
        >
          <ChevronsRight />
        </button>
      </div>
    </div>
  );
}

interface FaseDosProps {
  cuerpo: string;
  resumen: string;
  handleChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  setPaso: (e: any) => void;
}

function FaseDos({ cuerpo, resumen, handleChange, setPaso }: FaseDosProps) {
  return (
    <div className="min-h-[80dvh] w-full flex flex-col justify-between gap-6">
      <div className="w-full h-full flex flex-col gap-4">
        <InputBody valor={cuerpo} manejarCambio={handleChange} />
        <InputResume valor={resumen} manejarCambio={handleChange} />
      </div>
      <div className="flex flex-row justify-between items-center">
        <button
          type="button"
          onClick={() => setPaso(1)}
          className="bg-(--shade-900) text-white p-4 rounded-full"
        >
          <ChevronsLeft />
        </button>
        <button
          type="button"
          onClick={() => setPaso(3)}
          className="bg-(--shade-900) text-white p-4 rounded-full"
        >
          <ChevronsRight />
        </button>
      </div>
    </div>
  );
}

interface FaseTresProps {
  isPreparado: boolean;
  estado: string;
  setForm: (e: any) => void;
  setPaso: (e: any) => void;
}

function FaseTres({ isPreparado, estado, setForm, setPaso }: FaseTresProps) {
  return (
    <div className="min-h-[80dvh] flex flex-col justify-between gap-6">
      {/* RESUMEN TOTAL DEL POST */}
      {/* SELECT ESTADOS */}
      <PillNav
        defaultValue="borrador"
        onValueChange={(val) => {
          console.log("Seleccionado:", val);
          setForm((prev: any) => ({ ...prev, estado: val }));
        }}
      >
        <PillNav.Item value="borrador">Borrador</PillNav.Item>
        <PillNav.Item value="revision">Revisión</PillNav.Item>
        <PillNav.Item value="publicar">Publicar</PillNav.Item>
        <PillNav.Item value="archivar">Archivar</PillNav.Item>
      </PillNav>
      <div className="flex flex-row justify-between items-center gap-8">
        <button
          type="button"
          onClick={() => setPaso(2)}
          className="bg-(--shade-900) text-white p-4 rounded-full"
        >
          <ChevronsLeft size={26} />
        </button>
        <ButtonSubmit preparado={isPreparado} labelActual={estado} />
      </div>
    </div>
  );
}
