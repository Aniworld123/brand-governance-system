export type Language = 'en' | 'vi';

export type Page =
  | 'overview'
  | 'identity'
  | 'library'
  | 'content'
  | 'approvals'
  | 'activity';

export type AssetType = 'image' | 'video' | 'document';
export type AssetStatus = 'approved' | 'pending' | 'draft';
export type AssetAccent = 'sunset' | 'violet' | 'mono' | 'ocean' | 'sand' | 'forest';

export interface Asset {
  id: string;
  name: string;
  type: AssetType;
  collection: string;
  size: string;
  owner: string;
  updatedAt: string;
  status: AssetStatus;
  accent: AssetAccent;
  format: string;
  image?: string;
}

export type ApprovalStatus = 'pending' | 'approved' | 'changes';

export interface Approval {
  id: string;
  title: string;
  project: string;
  requester: string;
  dueDate: string;
  status: ApprovalStatus;
  priority: 'high' | 'medium' | 'low';
  version: string;
  accent: AssetAccent;
  note: string;
  image?: string;
}

export type ContentStatus = 'review' | 'approved' | 'changes' | 'scheduled';

export interface ContentItem {
  id: string;
  title: string;
  channel: string;
  owner: string;
  updatedAt: string;
  status: ContentStatus;
  score: number;
  excerpt: string;
}

export type ActivityAction = 'uploaded' | 'approved' | 'requested' | 'downloaded' | 'submitted';

export interface ActivityItem {
  id: string;
  action: ActivityAction;
  target: string;
  user: string;
  minutesAgo: number;
}

export interface ToastState {
  message: string;
  tone: 'success' | 'info';
}