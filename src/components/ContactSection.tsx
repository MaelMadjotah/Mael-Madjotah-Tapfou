import { CheckCircle2, MapPin, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { validateContactPayload, type ContactPayload } from '../utils/audioSync';

export function ContactSection() {
  const [form, setForm] = useState<ContactPayload>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactPayload, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [serverFeedback, setServerFeedback] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const check = validateContactPayload(form);
    setErrors(check.errors);
    if (!check.valid) return;

    setStatus('submitting');
    setServerFeedback(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !data.success) {
        setStatus('error');
        setServerFeedback(data.error ?? "L'envoi a échoué. Veuillez vérifier vos informations.");
        return;
      }

      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
      setServerFeedback('Impossible de joindre le serveur pour le moment.');
    }
  };

  return (
    <section
      id="contact"
      className="border-b border-[#BDB7A9] bg-[#BDB7A9]/22 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#68715A]">
              Chapitre 05 · Échanger avec le projet
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#292B28] sm:text-4xl lg:text-5xl">
              Contact &amp; Informations
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#292B28]/85">
              Une question sur le Jardin de sculptures de la Dhuys, sur les œuvres de Jacques
              Servières ou sur la démarche de notre équipe à EMCD Paris ? Écrivez-nous directement.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#89897B]/40 pt-6 text-sm text-[#292B28]/85">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#354637]" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#292B28]">Jardin de sculptures de la Dhuys</p>
                  <p className="text-xs text-[#68715A]">
                    Bords de Marne · Chessy, Seine-et-Marne (77)
                  </p>
                </div>
              </div>
              <div>
                <p className="font-medium text-[#292B28]">Équipe éditoriale et numérique</p>
                <p className="text-xs text-[#68715A]">
                  Mael Madjotah Tapfou, Faty Hassak &amp; Kaoutar Mani · EMCD Paris
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#BDB7A9] bg-[#E8E3D8] p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-wider text-[#292B28]"
                  >
                    Nom complet
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Camille Laurent"
                    className="mt-2 w-full border border-[#89897B] bg-white/70 px-3.5 py-2.5 text-sm text-[#292B28] focus:border-[#354637] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-[#7F1D1D]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-wider text-[#292B28]"
                  >
                    Adresse courriel
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="camille@exemple.fr"
                    className="mt-2 w-full border border-[#89897B] bg-white/70 px-3.5 py-2.5 text-sm text-[#292B28] focus:border-[#354637] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#7F1D1D]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium uppercase tracking-wider text-[#292B28]"
                >
                  Objet
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Visite du jardin, presse, partenariat culturel…"
                  className="mt-2 w-full border border-[#89897B] bg-white/70 px-3.5 py-2.5 text-sm text-[#292B28] focus:border-[#354637] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium uppercase tracking-wider text-[#292B28]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Votre message..."
                  className="mt-2 w-full border border-[#89897B] bg-white/70 px-3.5 py-2.5 text-sm text-[#292B28] focus:border-[#354637] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-[#7F1D1D]">{errors.message}</p>
                )}
              </div>

              {status === 'sent' && (
                <div className="flex items-center gap-2 border border-[#354637] bg-[#354637]/10 px-4 py-3 text-sm text-[#354637]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Merci pour votre message. Votre demande a bien été enregistrée.</span>
                </div>
              )}

              {status === 'error' && serverFeedback && (
                <p className="border border-[#7F1D1D] bg-[#7F1D1D]/10 px-4 py-3 text-xs text-[#7F1D1D]">
                  {serverFeedback}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center gap-2 bg-[#354637] px-6 py-3 text-xs font-medium tracking-wider uppercase text-[#E8E3D8] transition-colors hover:bg-[#292B28] disabled:opacity-60 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{status === 'submitting' ? 'Envoi en cours…' : 'Envoyer le message'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
