import type { ComponentProps, FunctionComponent, ReactNode } from 'react';
import type { Field } from '../Field';

// Docgen only shows `children` when it has a description. These components only exist to
// add one. Omit removes React's own `children`, which has none and would hide ours.

export const FieldCounter: FunctionComponent<
  Omit<ComponentProps<typeof Field.Counter>, 'data-size' | 'data-color'>
> = () => null;

export const FieldDescription: FunctionComponent<
  Omit<ComponentProps<typeof Field.Description>, 'children' | 'data-size' | 'data-color'> & {
    /** Description text */
    children?: ReactNode;
  }
> = () => null;

export const FieldAffixes: FunctionComponent<
  Omit<ComponentProps<typeof Field.Affixes>, 'children' | 'data-size' | 'data-color'> & {
    /** Should be one or more Field.Affix elements and the form field */
    children?: ReactNode;
  }
> = () => null;

export const FieldAffix: FunctionComponent<
  Omit<ComponentProps<typeof Field.Affix>, 'children' | 'data-size' | 'data-color'> & {
    /** Content of the affix, e.g. a currency or unit */
    children?: ReactNode;
  }
> = () => null;
