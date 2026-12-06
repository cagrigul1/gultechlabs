import { useState, useEffect, type FormEvent } from 'react';
import { Send, EyeOff, Check, AlertCircle, Mail, Paperclip } from 'lucide-react';
import {
  CONTACT_EMAIL,
  FORMSUBMIT_ENDPOINT,
  IDEA_CATEGORIES,
  type IdeaCategoryId,
  type Lang,
} from '../../data/content';

interface PcMailWindowProps {
  lang: Lang;
  prefill?: { productName: string; category: IdeaCategoryId; seq: number } | null;
}

/**
 * Authentic Retro Monochrome Desktop Email Client ("GULTECH-Mail")
 * Makes sharing an idea feel like composing & dispatching a real email from inside the virtual PC.
 */
export function PcMailWindow({ lang, prefill }: PcMailWindowProps) {
  const isTr = lang === 'tr';

  const [category, setCategory] = useState<IdeaCategoryId>('saas');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sentAsAnon, setSentAsAnon] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    setCategory(prefill.category);
    setSubject(
      isTr
        ? `${prefill.productName} hakkında fikrim`
        : `Idea for ${prefill.productName}`
    );
    setStatus('idle');
    setErrorMsg(null);
  }, [prefill, isTr]);

  const activeCategory =
    IDEA_CATEGORIES.find((c) => c.id === category) ?? IDEA_CATEGORIES[0];

  const handleSend = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (honeypot.trim().length > 0) return;

    if (!subject.trim() || body.trim().length < 6) {
      setErrorMsg(
        isTr
          ? 'Lütfen bir konu ve kısa bir ileti yaz.'
          : 'Please enter a subject and a short message.'
      );
      return;
    }

    if (!isAnonymous) {
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
      if (!ok) {
        setErrorMsg(
          isTr
            ? 'Anonim mod kapalıyken geçerli bir e-posta adresi gir.'
            : 'Please enter a valid email address when anonymous mode is off.'
        );
        return;
      }
    }

    setStatus('sending');
    const catLabel = isTr ? activeCategory.labelTr : activeCategory.labelEn;

    const payload: Record<string, string> = {
      _subject: isAnonymous
        ? `[GULTECHLABS · Anonim Fikir] ${catLabel} — ${subject.trim()}`
        : `[GULTECHLABS · Fikir] ${catLabel} — ${subject.trim()}`,
      _template: 'basic',
      _captcha: 'false',
      _honey: '',
      gonderim_modu: isAnonymous ? 'Anonim (E-posta gizlendi)' : 'İletişim Bilgili',
      alan: catLabel,
      konu: subject.trim(),
      ileti: body.trim(),
    };

    if (!isAnonymous) {
      payload.gonderen = name.trim() || 'Belirtilmedi';
      payload.email = email.trim();
      payload._replyto = email.trim();
    }

    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      setSentAsAnon(isAnonymous);
      setStatus('sent');
      setSubject('');
      setBody('');
      setName('');
      setEmail('');
    } catch {
      setStatus('error');
      setErrorMsg(
        isTr
          ? 'Gönderimde kısa bir aksaklık oldu. Tekrar deneyebilir veya doğrudan gultechlabs@gmail.com adresine yazabilirsin.'
          : 'Brief delivery issue. Please retry or write directly to gultechlabs@gmail.com.'
      );
    }
  };

  if (status === 'sent') {
    return (
      <div className="p-8 sm:p-10 text-center flex flex-col items-center justify-center h-full">
        <div className="w-11 h-11 rounded-full border-2 border-[#0D0D0D] dark:border-white flex items-center justify-center mb-4">
          <Check className="w-5 h-5" />
        </div>
        <h3 className="font-display font-bold text-xl text-[#0D0D0D] dark:text-[#F5F5F3]">
          {isTr ? 'İleti gönderildi.' : 'Message sent.'}
        </h3>
        <p className="mt-2 max-w-sm text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
          {sentAsAnon
            ? isTr
              ? 'Fikrin tamamen anonim olarak gultechlabs@gmail.com gelen kutusuna iletildi.'
              : 'Your idea was delivered completely anonymously to gultechlabs@gmail.com.'
            : isTr
              ? 'İletin gultechlabs@gmail.com adresine ulaştı. En kısa sürede dönüş yapacağız.'
              : 'Your message reached gultechlabs@gmail.com. We will reply soon.'}
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-5 px-4 py-2 rounded-md text-xs font-mono-tech font-semibold bg-[#0D0D0D] text-white dark:bg-white dark:text-[#0D0D0D] hover:opacity-85 cursor-pointer"
        >
          {isTr ? 'Yeni İleti Yaz' : 'Compose New Message'}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSend} className="flex flex-col h-full" noValidate>
      <input
        type="text"
        name="_honey"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      {/* Retro Mail Client Action Toolbar */}
      <div className="px-4 py-2 border-b border-black/12 dark:border-white/12 bg-[#F5F5F3] dark:bg-[#151515] flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2">
          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded border border-[#0D0D0D] dark:border-white bg-[#0D0D0D] text-white dark:bg-white dark:text-[#0D0D0D] font-mono-tech text-[11px] font-semibold hover:opacity-85 disabled:opacity-50 transition-opacity cursor-pointer"
          >
            <Send className="w-3 h-3" />
            {status === 'sending'
              ? isTr
                ? 'Gönderiliyor...'
                : 'Sending...'
              : isTr
                ? 'Gönder'
                : 'Send'}
          </button>

          <button
            type="button"
            onClick={() => setIsAnonymous((prev) => !prev)}
            role="switch"
            aria-checked={isAnonymous}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded border font-mono-tech text-[11px] font-medium transition-colors cursor-pointer ${
              isAnonymous
                ? 'border-[#0D0D0D] bg-[#0D0D0D] text-white dark:border-white dark:bg-white dark:text-[#0D0D0D]'
                : 'border-black/20 dark:border-white/25 bg-white dark:bg-[#0D0D0D] text-[#0D0D0D] dark:text-[#F5F5F3]'
            }`}
          >
            <EyeOff className="w-3 h-3" />
            {isAnonymous
              ? isTr
                ? 'Anonim: AÇIK'
                : 'Anonymous: ON'
              : isTr
                ? 'E-postamı Gizle'
                : 'Hide My Email'}
          </button>
        </div>

        <span className="font-mono-tech text-[10px] text-neutral-500 dark:text-neutral-400 inline-flex items-center gap-1">
          <Mail className="w-3 h-3" />
          GULTECH-MAIL v1.0
        </span>
      </div>

      {/* Email Envelope Header Rows (To / From / Category / Subject) */}
      <div className="divide-y divide-black/10 dark:divide-white/10 border-b border-black/12 dark:border-white/12 text-xs shrink-0">
        {/* TO */}
        <div className="px-4 py-2 flex items-center gap-3">
          <span className="w-16 font-mono-tech text-[11px] text-neutral-500 shrink-0">
            {isTr ? 'Kime:' : 'To:'}
          </span>
          <span className="font-mono-tech text-[11px] font-semibold px-2 py-0.5 rounded bg-black/[0.06] dark:bg-white/[0.08] text-[#0D0D0D] dark:text-[#F5F5F3]">
            {CONTACT_EMAIL}
          </span>
        </div>

        {/* FROM (Switches cleanly to Anonymous or Email Input) */}
        <div className="px-4 py-2 flex flex-wrap items-center gap-3">
          <span className="w-16 font-mono-tech text-[11px] text-neutral-500 shrink-0">
            {isTr ? 'Kimden:' : 'From:'}
          </span>
          {isAnonymous ? (
            <span className="font-mono-tech text-[11px] text-neutral-600 dark:text-neutral-300 inline-flex items-center gap-1.5">
              <EyeOff className="w-3 h-3" />
              {isTr
                ? 'Anonim Ziyaretçi (e-posta gizlendi)'
                : 'Anonymous Visitor (email hidden)'}
            </span>
          ) : (
            <div className="flex-1 flex flex-wrap items-center gap-2 min-w-[200px]">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isTr ? 'ornek@mail.com *' : 'you@example.com *'}
                className="flex-1 min-w-[160px] bg-transparent font-mono-tech text-[11px] text-[#0D0D0D] dark:text-[#F5F5F3] placeholder:text-neutral-400 focus:outline-none"
              />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isTr ? 'Adın (isteğe bağlı)' : 'Name (optional)'}
                className="w-36 bg-transparent font-mono-tech text-[11px] text-[#0D0D0D] dark:text-[#F5F5F3] placeholder:text-neutral-400 focus:outline-none border-l border-black/10 dark:border-white/15 pl-2"
              />
            </div>
          )}
        </div>

        {/* SUBJECT */}
        <div className="px-4 py-2 flex items-center gap-3">
          <span className="w-16 font-mono-tech text-[11px] text-neutral-500 shrink-0">
            {isTr ? 'Konu:' : 'Subject:'}
          </span>
          <input
            type="text"
            required
            maxLength={120}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={
              isTr ? 'Fikrine kısa bir başlık...' : 'Short subject for your idea...'
            }
            className="flex-1 bg-transparent text-xs font-medium text-[#0D0D0D] dark:text-[#F5F5F3] placeholder:text-neutral-400 focus:outline-none"
          />
        </div>

        {/* TAG / AREA */}
        <div className="px-4 py-2 flex flex-wrap items-center gap-2">
          <span className="w-16 font-mono-tech text-[11px] text-neutral-500 shrink-0 inline-flex items-center gap-1">
            <Paperclip className="w-3 h-3" />
            {isTr ? 'Alan:' : 'Tag:'}
          </span>
          <div className="flex flex-wrap gap-1">
            {IDEA_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`px-2 py-0.5 rounded font-mono-tech text-[10px] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0D0D0D] text-white border-[#0D0D0D] dark:bg-white dark:text-[#0D0D0D] dark:border-white'
                      : 'border-black/15 dark:border-white/15 text-neutral-600 dark:text-neutral-400 hover:border-black/40 dark:hover:border-white/40'
                  }`}
                >
                  {isTr ? cat.labelTr : cat.labelEn}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Email Body Composer */}
      <div className="flex-1 flex flex-col p-4 overflow-y-auto">
        <textarea
          required
          maxLength={2000}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder={
            isTr
              ? 'Fikrini, önerini ya da aklındaki bir kıvılcımı buraya yazabilirsin...'
              : 'Write your idea, thought, or suggestion here...'
          }
          className="flex-1 w-full min-h-[140px] bg-transparent text-sm leading-relaxed text-[#0D0D0D] dark:text-[#F5F5F3] placeholder:text-neutral-400 focus:outline-none resize-none"
        />

        {errorMsg && (
          <div className="mt-2 flex items-start gap-2 p-2.5 rounded border border-black/25 dark:border-white/30 bg-black/[0.04] dark:bg-white/[0.06] text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* Mail Client Bottom Status Strip */}
      <div className="px-4 py-1.5 border-t border-black/10 dark:border-white/10 bg-[#F5F5F3] dark:bg-[#151515] flex items-center justify-between font-mono-tech text-[10px] text-neutral-500 shrink-0">
        <span>
          {status === 'sending'
            ? isTr
              ? 'SMTP köprüsüne bağlanılıyor...'
              : 'Connecting to mail relay...'
            : isTr
              ? 'Hazır · Doğrudan gultechlabs@gmail.com'
              : 'Ready · Direct to gultechlabs@gmail.com'}
        </span>
        <span>{body.length}/2000</span>
      </div>
    </form>
  );
}
