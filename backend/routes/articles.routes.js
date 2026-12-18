import express from "express";
import multer from "multer";
import path from "path";
import {
  obtenerTodosBlogs,
  obtenerBlogPorId,
  obtenerBlogPorTitulo,
  crearBlog,
  actualizarBlog,
  actualizarBlogPorTitulo,
  actualizarBlogPorSubtitulo,
  actualizarBlogPorCuerpo,
  actualizarBlogPorResumen,
  actualizarBlogPorImagen,
  actualizarBlogPorEstado,
  actualizarBlogPorTiempoLectura,
  eliminarBlog,
} from "../controllers/articles.controllers.js";

const router = express.Router();

// configuración multer para el control de imágenes
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // debemos tener creada la carpeta de /uploads en la raíz del /backend
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});
const upload = multer({ storage });

// get
router.get("/todos", obtenerTodosBlogs);
router.get("/titulo", obtenerBlogPorTitulo);
router.get("/:id", obtenerBlogPorId);

// post
router.post("/", upload.single("image"), crearBlog);

// update
router.put("/:id", actualizarBlog);
router.put("/titulo/:id", actualizarBlogPorTitulo);
router.put("/subtitulo/:id", actualizarBlogPorSubtitulo);
router.put("/cuerpo/:id", actualizarBlogPorCuerpo);
router.put("/resumen/:id", actualizarBlogPorResumen);
router.put("/imagen/:id", actualizarBlogPorImagen);
router.put("/estado/:id", actualizarBlogPorEstado);
router.put("/tiempoLectura/:id", actualizarBlogPorTiempoLectura);

// delete
router.delete("/:id", eliminarBlog);

export default router;
