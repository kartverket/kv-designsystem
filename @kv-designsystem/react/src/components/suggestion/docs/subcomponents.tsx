import type { ComponentProps, FunctionComponent, ReactNode } from 'react';
import type { Suggestion } from '../Suggestion';

// Docgen only shows `children` when it has a description. These components only exist to
// add one. Omit removes React's own `children`, which has none and would hide ours.

export const SuggestionInput: FunctionComponent<
  Omit<ComponentProps<typeof Suggestion.Input>, 'data-size' | 'data-color'>
> = () => null;

export const SuggestionClear: FunctionComponent<
  Omit<ComponentProps<typeof Suggestion.Clear>, 'data-size' | 'data-color'>
> = () => null;

export const SuggestionToggle: FunctionComponent<
  Omit<ComponentProps<typeof Suggestion.Toggle>, 'data-size' | 'data-color'>
> = () => null;

export const SuggestionList: FunctionComponent<
  Omit<ComponentProps<typeof Suggestion.List>, 'children' | 'data-size' | 'data-color'> & {
    /** Should be one or more Suggestion.Option elements, and optionally a Suggestion.Empty */
    children?: ReactNode;
  }
> = () => null;

export const SuggestionOption: FunctionComponent<
  Omit<ComponentProps<typeof Suggestion.Option>, 'children' | 'data-size' | 'data-color'> & {
    /** Text for this option */
    children?: ReactNode;
  }
> = () => null;

export const SuggestionEmpty: FunctionComponent<
  Omit<ComponentProps<typeof Suggestion.Empty>, 'children' | 'data-size' | 'data-color'> & {
    /** Text shown when no options match */
    children?: ReactNode;
  }
> = () => null;
