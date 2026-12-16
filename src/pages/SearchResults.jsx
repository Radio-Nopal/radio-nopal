import React from 'react';
import { useLocation, useParams } from 'react-router-dom';
import Page from '../components/Page';
import PagesList from '../components/PagesList/PagesList';
import ListaDeProgramas from '../components/ListaDeProgramas';
import ListaDePersonas from '../components/ListaDePersonas';

function SearchResults() {
  const { searchTerm } = useParams();
  const { state } = useLocation();
  const textoBuscado = state?.searchTerm || searchTerm;
  const datosDePagina = {
    titulo: 'Búsqueda',
    descripcion: `Resultados de la búsqueda: ${textoBuscado}`,
  };
  return (
    <Page datosDePagina={datosDePagina}>
      <span className="text-4xl">Programas:</span>
      <ListaDeProgramas searchTerm={textoBuscado} />

      <h1 className="text-4xl pt-12">Información:</h1>
      <PagesList searchTerm={textoBuscado} />

      <h1 className="text-4xl pt-12">Personas:</h1>
      <ListaDePersonas searchTerm={textoBuscado} />
    </Page>
  );
}

export default SearchResults;
