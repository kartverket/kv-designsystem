import type { ComponentProps, FunctionComponent, ReactNode } from 'react';
import type { Pagination } from '../Pagination';

// Docgen only shows `children` when it has a description. These components only exist to
// add one. Omit removes React's own `children`, which has none and would hide ours.

export const PaginationList: FunctionComponent<
  Omit<ComponentProps<typeof Pagination.List>, 'children' | 'data-size' | 'data-color'> & {
    /** Should be one or more Pagination.Item elements */
    children?: ReactNode;
  }
> = () => null;

export const PaginationItem: FunctionComponent<
  Omit<ComponentProps<typeof Pagination.Item>, 'children' | 'data-size' | 'data-color'> & {
    /** Should be a single Pagination.Button */
    children?: ReactNode;
  }
> = () => null;

export const PaginationButton: FunctionComponent<
  Omit<ComponentProps<typeof Pagination.Button>, 'children' | 'data-size' | 'data-color'> & {
    /** Page number, or content of the previous/next button */
    children?: ReactNode;
  }
> = () => null;
