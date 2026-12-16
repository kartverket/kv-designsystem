import type { ComponentProps, FunctionComponent, ReactNode } from 'react';
import type { Fieldset } from '../Fieldset';

// Docgen only shows `children` when it has a description. These components only exist to
// add one. Omit removes React's own `children`, which has none and would hide ours.

export const FieldsetLegend: FunctionComponent<
  Omit<ComponentProps<typeof Fieldset.Legend>, 'children' | 'data-size' | 'data-color'> & {
    /** Legend text */
    children?: ReactNode;
  }
> = () => null;

export const FieldsetDescription: FunctionComponent<
  Omit<ComponentProps<typeof Fieldset.Description>, 'children' | 'data-size' | 'data-color'> & {
    /** Description text */
    children?: ReactNode;
  }
> = () => null;
