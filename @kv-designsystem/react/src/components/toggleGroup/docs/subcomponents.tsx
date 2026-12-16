import type { ComponentProps, FunctionComponent, ReactNode } from 'react';
import type { ToggleGroup } from '../ToggleGroup';

// Docgen only shows `children` when it has a description. These components only exist to
// add one. Omit removes React's own `children`, which has none and would hide ours.

export const ToggleGroupItem: FunctionComponent<
  Omit<ComponentProps<typeof ToggleGroup.Item>, 'children' | 'data-size' | 'data-color'> & {
    /** Content of the item: text, an icon or both */
    children?: ReactNode;
  }
> = () => null;
