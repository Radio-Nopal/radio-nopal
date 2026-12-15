import streams from '../streams.constants';

// Ordena eventos de LibreTime para encontrar el que está al aire ahora.
const ordenarEventos = (data) => {
  const DIAS = [
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
    'sunday',
  ];
  const eventos = [];
  [...DIAS, ...DIAS.map((d) => `next${d}`)].forEach((clave) => {
    (data[clave] || []).forEach((p) => {
      eventos.push({
        id: `${p.instance_id ?? p.start_timestamp}`,
        title: p.name,
        start: p.start_timestamp,
        end: p.end_timestamp,
      });
    });
  });
  return eventos;
};

function getCalendarData(dispatch) {
  const fetchStreamData = async (stream) => {
    const { streamingId, apiUrl } = stream;

    try {
      const resp = await fetch(`${apiUrl}/api/week-info`);
      const eventos = ordenarEventos(await resp.json());

      const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Mexico_City',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23',
      }).formatToParts(new Date()).map(({ type, value }) => [type, value]));
      // LibreTime devuelve fechas sin zona horaria, expresadas en hora de Ciudad de México.
      const now = `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}:${parts.second}`;
      const currentEvent = eventos.find(
        (e) => e.start <= now && now < e.end,
      );

      if (!currentEvent) {
        return;
      }

      dispatch({ type: 'nowPlaying', payload: currentEvent.title, streamingId });
    } catch (error) {
      console.error('Oh no, an error occurred:', error);
    }
  };

  return Promise.all(streams.map(fetchStreamData));
}

export default getCalendarData;
