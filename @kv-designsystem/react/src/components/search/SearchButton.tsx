import { forwardRef, type ReactNode } from 'react';
import { Button, type ButtonProps } from '../button/Button';

export type SearchButtonProps = Omit<ButtonProps, 'variant' | 'children'> & {
  /**
   * Variant of the button
   * @default 'primary'
   */
  variant?: 'primary' | 'secondary';
  /**
   * Content of the button
   * @default 'Søk'
   */
  children?: ReactNode;
};

/**
 * Submit button placed next to the input.
 *
 * @example
 * <Search>
 *   <Search.Input aria-label="Søk" />
 *   <Search.Button>Søk</Search.Button>
 * </Search>
 */
// Typed with ButtonProps, not SearchButtonProps, like Designsystemet did, so `variant="tertiary"` still compiles.
export const SearchButton = forwardRef<HTMLButtonElement, ButtonProps>(function SearchButton(
  { children = 'Søk', ...rest },
  ref,
) {
  return (
    <Button ref={ref} type="submit" {...rest}>
      {children}
    </Button>
  );
});
