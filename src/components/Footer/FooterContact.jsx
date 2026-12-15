import React from 'react';

function FooterContact() {
  return (
    <div className="mx-auto max-w-7xl px-6 md:px-12">
      <div className="border-t border-neutral-600 py-10 text-xs">
        Radio Nopal – Ven a tomarte un café: José Rosas Moreno 123 A.
        {' '}
        Colonia San Rafael, 06470, CDMX
        {' | '}
        <a className="underline" href="mailto:contacto@radionopal.com">contacto@radionopal.com</a>
      </div>
    </div>
  );
}

export default FooterContact;
