import React, { useRef, useEffect, memo } from 'react';
import { useNavigate } from 'react-router-dom';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import esLocale from '@fullcalendar/core/locales/es';
import './Calendar.scss';

const DIAS = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
];

// Convierte la respuesta de week-info (agrupada por día) en una lista de eventos
const ordenarEventos = (data) => {
  const eventos = [];
  [...DIAS, ...DIAS.map((d) => `next${d}`)].forEach((clave) => {
    (data[clave] || []).forEach((p) => {
      eventos.push({
        id: `${p.instance_id ?? p.start_timestamp}`,
        title: p.name,
        // start_timestamp viene en UTC; FullCalendar lo muestra en la zona del navegador
        start: `${p.start_timestamp.replace(' ', 'T')}Z`,
        end: `${p.end_timestamp.replace(' ', 'T')}Z`,
        extendedProps: {
          // Ruta a la que navegar al hacer click (ver nota abajo)
          location: p.url?.trim() || null,
        },
      });
    });
  });
  return eventos;
};

function Calendar({
  view = 'timeGridWeek', apiUrl, titulo, darkMode = false,
}) {
  const navigate = useNavigate();
  const calendarRef = useRef();

  useEffect(() => {
    calendarRef.current?.getApi().changeView(view);
  }, [view]);

  const browserTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const cargarEventos = async (_info, success, failure) => {
    try {
      const resp = await fetch(`${apiUrl}/api/week-info`);
      success(ordenarEventos(await resp.json()));
    } catch (e) {
      failure(e);
    }
  };

  return (
    <>
      <span
        className="text-xl mt-14"
        style={{ fontFamily: 'Circular Std Black' }}
      >
        {titulo}
      </span>
      <div className={`calendar mb-14 ${darkMode ? 'dark' : ''}`}>
        <FullCalendar
          ref={calendarRef}
          timeZone={browserTimeZone}
          locale={esLocale}
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView={view}
          height="auto"
          firstDay={1}
          eventTimeFormat={{
            hour: '2-digit',
            minute: '2-digit',
            meridiem: false,
          }}
          events={cargarEventos}
          eventClick={(arg) => {
            arg.jsEvent.preventDefault();
            if (arg.event.extendedProps.location) {
              navigate(`/${arg.event.extendedProps.location}`);
            }
          }}
          eventDidMount={(info) => {
            const { el } = info;
            if (info.event.extendedProps.location) {
              el.style.cursor = 'pointer';
              el.title = 'Haz clic para ir al enlace';
            }
          }}
        />
      </div>
    </>
  );
}

export default memo(Calendar);
