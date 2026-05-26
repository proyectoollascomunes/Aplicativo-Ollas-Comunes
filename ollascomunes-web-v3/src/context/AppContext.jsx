import { createContext, useContext, useState } from "react";

/* ══════════════════════════════════════════════════
   DATOS INICIALES
══════════════════════════════════════════════════ */
const OLLAS_INIT = [
  {
    id: 1,
    nombre: "Olla Común San Juan",
    distrito: "San Juan de Lurigancho",
    beneficiarios: 120,
    contacto: "+51 999 111 222",
    estado: "activa",
    descripcion: "Olla comunitaria activa desde 2020. Atiende a 120 familias del sector con almuerzo diario de lunes a sábado.",
    lider: "Carmen Quispe",
    imagen: null,
    necesidad_urgente: "Arroz y aceite",
    facebook:  "https://facebook.com/ollasanjuan",
    instagram: "",
    tiktok:    "",
    twitter:   "",
  },
  {
    id: 2,
    nombre: "Comedor Popular Villa El Salvador",
    distrito: "Villa El Salvador",
    beneficiarios: 85,
    contacto: "+51 999 333 444",
    estado: "activa",
    descripcion: "Comedor comunitario con más de 5 años de labor continua, liderado por vecinas organizadas del sector.",
    lider: "Rosa Mamani",
    imagen: null,
    necesidad_urgente: "Menestras",
    facebook:  "https://facebook.com/comedorves",
    instagram: "https://instagram.com/comedorves",
    tiktok:    "",
    twitter:   "",
  },
  {
    id: 3,
    nombre: "Olla Comunitaria Comas",
    distrito: "Comas",
    beneficiarios: 200,
    contacto: "+51 999 555 666",
    estado: "necesita apoyo",
    descripcion: "Olla con alta demanda y recursos escasos este mes. Atiende a familias de bajos recursos del sector norte.",
    lider: "Julia Huanca",
    imagen: null,
    necesidad_urgente: "Verduras y papa",
    facebook:  "",
    instagram: "",
    tiktok:    "",
    twitter:   "",
  },
];

const NECESIDADES_INIT = [
  { id: 1, olla: "Olla Común San Juan",        tipo: "Insumos",       descripcion: "Arroz (50kg) y aceite (10L)", prioridad: "alta",  fecha: "2026-04-20", cubierta: false },
  { id: 2, olla: "Comedor Popular VES",         tipo: "Económica",     descripcion: "S/ 200 para compra semanal", prioridad: "alta",  fecha: "2026-04-21", cubierta: false },
  { id: 3, olla: "Olla Comunitaria Comas",      tipo: "Capacitación",  descripcion: "Taller de nutrición básica", prioridad: "media", fecha: "2026-04-22", cubierta: false },
];

const DONACIONES_INIT = [
  { id: 1, tipo: "económica",    nombre: "Juan P.",   numero: "",             correo: "",                 olla: "Olla San Juan",           detalle: "S/ 150",                comentario: "",                   estado: "aprobada",   fecha: "20/04" },
  { id: 2, tipo: "insumos",      nombre: "María R.",  numero: "+51999111222", correo: "maria@email.com",  olla: "Comedor VES",             detalle: "Arroz 20kg, Aceite 5L", comentario: "Entrego el sábado",  estado: "en proceso", fecha: "21/04" },
  { id: 3, tipo: "capacitación", nombre: "Carlos M.", numero: "+51999333444", correo: "carlos@email.com", olla: "Olla Comas",              detalle: "Taller nutrición",      comentario: "",                   estado: "en espera",  fecha: "22/04" },
  { id: 4, tipo: "económica",    nombre: "Ana L.",    numero: "",             correo: "",                 olla: "Ninguna (apoyo general)", detalle: "S/ 300",                comentario: "Para quien lo necesite", estado: "aprobada", fecha: "23/04" },
];

const REUNIONES_INIT = [
  { id: 1, olla: "Olla Común San Juan",              direccion: "Jr. Las Flores 234, San Juan de Lurigancho", lat: -12.0021, lng: -76.9936, fecha: "2026-05-20", hora: "12:00", notas: "Traer utensilios" },
  { id: 2, olla: "Comedor Popular Villa El Salvador", direccion: "Av. El Sol 456, Villa El Salvador",          lat: -12.2136, lng: -76.9406, fecha: "2026-05-21", hora: "11:30", notas: "" },
];

