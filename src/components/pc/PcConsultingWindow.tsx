import { useState, type FormEvent } from 'react';
import { Send, Check, AlertCircle, Briefcase } from 'lucide-react';
import { CONTACT_EMAIL, FORMSUBMIT_ENDPOINT, type Lang } from '../../data/content';

interface PcConsultingWindowProps {
  lang: Lang;
}

const CONSULTING_TOPICS = [
  { id: 'saas', tr: 'SaaS & Ürün Geliştirme', en: 'SaaS & Product Development' },
  { id: 'game', tr: 'Mobil Oyun (iOS)', en: 'Mobile Games (iOS)' },
  { id: 'software', tr: 'Yazılım Çözümleri', en: 'Software Solutions' },
  { id: 'agritech', tr: 'Dijital Tarım Teknolojileri', en: 'Digital AgriTech' },
  { id: 'ai', tr: 'Yapay Zekâ Entegrasyonu', en: 'AI Integration' },
  { id: 'other', tr: 'Diğer', en: 'Other' },
] as const;

/**
 * Desktop "Danışmanlık Alın" App inside GULTECH-PC.
 * Sends an automatic structured notification to gultechlabs@gmail.com:
 * "<email> adresi <konu> hakkında danışmanlık almak istiyor."
 */
export function PcConsultingWindow({ lang }: PcConsultingWindowProps) {
  const isTr = lang === 'tr';
  const [topicId, setTopicId] = useState<string>('saas');
  const [customTopic, setCustomTopic] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedTopic =
    CONSULTING_TOPICS.find((t) => t.id === topicId) ?? CONSULTING_TOPICS[0];

  const resolvedTopic =
    topicId === 'other' && customTopic.trim()
      ? customTopic.trim()
      : isTr
        ? selectedTopic.tr
        : selectedTopic.en;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (honeypot.trim().length > 0) return;

    const cleanEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg(
        isTr
          ? 'Lütfen geçerli bir e-posta adresi gir.'
          : 'Please enter a valid email address.'
      );
      return;
    }

    if (topicId === 'other' && customTopic.trim().length < 2) {
      setErrorMsg(
        isTr
          ? 'Lütfen danışmanlık almak istediğin konuyu kısaca yaz.'
          : 'Please specify the topic you need consulting for.'
      );
      return;
    }

    setStatus('sending');

    const autoSummary = `${cleanEmail} adresi "${resolvedTopic}" konusu hakkında danışmanlık almak istiyor.`;

    const payload: Record<string, string> = {
      _subject: `[GULTECHLABS · Danışmanlık] ${resolvedTopic} — ${cleanEmail}`,
      _replyto: cleanEmail,
      _template: 'basic',
      _captcha: 'false',
      _honey: '',
      ozet: autoSummary,
      danisan_email: cleanEmail,
      konu: resolvedTopic,
      ek_not: note.trim() || 'Belirtilmedi',
    };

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
      setStatus('sent');
      setEmail('');
      setCustomTopic('');
      setNote('');
    } catch {
      setStatus('error');
      setErrorMsg(
        isTr
          ? `Bağlantı hatası oluştu. Tekrar deneyebilir ya da doğrudan ${CONTACT_EMAIL} adresine yazabilirsin.`
          : `Connection error. Please try again or write directly to ${CONTACT_EMAIL}.`
      );
    }
  };

  if (status === 'sent') {
    return (
      <div className="p-8 text-center flex flex-col items-center justify-center h-full">
        <div className="w-11 h-11 rounded-full border-2 border-[#0D0D0D] dark:border-white flex items-center justify-center mb-4">
          <Check className="w-5 h-5" />
        </div>
        <h3 className="font-display font-bold text-xl text-[#0D0D0D] dark:text-[#F5F5F3]">
          {isTr ? 'Danışmanlık talebin iletildi.' : 'Consulting request sent.'}
        </h3>
        <p className="mt-2 max-w-sm text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
          {isTr
            ? 'Talebin doğrudan gultechlabs@gmail.com adresine ulaştı. En kısa sürede e-posta üzerinden dönüş yapacağız.'
            : 'Your request has been sent to gultechlabs@gmail.com. We will reply via email shortly.'}
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-5 px-4 py-2 rounded-md text-xs font-mono-tech font-semibold bg-[#0D0D0D] text-white dark:bg-white dark:text-[#0D0D0D] hover:opacity-85 cursor-pointer"
        >
          {isTr ? 'Yeni Talep Oluştur' : 'New Request'}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5 overflow-y-auto h-full" noValidate>
      <input
        type="text"
        name="_honey"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="pb-4 border-b border-black/10 dark:border-white/10">
        <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-widest text-neutral-500 mb-1.5">
          <Briefcase className="w-3.5 h-3.5" />
          <span>{isTr ? 'DANIŞMANLIK TALEBİ' : 'CONSULTING REQUEST'}</span>
        </div>
        <h2 className="font-display font-bold text-xl text-[#0D0D0D] dark:text-[#F5F5F3]">
          {isTr ? 'Danışmanlık Alın' : 'Get Consulting'}
        </h2>
        <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
          {isTr
            ? 'Konuyu seçip e-postanı bırak; talebin otomatik olarak gultechlabs@gmail.com adresine iletilsin.'
            : 'Pick a topic and leave your email — your request is routed straight to gultechlabs@gmail.com.'}
        </p>
      </div>

      {/* Topic Pills */}
      <div>
        <label className="block font-mono-tech text-[10px] uppercase tracking-wider text-neutral-500 mb-2">
          {isTr ? '1. Konu' : '1. Topic'}
        </label>
        <div className="flex flex-wrap gap-1.5">
          {CONSULTING_TOPICS.map((t) => {
            const active = topicId === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTopicId(t.id)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0D0D0D] text-white border-[#0D0D0D] dark:bg-white dark:text-[#0D0D0D] dark:border-white'
                    : 'border-black/15 dark:border-white/15 text-neutral-700 dark:text-neutral-300 hover:border-black/40 dark:hover:border-white/40'
                }`}
              >
                {isTr ? t.tr : t.en}
              </button>
            );
          })}
        </div>

        {topicId === 'other' && (
          <input
            type="text"
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            placeholder={isTr ? 'Konuyu kısaca yaz...' : 'Briefly name your topic...'}
            className="mt-2.5 w-full px-3 py-2 rounded-md text-xs bg-transparent border border-black/15 dark:border-white/20 text-[#0D0D0D] dark:text-[#F5F5F3] placeholder:text-neutral-400 focus:outline-none focus:border-[#0D0D0D] dark:focus:border-white"
          />
        )}
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="consult-email"
          className="block font-mono-tech text-[10px] uppercase tracking-wider text-neutral-500 mb-1.5"
        >
          {isTr ? '2. E-posta Adresin *' : '2. Your Email *'}
        </label>
        <input
          id="consult-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={isTr ? 'ornek@mail.com' : 'you@example.com'}
          className="w-full px-3 py-2 rounded-md text-sm bg-transparent border border-black/15 dark:border-white/20 text-[#0D0D0D] dark:text-[#F5F5F3] placeholder:text-neutral-400 focus:outline-none focus:border-[#0D0D0D] dark:focus:border-white"
        />
      </div>

      {/* Optional Short Note */}
      <div>
        <label
          htmlFor="consult-note"
          className="block font-mono-tech text-[10px] uppercase tracking-wider text-neutral-500 mb-1.5"
        >
          {isTr ? '3. Kısa Not (İsteğe bağlı)' : '3. Short Note (Optional)'}
        </label>
        <input
          id="consult-note"
          type="text"
          maxLength={300}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={
            isTr ? 'İstersen projenden tek cümleyle bahset...' : 'Optional one-line context...'
          }
          className="w-full px-3 py-2 rounded-md text-xs bg-transparent border border-black/15 dark:border-white/20 text-[#0D0D0D] dark:text-[#F5F5F3] placeholder:text-neutral-400 focus:outline-none focus:border-[#0D0D0D] dark:focus:border-white"
        />
      </div>

      {errorMsg && (
        <div className="flex items-start gap-2 p-2.5 rounded border border-black/25 dark:border-white/30 bg-black/[0.04] dark:bg-white/[0.06] text-xs">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="pt-1 flex items-center justify-between gap-3">
        <span className="font-mono-tech text-[10px] text-neutral-500 truncate">
          → {CONTACT_EMAIL}
        </span>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-mono-tech font-semibold bg-[#0D0D0D] text-white dark:bg-white dark:text-[#0D0D0D] hover:opacity-85 disabled:opacity-50 transition-opacity cursor-pointer shrink-0"
        >
          <Send className="w-3.5 h-3.5" />
          {status === 'sending'
            ? isTr
              ? 'Gönderiliyor...'
              : 'Sending...'
            : isTr
              ? 'Gönder'
              : 'Send'}
        </button>
      </div>
    </form>
  );
}
