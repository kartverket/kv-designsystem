import { forwardRef, type ButtonHTMLAttributes } from 'react';
import type { DefaultProps } from '../../utilities/types';

// No children: the icon is drawn with CSS
export type SearchClearProps = Omit<
  DefaultProps & ButtonHTMLAttributes<HTMLButtonElement>,
  'aria-label'
> & {
  /**
   * Screen reader label of the clear button
   * @deprecated Use `data-sr-clear` on Search or `--dsc-suggestion-sr-clear` to set the label.
   */
  'aria-label'?: string;
};

/**
 * Clear button, shown while the input has a value.
 *
 * @example
 * <Search>
 *   <Search.Input aria-label="Søk" />
 *   <Search.Clear />
 * </Search>
 */
export const SearchClear = forwardRef<HTMLButtonElement, SearchClearProps>(
  function SearchClear(rest, ref) {
    return (
      <button
        hidden // <ds-suggestion> shows it once the input has a value
        ref={ref}
        type="reset"
        suppressHydrationWarning // <ds-suggestion> adds attributes on the client
        {...rest}
      />
    );
  },
);