const NOTICIAS_INIT = [
  { id: 1, titulo: "Nueva olla registrada en Ate",     fecha: "20 abr" },
  { id: 2, titulo: "Campaña de donación semana santa", fecha: "15 abr" },
];

const HERO_INIT = {
  titulo:    "Conectamos ollas comunes con quienes quieren ayudar",
  subtitulo: "Más de 2,500 ollas comunes en Lima y Callao atienden a familias vulnerables cada día. Aquí puedes encontrarlas, conocer sus necesidades y donar de forma transparente.",
  yapeQR:    null,   // base64 de la imagen QR de Yape — se sube desde el Dashboard
};

/* ══════════════════════════════════════════════════
   CONTEXT
══════════════════════════════════════════════════ */
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [ollas,      setOllas]     = useState(OLLAS_INIT);
  const [necesidades,setNecs]      = useState(NECESIDADES_INIT);
  const [donaciones, setDons]      = useState(DONACIONES_INIT);
  const [reuniones,  setReuniones] = useState(REUNIONES_INIT);
  const [noticias,   setNoticias]  = useState(NOTICIAS_INIT);
  const [hero,       setHero]      = useState(HERO_INIT);

  /* ── OLLAS ── */
  const agregarOlla  = (o)  => setOllas(prev => [...prev, { ...o,  id: Date.now() }]);
  const editarOlla   = (o)  => setOllas(prev => prev.map(x => x.id === o.id  ? o  : x));
  const eliminarOlla = (id) => setOllas(prev => prev.filter(x => x.id !== id));

  /* ── NECESIDADES ── */
  const agregarNec   = (n)  => setNecs(prev => [...prev, { ...n, id: Date.now(), cubierta: false }]);
  const editarNec    = (n)  => setNecs(prev => prev.map(x => x.id === n.id ? n : x));
  const cubrirNec    = (id) => setNecs(prev => prev.map(x => x.id === id ? { ...x, cubierta: true } : x));
  const eliminarNec  = (id) => setNecs(prev => prev.filter(x => x.id !== id));

  /* ── DONACIONES ── */
  const agregarDon      = (d)        => setDons(prev => [...prev, { ...d, id: Date.now(), estado: "en espera", fecha: new Date().toLocaleDateString("es-PE") }]);
  const editarEstadoDon = (id, est)  => setDons(prev => prev.map(x => x.id === id ? { ...x, estado: est } : x));
  const eliminarDon     = (id)       => setDons(prev => prev.filter(x => x.id !== id));

  /* ── REUNIONES ── */
  const agregarReunion  = (r)  => setReuniones(prev => [...prev, { ...r, id: Date.now() }]);
  const editarReunion   = (r)  => setReuniones(prev => prev.map(x => x.id === r.id ? r : x));
  const eliminarReunion = (id) => setReuniones(prev => prev.filter(x => x.id !== id));

  /* ── NOTICIAS ── */
  const agregarNoticia  = (n)  => setNoticias(prev => [...prev, { ...n, id: Date.now() }]);
  const editarNoticia   = (n)  => setNoticias(prev => prev.map(x => x.id === n.id ? n : x));
  const eliminarNoticia = (id) => setNoticias(prev => prev.filter(x => x.id !== id));

  /* ── HERO / CONTENIDO WEB ── */
  const actualizarHero = (data) => setHero(data);

  return (
    <AppContext.Provider value={{
      /* Estado */
      ollas, necesidades, donaciones, reuniones, noticias, hero,
      /* Ollas */
      agregarOlla, editarOlla, eliminarOlla,
      /* Necesidades */
      agregarNec, editarNec, cubrirNec, eliminarNec,
      /* Donaciones */
      agregarDon, editarEstadoDon, eliminarDon,
      /* Reuniones */
      agregarReunion, editarReunion, eliminarReunion,
      /* Noticias */
      agregarNoticia, editarNoticia, eliminarNoticia,
      /* Hero */
      actualizarHero,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);