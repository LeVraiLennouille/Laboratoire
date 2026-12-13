import { Lock, Settings, ShieldCheck } from 'lucide-react';
import { translateList, useT } from '../../i18n';
import { CONTACT_URL } from '../../utils/links';

export interface PrivacyPageProps {
  onNavigate: (canonicalPath: string) => void;
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  const { t } = useT();
  const storageItems = translateList('pages.privacy.storageItems');

  return (
    <div className="px-4 sm:px-8 py-6 sm:py-8 max-w-4xl mx-auto space-y-6">
      <header className="space-y-2">
        <span className="jk-pill jk-pill-mint">
          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t('pages.privacy.badge')}</span>
        </span>
        <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight">
          {t('pages.privacy.title')}
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-muted)]">
          {t('pages.privacy.subtitle')}
        </p>
      </header>

      <section className="p-6 bg-[var(--surface)] jk-surface space-y-3">
        <div className="flex items-center gap-2">
          <Lock className="w-5 h-5" aria-hidden="true" />
          <h2 className="text-lg font-extrabold">{t('pages.privacy.promiseTitle')}</h2>
        </div>
        <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
          {t('pages.privacy.promiseBody')}
        </p>
      </section>

      <section className="p-6 bg-[var(--surface)] jk-surface space-y-3">
        <h2 className="text-lg font-extrabold">{t('pages.privacy.storageTitle')}</h2>
        <ul className="list-disc ps-5 space-y-2 text-sm text-[var(--ink-muted)]">
          {storageItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/settings/')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-extrabold bg-[var(--accent-yellow)] text-[var(--on-accent)] jk-tactile-sm cursor-pointer"
            style={{ border: '2px solid var(--line)', borderRadius: 'var(--radius-sm)' }}
          >
            <Settings className="w-4 h-4" aria-hidden="true" />
            <span>{t('pages.privacy.manageBtn')}</span>
          </button>

          <a
            href={CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-jk text-xs font-bold underline"
          >
            {t('pages.privacy.contactLink')}
          </a>
        </div>
      </section>

      {(translateList('pages.privacy.sections') as unknown as { title: string; body: string }[]).map((s) => (
        <section key={s.title} className="p-6 bg-[var(--surface)] jk-surface space-y-2">
          <h2 className="text-lg font-extrabold">{s.title}</h2>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{s.body}</p>
        </section>
      ))}
    </div>
  );
}
