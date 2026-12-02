import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type DragEvent,
  type FormEvent,
  type ReactNode,
} from 'react';
import {
  Activity,
  AlertCircle,
  Aperture,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bell,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleX,
  Clock3,
  CloudUpload,
  Copy,
  Download,
  Eye,
  FileCheck2,
  FileText,
  Filter,
  Fingerprint,
  FolderOpen,
  Globe2,
  Grid2X2,
  HardDrive,
  History,
  Image,
  Images,
  LayoutDashboard,
  List,
  Menu,
  MessageSquare,
  Palette,
  Play,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Type,
  Video,
  X,
} from 'lucide-react';
import { brandColors, initialActivities, initialApprovals, initialAssets, initialContent } from './data';
import { translations, type Translation } from './i18n';
import type {
  ActivityAction,
  ActivityItem,
  Approval,
  ApprovalStatus,
  Asset,
  AssetAccent,
  AssetStatus,
  AssetType,
  ContentItem,
  ContentStatus,
  Language,
  Page,
  ToastState,
} from './types';

function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored ? (JSON.parse(stored) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // The app remains usable when storage is unavailable.
    }
  }, [key, value]);

  return [value, setValue] as const;
}

function formatDate(date: string, language: Language) {
  return new Intl.DateTimeFormat(language === 'vi' ? 'vi-VN' : 'en-US', {
    month: 'short',
    day: 'numeric',
  }).format(new Date(`${date}T00:00:00`));
}

function formatActivityTime(minutes: number, t: Translation) {
  if (minutes < 60) return `${minutes} ${t.activity.minutesAgo}`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)} ${t.activity.hoursAgo}`;
  return `${Math.floor(minutes / 1440)} ${t.activity.daysAgo}`;
}

function downloadTextFile(filename: string, content: string, type = 'text/plain;charset=utf-8') {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadPublicFile(path: string, filename: string) {
  const anchor = document.createElement('a');
  anchor.href = path;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function BrandSymbol({ className = '' }: { className?: string }) {
  return (
    <span className={`brand-symbol ${className}`} aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <path d="M11 27.5 18.2 11h3.7l7.1 16.5h-4.4l-1.3-3.2h-7.1l-1.3 3.2H11Zm8.1-6.4h4.7l-2.3-5.8-2.4 5.8Z" fill="currentColor" />
        <path d="M28.8 11h3.8v16.5h-3.8z" fill="currentColor" opacity=".72" />
      </svg>
    </span>
  );
}

function LogoLockup({ variant = 'light' }: { variant?: 'light' | 'dark' | 'orange' | 'mono' }) {
  return (
    <div className={`logo-lockup logo-${variant}`}>
      <BrandSymbol />
      <span className="logo-word">brandly</span>
      <span className="logo-caption">BRAND GOVERNANCE</span>
    </div>
  );
}

function PageHeader({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-header">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {children && <div className="page-header-actions">{children}</div>}
    </div>
  );
}

function StatusBadge({ status, t }: { status: AssetStatus | ContentStatus | ApprovalStatus; t: Translation }) {
  const labels: Record<string, string> = {
    approved: t.status.approved,
    pending: t.status.pending,
    draft: t.status.draft,
    review: t.content.inReview,
    changes: t.content.needsChanges,
    scheduled: t.content.scheduled,
  };
  return (
    <span className={`status-badge status-${status}`}>
      <span className="status-dot" />
      {labels[status]}
    </span>
  );
}

function AssetArtwork({ asset, compact = false }: { asset: Asset; compact?: boolean }) {
  return (
    <div className={`asset-art accent-${asset.accent} ${compact ? 'compact' : ''} ${asset.image ? 'has-photo' : ''}`}>
      {asset.image ? (
        <>
          <img className="asset-photo" src={asset.image} alt="" loading="lazy" />
          <span className="asset-photo-tint" />
        </>
      ) : (
        <>
          <span className="art-grid" />
          <span className="art-orb art-orb-one" />
          <span className="art-orb art-orb-two" />
          <span className="art-monogram">b.</span>
        </>
      )}
      {asset.type === 'video' && (
        <span className="art-play">
          <Play size={compact ? 15 : 20} fill="currentColor" />
        </span>
      )}
      {asset.type === 'document' && !compact && !asset.image && <FileText className="art-document" size={34} />}
      <span className="art-format">{asset.format}</span>
    </div>
  );
}

function Modal({
  title,
  subtitle,
  onClose,
  children,
  wide = false,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="modal-overlay" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className={`modal ${wide ? 'modal-wide' : ''}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-header">
          <div>
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close">
            <X size={19} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  note,
  tone = 'orange',
}: {
  icon: ReactNode;
  label: string;
  value: string;
  note: string;
  tone?: 'orange' | 'green' | 'violet' | 'blue';
}) {
  return (
    <article className="stat-card">
      <div className={`stat-icon tone-${tone}`}>{icon}</div>
      <div className="stat-content">
        <p>{label}</p>
        <strong>{value}</strong>
        <span>{note}</span>
      </div>
      <ArrowUpRight className="stat-arrow" size={17} />
    </article>
  );
}

interface UploadInput {
  name: string;
  type: AssetType;
  collection: string;
  size: string;
  format: string;
}

function UploadAssetModal({
  t,
  onClose,
  onSubmit,
}: {
  t: Translation;
  onClose: () => void;
  onSubmit: (input: UploadInput) => void;
}) {
  const [name, setName] = useState('');
  const [type, setType] = useState<AssetType>('image');
  const [collection, setCollection] = useState('Campaigns');
  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = useState('PNG');

  const selectFile = (selected?: File) => {
    if (!selected) return;
    setFile(selected);
    if (!name) setName(selected.name.replace(/\.[^.]+$/, ''));
    const extension = selected.name.split('.').pop()?.toUpperCase() || 'FILE';
    setFormat(extension);
    if (selected.type.startsWith('image/')) setType('image');
    else if (selected.type.startsWith('video/')) setType('video');
    else setType('document');
  };

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    selectFile(event.dataTransfer.files[0]);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;
    const size = file ? `${(file.size / 1024 / 1024).toFixed(1)} MB` : '—';
    onSubmit({ name: name.trim(), type, collection, size, format });
  };

  return (
    <Modal title={t.common.upload} subtitle={t.library.assetUploaded} onClose={onClose}>
      <form onSubmit={submit} className="modal-form">
        <label
          className={`upload-dropzone ${file ? 'has-file' : ''}`}
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
        >
          <input
            type="file"
            onChange={(event) => selectFile(event.target.files?.[0])}
            accept="image/*,video/*,.pdf,.zip,.fig"
          />
          <span className="upload-icon">
            {file ? <Check size={24} /> : <CloudUpload size={25} />}
          </span>
          <strong>{file ? file.name : t.library.chooseFile}</strong>
          <span>{file ? t.library.fileSelected : t.library.fileHint}</span>
        </label>
        <div className="form-grid">
          <label className="form-field form-field-full">
            <span>{t.library.assetName}</span>
            <input value={name} onChange={(event) => setName(event.target.value)} required autoFocus />
          </label>
          <label className="form-field">
            <span>{t.library.assetType}</span>
            <select value={type} onChange={(event) => setType(event.target.value as AssetType)}>
              <option value="image">{t.library.images}</option>
              <option value="video">{t.library.videos}</option>
              <option value="document">{t.library.documents}</option>
            </select>
          </label>
          <label className="form-field">
            <span>{t.library.collection}</span>
            <input value={collection} onChange={(event) => setCollection(event.target.value)} required />
          </label>
        </div>
        <div className="modal-actions">
          <button type="button" className="button button-secondary" onClick={onClose}>
            {t.common.cancel}
          </button>
          <button type="submit" className="button button-primary" disabled={!name.trim()}>
            <CloudUpload size={17} />
            {t.common.upload}
          </button>
        </div>
      </form>
    </Modal>
  );
}

