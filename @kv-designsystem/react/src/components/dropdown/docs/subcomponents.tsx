import type { ComponentProps, FunctionComponent, ReactNode } from 'react';
import type { Dropdown } from '../Dropdown';

// Docgen only shows `children` when it has a description. These components only exist to
// add one. Omit removes React's own `children`, which has none and would hide ours.

export const DropdownHeading: FunctionComponent<
  Omit<ComponentProps<typeof Dropdown.Heading>, 'children' | 'data-size' | 'data-color'> & {
    /** Heading text */
    children?: ReactNode;
  }
> = () => null;

export const DropdownList: FunctionComponent<
  Omit<ComponentProps<typeof Dropdown.List>, 'children' | 'data-size' | 'data-color'> & {
    /** Should be one or more Dropdown.Item elements */
    children?: ReactNode;
  }
> = () => null;

export const DropdownItem: FunctionComponent<
  Omit<ComponentProps<typeof Dropdown.Item>, 'children' | 'data-size' | 'data-color'> & {
    /** Should be a single Dropdown.Button */
    children?: ReactNode;
  }
> = () => null;

export const DropdownButton: FunctionComponent<
  Omit<ComponentProps<typeof Dropdown.Button>, 'children' | 'data-size' | 'data-color'> & {
    /** Content of the button */
    children?: ReactNode;
  }
> = () => null;
