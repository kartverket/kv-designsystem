import type { ComponentProps, FunctionComponent, ReactNode } from 'react';
import type { ErrorSummary } from '../ErrorSummary';

// Docgen only shows `children` when it has a description. These components only exist to
// add one. Omit removes React's own `children`, which has none and would hide ours.

export const ErrorSummaryHeading: FunctionComponent<
  Omit<ComponentProps<typeof ErrorSummary.Heading>, 'children' | 'data-size' | 'data-color'> & {
    /** Heading text */
    children?: ReactNode;
  }
> = () => null;

export const ErrorSummaryList: FunctionComponent<
  Omit<ComponentProps<typeof ErrorSummary.List>, 'children' | 'data-size' | 'data-color'> & {
    /** Should be one or more ErrorSummary.Item elements */
    children?: ReactNode;
  }
> = () => null;

export const ErrorSummaryItem: FunctionComponent<
  Omit<ComponentProps<typeof ErrorSummary.Item>, 'children' | 'data-size' | 'data-color'> & {
    /** Should be a single ErrorSummary.Link element */
    children?: ReactNode;
  }
> = () => null;

export const ErrorSummaryLink: FunctionComponent<
  Omit<ComponentProps<typeof ErrorSummary.Link>, 'children' | 'data-size' | 'data-color'> & {
    /** The error message, linking to the field with the error */
    children?: ReactNode;
  }
> = () => null;
