import type { ComponentProps, FunctionComponent, ReactNode } from 'react';
import type { Table } from '../Table';

// Docgen only shows `children` when it has a description. These components only exist to
// add one. Omit removes React's own `children`, which has none and would hide ours.

export const TableHead: FunctionComponent<
  Omit<ComponentProps<typeof Table.Head>, 'children' | 'data-size' | 'data-color'> & {
    /** Should be one or more Table.Row elements */
    children?: ReactNode;
  }
> = () => null;

export const TableBody: FunctionComponent<
  Omit<ComponentProps<typeof Table.Body>, 'children' | 'data-size' | 'data-color'> & {
    /** Should be one or more Table.Row elements */
    children?: ReactNode;
  }
> = () => null;

export const TableFoot: FunctionComponent<
  Omit<ComponentProps<typeof Table.Foot>, 'children' | 'data-size' | 'data-color'> & {
    /** Should be one or more Table.Row elements */
    children?: ReactNode;
  }
> = () => null;

export const TableRow: FunctionComponent<
  Omit<ComponentProps<typeof Table.Row>, 'children' | 'data-size' | 'data-color'> & {
    /** Should be one or more Table.Cell or Table.HeaderCell elements */
    children?: ReactNode;
  }
> = () => null;

export const TableHeaderCell: FunctionComponent<
  Omit<ComponentProps<typeof Table.HeaderCell>, 'children' | 'data-size' | 'data-color'> & {
    /** The content of the header cell */
    children?: ReactNode;
  }
> = () => null;

export const TableCell: FunctionComponent<
  Omit<ComponentProps<typeof Table.Cell>, 'children' | 'data-size' | 'data-color'> & {
    /** The content of the cell */
    children?: ReactNode;
  }
> = () => null;