function SubmitDesignModal({
  t,
  onClose,
  onSubmit,
}: {
  t: Translation;
  onClose: () => void;
  onSubmit: (input: { title: string; project: string; priority: Approval['priority']; note: string }) => void;
}) {
  const [title, setTitle] = useState('');
  const [project, setProject] = useState('');
  const [priority, setPriority] = useState<Approval['priority']>('medium');
  const [note, setNote] = useState('');

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !project.trim()) return;
    onSubmit({ title: title.trim(), project: project.trim(), priority, note: note.trim() });
  };

  return (
    <Modal title={t.common.submitDesign} subtitle={t.approvals.submittedSuccess} onClose={onClose}>
      <form onSubmit={submit} className="modal-form">
        <div className="form-grid">
          <label className="form-field form-field-full">
            <span>{t.approvals.designName}</span>
            <input value={title} onChange={(event) => setTitle(event.target.value)} required autoFocus />
          </label>
          <label className="form-field">
            <span>{t.approvals.project}</span>
            <input value={project} onChange={(event) => setProject(event.target.value)} required />
          </label>
          <label className="form-field">
            <span>{t.approvals.priority}</span>
            <select value={priority} onChange={(event) => setPriority(event.target.value as Approval['priority'])}>
              <option value="high">{t.approvals.highPriority}</option>
              <option value="medium">{t.approvals.mediumPriority}</option>
              <option value="low">{t.approvals.lowPriority}</option>
            </select>
          </label>
          <label className="form-field form-field-full">
            <span>{t.approvals.approvalNote}</span>
            <textarea value={note} onChange={(event) => setNote(event.target.value)} rows={4} />
          </label>
        </div>
        <div className="modal-actions">
          <button type="button" className="button button-secondary" onClick={onClose}>
            {t.common.cancel}
          </button>
          <button type="submit" className="button button-primary">
            <Send size={16} />
            {t.common.submitDesign}
          </button>
        </div>
      </form>
    </Modal>
  );
}

function SubmitContentModal({
  t,
  onClose,
  onSubmit,
}: {
  t: Translation;
  onClose: () => void;
  onSubmit: (input: { title: string; channel: string; excerpt: string }) => void;
}) {
  const [title, setTitle] = useState('');
  const [channel, setChannel] = useState('Social media');
  const [excerpt, setExcerpt] = useState('');

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim()) return;
    onSubmit({ title: title.trim(), channel, excerpt: excerpt.trim() });
  };

  return (
    <Modal title={t.content.submitContent} subtitle={t.content.contentSubmitted} onClose={onClose}>
      <form onSubmit={submit} className="modal-form">
        <div className="form-grid">
          <label className="form-field form-field-full">
            <span>{t.content.contentTitle}</span>
            <input value={title} onChange={(event) => setTitle(event.target.value)} required autoFocus />
          </label>
          <label className="form-field form-field-full">
            <span>{t.content.channel}</span>
            <select value={channel} onChange={(event) => setChannel(event.target.value)}>
              <option>Social media</option>
              <option>Press release</option>
              <option>Blog article</option>
              <option>Landing page</option>
              <option>Email campaign</option>
            </select>
          </label>
          <label className="form-field form-field-full">
            <span>{t.content.excerpt}</span>
            <textarea value={excerpt} onChange={(event) => setExcerpt(event.target.value)} rows={4} required />
          </label>
        </div>
        <div className="modal-actions">
          <button type="button" className="button button-secondary" onClick={onClose}>
            {t.common.cancel}
          </button>
          <button type="submit" className="button button-primary">
            <Send size={16} />
            {t.content.submitContent}
          </button>
        </div>
      </form>
    </Modal>
  );
}

function LogoCard({
  title,
  variant,
  onDownload,
}: {
  title: string;
  variant: 'light' | 'dark' | 'orange' | 'mono';
  onDownload: () => void;
}) {
  return (
    <article className="logo-card">
      <div className={`logo-preview logo-preview-${variant}`}>
        <LogoLockup variant={variant} />
      </div>
      <div className="logo-card-footer">
        <span>{title}</span>
        <button className="icon-button subtle" onClick={onDownload} aria-label={`${title} download`}>
          <Download size={16} />
        </button>
      </div>
    </article>
  );
}

