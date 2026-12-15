import React, { useState } from 'react';
import foto from './assets/teresa.jpg';

const proyectos = [
  {
    id: 1,
    titulo: 'Sistema de Gestión Hotelera – Tierra Oculta',
    categoria: 'Escritorio y Web',
    tags: ['C#', 'React', 'PostgreSQL'],
    descripcion:
      'Sistema híbrido de gestión administrativa e interacción con huéspedes. Cuenta con cliente de escritorio para recepción y plataforma web con sincronización en tiempo real.',
  },
  {
    id: 2,
    titulo: 'Sistema Multiplataforma de Reservas y Venta de Boletos',
    categoria: 'Web',
    tags: ['React', 'Supabase'],
    descripcion:
      'Solución integral para emisión y apartado de pasajes o tickets con backend centralizado para prevenir sobreventas y control de cupos.',
  },
  {
    id: 3,
    titulo: 'ControlFilasBanco y SistemaUsuarios',
    categoria: 'Escritorio y SQL',
    tags: ['C#', 'SQL Server'],
    descripcion:
      'Sistema de gestión de filas y turnos en WPF con paleta institucional, acompañado de automatización de respaldos .bak para bases de datos relacionales.',
  },
];

const habilidades = [
  { grupo: 'Frontend y Escritorio', texto: 'React, C#, JavaScript, Tailwind CSS' },
  { grupo: 'Backend y APIs', texto: 'FastAPI, Python, Node.js básico' },
  { grupo: 'Bases de Datos', texto: 'PostgreSQL, Supabase, SQL Server' },
];

const certificaciones = [
  { titulo: 'PCAP: Programming Essentials in Python', entidad: 'Cisco Networking Academy', anio: '2025' },
  { titulo: 'Database Design & Programming with SQL', entidad: 'Oracle Academy', anio: '2025' },
  { titulo: 'Get Connected', entidad: 'Cisco Networking Academy', anio: '2025' },
];

const filtros = ['Todos', 'React', 'C#', 'Supabase'];

function Titulo({ children }) {
  return (
    <h2 className="font-serif text-2xl font-bold text-[#D90429] uppercase tracking-wide border-b border-[#FFCCD5] pb-2 flex items-center gap-3">
      <span className="inline-block w-8 h-[3px] rounded-full bg-gradient-to-r from-[#D90429] to-[#FF85A1]" aria-hidden="true"></span>
      {children}
    </h2>
  );
}

