import cl from 'clsx/lite';
import type { DefaultProps } from '@digdir/designsystemet-react';
import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { Flex } from '../layout/Flex';
import { Grid } from '../layout/Grid';
import type { LayoutSize } from '../layout/layoutProps';
import type { descriptionListBreakpointWidths } from '../layout/layoutTokens';
import './descriptionList.css';
import './descriptionListBreakpoints.generated.css';

type DescriptionListBreakpointWidth = (typeof descriptionListBreakpointWidths)[number];

type DescriptionListBaseProps = HTMLAttributes<HTMLDListElement> & {
  /** Space between pairs in both directions when rowGap and columnGap are not set. */
  gap?: LayoutSize;
  /** Space between rows of pairs. Overrides gap. */
  rowGap?: LayoutSize;
  /** Space between columns of pairs. Overrides gap. */
  columnGap?: LayoutSize;
};

type VerticalListProps = {
  /** Whether the pairs are stacked or placed in columns. @default 'vertical' */
  listOrientation?: 'vertical';
  /** Horizontal space between the term and description, using Grid and Flex size tokens. @default 5 */
  pairGap?: LayoutSize;
  listWrapBasis?: never;
  listColumnMinWidth?: never;
  listColumnMaxWidth?: never;
  listForceVerticalBelow?: never;
};

type VerticalListHorizontalPairsProps = VerticalListProps & {
  /** Whether term and description are stacked or side by side. SVG terms always stay beside their description. @default 'horizontal' */
  pairOrientation?: 'horizontal';
  /** Sizes each text term to its own content instead of aligning descriptions across pairs. @default false */
  fluidTermWidth?: boolean;
  /** Container width below which horizontal text pairs stack. Choose from 50, 100, ..., 700. @default 300 */
  pairForceVerticalBelow?: DescriptionListBreakpointWidth;
};

type VerticalListVerticalPairsProps = VerticalListProps & {
  pairOrientation: 'vertical';
  fluidTermWidth?: never;
  pairForceVerticalBelow?: never;
};

type HorizontalListProps = {
  /** Places pairs in columns with stacked terms and descriptions. */
  listOrientation: 'horizontal';
  /** Basis for wrapping pairs onto a new row: the shared minimum column width or each pair's content width. @default 'min-width' */
  listWrapBasis?: 'min-width' | 'content';
  pairOrientation?: 'vertical';
  fluidTermWidth?: never;
  pairGap?: never;
  pairForceVerticalBelow?: never;
  /** Minimum width of each pair. Takes a CSS length. @default 'calc(350rem / 16)' */
  listColumnMinWidth?: string;
  /** Maximum width of each pair. Takes a CSS length and should be at least listColumnMinWidth. */
  listColumnMaxWidth?: string;
  /** Container width below which the list displays one pair per row. Choose from 50, 100, ..., 700. @default 400 */
  listForceVerticalBelow?: DescriptionListBreakpointWidth;
};

type DescriptionListAppearanceProps = {
  /** Sets the color palette used by circular SVG terms. */
  'data-color'?: DefaultProps['data-color'];
  /** Sets the size of the list and its descendants. */
  'data-size'?: DefaultProps['data-size'];
};

export type DescriptionListProps = DescriptionListBaseProps &
  (VerticalListHorizontalPairsProps | VerticalListVerticalPairsProps | HorizontalListProps) &
  DescriptionListAppearanceProps;

export const DescriptionList = forwardRef<HTMLDListElement, DescriptionListProps>(
  function DescriptionList(
    {
      listOrientation = 'vertical',
      listWrapBasis = 'min-width',
      pairOrientation,
      fluidTermWidth = false,
      listForceVerticalBelow = 400,
      pairForceVerticalBelow = 300,
      children,
      className,
      style,
      gap,
      rowGap,
      columnGap,
      pairGap,
      listColumnMinWidth = 'calc(350rem / 16)',
      listColumnMaxWidth,
      ...rest
    },
    ref,
  ) {
    const Layout = listOrientation === 'horizontal' && listWrapBasis === 'content' ? Flex : Grid;
    const effectivePairOrientation =
      listOrientation === 'horizontal' ? 'vertical' : (pairOrientation ?? 'horizontal');
    const listStyle: CSSProperties & {
      '--kvdsc-description-list-pair-gap'?: string;
      '--kvdsc-description-list-column-min-width'?: string;
      '--kvdsc-description-list-column-max-width'?: string;
    } = {
      '--kvdsc-description-list-pair-gap':
        pairGap === undefined ? undefined : `var(--ds-size-${pairGap})`,
      '--kvdsc-description-list-column-min-width':
        listOrientation === 'horizontal' ? listColumnMinWidth : undefined,
      '--kvdsc-description-list-column-max-width': listColumnMaxWidth,
    };

    return (
      <div
        className="kvds-description-list-container"
        data-size={rest['data-size']}
        hidden={rest.hidden}
        style={{
          ...style,
          width: style?.width ?? '100%',
        }}
      >
        <Layout
          asChild
          rowGap={rowGap ?? gap ?? 3}
          columnGap={columnGap ?? gap ?? 5}
          className={cl('kvds-description-list', className)}
        >
          <dl
            data-list-orientation={listOrientation}
            data-list-wrap-basis={listOrientation === 'horizontal' ? listWrapBasis : undefined}
            data-pair-orientation={effectivePairOrientation}
            data-fluid-term-width={
              effectivePairOrientation === 'horizontal' && fluidTermWidth ? true : undefined
            }
            data-list-force-vertical-below={
              listOrientation === 'horizontal' ? listForceVerticalBelow : undefined
            }
            data-pair-force-vertical-below={
              effectivePairOrientation === 'horizontal' ? pairForceVerticalBelow : undefined
            }
            ref={ref}
            style={listStyle}
            {...rest}
          >
            {children}
          </dl>
        </Layout>
      </div>
    );
  },
);
