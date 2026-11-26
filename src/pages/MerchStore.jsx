import React, { useState, useEffect } from 'react';
// import products from '../mock/mockProducts';
import { obtenerUrlDePrimeraImagen, client } from '../util/sanityClient';

export default function MerchStore() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const query = '*[_type == "product" ]';

    client
      .fetch(query)
      .then((response) => {
        setProducts(response);
        setIsLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);
  console.log(isLoading);
  console.log(products);

  return (

    <div>
      <h1>Merch Store</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
        {products.map((product) => (
          <a href={`/#/merch-store/${product.slug}`}>
            <div key={product.id} style={{ border: '2px solid #92d1e2', padding: '8px', borderRadiuss: '8px' }}>
              <h2>{product.name}</h2>

              <p>
                $
                {product.price.toFixed(2)}
              </p>
              <img src= {obtenerUrlDePrimeraImagen(product.images)} alt={product.name} />
            </div>
          </a>
        ))}
      </div>

    </div>
  );
}
