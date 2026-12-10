import type { Color, Size } from '@digdir/designsystemet-types';

/**
 * Props every component forwards to its root element. Mirrors `DefaultProps` from
 * `@digdir/designsystemet-react`, which isn't exported.
 */
export type DefaultProps = {
  /**
   * Use `data-size` to change the size for descendant Designsystemet components and variables.
   *
   * Select from predefined sizes or define your own size.
   */
  'data-size'?: Size | (string & {});
  /**
   * Use `data-color` to change the color for descendant Designsystemet components and variables.
   */
  'data-color'?: Color | (string & {});
};
