/**
 * Component prop types and interfaces
 */

// Base component props
export interface BaseComponentProps {
  class?: string;
  id?: string;
}

// Button component props
export interface ButtonProps extends BaseComponentProps {
  variant?: 'default' | 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  href?: string;
  target?: '_blank' | '_self' | '_parent' | '_top';
  disabled?: boolean;
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
}

// Card component props
export interface CardProps extends BaseComponentProps {
  variant?: 'default' | 'outlined' | 'elevated' | 'filled';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  hover?: boolean;
}

// Badge component props
export interface BadgeProps extends BaseComponentProps {
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

// Input component props
export interface InputProps extends BaseComponentProps {
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';
  placeholder?: string;
  value?: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  error?: string;
  label?: string;
  helperText?: string;
}

// Textarea component props
export interface TextareaProps extends BaseComponentProps {
  placeholder?: string;
  value?: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  rows?: number;
  error?: string;
  label?: string;
  helperText?: string;
}

// Select component props
export interface SelectProps extends BaseComponentProps {
  options: { value: string; label: string; disabled?: boolean }[];
  value?: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  label?: string;
  placeholder?: string;
}

// Modal component props
export interface ModalProps extends BaseComponentProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  showCloseButton?: boolean;
}

// Toast notification props
export interface ToastProps extends BaseComponentProps {
  type?: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message: string;
  duration?: number;
  onClose?: () => void;
  action?: {
    label: string;
    onClick: () => void;
  };
}

// Loading spinner props
export interface LoadingProps extends BaseComponentProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'primary' | 'secondary' | 'white' | 'gray';
  text?: string;
}

// Pagination props
export interface PaginationProps extends BaseComponentProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  showFirstLast?: boolean;
  showPrevNext?: boolean;
  maxVisiblePages?: number;
}

// Search component props
export interface SearchProps extends BaseComponentProps {
  placeholder?: string;
  value?: string;
  onSearch: (query: string) => void;
  onClear?: () => void;
  loading?: boolean;
  debounceMs?: number;
}

// Navigation props
export interface NavigationItem {
  label: string;
  href: string;
  icon?: string;
  children?: NavigationItem[];
  external?: boolean;
}

export interface NavigationProps extends BaseComponentProps {
  items: NavigationItem[];
  currentPath?: string;
  variant?: 'horizontal' | 'vertical';
  showIcons?: boolean;
}

// Breadcrumb props
export interface BreadcrumbItem {
  label: string;
  href?: string;
  current?: boolean;
}

export interface BreadcrumbProps extends BaseComponentProps {
  items: BreadcrumbItem[];
  separator?: string;
  maxItems?: number;
}

// Table props
export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
  render?: (value: any, row: any) => string;
}

export interface TableProps extends BaseComponentProps {
  columns: TableColumn[];
  data: any[];
  loading?: boolean;
  emptyMessage?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  onSort?: (column: string, order: 'asc' | 'desc') => void;
  selectable?: boolean;
  selectedRows?: string[];
  onSelectionChange?: (selectedIds: string[]) => void;
}

// Form props
export interface FormField {
  name: string;
  type: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'textarea' | 'select' | 'checkbox' | 'radio';
  label?: string;
  placeholder?: string;
  required?: boolean;
  validation?: (value: any) => string | null;
  options?: { value: string; label: string }[]; // For select, radio
}

export interface FormProps extends BaseComponentProps {
  fields: FormField[];
  onSubmit: (data: Record<string, any>) => void | Promise<void>;
  submitLabel?: string;
  loading?: boolean;
  initialValues?: Record<string, any>;
}

// Layout props
export interface LayoutProps {
  title?: string;
  description?: string;
  image?: string;
  canonical?: string;
  noIndex?: boolean;
  children?: any;
}

// Theme props
export interface ThemeContextProps {
  theme: 'light' | 'dark' | 'system';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  resolvedTheme: 'light' | 'dark';
}

// Error boundary props
export interface ErrorBoundaryProps {
  fallback?: (error: Error) => any;
  onError?: (error: Error, errorInfo: any) => void;
  children: any;
}

// SEO component props
export interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'profile';
  siteName?: string;
  locale?: string;
  noIndex?: boolean;
  noFollow?: boolean;
}

// Analytics props
export interface AnalyticsEvent {
  name: string;
  properties?: Record<string, any>;
}

export interface AnalyticsProps {
  trackingId?: string;
  enableInDevelopment?: boolean;
  events?: AnalyticsEvent[];
}

// Image component props
export interface ImageProps extends BaseComponentProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  loading?: 'lazy' | 'eager';
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
  quality?: number;
  priority?: boolean;
  sizes?: string;
  fill?: boolean;
  objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
  objectPosition?: string;
}

// Video component props
export interface VideoProps extends BaseComponentProps {
  src: string;
  poster?: string;
  width?: number;
  height?: number;
  autoplay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
  preload?: 'none' | 'metadata' | 'auto';
}

// Rich text component props
export interface RichTextProps extends BaseComponentProps {
  content: any[];
  components?: Record<string, any>;
}

// Code block component props
export interface CodeBlockComponentProps extends BaseComponentProps {
  code: string;
  language: string;
  filename?: string;
  showLineNumbers?: boolean;
  highlightLines?: string;
  allowCopy?: boolean;
  theme?: 'light' | 'dark';
}

// Chart component props
export interface ChartComponentProps extends BaseComponentProps {
  type: 'bar' | 'line' | 'pie' | 'doughnut' | 'area' | 'scatter';
  data: any;
  options?: any;
  width?: number;
  height?: number;
}

// Audio player component props
export interface AudioPlayerProps extends BaseComponentProps {
  src: string;
  title?: string;
  artist?: string;
  poster?: string;
  autoplay?: boolean;
  loop?: boolean;
  preload?: 'none' | 'metadata' | 'auto';
  controls?: boolean;
}

// Gallery component props
export interface GalleryProps extends BaseComponentProps {
  images: {
    src: string;
    alt: string;
    caption?: string;
    width?: number;
    height?: number;
  }[];
  layout?: 'grid' | 'masonry' | 'carousel';
  columns?: number;
  gap?: number;
  lightbox?: boolean;
}

// Tabs component props
export interface TabsProps extends BaseComponentProps {
  tabs: {
    id: string;
    label: string;
    content: any;
    disabled?: boolean;
  }[];
  defaultTab?: string;
  orientation?: 'horizontal' | 'vertical';
  variant?: 'default' | 'pills' | 'underline';
}

// Accordion component props
export interface AccordionProps extends BaseComponentProps {
  items: {
    id: string;
    title: string;
    content: any;
    defaultOpen?: boolean;
  }[];
  allowMultiple?: boolean;
  variant?: 'default' | 'bordered' | 'separated';
}