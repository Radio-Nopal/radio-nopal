import React from 'react';
import { Link } from 'react-router-dom';
import nopalLogo from '../../assets/images/nopal.svg';

const sections = [
  {
    title: 'Radio',
    links: [
      ['Inicio', '/'],
      ['Somos', '/somos'],
      ['Programación', '/programacion'],
    ],
  },
  {
    title: 'Proyectos',
    links: [
      ['Educativa', '/info/educativa'],
      ['Residencia', '/info/residencia'],
    ],
  },
  {
    title: 'Aportaciones',
    links: [
      ['Apóyanos', '/info/apoyanos'],
      ['Lugares que nos apoyan', '/lugares-que-nos-apoyan'],
      ['Patreon', 'https://www.patreon.com/nopalradio'],
      ['Buy me a coffee', 'https://www.buymeacoffee.com/radionopal'],
    ],
  },
  {
    title: 'Sociales',
    links: [
      ['Instagram', 'https://www.instagram.com/radionopal/'],
      ['Mixcloud', 'https://www.mixcloud.com/radionopal/'],
      ['YouTube', 'https://www.youtube.com/@radio_nopal'],
      ['Twitch', 'https://www.twitch.tv/radio_nopal'],
      ['Facebook', 'https://www.facebook.com/RadioNopal/'],
      ['TikTok', 'https://www.tiktok.com/@radionopal'],
      ['Equis (X)', 'https://twitter.com/radio_nopal'],
    ],
  },
];

function FooterNavigation() {
  return (
    <div className="mx-auto max-w-7xl px-6 pt-12 pb-10 md:px-12">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <Link to="/" className="flex items-center gap-2 font-serif font-bold">
            <img src={nopalLogo} className="w-12 invert-svg" alt="" />
            <span>radio nopal</span>
          </Link>
          <p className="mt-5 text-sm">Suscríbete a nuestro newsletter.</p>
          <form
            action="https://radionopal.us18.list-manage.com/subscribe"
            method="get"
            target="_blank"
            className="mt-3 flex flex-wrap gap-3"
          >
            <input type="hidden" name="u" value="57b34f7f4e73dc46a559eff4e" />
            <input type="hidden" name="id" value="cfdfd29eb2" />
            <input
              className="rounded border border-gray-300 bg-white px-3 py-2 text-sm text-black"
              type="email"
              name="EMAIL"
              placeholder="nombre@correo.com"
              aria-label="Correo electrónico"
              required
            />
            <button type="submit" className="rounded bg-sky-500 px-5 py-2 text-xs font-bold uppercase hover:bg-sky-600">
              Suscríbete
            </button>
          </form>
          <p className="mt-2 text-xs text-gray-400">
            Completa tu suscripción en el formulario de Mailchimp.
          </p>
        </div>
        <nav aria-label="Navegación del footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="mb-4 text-xs font-bold uppercase">{section.title}</h2>
              <ul className="space-y-3 text-sm">
                {section.links.map(([label, href]) => (
                  <li key={label}>
                    {href.startsWith('https://') ? (
                      <a className={section.title === 'Sociales' ? 'underline' : ''} href={href} target="_blank" rel="noreferrer">
                        {label}
                      </a>
                    ) : (
                      <Link to={href}>{label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}

export default FooterNavigation;
