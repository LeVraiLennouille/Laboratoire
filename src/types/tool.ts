import type { ComponentType } from 'react';

export type CategoryId =
  | 'images'
  | 'pdf'
  | 'data'
  | 'developer'
  | 'text'
  | 'design'
  | 'files'
  | 'utilities'
  | 'media'
  | 'business'
  | 'security'
  | 'social';

export type ThemeMode = 'light' | 'dark' | 'system';

export type DetectedFileKind =
  | 'pdf'
  | 'png'
  | 'jpeg'
  | 'gif'
  | 'webp'
  | 'svg'
  | 'avif'
  | 'bmp'
  | 'ico'
  | 'wav'
  | 'mp3'
  | 'ogg'
  | 'flac'
  | 'mp4'
  | 'webm'
  | 'zip'
  | 'json'
  | 'csv'
  | 'tsv'
  | 'xml'
  | 'yaml'
  | 'latex'
  | 'markdown'
  | 'html'
  | 'css'
  | 'js'
  | 'sql'
  | 'text'
  | 'binary';

export interface FileAcceptSpec {
  mimes?: string[];
  extensions?: string[];
  kinds?: DetectedFileKind[];
  multiple?: boolean;
}

export interface ToolComponentProps {
  tool: ToolDefinition;
  initialFile?: File | null;
  onClearInitialFile?: () => void;
}

export interface ToolDefinition {
  slug: string;
  category: CategoryId;
  secondaryCategories?: CategoryId[];
  milestone: string;
  accepts?: FileAcceptSpec;
  keywords: string[];
  featured?: boolean;
  load: () => Promise<{ default: ComponentType<ToolComponentProps> }>;
}

export interface CategoryMeta {
  id: CategoryId;
  accent: string;
  accentVar: string;
  order: number;
}

export interface RecentToolEntry {
  slug: string;
  ts: number;
}

export interface FileDetectionResult {
  kind: DetectedFileKind;
  mime: string;
  extension: string;
  confidence: 'magic' | 'mime' | 'heuristic' | 'fallback';
  label: string;
  isText: boolean;
}

export interface FileHandoffPayload {
  file: File;
  source: 'drop' | 'pick' | 'paste';
  detected: FileDetectionResult;
  targetSlug?: string;
}

export type ParsedRoute =
  | { kind: 'home' }
  | { kind: 'category'; category: CategoryId }
  | { kind: 'recent' }
  | { kind: 'favorites' }
  | { kind: 'career' }
  | { kind: 'contact' }
  | { kind: 'privacy' }
  | { kind: 'settings' }
  | { kind: 'tool'; slug: string }
  | { kind: 'not-found'; path: string };
