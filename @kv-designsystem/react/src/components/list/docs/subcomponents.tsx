import type { ComponentProps, FunctionComponent, ReactNode } from 'react';
import type { List } from '../List';

// Docgen only shows `children` when it has a description. These components only exist to
// add one. Omit removes React's own `children`, which has none and would hide ours.

export const ListOrdered: FunctionComponent<
  Omit<ComponentProps<typeof List.Ordered>, 'children' | 'data-size' | 'data-color'> & {
    /** Should be one or more List.Item elements */
    children?: ReactNode;
  }
> = () => null;

export const ListItem: FunctionComponent<
  Omit<ComponentProps<typeof List.Item>, 'children' | 'data-size' | 'data-color'> & {
    /** Content of the list item */
    children?: ReactNode;
  }
> = () => null;
