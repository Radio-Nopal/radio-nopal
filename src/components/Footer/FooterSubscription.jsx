import React from 'react';
import background from './footer-background.png';

function FooterSubscription() {
  return (
    <section
      className="flex min-h-[24rem] items-end bg-cover bg-center text-white"
      style={{ backgroundImage: `linear-gradient(to top, rgba(0, 0, 0, 0.9), transparent 75%), url(${background})` }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 py-12 md:px-12">
        <h2 className="font-serif font-bold text-3xl md:text-4xl">suscríbete a radio nopal</h2>
        <p className="mt-2 mb-5">
          Y entra a rifas mensuales de arte, obtén descuentos en comercios locales
          {' '}
          y ayuda a mantener viva la radio.
        </p>
        <a
          className="inline-block rounded bg-sky-500 px-5 py-3 text-xs font-bold uppercase hover:bg-sky-600"
          href="https://www.patreon.com/nopalradio"
          target="_blank"
          rel="noreferrer"
        >
          Suscríbete en Patreon ↗
        </a>
      </div>
    </section>
  );
}

export default FooterSubscription;
