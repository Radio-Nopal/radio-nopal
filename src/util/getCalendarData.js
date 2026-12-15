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
        start: new Date(`${p.start_timestamp.replace(' ', 'T')}Z`),
        end: new Date(`${p.end_timestamp.replace(' ', 'T')}Z`),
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

      const now = new Date();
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

  streams.forEach(async (stream) => {
    await fetchStreamData(stream);
  });
}

export default getCalendarData;
