import type { ComponentProps, FunctionComponent, ReactNode } from 'react';
import type { Tabs } from '../Tabs';

// Docgen only shows `children` when it has a description. These components only exist to
// add one. Omit removes React's own `children`, which has none and would hide ours.

export const TabsList: FunctionComponent<
  Omit<ComponentProps<typeof Tabs.List>, 'children' | 'data-size' | 'data-color'> & {
    /** Should be one or more Tabs.Tab elements */
    children?: ReactNode;
  }
> = () => null;

export const TabsTab: FunctionComponent<
  Omit<ComponentProps<typeof Tabs.Tab>, 'children' | 'data-size' | 'data-color'> & {
    /** Label of the tab */
    children?: ReactNode;
  }
> = () => null;

export const TabsPanel: FunctionComponent<
  Omit<ComponentProps<typeof Tabs.Panel>, 'children' | 'data-size' | 'data-color'> & {
    /** Content shown when the tab is selected */
    children?: ReactNode;
  }
> = () => null;
