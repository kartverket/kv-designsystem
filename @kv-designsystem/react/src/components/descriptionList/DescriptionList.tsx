import cl from 'clsx/lite';
import type { DefaultProps } from '@digdir/designsystemet-react';
import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { Grid } from '../layout/Grid';
import type { LayoutItemMinWidth, LayoutSize } from '../layout/layoutProps';
import type { descriptionListBreakpointWidths } from '../layout/layoutTokens';
import './descriptionList.css';
import './descriptionListBreakpoints.generated.css';

type DescriptionListBreakpointWidth = (typeof descriptionListBreakpointWidths)[number];

export type DescriptionListProps = HTMLAttributes<HTMLDListElement> & {
  /** Sets the color palette used by circular SVG terms. */
  'data-color'?: DefaultProps['data-color'];
  /** Sets the size of the list and its descendants. */
  'data-size'?: DefaultProps['data-size'];
  /**
   * Whether each pair is stacked or placed side by side in the list.
   * @default 'vertical'
   */
  listOrientation?: 'vertical' | 'horizontal';
  /**
   * Whether the term and description within each pair are stacked or side by side.
   * SVG terms always stay beside their description.
   * @default 'horizontal'
   */
  pairOrientation?: 'vertical' | 'horizontal';
  /**
   * Sizes each text term to its own content instead of aligning descriptions across pairs.
   * Only applies when pairOrientation is horizontal.
   * @default false
   */
  fluidTermWidth?: boolean;
  /** Space between pairs in both directions when rowGap and columnGap are not set. */
  gap?: LayoutSize;
  /** Space between rows of pairs. Overrides gap. */
  rowGap?: LayoutSize;
  /** Space between columns of pairs. Overrides gap. */
  columnGap?: LayoutSize;
  /**
   * Horizontal space between the term and description, using the same size tokens as Grid and Flex.
   * @default 5
   */
  pairGap?: LayoutSize;
  /**
   * Preferred minimum width of each column in a horizontal list with stacked or fluid pairs.
   * Horizontal text pairs without fluidTermWidth use termWidth, descriptionMinWidth and pairGap instead.
   * Uses the same values as Grid itemMinWidth.
   * @default 350
   */
  listColumnMinWidth?: LayoutItemMinWidth;
  /**
   * Container width below which a horizontal list displays one pair per row.
   * Choose from 50, 100, ..., 700 (650 and 700 are not available for Grid itemMinWidth).
   * @default 400
   */
  listForceVerticalBelow?: DescriptionListBreakpointWidth;
  /**
   * Preferred width of a text term in horizontal pairs of a horizontal list when fluidTermWidth is false.
   * Shrinks when space is limited.
   * Takes a CSS length.
   * @default '11rem'
   */
  termWidth?: string;
  /** Minimum width of a description in horizontal pairs of a horizontal list. Takes a CSS length. */
  descriptionMinWidth?: string;
  /**
   * Container width below which horizontal text pairs stack their term and description.
   * SVG terms stay beside their description.
   * Choose from 50, 100, ..., 700 (650 and 700 are not available for Grid itemMinWidth).
   * @default 300
   */
  pairForceVerticalBelow?: DescriptionListBreakpointWidth;
};

export const DescriptionList = forwardRef<HTMLDListElement, DescriptionListProps>(
  function DescriptionList(
    {
      listOrientation = 'vertical',
      pairOrientation = 'horizontal',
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
      termWidth,
      descriptionMinWidth,
      listColumnMinWidth = 350,
      ...rest
    },
    ref,
  ) {
    const listStyle: CSSProperties & {
      '--kvdsc-description-list-pair-gap'?: string;
      '--kvdsc-description-list-term-width'?: string;
      '--kvdsc-description-list-description-min-width'?: string;
    } = {
      '--kvdsc-description-list-pair-gap':
        pairGap === undefined ? undefined : `var(--ds-size-${pairGap})`,
      '--kvdsc-description-list-term-width': termWidth,
      '--kvdsc-description-list-description-min-width': descriptionMinWidth,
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
        <Grid
          asChild
          itemMinWidth={listOrientation === 'horizontal' ? listColumnMinWidth : undefined}
          rowGap={rowGap ?? gap ?? 3}
          columnGap={columnGap ?? gap ?? 5}
          className={cl('kvds-description-list', className)}
        >
          <dl
            data-list-orientation={listOrientation}
            data-pair-orientation={pairOrientation}
            data-fluid-term-width={fluidTermWidth || undefined}
            data-list-force-vertical-below={listForceVerticalBelow}
            data-pair-force-vertical-below={pairForceVerticalBelow}
            ref={ref}
            style={listStyle}
            {...rest}
          >
            {children}
          </dl>
        </Grid>
      </div>
    );
  },
);
