import { useEffect, useState } from 'react';
import {
  WHATSAPP_DISPLAY,
  buildEnquiryWhatsAppMessage,
  buildWhatsAppUrl,
} from '../data/content.js';
import { WhatsAppIcon } from './Icons.jsx';

export function EnquiryForm({
  lang,
  t,
  title,
  titleId,
  initialInterest = '',
}) {
  const f = t.form;
  const [interest, setInterest] = useState(initialInterest);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [time, setTime] = useState('Flexible');
  const [note, setNote] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    setInterest(initialInterest);
    setResult(null);
  }, [initialInterest]);

  function resetForm() {
    setInterest(initialInterest);
    setName('');
    setPhone('');
    setTime('Flexible');
    setNote('');
    setConsent(false);
    setWebsite('');
    setResult(null);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (website) return;

    const normalizedPhone = phone
      .replace(/\D/g, '')
      .replace(/^(91|0)(?=\d{10}$)/, '');

    const waMessage = buildEnquiryWhatsAppMessage({
      lang,
      name,
      interest,
      time,
      note,
    });
    const waUrl = buildWhatsAppUrl(waMessage);

    try {
      const existing = JSON.parse(localStorage.getItem('ppc_enquiries') || '[]');
      existing.push({
        id: Date.now(),
        createdAt: new Date().toISOString(),
        lang,
        interest,
        name: name.trim(),
        phone: normalizedPhone,
        time,
        note: note.trim(),
      });
      localStorage.setItem('ppc_enquiries', JSON.stringify(existing));
      setResult({ ok: true, waUrl });
    } catch {
      setResult({ ok: false, waUrl });
    }
  }

  if (result) {
    return (
      <div className="thanks" role="status">
        <span className="eyebrow">{f.eyebrow}</span>
        <h2 id={titleId}>{result.ok ? f.successTitle : f.failTitle}</h2>
        <p>{result.ok ? f.successBody : f.failBody}</p>
        <a
          className="btn outline"
          href={result.waUrl}
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon size={21} />
          <span>{f.openWa}</span>
        </a>
        <small>{WHATSAPP_DISPLAY}</small>
        <button type="button" className="textlink" onClick={resetForm}>
          {f.newEnquiry}
        </button>
      </div>
    );
  }

  return (
    <form className="flow" onSubmit={handleSubmit}>
      <div>
        <span className="eyebrow">{f.eyebrow}</span>
        <h2 id={titleId}>{title}</h2>
        <p>{f.sub}</p>
      </div>

      <input
        className="trap"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
      />

      <label>
        <span>{f.interestLabel}</span>
        <select
          name="interest"
          required
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
        >
          <option value="" disabled>
            {f.interestPlaceholder}
          </option>
          {f.interests.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </label>

      <div className="field-pair">
        <label>
          <span>{f.nameLabel}</span>
          <input
            name="name"
            autoComplete="name"
            placeholder={f.namePlaceholder}
            required
            pattern=".*\S.*\S.*"
            minLength={2}
            maxLength={70}
            title={f.nameTitle}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label>
          <span>{f.phoneLabel}</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder={f.phonePlaceholder}
            required
            pattern="(\+?91[ ]?|0)?[6-9][0-9]{4}[ ]?[0-9]{5}"
            title={f.phoneTitle}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </label>
      </div>

      <label>
        <span>{f.timeLabel}</span>
        <select
          name="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        >
          {f.times.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        <span>{f.noteLabel}</span>
        <textarea
          name="note"
          rows={2}
          maxLength={400}
          placeholder={f.notePlaceholder}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </label>

      <label className="consent">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
        />
        <span>
          {f.consentPrefix}
          <a href="/privacy" target="_blank" rel="noreferrer">
            {f.privacyLink}
          </a>
        </span>
      </label>

      <button type="submit" className="btn">
        {f.submit}
      </button>
    </form>
  );
}
