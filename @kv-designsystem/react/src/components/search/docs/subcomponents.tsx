import type { ComponentProps, FunctionComponent, ReactNode } from 'react';
import type { Search } from '../Search';

// Docgen only shows `children` when it has a description. These components only exist to
// add one. Omit removes React's own `children`, which has none and would hide ours.

export const SearchInput: FunctionComponent<
  Omit<ComponentProps<typeof Search.Input>, 'data-size' | 'data-color'>
> = () => null;

export const SearchClear: FunctionComponent<
  Omit<ComponentProps<typeof Search.Clear>, 'data-size' | 'data-color'>
> = () => null;

export const SearchButton: FunctionComponent<
  Omit<ComponentProps<typeof Search.Button>, 'children' | 'data-size' | 'data-color'> & {
    /** Content of the button. Defaults to "Søk" */
    children?: ReactNode;
  }
> = () => null;
