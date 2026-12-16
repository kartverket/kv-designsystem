import type { ComponentProps, FunctionComponent, ReactNode } from 'react';
import type { Details } from '../Details';

// Docgen only shows `children` when it has a description. These components only exist to
// add one. Omit removes React's own `children`, which has none and would hide ours.

export const DetailsSummary: FunctionComponent<
  Omit<ComponentProps<typeof Details.Summary>, 'data-size' | 'data-color'>
> = () => null;

export const DetailsContent: FunctionComponent<
  Omit<ComponentProps<typeof Details.Content>, 'children' | 'data-size' | 'data-color'> & {
    /** Content shown when expanded */
    children?: ReactNode;
  }
> = () => null;
