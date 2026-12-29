import { authStore } from '@/modules/auth/auth.store';
import { getConfig } from '@/modules/config/config.provider';
import { getFileIcon } from '@/modules/files/files.models';
import { useI18n } from '@/modules/i18n/i18n.provider';
import { svgToBase64Png } from '@/modules/shared/files/convert';
import { downloadBase64File, downloadSvgFile } from '@/modules/shared/files/download';
import { isHttpErrorWithCode, isHttpErrorWithStatusCode, isRateLimitError } from '@/modules/shared/http/http-errors';
import { cn } from '@/modules/shared/style/cn';
import { CopyButton, useCopy } from '@/modules/shared/utils/copy';
import { Alert, AlertDescription } from '@/modules/ui/components/alert';
import { Button } from '@/modules/ui/components/button';
import { Card, CardHeader } from '@/modules/ui/components/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/modules/ui/components/dropdown-menu';
import { toast } from '@/modules/ui/components/sonner';
import { SwitchControl, SwitchLabel, SwitchThumb, Switch as SwitchUiComponent } from '@/modules/ui/components/switch';
import { Tabs, TabsIndicator, TabsList, TabsTrigger } from '@/modules/ui/components/tabs';
import { TextArea } from '@/modules/ui/components/textarea';
import { TextField, TextFieldLabel, TextFieldRoot } from '@/modules/ui/components/textfield';
import { formatBytes, safely } from '@corentinth/chisels';
import { useNavigate } from '@solidjs/router';
import { type Component, createSignal, Match, onCleanup, onMount, Show, Switch } from 'solid-js';
import { renderSVG as renderQrCodeSvg } from 'uqr';
import { FileUploaderButton } from '../components/file-uploader';
import { NotePasswordField } from '../components/note-password-field';
import { useNoteContext } from '../notes.context';
import { encryptAndCreateNote } from '../notes.usecases';

