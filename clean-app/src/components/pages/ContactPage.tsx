import { Briefcase, FolderOpen, Mail } from 'lucide-react';
import { useT } from '../../i18n';
import { CONTACT_URL, REALS_URL, SERVICES_URL } from '../../utils/links';

interface ContactCard {
  href: string;
  accentVar: string;
  icon: typeof Mail;
  title: string;
  desc: string;
  link: string;
}

export function ContactPage() {
  const { t } = useT();

  const cards: ContactCard[] = [
    {
      href: CONTACT_URL,
      accentVar: 'var(--accent-yellow)',
      icon: Mail,
      title: t('pages.contact.emailTitle'),
      desc: t('pages.contact.emailDesc'),
      link: t('pages.contact.emailLink')
    },
    {
      href: REALS_URL,
      accentVar: 'var(--accent-sky)',
      icon: FolderOpen,
      title: t('pages.contact.xTitle'),
      desc: t('pages.contact.xDesc'),
      link: t('pages.contact.xLink')
    },
    {
      href: SERVICES_URL,
      accentVar: 'var(--accent-mint)',
      icon: Briefcase,
      title: t('pages.contact.githubTitle'),
      desc: t('pages.contact.githubDesc'),
      link: t('pages.contact.githubLink')
    }
  ];

  return (
    <div className="px-4 sm:px-8 py-6 sm:py-8 max-w-4xl mx-auto space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight">
          {t('pages.contact.title')}
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-muted)]">
          {t('pages.contact.subtitle')}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cards.map(({ href, accentVar, icon: Icon, title, desc, link }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 bg-[var(--surface)] jk-tactile space-y-3"
            style={{ borderRadius: 'var(--radius-md)' }}
          >
            <span
              className="w-10 h-10 inline-flex items-center justify-center"
              style={{
                backgroundColor: accentVar,
                color: 'var(--on-accent)',
                border: '2px solid var(--line)',
                borderRadius: 'var(--radius-sm)'
              }}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
            </span>
            <h2 className="text-base font-extrabold">{title}</h2>
            <p className="text-xs text-[var(--ink-muted)] leading-relaxed">{desc}</p>
            <div className="font-mono-jk text-xs font-bold underline truncate">{link}</div>
          </a>
        ))}
      </div>
    </div>
  );
}
