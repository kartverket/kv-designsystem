import { forwardRef, type InputHTMLAttributes } from 'react';
import type { DefaultProps } from '../../utilities/types';
import { Input } from '../input/Input';

export type SearchInputProps = DefaultProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'readOnly' | 'type'> & {
    /**
     * Type of input. Use `text` to hide the magnifying glass.
     * @default 'search'
     */
    type?: 'text' | 'search';
  };

/**
 * The input field of Search.
 *
 * @example
 * <Search>
 *   <Search.Input aria-label="Søk" />
 * </Search>
 */
export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(function SearchInput(
  { type = 'search', ...rest },
  ref,
) {
  return <Input ref={ref} type={type} {...rest} />;
});
