import { createContext, useContext, useState } from "react";

/* ══════════════════════════════════════════════════
   DATOS INICIALES
   Cuando conectes Supabase, estos se reemplazan por
   las queries a la base de datos.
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

const NOTICIAS_INIT = [
  { id: 1, titulo: "Nueva olla registrada en Ate",     fecha: "20 abr" },
  { id: 2, titulo: "Campaña de donación semana santa", fecha: "15 abr" },
];

const HERO_INIT = {
  titulo:    "Conectamos ollas comunes con quienes quieren ayudar",
  subtitulo: "Más de 2,500 ollas comunes en Lima y Callao atienden a familias vulnerables cada día. Aquí puedes encontrarlas, conocer sus necesidades y donar de forma transparente.",
};

/* ══════════════════════════════════════════════════
   CONTEXT
══════════════════════════════════════════════════ */
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [ollas,       setOllas]      = useState(OLLAS_INIT);
  const [necesidades, setNecs]       = useState(NECESIDADES_INIT);
  const [donaciones,  setDons]       = useState(DONACIONES_INIT);
  const [noticias,    setNoticias]   = useState(NOTICIAS_INIT);
  const [hero,        setHero]       = useState(HERO_INIT);

  /* ── OLLAS ── */
  const agregarOlla  = (olla)  => setOllas(prev => [...prev, { ...olla, id: Date.now() }]);
  const editarOlla   = (olla)  => setOllas(prev => prev.map(o => o.id === olla.id ? olla : o));
  const eliminarOlla = (id)    => setOllas(prev => prev.filter(o => o.id !== id));

  /* ── NECESIDADES ── */
  const agregarNec   = (nec)   => setNecs(prev => [...prev, { ...nec, id: Date.now(), cubierta: false }]);
  const editarNec    = (nec)   => setNecs(prev => prev.map(n => n.id === nec.id ? nec : n));
  const cubrirNec    = (id)    => setNecs(prev => prev.map(n => n.id === id ? { ...n, cubierta: true } : n));
  const eliminarNec  = (id)    => setNecs(prev => prev.filter(n => n.id !== id));

  /* ── DONACIONES ── */
  const agregarDon      = (don) => setDons(prev => [...prev, { ...don, id: Date.now(), estado: "en espera", fecha: new Date().toLocaleDateString("es-PE") }]);
  const editarEstadoDon = (id, estado) => setDons(prev => prev.map(d => d.id === id ? { ...d, estado } : d));
  const eliminarDon     = (id)  => setDons(prev => prev.filter(d => d.id !== id));

  /* ── NOTICIAS ── */
  const agregarNoticia  = (n)  => setNoticias(prev => [...prev, { ...n, id: Date.now() }]);
  const editarNoticia   = (n)  => setNoticias(prev => prev.map(x => x.id === n.id ? n : x));
  const eliminarNoticia = (id) => setNoticias(prev => prev.filter(n => n.id !== id));

  /* ── HERO ── */
  const actualizarHero = (data) => setHero(data);

  return (
    <AppContext.Provider value={{
      /* Estado */
      ollas, necesidades, donaciones, noticias, hero,
      /* Ollas */
      agregarOlla, editarOlla, eliminarOlla,
      /* Necesidades */
      agregarNec, editarNec, cubrirNec, eliminarNec,
      /* Donaciones */
      agregarDon, editarEstadoDon, eliminarDon,
      /* Noticias */
      agregarNoticia, editarNoticia, eliminarNoticia,
      /* Hero */
      actualizarHero,
    }}>
      {children}
    </AppContext.Provider>
  );
}

/* Hook de acceso rápido */
export const useApp = () => useContext(AppContext);