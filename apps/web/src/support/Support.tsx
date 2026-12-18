// The support page: a voluntary contribution to the owner, by Pix (Brazil) or GitHub Sponsors (any country). No payment data passes through here.
import { useRef, useState } from 'react';
import { t } from '../i18n/index.ts';
import { PIX_CODE, SPONSORS_URL } from '../lib/support.ts';
import { LanguageSwitch } from '../ui/LanguageSwitch';
import qrcode from '../vendor/qrcode/qrcode.mjs';

function pixQr(): string {
  const qr = qrcode(0, 'M');
  qr.addData(PIX_CODE);
  qr.make();
  return qr.createSvgTag({ cellSize: 6, margin: 2, scalable: true }); // an SVG generated here, from our own code
}

function Pix() {
  const [message, setMessage] = useState('');
  const field = useRef<HTMLInputElement>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(PIX_CODE);
      setMessage(t('support.pixCopied'));
    } catch {
      field.current?.select(); // no clipboard permission: leaves the code selected to copy by hand
      setMessage(t('support.pixSelected'));
    }
  }

  return (
    <section className="mode-card" aria-labelledby="pix-title">
      <h2 id="pix-title">{t('support.pixTitle')}</h2>
      <p className="hint">{t('support.pixHint')}</p>
      <div className="qr" role="img" aria-label={t('support.pixQr')} dangerouslySetInnerHTML={{ __html: pixQr() }} />
      <input ref={field} type="text" readOnly value={PIX_CODE} aria-label={t('support.pixCode')} />
      <button type="button" className="primary big" onClick={copy}>
        {t('support.pixCopy')}
      </button>
      <p className="hint" role="status">
        {message}
      </p>
    </section>
  );
}

export function Support() {
  return (
    <div className="home">
      <header className="home-top">
        <a className="support-back" href="/">
          {t('support.back')}
        </a>
        <LanguageSwitch />
      </header>

      <div className="home-hero">
        <div className="support-text">
          <h1>{t('support.title')}</h1>
          <p className="lead">{t('support.lead')}</p>
          <p className="lead">{t('support.optional')}</p>
        </div>
        <div className="home-art">
          <img src="/brand/mark.svg" alt={t('home.artAlt')} />
        </div>
      </div>

      <main className="support-ways">
        {PIX_CODE && <Pix />}
        {SPONSORS_URL && (
          <section className="mode-card" aria-labelledby="world-title">
            <h2 id="world-title">{t('support.worldTitle')}</h2>
            <p className="hint">{t('support.worldHint')}</p>
            <a className="button primary" href={SPONSORS_URL} target="_blank" rel="noopener noreferrer">
              {t('support.worldButton')}
            </a>
          </section>
        )}
      </main>
    </div>
  );
}
