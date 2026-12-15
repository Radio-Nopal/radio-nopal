/* eslint-disable jsx-a11y/no-noninteractive-tabindex -- Keyboard-accessible scrolling. */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { client, obtenerUrlDePrimeraImagen } from '../../util/sanityClient';
import { generarSlug, obtenerHorarioConFormato } from '../../util/utils';
import nopalLogo from '../../assets/images/nopal.svg';

function obtenerDiaActual() {
  return new Intl.DateTimeFormat('en-US', { weekday: 'long' })
    .format(new Date()).toLowerCase();
}

function ShowCard({ show, programa }) {
  const imagen = obtenerUrlDePrimeraImagen(programa?.imagenes, 400);
  const locutorxs = programa?.locutorxs?.filter((locutor) => locutor?.nombre) || [];
  const horario = programa && obtenerHorarioConFormato(
    programa.dias,
    programa.hora,
    programa.periodicidad,
    programa.fechasLegacy,
  );
  const contenido = (
    <>
      <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-neutral-800">
        {imagen ? (
          <img src={imagen} alt="" className="w-full h-full object-cover" loading="lazy" draggable={false} />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <img src={nopalLogo} alt="" className="w-24 invert" draggable={false} />
          </div>
        )}
        <span className="absolute top-3 right-3 rounded-full bg-white px-3 py-1 text-sm text-neutral-700">
          {`${show.starts.slice(11, 16)} hrs`}
        </span>
      </div>
      <h3 className="mt-4 text-lg" style={{ fontFamily: 'Circular Std Black' }}>{show.name}</h3>
    </>
  );

  return (
    <article className="w-64 sm:w-72 lg:w-80 shrink-0">
      {programa?.slug?.current ? <Link to={`/${programa.slug.current}`}>{contenido}</Link> : contenido}
      {horario && <p className="text-sm mt-1">{horario}</p>}
      {locutorxs.length > 0 && (
        <div className="flex items-center gap-3 mt-4 text-sm">
          <div className="flex -space-x-2 shrink-0">
            {locutorxs.map((locutor) => {
              const foto = obtenerUrlDePrimeraImagen(locutor.fotos, 80);
              return (
                <div key={locutor._id} className="w-8 h-8 rounded-full border border-white overflow-hidden bg-neutral-700">
                  {foto && <img src={foto} alt="" className="w-full h-full object-cover" loading="lazy" />}
                </div>
              );
            })}
          </div>
          <span>{locutorxs.map((locutor) => locutor.nombre).join(', ')}</span>
        </div>
      )}
    </article>
  );
}

function DayCalendar() {
  const [dia, setDia] = useState(obtenerDiaActual);
  const [shows, setShows] = useState([]);
  const [programas, setProgramas] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const arrastre = useRef(null);

  useEffect(() => {
    const intervalId = setInterval(() => setDia(obtenerDiaActual()), 60000);
    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    let active = true;

    async function cargarProgramacion() {
      setIsLoading(true);
      setError('');
      setShows([]);
      setProgramas([]);

      try {
        const response = await fetch(`${process.env.REACT_APP_LIBRETIME_API_URL}/api/week-info`);
        if (!response.ok) throw new Error(`LibreTime: ${response.status}`);
        const data = await response.json();
        if (!Array.isArray(data[dia])) throw new Error(`LibreTime: falta la programación de ${dia}`);
        const showsDelDia = data[dia];
        if (!active) return;
        setShows(showsDelDia);

        const slugs = [...new Set(showsDelDia.map((show) => generarSlug(show.name)))];
        if (slugs.length) {
          try {
            const datos = await client.fetch(
              '*[_type == "programa" && slug.current in $slugs]{slug, imagenes, dias, hora, periodicidad, fechasLegacy, locutorxs[]->{_id, nombre, fotos}}',
              { slugs },
            );
            if (active) setProgramas(datos);
          } catch (err) {
            console.error('Error fetching program details:', err);
            if (active) setError('No se pudieron cargar las imágenes y los locutores.');
          }
        }
      } catch (err) {
        console.error('Error fetching day calendar:', err);
        if (active) setError('No se pudo cargar la programación del día.');
      } finally {
        if (active) setIsLoading(false);
      }
    }

    cargarProgramacion();
    return () => { active = false; };
  }, [dia]);

  return (
    <section className="bg-neutral-900 text-white py-10 md:py-14" aria-labelledby="day-calendar-title">
      <h2 id="day-calendar-title" className="text-center text-2xl md:text-3xl uppercase" style={{ fontFamily: 'Circular Std Black' }}>
        Programación del día
      </h2>
      {error && <p role="alert" className="text-center mt-6">{error}</p>}
      {isLoading && <p className="text-center mt-6">Cargando programación...</p>}
      {!isLoading && !error && !shows.length && (
        <p className="text-center mt-6">No hay programas para hoy.</p>
      )}
      {shows.length > 0 && (
        <div
          className="flex gap-6 md:gap-14 overflow-x-auto px-6 md:px-16 pt-12 pb-4 cursor-grab active:cursor-grabbing select-none"
          role="region"
          aria-label="Programas del día"
          tabIndex={0}
          onPointerDown={(event) => {
            if (event.pointerType === 'mouse' && event.button === 0) {
              arrastre.current = {
                x: event.clientX,
                scroll: event.currentTarget.scrollLeft,
                movido: false,
                activo: true,
              };
            }
          }}
          onPointerMove={(event) => {
            if (!arrastre.current?.activo || event.pointerType !== 'mouse') return;
            const distancia = event.clientX - arrastre.current.x;
            if (Math.abs(distancia) > 5) {
              const { currentTarget } = event;
              if (!arrastre.current.movido) currentTarget.setPointerCapture(event.pointerId);
              arrastre.current.movido = true;
              currentTarget.scrollLeft = arrastre.current.scroll - distancia;
            }
          }}
          onPointerUp={() => {
            if (arrastre.current?.movido) arrastre.current.activo = false;
            else arrastre.current = null;
          }}
          onPointerCancel={() => { arrastre.current = null; }}
          onPointerLeave={() => {
            if (arrastre.current && !arrastre.current.movido) arrastre.current = null;
          }}
          onClickCapture={(event) => {
            if (arrastre.current?.movido && event.detail !== 0) {
              event.preventDefault();
              event.stopPropagation();
            }
            arrastre.current = null;
          }}
        >
          {shows.map((show) => (
            <ShowCard
              key={`${show.instance_id ?? show.id}-${show.starts}`}
              show={show}
              programa={programas.find(
                (programa) => programa.slug.current === generarSlug(show.name),
              )}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default DayCalendar;
