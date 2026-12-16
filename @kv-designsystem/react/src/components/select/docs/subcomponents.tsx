import type { ComponentProps, FunctionComponent, ReactNode } from 'react';
import type { Select } from '../Select';

// Docgen only shows `children` when it has a description. These components only exist to
// add one. Omit removes React's own `children`, which has none and would hide ours.

export const SelectOption: FunctionComponent<
  Omit<ComponentProps<typeof Select.Option>, 'children' | 'data-size' | 'data-color'> & {
    /** Text for this option. Can be omitted if both `label` and `value` is set */
    children?: ReactNode;
  }
> = () => null;

export const SelectOptgroup: FunctionComponent<
  Omit<ComponentProps<typeof Select.Optgroup>, 'children' | 'data-size' | 'data-color'> & {
    /** Should be one or more `Select.Option` elements */
    children?: ReactNode;
  }
> = () => null;
