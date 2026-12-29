import { authStore } from '@/modules/auth/auth.store';
import { buildTimeConfig } from '@/modules/config/config.constants';
import { getConfig } from '@/modules/config/config.provider';
import { buildDocUrl } from '@/modules/docs/docs.models';
import { useI18n } from '@/modules/i18n/i18n.provider';
import { useNoteContext } from '@/modules/notes/notes.context';
import { cn } from '@/modules/shared/style/cn';
import { useThemeStore } from '@/modules/theme/theme.store';
import { Button } from '@/modules/ui/components/button';
import { DropdownMenu } from '@kobalte/core/dropdown-menu';

import { A, useNavigate } from '@solidjs/router';
import { type Component, type ParentComponent, Show } from 'solid-js';
import { DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from '../components/dropdown-menu';

const ThemeSwitcher: Component = () => {
  const themeStore = useThemeStore();
  const { t } = useI18n();

  return (
    <>
      <DropdownMenuItem onClick={() => themeStore.setColorMode({ mode: 'light' })} class="flex items-center gap-2 cursor-pointer">
        <div class="i-tabler-sun text-lg"></div>
        {t('navbar.theme.light-mode')}
      </DropdownMenuItem>
      <DropdownMenuItem onClick={() => themeStore.setColorMode({ mode: 'dark' })} class="flex items-center gap-2 cursor-pointer">
        <div class="i-tabler-moon text-lg"></div>
        {t('navbar.theme.dark-mode')}
      </DropdownMenuItem>
      <DropdownMenuItem onClick={() => themeStore.setColorMode({ mode: 'system' })} class="flex items-center gap-2 cursor-pointer">
        <div class="i-tabler-device-laptop text-lg"></div>
        {t('navbar.theme.system-mode')}
      </DropdownMenuItem>
    </>
  );
};

const LanguageSwitcher: Component = () => {
  const { t, getLocale, setLocale, locales } = useI18n();
  const languageName = new Intl.DisplayNames(getLocale(), {
    type: 'language',
    languageDisplay: 'standard',
  });

  return (
    <>
      {locales.map(locale => (
        <DropdownMenuItem onClick={() => setLocale(locale.key)} class={cn('cursor-pointer', { 'font-bold': getLocale() === locale.key })}>
          <span translate="no" lang={getLocale() === locale.key ? undefined : locale.key}>
            {locale.name}
          </span>
          <Show when={getLocale() !== locale.key}>
            <span class="text-muted-foreground pl-1">
              (
              {languageName.of(locale.key)}
              )
            </span>
          </Show>
        </DropdownMenuItem>
      ))}

      <DropdownMenuSeparator />

      <DropdownMenuItem as="a" class="flex items-center gap-2 cursor-pointer" target="_blank" rel="noopener noreferrer" href="https://github.com/Shouvikdasprojects/sealednotes/tree/main/packages/app-client/src/locales">
        {t('navbar.settings.contribute-to-i18n')}
        <div class="i-tabler-external-link text-lg text-muted-foreground"></div>
      </DropdownMenuItem>
    </>
  );
};

export const SealednotesLogo: Component<{ class?: string }> = props => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    fill="none"
    class={cn('size-6 flex-shrink-0', props.class)}
    aria-hidden="true"
  >
    <rect x="6" y="14" width="52" height="36" rx="8" stroke="currentColor" stroke-width="4.5" />
    <path d="M9 19L32 34L55 19" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
    <circle cx="32" cy="34" r="7" fill="currentColor" />
    <rect x="30.25" y="31.5" width="3.5" height="5" rx="1.2" fill="hsl(var(--background))" />
  </svg>
);