const QrCodeCard: Component<{ noteUrl: string }> = (props) => {
  const getNoteUrl = () => props.noteUrl;
  const { t } = useI18n();
  const { copy } = useCopy();

  const downloadSvgQrCode = () => {
    downloadSvgFile({ svg: renderQrCodeSvg(getNoteUrl()), fileName: 'note-qr-code.svg' });
    toast.success(t('create.qr-code.download-success'));
  };

  const downloadPngQrCode = async () => {
    const base64 = await svgToBase64Png({ svg: renderQrCodeSvg(getNoteUrl()), width: 512, height: 512 });
    downloadBase64File({ base64, fileName: 'note-qr-code.png' });
    toast.success(t('create.qr-code.download-success'));
  };

  const copyQrCodeSvg = () => {
    copy({ text: renderQrCodeSvg(getNoteUrl()) });
    toast.success(t('create.qr-code.copy-success'));
  };

  return (
    <Card class="max-w-520px w-full mx-auto mt-6 sealed-surface border-border/80 rounded-xl shadow-sm">
      <CardHeader class="p-5">
        <div class="flex items-center gap-5 flex-col-reverse sm:flex-row sm:items-stretch">
          <div class="w-full max-w-170px p-2 rounded-lg border border-border/70 bg-background/60 flex items-center justify-center flex-shrink-0">
            <div innerHTML={renderQrCodeSvg(getNoteUrl(), { blackColor: 'white', whiteColor: 'transparent' })} class="dark:block light:hidden w-full" />
            <div innerHTML={renderQrCodeSvg(getNoteUrl(), { blackColor: 'black', whiteColor: 'transparent' })} class="light:block dark:hidden w-full" />
          </div>

          <div class="flex flex-col gap-3 justify-between text-center sm:text-left">
            <div>
              <div class="text-sm font-semibold text-foreground">
                {t('create.qr-code.title')}
              </div>

              <div class="text-muted-foreground text-xs sm:text-sm mt-1 leading-relaxed">
                {t('create.qr-code.description')}
              </div>
            </div>

            <div>
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <Button variant="secondary">
                    {t('create.qr-code.export')}
                    <div class="i-tabler-chevron-down ml-2 text-lg"></div>
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent>
                  <DropdownMenuItem
                    onClick={downloadPngQrCode}
                    class="cursor-pointer"
                  >
                    <div class="i-tabler-photo mr-2 text-lg"></div>
                    {t('create.qr-code.download-png')}
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onClick={downloadSvgQrCode}
                    class="cursor-pointer"
                  >
                    <div class="i-tabler-file-type-svg mr-2 text-lg"></div>
                    {t('create.qr-code.download-svg')}
                  </DropdownMenuItem>

                  <DropdownMenuItem onClick={copyQrCodeSvg} class="cursor-pointer">
                    <div class="i-tabler-copy mr-2 text-lg"></div>
                    {t('create.qr-code.copy-svg')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </CardHeader>
    </Card>
  );
};

export const CreateNotePage: Component = () => {
  const config = getConfig();
  const { t } = useI18n();
  const navigate = useNavigate();
  const { onResetNoteForm, removeResetNoteFormHandler } = useNoteContext();

  const [getContent, setContent] = createSignal('');
  const [getPassword, setPassword] = createSignal('');
  const [getNoteUrl, setNoteUrl] = createSignal('');
  const [getError, setError] = createSignal<{ message: string; details?: string } | null>(null);
  const [getIsNoteCreated, setIsNoteCreated] = createSignal(false);
  const [getIsPublic, setIsPublic] = createSignal(true);
  const [getTtlInSeconds, setTtlInSeconds] = createSignal(config.defaultNoteTtlSeconds);
  const [getDeleteAfterReading, setDeleteAfterReading] = createSignal(config.defaultDeleteNoteAfterReading);
  const [getUploadedFiles, setUploadedFiles] = createSignal<File[]>([]);
  const [getIsNoteCreating, setIsNoteCreating] = createSignal(false);
  const [getHasNoExpiration, setHasNoExpiration] = createSignal(config.defaultNoteNoExpiration);

  function resetNoteForm() {
    setContent('');
    setPassword('');
    setNoteUrl('');
    setError(null);
    setIsPublic(true);
    setIsNoteCreated(false);
    setTtlInSeconds(config.defaultNoteTtlSeconds);
    setDeleteAfterReading(config.defaultDeleteNoteAfterReading);
    setUploadedFiles([]);
    setIsNoteCreating(false);
    setHasNoExpiration(config.defaultNoteNoExpiration);
  }

  onMount(() => {
    if (config.isAuthenticationRequired && !authStore.getIsAuthenticated()) {
      navigate('/login');
      return;
    }

    onResetNoteForm(resetNoteForm);
  });

  onCleanup(() => {
    removeResetNoteFormHandler(resetNoteForm);
  });

  const createNote = async () => {
    if (!getContent() && getUploadedFiles().length === 0) {
      setError({ message: t('create.errors.empty-note') });
      return;
    }

    setIsNoteCreating(true);

    const [createdNote, error] = await safely(encryptAndCreateNote({
      content: getContent(),
      password: getPassword(),
      ttlInSeconds: getHasNoExpiration() ? undefined : getTtlInSeconds(),
      deleteAfterReading: getDeleteAfterReading(),
      fileAssets: getUploadedFiles(),
      isPublic: getIsPublic(),
      pathPrefix: config.viewNotePathPrefix,
    }));

    setIsNoteCreating(false);

    if (!error) {
      const { noteUrl } = createdNote;

      setNoteUrl(noteUrl);
      setIsNoteCreated(true);
      return;
    }

    if (isRateLimitError({ error })) {
      setError({ message: t('create.errors.rate-limit') });
      return;
    }

    if (isHttpErrorWithCode({ error, code: 'note.payload_too_large' })) {
      setError({ message: t('create.errors.too-large') });
      return;
    }

    if (isHttpErrorWithCode({ error, code: 'auth.unauthorized' })) {
      setError({ message: t('create.errors.unauthorized') });
      return;
    }

    if (isHttpErrorWithStatusCode({ error, statusCode: 404 })) {
      setError({ message: t('create.errors.api-not-found') });
      return;
    }

    setError({ message: t('create.errors.unknown'), details: error.message });
    console.error(error);
  };

  function updateContent(text: string) {
    setContent(text);
    setError(null);
  }

  function updateUploadedFiles(files: File[]) {
    setUploadedFiles(prevFiles => [...prevFiles, ...files]);
    setError(null);
  }

  const getIsShareApiSupported = () => navigator.share !== undefined;

  const shareNote = async () => {
    if (!getIsShareApiSupported()) {
      return;
    }

    try {
      await navigator.share({
        title: t('create.share.title'),
        text: t('create.share.description'),
        url: getNoteUrl(),
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div class="mx-auto max-w-1200px px-4 sm:px-6 pt-6 sm:pt-8">
      <Switch>
        <Match when={!getIsNoteCreated()}>
          <div class="mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <h1 class="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                Create an encrypted note
              </h1>
              <p class="text-muted-foreground text-xs sm:text-sm mt-1">
                Encrypted in your browser before upload. The decryption key stays in the URL hash fragment.
              </p>
            </div>
            <div class="flex flex-wrap items-center gap-2 text-[11px] font-medium text-muted-foreground">
              <span class="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card/80 px-2.5 py-1">
                <span class="i-tabler-lock text-emerald-600 dark:text-emerald-400"></span>
                AES-256-GCM
              </span>
              <span class="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card/80 px-2.5 py-1">
                <span class="i-tabler-eye-off text-emerald-600 dark:text-emerald-400"></span>
                Zero-knowledge
              </span>
              <span class="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card/80 px-2.5 py-1">
                <span class="i-tabler-clock text-emerald-600 dark:text-emerald-400"></span>
                Auto-expiring
              </span>
            </div>
          </div>

          <div class="flex gap-5 flex-col lg:flex-row items-stretch">
            <Card class="flex-1 sealed-surface border-border/80 rounded-xl shadow-sm flex flex-col overflow-hidden focus-within:border-foreground/30 transition-colors">
              <div class="flex items-center justify-between px-4 py-2.5 border-b border-border/60 bg-muted/30">
                <div class="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <span class="i-tabler-file-text text-sm"></span>
                  <span>Secret note</span>
                </div>
                <span class="text-[11px] font-mono text-muted-foreground/80">
                  {getContent().length}
                  {' '}
                  chars
                </span>
              </div>
              <TextFieldRoot class="w-full flex-1 flex flex-col">
                <TextArea
                  placeholder={t('create.settings.placeholder')}
                  class="flex-1 p-5 min-h-300px sm:min-h-520px border-0 rounded-none bg-transparent shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 resize-y text-sm leading-relaxed font-mono"
                  value={getContent()}
                  onInput={e => updateContent(e.currentTarget.value)}
                  data-test-id="note-content"
                />
              </TextFieldRoot>
            </Card>

            <Card class="w-full lg:w-360px sealed-surface border-border/80 rounded-xl shadow-sm p-5 flex flex-col gap-5 flex-shrink-0 h-fit">
              <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground border-b border-border/60 pb-3">
                <span class="i-tabler-shield-cog text-sm"></span>
                <span>Security options</span>
              </div>

              <TextFieldRoot class="w-full">
                <TextFieldLabel class="text-xs font-medium text-foreground/90 mb-1.5 block">
                  {t('create.settings.password.label')}
                </TextFieldLabel>
                <NotePasswordField getPassword={getPassword} setPassword={setPassword} dataTestId="note-password" />
              </TextFieldRoot>

              <TextFieldRoot class="w-full">
                <TextFieldLabel class="text-xs font-medium text-foreground/90 mb-1.5 block">
                  {t('create.settings.expiration')}
                </TextFieldLabel>

                {config.isSettingNoExpirationAllowed && (
                  <SwitchUiComponent class="flex items-center space-x-2 pb-2" checked={getHasNoExpiration()} onChange={setHasNoExpiration}>
                    <SwitchControl data-test-id="no-expiration">
                      <SwitchThumb />
                    </SwitchControl>
                    <SwitchLabel class="text-xs text-muted-foreground">
                      {t('create.settings.no-expiration')}
                    </SwitchLabel>
                  </SwitchUiComponent>
                )}

                <Tabs
                  value={getTtlInSeconds().toString()}
                  onChange={(value: string) => setTtlInSeconds(Number(value))}
                  disabled={getHasNoExpiration()}
                >
                  <TabsList class="w-full flex">
                    <TabsIndicator />
                    <TabsTrigger value="3600" class="flex-1 whitespace-nowrap px-2 text-xs">{t('create.settings.delays.1h')}</TabsTrigger>
                    <TabsTrigger value="86400" class="flex-1 whitespace-nowrap px-2 text-xs">{t('create.settings.delays.1d')}</TabsTrigger>
                    <TabsTrigger value="604800" class="flex-1 whitespace-nowrap px-2 text-xs">{t('create.settings.delays.1w')}</TabsTrigger>
                    <TabsTrigger value="2592000" class="flex-1 whitespace-nowrap px-2 text-xs">{t('create.settings.delays.1m')}</TabsTrigger>
                  </TabsList>
                </Tabs>
              </TextFieldRoot>

              <div class="rounded-lg border border-border/70 bg-muted/25 p-3">
                <TextFieldRoot class="w-full">
                  <TextFieldLabel class="text-xs font-medium text-foreground/90 mb-1.5 block">
                    {t('create.settings.delete-after-reading.label')}
                  </TextFieldLabel>
                  <SwitchUiComponent class="flex items-center space-x-2.5" checked={getDeleteAfterReading()} onChange={setDeleteAfterReading}>
                    <SwitchControl data-test-id="delete-after-reading">
                      <SwitchThumb />
                    </SwitchControl>
                    <SwitchLabel class="text-xs text-muted-foreground leading-snug">
                      {t('create.settings.delete-after-reading.description')}
                    </SwitchLabel>
                  </SwitchUiComponent>
                </TextFieldRoot>
              </div>

              <div class="flex flex-col gap-2.5 pt-1">
                <FileUploaderButton variant="secondary" class="w-full rounded-lg border border-dashed border-border hover:border-foreground/30 transition-colors" multiple onFilesUpload={({ files }) => updateUploadedFiles(files)}>
                  <div class="i-tabler-paperclip mr-2 text-base"></div>
                  {t('create.settings.attach-files')}
                </FileUploaderButton>

                <Button class="w-full rounded-lg font-medium h-10 shadow-sm" onClick={createNote} disabled={getIsNoteCreating()} data-test-id="create-note">
                  <div class={cn('mr-2 text-base', getIsNoteCreating() ? 'i-tabler-loader-2 animate-spin' : 'i-tabler-lock')}></div>
                  {getIsNoteCreating() ? t('create.settings.creating') : t('create.settings.create')}
                </Button>
              </div>

              <Show when={getUploadedFiles().length > 0}>
                <div class="flex flex-col gap-1.5 pt-1 border-t border-border/60">
                  {getUploadedFiles().map(file => (
                    <div class="flex items-center gap-2 rounded-lg border border-border/70 bg-muted/25 px-2.5 py-1.5">
                      <div class={cn('text-base text-muted-foreground flex-shrink-0', getFileIcon({ file }))} />
                      <div class="min-w-0 flex-1">
                        <div class="truncate text-xs font-medium" title={file.name}>
                          {file.name}
                        </div>
                        <div class="text-[10px] text-muted-foreground">
                          {formatBytes({ bytes: file.size })}
                        </div>
                      </div>

                      <Button class="size-7 p-0 flex-shrink-0" variant="ghost" onClick={() => setUploadedFiles(prevFiles => prevFiles.filter(f => f !== file))}>
                        <div class="i-tabler-x text-sm text-muted-foreground"></div>
                      </Button>
                    </div>
                  ))}
                </div>
              </Show>

              <Show when={getError()}>
                {error => (
                  <Alert variant="destructive" class="rounded-lg">
                    <AlertDescription class="text-xs">
                      {error().message}
                    </AlertDescription>
                  </Alert>
                )}
              </Show>
            </Card>
          </div>

        </Match>

        <Match when={getIsNoteCreated()}>
          <div class="flex flex-col justify-center items-center gap-3 w-full mt-10 sm:mt-14 pt-4 mx-auto max-w-720px">
            <div class="size-14 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-center shadow-sm">
              <div class="i-tabler-shield-check text-emerald-600 dark:text-emerald-400 text-3xl"></div>
            </div>

            <div class="text-xl sm:text-2xl font-semibold tracking-tight text-center">
              {t('create.success.title')}
            </div>

            <div class="text-muted-foreground text-center text-sm max-w-460px leading-relaxed">
              {
                [
                  t('create.success.description'),
                  getDeleteAfterReading() && t('create.success.with-deletion'),
                ].filter(Boolean).join(' ')
              }
            </div>

            <Card class="w-full sealed-surface border-border/80 rounded-xl shadow-sm p-3 mt-3">
              <TextFieldRoot class="w-full">
                <TextField value={getNoteUrl()} readonly class="w-full text-center font-mono text-xs sm:text-sm bg-muted/30 rounded-lg" data-test-id="note-url" />
              </TextFieldRoot>

              <div class="flex items-center gap-2 w-full mx-auto mt-3 justify-center flex-col sm:flex-row">
                <CopyButton
                  variant="default"
                  class="flex-shrink-0 w-full sm:w-auto rounded-lg"
                  autofocus
                  text={getNoteUrl()}
                  label={t('create.success.copy-link')}
                  copiedLabel={t('create.success.copy-success')}
                />

                <Show when={getIsShareApiSupported()}>
                  <Button variant="secondary" class="flex-shrink-0 w-full sm:w-auto rounded-lg" onClick={shareNote}>
                    <div class="i-tabler-share mr-2 text-base"></div>
                    {t('create.share.button')}
                  </Button>
                </Show>
              </div>
            </Card>

            <QrCodeCard noteUrl={getNoteUrl()} />
          </div>
        </Match>
      </Switch>
    </div>
  );
};
