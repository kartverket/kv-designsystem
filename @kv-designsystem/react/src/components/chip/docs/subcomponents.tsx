import type { ComponentProps, FunctionComponent, ReactNode } from 'react';
import type { Chip } from '../Chip';

// Docgen only shows `children` when it has a description. These components only exist to
// add one. Omit removes React's own `children`, which has none and would hide ours.

export const ChipButton: FunctionComponent<
  Omit<ComponentProps<typeof Chip.Button>, 'children' | 'data-size' | 'data-color'> & {
    /** Text of the chip */
    children?: ReactNode;
  }
> = () => null;

export const ChipCheckbox: FunctionComponent<
  Omit<ComponentProps<typeof Chip.Checkbox>, 'children' | 'data-size' | 'data-color'> & {
    /** Text of the chip */
    children?: ReactNode;
  }
> = () => null;

export const ChipRemovable: FunctionComponent<
  Omit<ComponentProps<typeof Chip.Removable>, 'children' | 'data-size' | 'data-color'> & {
    /** Text of the chip */
    children?: ReactNode;
  }
> = () => null;
