import { Search as SearchRoot } from './Search';
import { SearchButton } from './SearchButton';
import { SearchClear } from './SearchClear';
import { SearchInput } from './SearchInput';

type SearchComponent = typeof SearchRoot & {
  /** Input field of Search */
  Input: typeof SearchInput;
  /** Clear button, shown while the input has a value */
  Clear: typeof SearchClear;
  /** Submit button placed next to the input */
  Button: typeof SearchButton;
};

// Object.assign lets Search.Input, Search.Clear and Search.Button be used as subcomponents
const Search: SearchComponent = Object.assign(SearchRoot, {
  Input: SearchInput,
  Clear: SearchClear,
  Button: SearchButton,
});

Search.displayName = 'Search';
Search.Input.displayName = 'Search.Input';
Search.Clear.displayName = 'Search.Clear';
Search.Button.displayName = 'Search.Button';

export type { SearchProps } from './Search';
export type { SearchButtonProps } from './SearchButton';
export type { SearchClearProps } from './SearchClear';
export type { SearchInputProps } from './SearchInput';
export { Search };