export default function App() {
  const [language, setLanguage] = useLocalStorage<Language>('bgs-language', 'en');
  const t = translations[language];
  const [page, setPage] = useState<Page>('overview');
  const [assets, setAssets] = useLocalStorage<Asset[]>('bgs-assets-v2', initialAssets);
  const [approvals, setApprovals] = useLocalStorage<Approval[]>('bgs-approvals-v2', initialApprovals);
  const [contentItems, setContentItems] = useLocalStorage<ContentItem[]>('bgs-content-v1', initialContent);
  const [activities, setActivities] = useLocalStorage<ActivityItem[]>('bgs-activities-v1', initialActivities);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notificationsRead, setNotificationsRead] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [submitDesignOpen, setSubmitDesignOpen] = useState(false);
  const [submitContentOpen, setSubmitContentOpen] = useState(false);
  const [reviewApproval, setReviewApproval] = useState<Approval | null>(null);
  const [previewAsset, setPreviewAsset] = useState<Asset | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  const [assetFilter, setAssetFilter] = useState<'all' | AssetType>('all');
  const [assetQuery, setAssetQuery] = useState('');
  const [libraryView, setLibraryView] = useState<'grid' | 'list'>('grid');
  const [selectedContentId, setSelectedContentId] = useState(initialContent[0].id);
  const [reviewerNote, setReviewerNote] = useState('');
  const [approvalFilter, setApprovalFilter] = useState<'all' | ApprovalStatus>('all');
  const [activityFilter, setActivityFilter] = useState<'all' | ActivityAction>('all');

  const notify = (message: string, tone: ToastState['tone'] = 'success') => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast({ message, tone });
    toastTimer.current = window.setTimeout(() => setToast(null), 3600);
  };

  useEffect(() => () => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
  }, []);

  const navigate = (nextPage: Page) => {
    setPage(nextPage);
    setSidebarOpen(false);
    setNotificationsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addActivity = (action: ActivityAction, target: string) => {
    const item: ActivityItem = {
      id: `ACT-${Date.now()}`,
      action,
      target,
      user: 'Linh Tran',
      minutesAgo: 0,
    };
    setActivities((current) => [item, ...current].slice(0, 60));
  };

  const handleAssetUpload = (input: UploadInput) => {
    const accents: Record<AssetType, AssetAccent> = {
      image: 'sunset',
      video: 'violet',
      document: 'sand',
    };
    const newAsset: Asset = {
      id: `AST-${Date.now().toString().slice(-6)}`,
      name: input.name,
      type: input.type,
      collection: input.collection,
      size: input.size,
      owner: 'Linh Tran',
      updatedAt: new Date().toISOString().slice(0, 10),
      status: 'pending',
      accent: accents[input.type],
      format: input.format,
    };
    setAssets((current) => [newAsset, ...current]);
    addActivity('uploaded', newAsset.name);
    setUploadOpen(false);
    navigate('library');
    notify(`${newAsset.name} ${t.library.uploadSuccess}`);
  };

  const handleAssetDownload = (asset: Asset) => {
    addActivity('downloaded', asset.name);
    notify(`${asset.name} · ${t.common.download}`);
  };

  const handleDesignSubmit = (input: { title: string; project: string; priority: Approval['priority']; note: string }) => {
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 7);
    const approval: Approval = {
      id: `APR-${Date.now().toString().slice(-5)}`,
      title: input.title,
      project: input.project,
      requester: 'Linh Tran',
      dueDate: dueDate.toISOString().slice(0, 10),
      status: 'pending',
      priority: input.priority,
      version: 'v1.0',
      accent: 'sunset',
      note: input.note || t.approvals.approvalNote,
    };
    setApprovals((current) => [approval, ...current]);
    addActivity('submitted', approval.title);
    setSubmitDesignOpen(false);
    navigate('approvals');
    notify(t.approvals.submittedSuccess);
  };

  const handleContentSubmit = (input: { title: string; channel: string; excerpt: string }) => {
    const item: ContentItem = {
      id: `CNT-${Date.now().toString().slice(-5)}`,
      title: input.title,
      channel: input.channel,
      owner: 'Linh Tran',
      updatedAt: new Date().toISOString().slice(0, 10),
      status: 'review',
      score: 88,
      excerpt: input.excerpt,
    };
    setContentItems((current) => [item, ...current]);
    setSelectedContentId(item.id);
    addActivity('submitted', item.title);
    setSubmitContentOpen(false);
    navigate('content');
    notify(t.content.contentSubmitted);
  };

  const handleApprovalDecision = (id: string, status: ApprovalStatus) => {
    const approval = approvals.find((item) => item.id === id);
    if (!approval) return;
    setApprovals((current) => current.map((item) => (item.id === id ? { ...item, status } : item)));
    addActivity(status === 'approved' ? 'approved' : 'requested', approval.title);
    setReviewApproval(null);
    notify(status === 'approved' ? t.approvals.designApproved : t.approvals.designChanges, status === 'approved' ? 'success' : 'info');
  };

  const handleContentDecision = (status: ContentStatus) => {
    const item = contentItems.find((content) => content.id === selectedContentId);
    if (!item) return;
    setContentItems((current) => current.map((content) => (
      content.id === selectedContentId ? { ...content, status } : content
    )));
    addActivity(status === 'approved' ? 'approved' : 'requested', item.title);
    setReviewerNote('');
    notify(status === 'approved' ? t.content.contentApproved : t.content.changesRequested, status === 'approved' ? 'success' : 'info');
  };

  const copyColor = async (hex: string, name: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      const input = document.createElement('textarea');
      input.value = hex;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      input.remove();
    }
    notify(`${name} · ${hex} ${t.identity.copied}`, 'info');
  };

  const searchResults = useMemo(() => {
    const query = globalQuery.trim().toLowerCase();
    if (!query) return [];
    const matches = [
      ...assets
        .filter((asset) => `${asset.name} ${asset.collection}`.toLowerCase().includes(query))
        .map((asset) => ({ id: asset.id, title: asset.name, subtitle: asset.collection, page: 'library' as Page })),
      ...contentItems
        .filter((item) => `${item.title} ${item.channel}`.toLowerCase().includes(query))
        .map((item) => ({ id: item.id, title: item.title, subtitle: item.channel, page: 'content' as Page })),
      ...approvals
        .filter((item) => `${item.title} ${item.project}`.toLowerCase().includes(query))
        .map((item) => ({ id: item.id, title: item.title, subtitle: item.project, page: 'approvals' as Page })),
    ];
    return matches.slice(0, 7);
  }, [globalQuery, assets, contentItems, approvals]);

  const openSearchResult = (result: (typeof searchResults)[number]) => {
    if (result.page === 'content') setSelectedContentId(result.id);
    if (result.page === 'approvals') {
      setApprovalFilter('all');
      const match = approvals.find((item) => item.id === result.id);
      if (match) setReviewApproval(match);
    }
    if (result.page === 'library') {
      setAssetFilter('all');
      setAssetQuery(result.title);
    }
    setGlobalQuery('');
    setSearchFocused(false);
    navigate(result.page);
  };

  const navItems: { id: Page; label: string; icon: ReactNode; badge?: number }[] = [
    { id: 'overview', label: t.nav.overview, icon: <LayoutDashboard size={19} /> },
    { id: 'identity', label: t.nav.identity, icon: <Fingerprint size={19} /> },
    { id: 'library', label: t.nav.library, icon: <Images size={19} /> },
    { id: 'content', label: t.nav.content, icon: <ShieldCheck size={19} /> },
    {
      id: 'approvals',
      label: t.nav.approvals,
      icon: <FileCheck2 size={19} />,
      badge: approvals.filter((item) => item.status === 'pending').length,
    },
    { id: 'activity', label: t.nav.activity, icon: <History size={19} /> },
  ];

  const pendingApprovals = approvals.filter((item) => item.status === 'pending');
  const selectedContent = contentItems.find((item) => item.id === selectedContentId) || contentItems[0];
  const chartDays = language === 'vi'
    ? ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']
    : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const renderOverview = () => (
    <>
      <PageHeader title={t.pages.overviewTitle} subtitle={t.pages.overviewSubtitle}>
        <button className="button button-secondary" onClick={() => setUploadOpen(true)}>
          <CloudUpload size={17} />
          {t.common.upload}
        </button>
        <button className="button button-primary" onClick={() => setSubmitDesignOpen(true)}>
          <Send size={16} />
          {t.common.submitDesign}
        </button>
      </PageHeader>

      <section className="welcome-banner">
        <div className="welcome-copy">
          <span className="welcome-eyebrow"><Sparkles size={13} />{t.overview.heroEyebrow}</span>
          <h2>{t.overview.heroTitle}</h2>
          <p>{t.overview.heroText}</p>
          <button className="button button-primary" onClick={() => navigate('identity')}>
            {t.overview.heroAction}
            <ArrowRight size={16} />
          </button>
        </div>
        <div className="welcome-visual">
          <img src="/images/hero-brand-governance.jpg" alt="" />
          <span className="welcome-score"><BadgeCheck size={17} /><span><strong>94%</strong><small>{t.overview.compliance}</small></span></span>
        </div>
      </section>

      <div className="stats-grid">
        <StatCard
          icon={<FolderOpen size={21} />}
          label={t.overview.totalAssets}
          value={(1248 + Math.max(0, assets.length - initialAssets.length)).toLocaleString()}
          note={`+8.2% ${t.overview.vsLastMonth}`}
        />
        <StatCard
          icon={<Clock3 size={21} />}
          label={t.overview.pendingApprovals}
          value={String(pendingApprovals.length)}
          note={t.overview.thisWeekDelta}
          tone="violet"
        />
        <StatCard
          icon={<ShieldCheck size={21} />}
          label={t.overview.compliance}
          value="94%"
          note={t.overview.complianceDelta}
          tone="green"
        />
        <StatCard
          icon={<Sparkles size={21} />}
          label={t.overview.activeCampaigns}
          value="8"
          note={t.overview.campaignsDelta}
          tone="blue"
        />
      </div>

      <div className="overview-main-grid">
        <section className="card usage-card">
          <div className="card-header">
            <div>
              <h2>{t.overview.performance}</h2>
              <p>{t.overview.performanceSub}</p>
            </div>
            <button className="period-button">
              {t.common.thisWeek}
              <ChevronRight size={14} className="rotate-90" />
            </button>
          </div>
          <div className="chart-meta">
            <div>
              <strong>2,847</strong>
              <span className="trend-badge"><ArrowUpRight size={13} /> 12.5%</span>
            </div>
            <div className="chart-legend">
              <span><i className="legend-orange" />{t.overview.downloads}</span>
              <span><i className="legend-pale" />{t.overview.views}</span>
            </div>
          </div>
          <div className="chart-wrap">
            <svg viewBox="0 0 720 230" preserveAspectRatio="none" role="img" aria-label={t.overview.performance}>
              <defs>
                <linearGradient id="usage-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f97316" stopOpacity=".24" />
                  <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[25, 75, 125, 175, 225].map((y) => (
                <line key={y} x1="0" y1={y} x2="720" y2={y} className="chart-grid-line" />
              ))}
              <path
                className="chart-area"
                d="M0,190 C45,176 70,130 120,142 C170,154 189,105 240,112 C290,119 310,70 360,82 C410,94 430,48 480,66 C530,84 550,42 600,51 C650,60 680,28 720,22 L720,230 L0,230 Z"
              />
              <path
                className="chart-line"
                d="M0,190 C45,176 70,130 120,142 C170,154 189,105 240,112 C290,119 310,70 360,82 C410,94 430,48 480,66 C530,84 550,42 600,51 C650,60 680,28 720,22"
              />
              <path
                className="chart-line-secondary"
                d="M0,205 C55,194 75,171 120,176 C170,181 200,147 240,152 C290,157 320,126 360,132 C410,138 440,111 480,119 C530,127 560,103 600,107 C655,111 683,87 720,78"
              />
              <circle cx="600" cy="51" r="5" className="chart-point" />
            </svg>
            <div className="chart-days">
              {chartDays.map((day) => <span key={day}>{day}</span>)}
            </div>
          </div>
        </section>

        <section className="card health-card">
          <div className="card-header">
            <div>
              <h2>{t.overview.brandHealth}</h2>
              <p>{t.overview.healthSub}</p>
            </div>
            <span className="health-icon"><BadgeCheck size={21} /></span>
          </div>
          <div className="health-score">
            <svg viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="50" className="score-track" />
              <circle cx="60" cy="60" r="50" className="score-value" />
            </svg>
            <div><strong>94</strong><span>/100</span></div>
          </div>
          <p className="health-message">{t.overview.healthMessage}</p>
          <div className="health-metrics">
            {[
              [t.overview.logoUsage, 96],
              [t.overview.colorConsistency, 92],
              [t.overview.contentCompliance, 94],
              [t.overview.assetAdoption, 89],
            ].map(([label, value]) => (
              <div className="health-metric" key={String(label)}>
                <div><span>{label}</span><strong>{value}%</strong></div>
                <i><b style={{ width: `${value}%` }} /></i>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="overview-bottom-grid">
        <section className="card queue-card">
          <div className="card-header">
            <div>
              <h2>{t.overview.approvalQueue}</h2>
              <p>{t.overview.approvalQueueSub}</p>
            </div>
            <button className="text-button" onClick={() => navigate('approvals')}>
              {t.common.viewAll}<ArrowRight size={15} />
            </button>
          </div>
          <div className="queue-list">
            {pendingApprovals.slice(0, 3).map((approval) => (
              <button className="queue-item" key={approval.id} onClick={() => setReviewApproval(approval)}>
                <span className={`queue-thumbnail accent-${approval.accent}`}>
                  <Aperture size={21} />
                </span>
                <span className="queue-item-copy">
                  <strong>{approval.title}</strong>
                  <small>{approval.project} · {approval.version}</small>
                </span>
                <span className={`priority-dot priority-${approval.priority}`} />
                <span className="queue-date">{formatDate(approval.dueDate, language)}</span>
                <ChevronRight size={17} />
              </button>
            ))}
          </div>
        </section>

        <section className="card activity-preview-card">
          <div className="card-header">
            <div>
              <h2>{t.overview.recentActivity}</h2>
              <p>{t.activity.allActivity}</p>
            </div>
            <button className="text-button" onClick={() => navigate('activity')}>
              {t.common.viewAll}<ArrowRight size={15} />
            </button>
          </div>
          <div className="activity-timeline">
            {activities.slice(0, 4).map((item) => (
              <div className="timeline-item" key={item.id}>
                <span className={`timeline-icon action-${item.action}`}>
                  {item.action === 'approved' ? <Check size={14} /> : item.action === 'downloaded' ? <Download size={14} /> : <Activity size={14} />}
                </span>
                <div>
                  <p><strong>{item.user}</strong> {t.activity[item.action]} <span>{item.target}</span></p>
                  <small>{formatActivityTime(item.minutesAgo, t)}</small>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="card recent-assets-card">
        <div className="card-header">
          <div>
            <h2>{t.overview.recentAssets}</h2>
            <p>{t.overview.recentAssetsSub}</p>
          </div>
          <button className="text-button" onClick={() => navigate('library')}>
            {t.common.viewAll}<ArrowRight size={15} />
          </button>
        </div>
        <div className="recent-assets-grid">
          {assets.slice(0, 4).map((asset) => (
            <button className="recent-asset" key={asset.id} onClick={() => setPreviewAsset(asset)}>
              <AssetArtwork asset={asset} compact />
              <span>
                <strong>{asset.name}</strong>
                <small>{asset.collection} · {asset.size}</small>
              </span>
            </button>
          ))}
        </div>
      </section>
    </>
  );

  const renderIdentity = () => (
    <>
      <PageHeader title={t.pages.identityTitle} subtitle={t.pages.identitySubtitle}>
        <button
          className="button button-primary"
          onClick={() => {
            downloadPublicFile('/brand-guidelines.txt', 'Brandly-Brand-Guidelines.txt');
            notify(t.identity.guidelinesDownloaded);
          }}
        >
          <Download size={17} />
          {t.identity.downloadGuidelines}
        </button>
      </PageHeader>

      <div className="identity-main-grid">
        <section className="card logo-suite-card">
          <div className="card-header">
            <div>
              <h2>{t.identity.logoSuite}</h2>
              <p>{t.identity.logoSuiteSub}</p>
            </div>
            <span className="section-icon"><Aperture size={20} /></span>
          </div>
          <div className="logo-grid">
            <LogoCard title={t.identity.primaryLogo} variant="light" onDownload={() => downloadPublicFile('/logos/brandly-primary.svg', 'brandly-primary.svg')} />
            <LogoCard title={t.identity.reversedLogo} variant="dark" onDownload={() => downloadPublicFile('/logos/brandly-reversed.svg', 'brandly-reversed.svg')} />
            <LogoCard title={t.identity.monochrome} variant="mono" onDownload={() => downloadPublicFile('/logos/brandly-mono.svg', 'brandly-mono.svg')} />
            <LogoCard title={t.identity.horizontal} variant="orange" onDownload={() => downloadPublicFile('/logos/brandly-horizontal.svg', 'brandly-horizontal.svg')} />
          </div>
        </section>

        <section className="card palette-card">
          <div className="card-header">
            <div>
              <h2>{t.identity.colorPalette}</h2>
              <p>{t.identity.colorPaletteSub}</p>
            </div>
            <span className="section-icon"><Palette size={20} /></span>
          </div>
          <div className="color-list">
            {brandColors.map((color) => (
              <button className="color-row" key={color.hex} onClick={() => copyColor(color.hex, color.name)}>
                <span className="color-swatch" style={{ backgroundColor: color.hex }} />
                <span className="color-copy"><strong>{color.name}</strong><small>{color.role}</small></span>
                <code>{color.hex}</code>
                <Copy size={14} />
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className="identity-bottom-grid">
        <section className="card typography-card">
          <div className="card-header">
            <div>
              <h2>{t.identity.typography}</h2>
              <p>{t.identity.typographySub}</p>
            </div>
            <span className="section-icon"><Type size={20} /></span>
          </div>
          <div className="type-specimen">
            <span className="type-aa">Aa</span>
            <div>
              <strong>Plus Jakarta Sans</strong>
              <p>{t.identity.primaryTypeface}</p>
              <div className="type-weights"><span>Regular</span><span>Medium</span><strong>SemiBold</strong><strong>Bold</strong></div>
            </div>
          </div>
          <div className="type-vietnamese">
            <span>Ăă Ââ Đđ Êê Ôô Ơơ Ưư</span>
            <div><BadgeCheck size={16} /><strong>Be Vietnam Pro</strong><small>{t.identity.vietnameseSupport}</small></div>
          </div>
        </section>

        <section className="card rules-card">
          <div className="card-header">
            <div>
              <h2>{t.identity.usageRules}</h2>
              <p>{t.identity.minSize}</p>
            </div>
            <span className="section-icon"><ShieldCheck size={20} /></span>
          </div>
          <div className="rules-list">
            <div><CheckCircle2 size={19} /><span>{t.identity.clearSpace}</span></div>
            <div><CheckCircle2 size={19} /><span>{t.identity.approvedColors}</span></div>
            <div className="rule-warning"><CircleX size={19} /><span>{t.identity.noStretching}</span></div>
            <div><CheckCircle2 size={19} /><span>{t.identity.minSize}</span></div>
          </div>
        </section>
      </div>
    </>
  );

  const filteredAssets = assets.filter((asset) => {
    const matchesType = assetFilter === 'all' || asset.type === assetFilter;
    const query = assetQuery.trim().toLowerCase();
    return matchesType && (!query || `${asset.name} ${asset.collection} ${asset.owner}`.toLowerCase().includes(query));
  });

  const renderLibrary = () => (
    <>
      <PageHeader title={t.pages.libraryTitle} subtitle={t.pages.librarySubtitle}>
        <button className="button button-primary" onClick={() => setUploadOpen(true)}>
          <CloudUpload size={17} />
          {t.common.upload}
        </button>
      </PageHeader>

      <div className="library-toolbar card">
        <div className="filter-chips">
          {([
            ['all', t.library.allAssets],
            ['image', t.library.images],
            ['video', t.library.videos],
            ['document', t.library.documents],
          ] as const).map(([value, label]) => (
            <button key={value} className={assetFilter === value ? 'active' : ''} onClick={() => setAssetFilter(value)}>
              {value === 'image' && <Image size={15} />}
              {value === 'video' && <Video size={15} />}
              {value === 'document' && <FileText size={15} />}
              {value === 'all' && <Grid2X2 size={15} />}
              {label}
            </button>
          ))}
        </div>
        <div className="toolbar-right">
          <label className="inline-search">
            <Search size={16} />
            <input value={assetQuery} onChange={(event) => setAssetQuery(event.target.value)} placeholder={t.common.searchPlaceholder} />
            {assetQuery && <button onClick={() => setAssetQuery('')}><X size={14} /></button>}
          </label>
          <div className="view-toggle">
            <button className={libraryView === 'grid' ? 'active' : ''} onClick={() => setLibraryView('grid')} aria-label={t.library.gridView}><Grid2X2 size={17} /></button>
            <button className={libraryView === 'list' ? 'active' : ''} onClick={() => setLibraryView('list')} aria-label={t.library.listView}><List size={17} /></button>
          </div>
        </div>
      </div>

      <div className="library-meta-row">
        <p><strong>{filteredAssets.length}</strong> {t.common.results}</p>
        <div className="storage-summary">
          <HardDrive size={16} />
          <span>{t.library.storage}</span>
          <i><b /></i>
          <small>{t.library.storageUsed}</small>
        </div>
      </div>

      {filteredAssets.length ? (
        <div className={`asset-grid ${libraryView === 'list' ? 'asset-list' : ''}`}>
          {filteredAssets.map((asset) => (
            <article className="asset-card" key={asset.id}>
              <button className="asset-preview-button" onClick={() => setPreviewAsset(asset)} aria-label={`${t.common.preview} ${asset.name}`}>
                <AssetArtwork asset={asset} />
                <span className="preview-overlay"><Eye size={18} />{t.common.preview}</span>
              </button>
              <div className="asset-card-body">
                <div className="asset-card-topline">
                  <span>{asset.collection}</span>
                  <StatusBadge status={asset.status} t={t} />
                </div>
                <h3>{asset.name}</h3>
                <div className="asset-card-meta">
                  <span className="mini-avatar">{initials(asset.owner)}</span>
                  <span>{asset.owner}</span>
                  <i>·</i>
                  <span>{asset.size}</span>
                </div>
                <div className="asset-card-footer">
                  <small>{t.library.updated} {formatDate(asset.updatedAt, language)}</small>
                  <button className="icon-button subtle" onClick={() => handleAssetDownload(asset)} aria-label={t.common.download}>
                    <Download size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state card">
          <FolderOpen size={32} />
          <h3>{t.library.noAssets}</h3>
          <button className="button button-secondary" onClick={() => { setAssetFilter('all'); setAssetQuery(''); }}>{t.common.all}</button>
        </div>
      )}
    </>
  );

  const renderContent = () => {
    const statusCounts = {
      review: contentItems.filter((item) => item.status === 'review').length,
      approved: contentItems.filter((item) => item.status === 'approved').length,
      changes: contentItems.filter((item) => item.status === 'changes').length,
    };
    return (
      <>
        <PageHeader title={t.pages.contentTitle} subtitle={t.pages.contentSubtitle}>
          <button className="button button-primary" onClick={() => setSubmitContentOpen(true)}>
            <Send size={16} />
            {t.content.submitContent}
          </button>
        </PageHeader>

        <div className="content-stat-row">
          <div className="content-stat"><span className="content-stat-icon review"><Clock3 size={19} /></span><div><strong>{statusCounts.review}</strong><span>{t.content.inReview}</span></div></div>
          <div className="content-stat"><span className="content-stat-icon approved"><CheckCircle2 size={19} /></span><div><strong>{statusCounts.approved}</strong><span>{t.content.approved}</span></div></div>
          <div className="content-stat"><span className="content-stat-icon changes"><AlertCircle size={19} /></span><div><strong>{statusCounts.changes}</strong><span>{t.content.needsChanges}</span></div></div>
          <div className="content-stat compliance-stat"><span className="content-stat-icon compliance"><ShieldCheck size={19} /></span><div><strong>94%</strong><span>{t.content.complianceScore}</span></div></div>
        </div>

        <div className="content-workspace">
          <section className="card content-list-card">
            <div className="card-header">
              <div><h2>{t.nav.content}</h2><p>{contentItems.length} {t.common.results}</p></div>
              <Filter size={18} className="muted-icon" />
            </div>
            <div className="content-list">
              {contentItems.map((item) => (
                <button
                  key={item.id}
                  className={`content-list-item ${selectedContent?.id === item.id ? 'selected' : ''}`}
                  onClick={() => { setSelectedContentId(item.id); setReviewerNote(''); }}
                >
                  <span className="content-channel-icon"><MessageSquare size={18} /></span>
                  <span className="content-list-copy">
                    <span className="content-item-channel">{item.channel}</span>
                    <strong>{item.title}</strong>
                    <small>{item.owner} · {formatDate(item.updatedAt, language)}</small>
                  </span>
                  <span className="content-item-end">
                    <StatusBadge status={item.status} t={t} />
                    <small>{item.score}%</small>
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className="card content-review-card">
            {selectedContent ? (
              <>
                <div className="review-header">
                  <div>
                    <span className="eyebrow">{selectedContent.id} · {selectedContent.channel}</span>
                    <h2>{selectedContent.title}</h2>
                    <p>{selectedContent.owner} · {t.library.updated} {formatDate(selectedContent.updatedAt, language)}</p>
                  </div>
                  <StatusBadge status={selectedContent.status} t={t} />
                </div>
                <div className="content-excerpt">
                  <span>“</span>
                  <p>{selectedContent.excerpt}</p>
                </div>
                <div className="compliance-overview">
                  <div className="small-score-ring"><strong>{selectedContent.score}</strong><span>/100</span></div>
                  <div><strong>{t.content.complianceScore}</strong><p>{selectedContent.score >= 90 ? 4 : 3} / 4 {t.content.checksPassed}</p></div>
                </div>
                <div className="brand-checks">
                  <h3>{t.content.brandChecks}</h3>
                  {[
                    [t.content.logoAndColor, true],
                    [t.content.toneOfVoice, true],
                    [t.content.typographyCheck, true],
                    [t.content.legalCheck, selectedContent.score >= 90],
                  ].map(([label, passed]) => (
                    <div key={String(label)}>
                      <span className={passed ? 'check-pass' : 'check-fail'}>{passed ? <Check size={14} /> : <X size={14} />}</span>
                      <span>{label}</span>
                      <small>{passed ? t.status.approved : t.content.needsChanges}</small>
                    </div>
                  ))}
                </div>
                <label className="form-field reviewer-note">
                  <span>{t.content.reviewerNote}</span>
                  <textarea value={reviewerNote} onChange={(event) => setReviewerNote(event.target.value)} placeholder={t.content.notePlaceholder} rows={3} />
                </label>
                <div className="review-actions">
                  <button className="button button-secondary danger-button" onClick={() => handleContentDecision('changes')}>
                    <MessageSquare size={16} />{t.common.requestChanges}
                  </button>
                  <button className="button button-primary" onClick={() => handleContentDecision('approved')}>
                    <Check size={17} />{t.common.approve}
                  </button>
                </div>
              </>
            ) : (
              <div className="empty-state"><ShieldCheck size={32} /><h3>{t.content.selectContent}</h3></div>
            )}
          </section>
        </div>
      </>
    );
  };

  const filteredApprovals = approvals.filter((item) => approvalFilter === 'all' || item.status === approvalFilter);

  const renderApprovals = () => (
    <>
      <PageHeader title={t.pages.approvalsTitle} subtitle={t.pages.approvalsSubtitle}>
        <button className="button button-primary" onClick={() => setSubmitDesignOpen(true)}>
          <Send size={16} />{t.common.submitDesign}
        </button>
      </PageHeader>

      <div className="approval-tabs">
        {([
          ['all', t.approvals.allDesigns, approvals.length],
          ['pending', t.approvals.pending, approvals.filter((item) => item.status === 'pending').length],
          ['approved', t.approvals.approved, approvals.filter((item) => item.status === 'approved').length],
          ['changes', t.approvals.changes, approvals.filter((item) => item.status === 'changes').length],
        ] as const).map(([value, label, count]) => (
          <button key={value} className={approvalFilter === value ? 'active' : ''} onClick={() => setApprovalFilter(value)}>
            {label}<span>{count}</span>
          </button>
        ))}
      </div>

      {filteredApprovals.length ? (
        <div className="approval-grid">
          {filteredApprovals.map((approval) => (
            <article className="approval-card card" key={approval.id}>
              <div className={`approval-art accent-${approval.accent} ${approval.image ? 'has-photo' : ''}`}>
                {approval.image ? (
                  <img className="approval-photo" src={approval.image} alt="" loading="lazy" />
                ) : (
                  <>
                    <span className="art-grid" />
                    <span className="approval-art-mark">b.</span>
                  </>
                )}
                <span className="approval-id">{approval.id}</span>
                <span className="approval-version">{approval.version}</span>
                <button onClick={() => setReviewApproval(approval)} aria-label={t.common.viewDetails}><Eye size={18} /></button>
              </div>
              <div className="approval-card-body">
                <div className="approval-card-topline">
                  <StatusBadge status={approval.status} t={t} />
                  <span className={`priority-label priority-${approval.priority}`}>
                    {approval.priority === 'high' ? t.approvals.highPriority : approval.priority === 'medium' ? t.approvals.mediumPriority : t.approvals.lowPriority}
                  </span>
                </div>
                <h3>{approval.title}</h3>
                <p className="approval-project">{approval.project}</p>
                <p className="approval-note">{approval.note}</p>
                <div className="approval-meta">
                  <span className="mini-avatar">{initials(approval.requester)}</span>
                  <span><small>{t.approvals.requestedBy}</small><strong>{approval.requester}</strong></span>
                  <span className="approval-due"><small>{t.common.due}</small><strong>{formatDate(approval.dueDate, language)}</strong></span>
                </div>
                {approval.status === 'pending' ? (
                  <div className="approval-actions">
                    <button className="button button-secondary" onClick={() => handleApprovalDecision(approval.id, 'changes')}>{t.common.requestChanges}</button>
                    <button className="button button-primary" onClick={() => handleApprovalDecision(approval.id, 'approved')}><Check size={16} />{t.common.approve}</button>
                  </div>
                ) : (
                  <button className="button button-secondary full-width" onClick={() => setReviewApproval(approval)}>{t.common.viewDetails}<ChevronRight size={15} /></button>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state card"><FileCheck2 size={34} /><h3>{t.approvals.noApprovals}</h3></div>
      )}
    </>
  );

  const filteredActivities = activities.filter((item) => activityFilter === 'all' || item.action === activityFilter);

  const exportActivities = () => {
    const rows = [
      [t.activity.action, t.activity.item, t.activity.user, t.activity.time],
      ...filteredActivities.map((item) => [t.activity[item.action], item.target, item.user, formatActivityTime(item.minutesAgo, t)]),
    ];
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n');
    downloadTextFile(`brand-activity-${new Date().toISOString().slice(0, 10)}.csv`, `\ufeff${csv}`, 'text/csv;charset=utf-8');
    notify(t.activity.exportSuccess);
  };

  const renderActivity = () => (
    <>
      <PageHeader title={t.pages.activityTitle} subtitle={t.pages.activitySubtitle}>
        <button className="button button-secondary" onClick={exportActivities}><Download size={17} />{t.common.export}</button>
      </PageHeader>
      <div className="activity-filter-row">
        {([
          ['all', t.activity.allActivity],
          ['uploaded', t.activity.uploads],
          ['approved', t.activity.approvalsFilter],
          ['downloaded', t.activity.downloadsFilter],
        ] as const).map(([value, label]) => (
          <button key={value} className={activityFilter === value ? 'active' : ''} onClick={() => setActivityFilter(value)}>{label}</button>
        ))}
      </div>
      <section className="card activity-table-card">
        <div className="activity-table-header">
          <span>{t.activity.action}</span><span>{t.activity.item}</span><span>{t.activity.user}</span><span>{t.activity.time}</span>
        </div>
        <div className="activity-table-body">
          {filteredActivities.map((item) => (
            <div className="activity-table-row" key={item.id}>
              <span className="activity-action-cell">
                <i className={`action-${item.action}`}>
                  {item.action === 'approved' ? <Check size={15} /> : item.action === 'downloaded' ? <Download size={15} /> : item.action === 'requested' ? <MessageSquare size={15} /> : <CloudUpload size={15} />}
                </i>
                <strong>{t.activity[item.action]}</strong>
              </span>
              <span className="activity-target">{item.target}</span>
              <span className="activity-user"><i className="mini-avatar">{initials(item.user)}</i>{item.user}</span>
              <span className="activity-time">{formatActivityTime(item.minutesAgo, t)}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );

  return (
    <div className="app-shell">
      {sidebarOpen && <button className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} aria-label={t.common.close} />}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <BrandSymbol />
          <div><strong>brandly</strong><span>Brand Governance</span></div>
          <button className="icon-button sidebar-close" onClick={() => setSidebarOpen(false)}><X size={19} /></button>
        </div>
        <div className="sidebar-scroll">
          <p className="nav-label">{t.nav.workspace}</p>
          <nav className="main-nav">
            {navItems.map((item) => (
              <button key={item.id} className={page === item.id ? 'active' : ''} onClick={() => navigate(item.id)}>
                {item.icon}
                <span>{item.label}</span>
                {Boolean(item.badge) && <b>{item.badge}</b>}
              </button>
            ))}
          </nav>
          <div className="sidebar-health">
            <div><span>{t.overview.brandHealth}</span><strong>94%</strong></div>
            <i><b /></i>
            <p>{t.overview.healthMessage}</p>
          </div>
        </div>
        <div className="sidebar-help">
          <span className="help-icon"><Sparkles size={19} /></span>
          <strong>{t.nav.helpTitle}</strong>
          <p>{t.nav.helpText}</p>
          <button onClick={() => navigate('identity')}>{t.nav.helpAction}<ArrowRight size={14} /></button>
        </div>
        <div className="sidebar-user">
          <span className="user-avatar">LT</span>
          <span><strong>Linh Tran</strong><small>{t.nav.admin}</small></span>
          <ChevronRight size={16} />
        </div>
      </aside>

      <div className="main-shell">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setSidebarOpen(true)} aria-label={t.common.openMenu}><Menu size={21} /></button>
          <div
            className="global-search"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setSearchFocused(false);
            }}
          >
            <Search size={18} />
            <input
              value={globalQuery}
              onChange={(event) => setGlobalQuery(event.target.value)}
              onFocus={() => setSearchFocused(true)}
              placeholder={t.common.searchPlaceholder}
              aria-label={t.common.searchPlaceholder}
            />
            <kbd>⌘ K</kbd>
            {searchFocused && globalQuery.trim() && (
              <div className="search-results">
                {searchResults.length ? searchResults.map((result) => (
                  <button key={`${result.page}-${result.id}`} onClick={() => openSearchResult(result)}>
                    <span className="search-result-icon">
                      {result.page === 'library' ? <Images size={17} /> : result.page === 'content' ? <ShieldCheck size={17} /> : <FileCheck2 size={17} />}
                    </span>
                    <span><strong>{result.title}</strong><small>{result.subtitle}</small></span>
                    <ChevronRight size={15} />
                  </button>
                )) : <div className="search-empty"><Search size={20} /><span>{t.common.noResults}</span></div>}
              </div>
            )}
          </div>
          <div className="topbar-actions">
            <div className="language-toggle" aria-label={t.common.language}>
              <Globe2 size={16} />
              <button className={language === 'en' ? 'active' : ''} onClick={() => setLanguage('en')}>EN</button>
              <button className={language === 'vi' ? 'active' : ''} onClick={() => setLanguage('vi')}>VI</button>
            </div>
            <div className="notification-wrap">
              <button className="icon-button notification-button" onClick={() => setNotificationsOpen((open) => !open)} aria-label={t.common.notifications}>
                <Bell size={19} />
                {!notificationsRead && <i />}
              </button>
              {notificationsOpen && (
                <div className="notifications-panel">
                  <div className="notifications-header"><strong>{t.common.notifications}</strong><button onClick={() => setNotificationsRead(true)}>{t.common.markAllRead}</button></div>
                  {[
                    { icon: <FileCheck2 size={17} />, title: t.overview.approvalQueue, text: pendingApprovals[0]?.title || t.approvals.noApprovals, time: `12 ${t.activity.minutesAgo}` },
                    { icon: <ShieldCheck size={17} />, title: t.content.complianceScore, text: 'Product launch — LinkedIn carousel · 98%', time: `2 ${t.activity.hoursAgo}` },
                    { icon: <CloudUpload size={17} />, title: t.library.assetUploaded, text: initialAssets[0].name, time: `5 ${t.activity.hoursAgo}` },
                  ].map((notification, index) => (
                    <button className="notification-item" key={index} onClick={() => { setNotificationsOpen(false); navigate(index === 0 ? 'approvals' : index === 1 ? 'content' : 'library'); }}>
                      <span>{notification.icon}</span>
                      <span><strong>{notification.title}</strong><p>{notification.text}</p><small>{notification.time}</small></span>
                      {!notificationsRead && <i />}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <span className="topbar-avatar">LT</span>
          </div>
        </header>

        <main className="content-area">
          {page === 'overview' && renderOverview()}
          {page === 'identity' && renderIdentity()}
          {page === 'library' && renderLibrary()}
          {page === 'content' && renderContent()}
          {page === 'approvals' && renderApprovals()}
          {page === 'activity' && renderActivity()}
        </main>
      </div>

      {uploadOpen && <UploadAssetModal t={t} onClose={() => setUploadOpen(false)} onSubmit={handleAssetUpload} />}
      {submitDesignOpen && <SubmitDesignModal t={t} onClose={() => setSubmitDesignOpen(false)} onSubmit={handleDesignSubmit} />}
      {submitContentOpen && <SubmitContentModal t={t} onClose={() => setSubmitContentOpen(false)} onSubmit={handleContentSubmit} />}

      {previewAsset && (
        <Modal title={previewAsset.name} subtitle={`${previewAsset.id} · ${previewAsset.collection}`} onClose={() => setPreviewAsset(null)} wide>
          <div className="asset-preview-modal">
            <AssetArtwork asset={previewAsset} />
            <div className="asset-preview-details">
              <StatusBadge status={previewAsset.status} t={t} />
              <dl>
                <div><dt>{t.library.assetType}</dt><dd>{previewAsset.format} · {previewAsset.type}</dd></div>
                <div><dt>{t.activity.user}</dt><dd>{previewAsset.owner}</dd></div>
                <div><dt>{t.library.storage}</dt><dd>{previewAsset.size}</dd></div>
                <div><dt>{t.library.updated}</dt><dd>{formatDate(previewAsset.updatedAt, language)}</dd></div>
              </dl>
              <button className="button button-primary full-width" onClick={() => { handleAssetDownload(previewAsset); setPreviewAsset(null); }}><Download size={17} />{t.common.download}</button>
            </div> 
          </div>
        </Modal>
      )}

      {reviewApproval && (
        <Modal title={t.approvals.reviewDesign} subtitle={`${reviewApproval.id} · ${reviewApproval.version}`} onClose={() => setReviewApproval(null)} wide>
          <div className="approval-review-modal">
            <div className={`approval-review-art accent-${reviewApproval.accent} ${reviewApproval.image ? 'has-photo' : ''}`}>
              {reviewApproval.image ? (
                <img className="approval-photo" src={reviewApproval.image} alt="" />
              ) : (
                <>
                  <span className="art-grid" />
                  <span className="approval-art-mark">b.</span>
                </>
              )}
              <span className="approval-review-project">{reviewApproval.project}</span>
            </div>
            <div className="approval-review-details">
              <StatusBadge status={reviewApproval.status} t={t} />
              <h3>{reviewApproval.title}</h3>
              <p>{reviewApproval.note}</p>
              <dl>
                <div><dt>{t.approvals.requestedBy}</dt><dd>{reviewApproval.requester}</dd></div>
                <div><dt>{t.common.due}</dt><dd>{formatDate(reviewApproval.dueDate, language)}</dd></div>
                <div><dt>{t.approvals.priority}</dt><dd>{reviewApproval.priority === 'high' ? t.approvals.highPriority : reviewApproval.priority === 'medium' ? t.approvals.mediumPriority : t.approvals.lowPriority}</dd></div>
              </dl>
              {reviewApproval.status === 'pending' && (
                <div className="approval-review-actions">
                  <button className="button button-secondary danger-button" onClick={() => handleApprovalDecision(reviewApproval.id, 'changes')}><MessageSquare size={16} />{t.common.requestChanges}</button>
                  <button className="button button-primary" onClick={() => handleApprovalDecision(reviewApproval.id, 'approved')}><Check size={17} />{t.common.approve}</button>
                </div>
              )}
            </div>
          </div>
        </Modal>
      )}

      {toast && (
        <div className={`toast toast-${toast.tone}`} role="status">
          <span>{toast.tone === 'success' ? <CheckCircle2 size={19} /> : <Bell size={19} />}</span>
          <p>{toast.message}</p>
          <button onClick={() => setToast(null)} aria-label={t.common.close}><X size={15} /></button>
        </div>
      )}
    </div>
  );
}