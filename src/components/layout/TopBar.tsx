import type { ReactNode } from 'react';
import { ClipboardPaste, Menu, Moon, Search, Settings, Sun, Upload } from 'lucide-react';
import type { ParsedRoute } from '../../types/tool';
import { useT } from '../../i18n';
import { toggleLightDarkTheme, usePreferences } from '../../state/preferences';

const modKey = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl';

export interface TopBarProps {
  route: ParsedRoute;
  viewLabel: string;
  toolHeaderSlot?: ReactNode;
  toolActionsSlot?: ReactNode;
  onNavigate: (canonicalPath: string) => void;
  onOpenCommandPalette: () => void;
  onOpenFilePicker: () => void;
  onTriggerPaste: () => void;
  onOpenMobileMenu: () => void;
}

export function TopBar({
  route,
  viewLabel,
  toolHeaderSlot,
  toolActionsSlot,
  onNavigate,
  onOpenCommandPalette,
  onOpenFilePicker,
  onTriggerPaste,
  onOpenMobileMenu
}: TopBarProps) {
  const { t } = useT();
  const { resolvedTheme } = usePreferences();
  const isToolRoute = route.kind === 'tool' && Boolean(toolHeaderSlot);

  return (
    <header className="jk-topbar">
      <div className="flex items-center gap-2.5 min-w-0 flex-1">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label={t('topBar.openMenu')}
          className="lg:hidden p-1.5 jk-tactile-sm bg-[var(--surface)] cursor-pointer shrink-0"
          style={{ borderRadius: 'var(--radius-sm)' }}
        >
          <Menu className="w-4 h-4" aria-hidden="true" />
        </button>

        {isToolRoute ? (
          <div className="min-w-0 flex-1">{toolHeaderSlot}</div>
        ) : (
          <div className="flex items-center gap-3 min-w-0 flex-wrap">
            <span className="font-mono-jk text-xs font-extrabold tracking-wider uppercase">
              {viewLabel}
            </span>
            <span
              className="hidden sm:inline-block h-4 w-[2px] bg-[var(--ink-muted)] opacity-35"
              aria-hidden="true"
            />
            <div className="hidden md:flex items-center gap-2">
              {[
                { Icon: Search, label: t('topBar.searchHint'), key: 'K', onClick: onOpenCommandPalette },
                { Icon: Upload, label: t('topBar.openFileHint'), key: 'O', onClick: onOpenFilePicker },
                { Icon: ClipboardPaste, label: t('topBar.pasteHint'), key: 'V', onClick: onTriggerPaste }
              ].map(({ Icon, label, key, onClick }) => (
                <button
                  key={key}
                  type="button"
                  onClick={onClick}
                  aria-label={label}
                  title={`${label} (${modKey}+${key})`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-[var(--surface)] text-[var(--ink)] jk-tactile-sm cursor-pointer whitespace-nowrap"
                  style={{ borderRadius: '999px' }}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden xl:inline">{label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {toolActionsSlot}

        <span className="jk-pill jk-pill-mint" title="Exécution 100 % locale">
          <span
            className="w-2 h-2 rounded-full bg-[var(--primary)] inline-block"
            aria-hidden="true"
          />
          <span>{t('topBar.localPill')}</span>
        </span>

        <button
          type="button"
          onClick={() => toggleLightDarkTheme()}
          aria-label={t('topBar.toggleTheme')}
          title={t('topBar.toggleTheme')}
          data-testid="theme-toggle"
          className="p-1.5 bg-[var(--surface)] jk-tactile-sm cursor-pointer"
          style={{ borderRadius: 'var(--radius-sm)' }}
        >
          {resolvedTheme === 'dark' ? (
            <Sun className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Moon className="w-4 h-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={() => onNavigate('/settings/')}
          aria-label={t('topBar.settingsLabel')}
          title={t('topBar.settingsLabel')}
          className="p-1.5 bg-[var(--surface)] jk-tactile-sm cursor-pointer"
          style={{ borderRadius: 'var(--radius-sm)' }}
        >
          <Settings className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
