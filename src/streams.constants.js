const streams = [
  {
    streamingId: 1,
    streamName: process.env.REACT_APP_STREAM_NAME_2 || 'nopalA',
    apiUrl: process.env.REACT_APP_LIBRETIME_API_URL,
  },
  {
    streamingId: 2,
    streamName: process.env.REACT_APP_STREAM_NAME_2 || 'nopalVentana',
    apiUrl: process.env.REACT_APP_LIBRETIME_API_URL_2,
  },
  {
    streamingId: 3,
    streamName: process.env.REACT_APP_STREAM_NAME_3 || '2e6953be728b',
    apiUrl: process.env.REACT_APP_LIBRETIME_API_URL,
  },
];

export default streams;
