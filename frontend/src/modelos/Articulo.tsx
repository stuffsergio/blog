export type Estado = "borrador" | "revision" | "publicar" | "archivar";

export interface ArticuloPreview {
  id: number;
  titulo: string;
  resumen: string;
  estado: Estado;
  tiempo_lectura: number;
  created_at: string | undefined;
}

export interface Articulo {
  id: number;
  titulo: string;
  subtitulo: string;
  cuerpo: string;
  resumen: string;
  imagen: File;
  estado: Estado;
  tiempo_lectura: number;
  created_at: string;
}
