import type { ComponentProps, FunctionComponent, ReactNode } from 'react';
import type { Card } from '../Card';

// Docgen only shows `children` when it has a description. These components only exist to
// add one. Omit removes React's own `children`, which has none and would hide ours.

export const CardBlock: FunctionComponent<
  Omit<ComponentProps<typeof Card.Block>, 'children' | 'data-size' | 'data-color'> & {
    /** Content of the block */
    children?: ReactNode;
  }
> = () => null;