export default function App() {
  const [filtro, setFiltro] = useState('Todos');

  const proyectosFiltrados =
    filtro === 'Todos' ? proyectos : proyectos.filter((p) => p.tags.includes(filtro));

  return (
    <div className="bg-gradient-to-br from-[#FFF0F3] via-[#FFE3E8] to-[#FFCCD5] text-[#4A2E35] min-h-screen font-sans selection:bg-[#FF4D6D] selection:text-white py-8">
      <main className="max-w-4xl mx-auto p-4 md:p-8">
        <div className="bg-white/95 backdrop-blur-sm border-2 border-[#FFCCD5] rounded-3xl shadow-2xl p-6 md:p-12 space-y-12 transition-all duration-500 hover:shadow-pink-200/60">
          {/* ENCABEZADO DE HOJA */}
          <div className="flex justify-between items-center flex-wrap gap-2 border-b-2 border-dashed border-[#FFCCD5] pb-4 text-xs font-bold uppercase tracking-widest text-[#D90429]">
            <span>Teresa Ramos Mollo</span>
            <span className="bg-[#FFCCD5] px-3 py-1 rounded-full text-[#800F2F] shadow-sm animate-bounce">
              Sucre, Bolivia
            </span>
          </div>

          {/* PERFIL CON FOTO */}
          <section id="perfil" className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 relative group max-w-xs mx-auto md:max-w-none w-full">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-[#D90429] via-[#FF4D6D] to-[#FF85A1] rounded-3xl blur opacity-40 group-hover:opacity-90 transition duration-700 group-hover:scale-105"></div>
              <div className="relative bg-[#FFF0F3] p-2 rounded-3xl border border-[#FFCCD5]">
                <img
                  src={foto}
                  alt="Retrato de Teresa Ramos Mollo"
                  className="rounded-2xl w-full aspect-[4/5] object-cover object-[50%_25%] transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="md:col-span-7 space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#D90429] to-[#FF4D6D] text-white px-4 py-1.5 rounded-full shadow-md transform transition hover:scale-105">
                Estudiante de Ingeniería en Sistemas
              </span>
              <h1 className="font-serif text-4xl md:text-6xl font-extrabold tracking-tight text-[#800F2F] drop-shadow-sm leading-[1.05]">
                Teresa Ramos Mollo
              </h1>
              <p className="text-[15px] font-medium text-[#6B3A45] leading-relaxed">
                Desarrolladora Web y Bases de Datos. Apasionada por construir arquitecturas limpias,
                interfaces interactivas y soluciones de software escalables en Sucre, Bolivia.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#6B3A45] bg-[#FFF0F3] p-5 rounded-2xl border border-[#FFCCD5] shadow-inner">
                <div>
                  <strong className="text-[#D90429] block text-[11px] uppercase tracking-widest">Ubicación</strong>
                  Sucre, Chuquisaca
                </div>
                <div className="min-w-0">
                  <strong className="text-[#D90429] block text-[11px] uppercase tracking-widest">Correo</strong>
                  <a href="mailto:ramosmollot@gmail.com" className="hover:text-[#D90429] transition-colors break-all">
                    ramosmollot@gmail.com
                  </a>
                </div>
                <div>
                  <strong className="text-[#D90429] block text-[11px] uppercase tracking-widest">Teléfono</strong>
                  <a href="tel:+59173899739" className="hover:text-[#D90429] transition-colors">
                    +591 73899739
                  </a>
                </div>
                <div className="min-w-0">
                  <strong className="text-[#D90429] block text-[11px] uppercase tracking-widest">GitHub</strong>
                  <a
                    href="https://github.com/its-tessarm"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#D90429] transition-colors break-all"
                  >
                    github.com/its-tessarm
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* PERFIL PROFESIONAL */}
          <section className="space-y-4 transform transition duration-300 hover:translate-x-1">
            <Titulo>Perfil Profesional</Titulo>
            <p className="text-[15px] text-[#6B3A45] leading-relaxed bg-[#FFF0F3]/60 p-5 rounded-2xl border border-[#FFCCD5] shadow-sm">
              Estudiante de ingeniería de sistemas en Sucre. Construyo sistemas web completos: desde el
              modelado de datos en PostgreSQL a la interfaz en React, pasando por APIs en FastAPI. Me
              interesa el diseño de arquitecturas por capas, la seguridad de la información y el software
              que resuelve un problema real de una empresa.
            </p>
          </section>

          {/* PROYECTOS */}
          <section id="proyectos" className="space-y-5">
            <div className="flex flex-col md:flex-row justify-between md:items-end gap-3 border-b border-[#FFCCD5] pb-2">
              <h2 className="font-serif text-2xl font-bold text-[#D90429] uppercase tracking-wide flex items-center gap-3">
                <span className="inline-block w-8 h-[3px] rounded-full bg-gradient-to-r from-[#D90429] to-[#FF85A1]" aria-hidden="true"></span>
                Proyectos Destacados
              </h2>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar proyectos por tecnología">
                {filtros.map((tech) => (
                  <button
                    key={tech}
                    onClick={() => setFiltro(tech)}
                    aria-pressed={filtro === tech}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 transform active:scale-95 ${
                      filtro === tech
                        ? 'bg-[#D90429] text-white shadow-lg scale-105 ring-2 ring-[#FF4D6D]/50'
                        : 'bg-[#FFF0F3] text-[#800F2F] border border-[#FFCCD5] hover:bg-[#FFCCD5] hover:scale-105'
                    }`}
                  >
                    {tech}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {proyectosFiltrados.map((p) => (
                <div
                  key={p.id}
                  className="bg-[#FFF0F3]/60 p-6 rounded-2xl border border-[#FFCCD5] hover:border-[#D90429] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 space-y-2 group"
                >
                  <div className="flex justify-between items-start flex-wrap gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#FF4D6D]">{p.categoria}</p>
                      <h3 className="font-serif font-bold text-lg text-[#800F2F] group-hover:text-[#D90429] transition-colors">
                        {p.titulo}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] bg-white text-[#D90429] px-3 py-0.5 rounded-full font-bold border border-[#FFCCD5] shadow-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-[#6B3A45] leading-relaxed">{p.descripcion}</p>
                </div>
              ))}
            </div>
          </section>

          {/* HABILIDADES */}
          <section id="habilidades" className="space-y-4">
            <Titulo>Habilidades Técnicas</Titulo>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              {habilidades.map((h) => (
                <div
                  key={h.grupo}
                  className="bg-[#FFF0F3]/60 p-5 rounded-2xl border border-[#FFCCD5] hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
                >
                  <strong className="text-[#D90429] block mb-1 font-bold origin-left group-hover:scale-105 transition-transform">
                    {h.grupo}
                  </strong>
                  <span className="text-[#6B3A45]">{h.texto}</span>
                </div>
              ))}
            </div>
          </section>

          {/* CERTIFICACIONES */}
          <section id="certificaciones" className="space-y-4">
            <Titulo>Certificaciones y Logros Académicos</Titulo>
            <div className="space-y-3">
              {certificaciones.map((c) => (
                <div
                  key={c.titulo}
                  className="bg-[#FFF0F3]/60 p-5 rounded-2xl border border-[#FFCCD5] flex justify-between items-center flex-wrap gap-2 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div>
                    <h4 className="font-bold text-sm text-[#800F2F]">{c.titulo}</h4>
                    <p className="text-xs text-[#6B3A45]">{c.entidad}</p>
                  </div>
                  <span className="text-xs bg-gradient-to-r from-[#D90429] to-[#FF4D6D] text-white px-3 py-1 rounded-full font-bold shadow-sm">
                    {c.anio}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* PIE */}
          <div className="border-t border-[#FFCCD5] pt-6 text-center text-xs text-[#6B3A45] font-medium">
            © 2026 Teresa Ramos Mollo — Portafolio Profesional de Ingeniería
          </div>
        </div>
      </main>
    </div>
  );
}