export const Navbar: Component = () => {
  const themeStore = useThemeStore();
  const { triggerResetNoteForm } = useNoteContext();
  const navigate = useNavigate();
  const { t } = useI18n();

  const config = getConfig();

  const newNoteClicked = () => {
    triggerResetNoteForm();
    navigate('/');
  };

  // Only show the "New Note" button if the user is authenticated or if authentication is not required
  const getShouldShowNewNoteButton = () => config.isAuthenticationRequired ? authStore.getIsAuthenticated() : true;

  return (
    <header class="sticky top-0 z-40 border-b border-border/80 bg-background/80 backdrop-blur-md">
      <div class="flex items-center justify-between px-4 sm:px-6 py-3 mx-auto max-w-1200px">
        <div class="flex items-center gap-3">
          <button
            type="button"
            class="flex items-center gap-2.5 text-foreground hover:opacity-85 transition cursor-pointer bg-transparent border-0 p-0"
            onClick={newNoteClicked}
          >
            <SealednotesLogo class="size-6" />
            <span class="text-base sm:text-lg font-semibold tracking-tight">
              {t('app.title')}
            </span>
          </button>

          <span class="hidden sm:inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
            <span class="i-tabler-shield-lock text-xs"></span>
            E2EE
          </span>

          <span class="text-muted-foreground text-sm hidden md:block border-l border-border pl-3">
            {t('app.description')}
          </span>
        </div>

        <div class="flex gap-1.5 sm:gap-2 items-center">

          {getShouldShowNewNoteButton() && (
            <Button variant="secondary" class="rounded-lg font-medium" onClick={newNoteClicked}>
              <div class="i-tabler-plus mr-1 text-base"></div>
              {t('navbar.new-note')}
            </Button>
          )}

          <Button variant="ghost" class="text-lg px-0 size-9 hidden md:inline-flex" as={A} href="https://github.com/Shouvikdasprojects/sealednotes" target="_blank" rel="noopener noreferrer" aria-label={t('navbar.github-repository')}>
            <div class="i-tabler-brand-github"></div>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger as={Button} class="text-lg px-0 size-9 hidden md:inline-flex" variant="ghost" aria-label={t('navbar.change-theme')}>
              <div classList={{ 'i-tabler-moon': themeStore.getColorMode() === 'dark', 'i-tabler-sun': themeStore.getColorMode() === 'light' }}></div>
            </DropdownMenuTrigger>
            <DropdownMenuContent class="w-42">
              <ThemeSwitcher />
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger as={Button} class="text-lg px-0 size-9 hidden md:inline-flex" variant="ghost" aria-label={t('navbar.language')}>
              <div class="i-custom-language size-4"></div>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <LanguageSwitcher />
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>

            <DropdownMenuTrigger as={Button} class="text-lg px-0 size-9" variant="ghost" aria-label={t('navbar.menu-icon')}>
              <div class="i-tabler-dots-vertical hidden md:block"></div>
              <div class="i-tabler-menu-2 block md:hidden"></div>
            </DropdownMenuTrigger>

            <DropdownMenuContent class="w-46">

              {/* Mobile only items */}
              <DropdownMenuItem as="a" class="flex items-center gap-2 cursor-pointer md:hidden" target="_blank" href="https://github.com/Shouvikdasprojects/sealednotes" rel="noopener noreferrer">
                <div class="i-tabler-brand-github text-lg"></div>
                {t('navbar.github')}
              </DropdownMenuItem>

              <DropdownMenuSub>
                <DropdownMenuSubTrigger as="a" class="flex items-center gap-2 md:hidden" aria-label={t('navbar.change-theme')}>
                  <div class="text-lg" classList={{ 'i-tabler-moon': themeStore.getColorMode() === 'dark', 'i-tabler-sun': themeStore.getColorMode() === 'light' }}></div>
                  {t('navbar.theme.theme')}
                </DropdownMenuSubTrigger>

                <DropdownMenuSubContent>
                  <ThemeSwitcher />
                </DropdownMenuSubContent>

              </DropdownMenuSub>

              <DropdownMenuSub>
                <DropdownMenuSubTrigger as="a" class="flex items-center text-medium gap-2 md:hidden" aria-label={t('navbar.change-language')}>
                  <div class="i-custom-language size-4"></div>
                  {t('navbar.language')}
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <LanguageSwitcher />
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              {/* Default items */}
              <DropdownMenuItem as="a" class="flex items-center gap-2 cursor-pointer" target="_blank" href={buildDocUrl({ path: '/' })}>
                <div class="i-tabler-file-text text-lg"></div>
                {t('navbar.settings.documentation')}
              </DropdownMenuItem>

              <DropdownMenuItem as="a" class="flex items-center gap-2 cursor-pointer" target="_blank" href={buildDocUrl({ path: '/integrations/cli' })}>
                <div class="i-tabler-terminal text-lg"></div>
                {t('navbar.settings.cli')}
              </DropdownMenuItem>

              <DropdownMenuItem as="a" class="flex items-center gap-2 cursor-pointer" href="mailto:sealednotesfunction@gmail.com?subject=Sealednotes%20Bug%20Report">
                <div class="i-tabler-bug text-lg"></div>
                {t('navbar.settings.report-bug')}
              </DropdownMenuItem>

              {config.isAuthenticationRequired && authStore.getIsAuthenticated() && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem class="flex items-center gap-2 cursor-pointer" onClick={() => authStore.logout()}>
                    <div class="i-tabler-logout text-lg"></div>
                    {t('navbar.settings.logout')}
                  </DropdownMenuItem>
                </>
              )}

            </DropdownMenuContent>

          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export const Footer: Component = () => {
  const { t } = useI18n();

  return (
    <footer class="border-t border-border/80 bg-background/80 backdrop-blur-sm py-5 px-6 text-center text-xs sm:text-sm text-muted-foreground">
      <div class="mx-auto max-w-1200px flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2.5">
        <div class="flex items-center gap-1">
          <span>{t('footer.crafted-by')}</span>
          <Button variant="link" as="a" href="https://shouvikdasportfolio.vercel.app/" target="_blank" rel="noopener noreferrer" class="p-0 text-foreground/85 hover:text-foreground underline decoration-border hover:decoration-foreground transition font-medium h-auto text-xs sm:text-sm">Shouvik Das</Button>
        </div>

        <span class="hidden sm:inline text-border">•</span>

        <div class="flex items-center gap-1">
          <span>{t('footer.source-code')}</span>
          <Button variant="link" as="a" href="https://github.com/Shouvikdasprojects/sealednotes" target="_blank" rel="noopener noreferrer" class="p-0 text-foreground/85 hover:text-foreground underline decoration-border hover:decoration-foreground transition font-medium h-auto text-xs sm:text-sm">{t('footer.github')}</Button>
        </div>

        <span class="hidden sm:inline text-border">•</span>

        <div class="flex items-center gap-1">
          <span>{t('footer.version')}</span>
          <Button variant="link" as="a" href={`https://github.com/Shouvikdasprojects/sealednotes/tree/v${buildTimeConfig.sealednotesVersion}`} target="_blank" rel="noopener noreferrer" class="p-0 text-foreground/85 hover:text-foreground underline decoration-border hover:decoration-foreground transition font-mono font-medium h-auto text-xs">
            v
            {buildTimeConfig.sealednotesVersion}
          </Button>
        </div>
      </div>
    </footer>
  );
};

export const AppLayout: ParentComponent = (props) => {
  const getIsSecureContext = () => {
    return window.isSecureContext ?? window.location.protocol === 'https:';
  };

  const { t } = useI18n();

  return (
    <div class="flex flex-col min-h-screen sealed-grid-bg">
      <Show when={!getIsSecureContext()}>
        <div class="bg-warning px-6 py-2 text-center gap-2 justify-center bg-op-20 text-warning text-pretty">
          <div class="i-tabler-alert-triangle text-base hidden lg:inline-block vertical-mid mr-2"></div>
          {t('insecureContextWarning.description')}
          {' '}
          <a href={buildDocUrl({ path: '/self-hosting/troubleshooting#why-do-i-see-a-warning-about-insecure-connexion' })} target="_blank" rel="noopener noreferrer" class="underline hover:text-primary transition">
            {t('insecureContextWarning.learn-more')}
          </a>
        </div>
      </Show>

      <Navbar />

      <main class="flex-1 pb-16">{props.children}</main>

      <Footer />

    </div>
  );
};
