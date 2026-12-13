import { useState, useRef } from 'react';
import { Monitor, Moon, Sun, Trash2 } from 'lucide-react';
import type { ThemeMode } from '../../types/tool';
import { useT } from '../../i18n';
import {
  clearAllLocalData,
  resetSupportDismissed,
  setSidebarCollapsed,
  setTheme,
  usePreferences
} from '../../state/preferences';

export interface SettingsPageProps {
  onOpenSupportDialog: () => void;
}

export function SettingsPage({ onOpenSupportDialog }: SettingsPageProps) {
  const { t } = useT();
  const { theme, sidebarCollapsed } = usePreferences();
  const [cleared, setCleared] = useState(false);

  const themes: Array<{ mode: ThemeMode; label: string; icon: typeof Sun }> = [
    { mode: 'light', label: t('pages.settings.themeLight'), icon: Sun },
    { mode: 'dark', label: t('pages.settings.themeDark'), icon: Moon },
    { mode: 'system', label: t('pages.settings.themeSystem'), icon: Monitor }
  ];

  const confirmRef = useRef<HTMLDialogElement>(null);

  const handleClear = async () => {
    confirmRef.current?.close();
    await clearAllLocalData();
    setCleared(true);
  };

  return (
    <div className="px-4 sm:px-8 py-6 sm:py-8 max-w-4xl mx-auto space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight">
          {t('pages.settings.title')}
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-muted)]">
          {t('pages.settings.subtitle')}
        </p>
      </header>

      <section className="p-5 sm:p-6 bg-[var(--surface)] jk-surface space-y-3">
        <h2 className="text-base font-extrabold uppercase tracking-tight">
          {t('pages.settings.appearanceTitle')}
        </h2>
        <div className="grid grid-cols-3 gap-3 max-w-md">
          {themes.map(({ mode, label, icon: Icon }) => {
            const active = theme === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setTheme(mode)}
                aria-pressed={active}
                className="flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-extrabold jk-tactile-sm cursor-pointer"
                style={{
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: active ? 'var(--accent-yellow)' : 'var(--bg-subtle)',
                  color: active ? '#111111' : 'var(--ink)',
                  border: active ? '2px solid var(--line)' : 'var(--border)'
                }}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="p-5 sm:p-6 bg-[var(--surface)] jk-surface space-y-4">
        <h2 className="text-base font-extrabold uppercase tracking-tight">
          {t('pages.settings.workspaceTitle')}
        </h2>

        <label className="flex items-center justify-between gap-4 cursor-pointer">
          <span className="text-sm font-semibold">{t('pages.settings.sidebarLabel')}</span>
          <input
            type="checkbox"
            checked={sidebarCollapsed}
            onChange={(e) => setSidebarCollapsed(e.target.checked)}
            className="w-5 h-5 accent-[#111111] cursor-pointer"
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <span className="text-sm font-semibold">{t('pages.settings.supportResetLabel')}</span>
          <button
            type="button"
            onClick={() => {
              resetSupportDismissed();
              onOpenSupportDialog();
            }}
            className="px-3.5 py-2 text-xs font-extrabold bg-[var(--accent-yellow)] text-[var(--on-accent)] jk-tactile-sm cursor-pointer"
            style={{ border: '2px solid var(--line)', borderRadius: 'var(--radius-sm)' }}
          >
            {t('pages.settings.supportResetBtn')}
          </button>
        </div>
      </section>

      <section className="p-5 sm:p-6 bg-[var(--surface)] jk-surface space-y-3">
        <h2 className="text-base font-extrabold uppercase tracking-tight">
          {t('pages.settings.dataTitle')}
        </h2>
        <p className="text-xs text-[var(--ink-muted)]">{t('pages.settings.dataDesc')}</p>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => confirmRef.current?.showModal()}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-extrabold jk-tactile-sm cursor-pointer"
            style={{
              backgroundColor: 'var(--accent-coral)',
              color: 'var(--on-accent)',
              border: '2px solid var(--line)',
              borderRadius: 'var(--radius-sm)'
            }}
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            <span>{t('pages.settings.clearDataBtn')}</span>
          </button>

          {cleared && (
            <span role="status" className="jk-pill jk-pill-mint">{t('pages.settings.clearedNotice')}</span>
          )}
        </div>
      </section>

      <dialog ref={confirmRef} className="jk-dialog" aria-labelledby="clear-title">
        <div className="p-6 space-y-4">
          <h2 id="clear-title" className="text-xl font-extrabold">{t('pages.settings.clearTitle')}</h2>
          <p className="text-sm">{t('pages.settings.clearBody')}</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" autoFocus onClick={() => confirmRef.current?.close()} className="px-4 py-2.5 text-sm font-extrabold jk-tactile-sm rounded-lg cursor-pointer">{t('pages.settings.clearCancel')}</button>
            <button type="button" onClick={handleClear} className="px-4 py-2.5 text-sm font-extrabold rounded-lg cursor-pointer bg-[var(--accent-coral)] text-[var(--on-accent)]">{t('pages.settings.clearConfirm')}</button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
