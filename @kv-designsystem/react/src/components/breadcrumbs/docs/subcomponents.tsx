import type { ComponentProps, FunctionComponent, ReactNode } from 'react';
import type { Breadcrumbs } from '../Breadcrumbs';

// Docgen only shows `children` when it has a description. These components only exist to
// add one. Omit removes React's own `children`, which has none and would hide ours.

export const BreadcrumbsList: FunctionComponent<
  Omit<ComponentProps<typeof Breadcrumbs.List>, 'children' | 'data-size' | 'data-color'> & {
    /** Should be one or more Breadcrumbs.Item elements */
    children?: ReactNode;
  }
> = () => null;

export const BreadcrumbsItem: FunctionComponent<
  Omit<ComponentProps<typeof Breadcrumbs.Item>, 'children' | 'data-size' | 'data-color'> & {
    /** Should be a single Breadcrumbs.Link element */
    children?: ReactNode;
  }
> = () => null;

export const BreadcrumbsLink: FunctionComponent<
  Omit<ComponentProps<typeof Breadcrumbs.Link>, 'children' | 'data-size' | 'data-color'> & {
    /** The text of the link */
    children?: ReactNode;
  }
> = () => null;
