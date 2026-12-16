import type { ComponentProps, FunctionComponent, ReactNode } from 'react';
import type { Dialog } from '../Dialog';

// Docgen only shows `children` when it has a description. These components only exist to
// add one. Omit removes React's own `children`, which has none and would hide ours.

export const DialogBlock: FunctionComponent<
  Omit<ComponentProps<typeof Dialog.Block>, 'children' | 'data-size' | 'data-color'> & {
    /** Content of the block */
    children?: ReactNode;
  }
> = () => null;
