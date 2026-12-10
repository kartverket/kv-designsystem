// Registers the <ds-suggestion> custom element, which clears the input and toggles Search.Clear
import '@digdir/designsystemet-web';
import type { DSSuggestionElement } from '@digdir/designsystemet-web';
import cl from 'clsx/lite';
import { forwardRef, type HTMLAttributes } from 'react';
import type { DefaultProps } from '../../utilities/types';

export type SearchProps = DefaultProps & HTMLAttributes<DSSuggestionElement>;

/**
 * Search field with an optional clear button and search button.
 *
 * Ported from Designsystemet 1.x, which removes Search in 2.0. Built on `<ds-suggestion>`
 * and its `.ds-suggestion` styles, which Designsystemet keeps in 2.0.
 *
 * @example with button
 * <Search>
 *   <Search.Input aria-label="Søk" />
 *   <Search.Clear />
 *   <Search.Button />
 * </Search>
 *
 * @example with icon
 * <Search>
 *   <Search.Input aria-label="Søk" />
 *   <Search.Clear />
 * </Search>
 */
export const Search = forwardRef<DSSuggestionElement, SearchProps>(function Search(
  { className, ...rest },
  ref,
) {
  return (
    <ds-suggestion
      ref={ref}
      // `ds-suggestion` carries the styles. `ds-search` is kept for consumers that target it.
      // `class`, since React doesn't translate `className` on custom elements.
      class={cl('ds-suggestion ds-search', className)}
      suppressHydrationWarning // <ds-suggestion> adds attributes on the client
      {...rest}
    />
  );
});
