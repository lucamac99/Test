import React from 'react';

// Shared types for table components
export interface TableColumn<T> {
  key: keyof T;
  label: string;
  width?: string | number;
  align?: 'left' | 'center' | 'right';
  render?: (value: T[keyof T], row: T) => React.ReactNode;
  sortable?: boolean;
}

export interface TableAction<T> {
  label: string;
  onClick: (row: T) => void;
  variant?: 'text' | 'outlined' | 'contained';
  color?: 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success';
  disabled?: (row: T) => boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: TableColumn<T>[];
  loading?: boolean;
  error?: string | null;
  emptyMessage?: string;
  searchText?: string;
  actions?: TableAction<T>[];
  onRowClick?: (row: T) => void;
  hover?: boolean;
  striped?: boolean;
  size?: 'small' | 'medium';
  stickyHeader?: boolean;
  maxHeight?: string | number;
}

export interface SearchablePageProps<T> {
  title: string;
  searchPlaceholder: string;
  emptyMessage: string;
  data: T[] | null;
  loading: boolean;
  error: string | null;
  searchText: string;
  onSearchChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  columns: TableColumn<T>[];
  actions?: TableAction<T>[];
  exportAction?: {
    label: string;
    onClick: () => void;
    disabled?: boolean;
  };
}
