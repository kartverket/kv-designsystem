import cl from 'clsx/lite';
import type { Size } from '@digdir/designsystemet-types';
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { useState, useEffect } from 'react';
import './header.css';
import { PublicBrand, InternalBrand } from './HeaderBrand';

type BaseHeaderProps = HTMLAttributes<HTMLElement> & {
  /**
   * Changes size for descendant Designsystemet components.
   * Select from predefined sizes.
   */
  'data-size'?: Size;
  /**
   * Automatically hides the header while scrolling down and shows it while scrolling up.
   * @default true
   */
  hideOnScroll?: boolean;
};

/**
 * The brand area supports three valid combinations
 *
 * - `variant="public"` without name/href → Kartverket full logo only
 * - `variant="public"` with name + href → full logo + divider + application link
 * - `variant="internal"` with name + href → Kartverket symbol + application link
 */
export type HeaderProps = (
  | {
      /**
       * Header variant.
       * @default 'public'
       */
      variant?: 'public';
      applicationName?: undefined;
      applicationHref?: undefined;
    }
  | {
      /**
       * Header variant.
       * @default 'public'
       */
      variant?: 'public';
      /** The name of the application, displayed in the header. */
      applicationName: string;
      /** The URL applicationName links to. */
      applicationHref: string;
    }
  | {
      /** Header variant. */
      variant: 'internal';
      /**
       * The name of the application, displayed in the header.
       * Required for the internal variant.
       */
      applicationName: string;
      /**
       * The URL applicationName links to.
       * Required for the internal variant.
       */
      applicationHref: string;
    }
) &
  BaseHeaderProps;

export const Header = forwardRef<HTMLElement, HeaderProps>(function Header(
  {
    variant = 'public',
    applicationName,
    applicationHref,
    hideOnScroll = true,
    children,
    className,
    ...rest
  },
  ref,
) {
  const [scrollState, setScrollState] = useState({ hideOnScroll, showHeader: true });
  if (scrollState.hideOnScroll !== hideOnScroll) {
    setScrollState({ hideOnScroll, showHeader: true });
  }
  const showHeader = scrollState.hideOnScroll === hideOnScroll ? scrollState.showHeader : true;

  useEffect(() => {
    if (!hideOnScroll) return;

    let lastScrollY = Math.max(0, window.scrollY);
    let directionStartY = lastScrollY;
    let direction: 'up' | 'down' | null = null;
    let isVisible = true;

    const handleScroll = () => {
      const currentScrollY = Math.max(0, window.scrollY);
      const delta = currentScrollY - lastScrollY;

      if (currentScrollY <= 75) {
        direction = null;
        directionStartY = currentScrollY;
        if (!isVisible) {
          isVisible = true;
          setScrollState({ hideOnScroll, showHeader: true });
        }
      } else if (delta !== 0) {
        const nextDirection = delta > 0 ? 'down' : 'up';
        if (nextDirection !== direction) {
          direction = nextDirection;
          directionStartY = lastScrollY;
        }

        if (Math.abs(currentScrollY - directionStartY) >= 10) {
          const shouldShow = nextDirection === 'up';
          if (isVisible !== shouldShow) {
            isVisible = shouldShow;
            setScrollState({ hideOnScroll, showHeader: shouldShow });
          }
        }
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hideOnScroll]);

  let brand: ReactNode;
  if (variant === 'internal') {
    if (applicationName && applicationHref) {
      brand = <InternalBrand applicationName={applicationName} applicationHref={applicationHref} />;
    } else {
      console.error(
        'Header: variant="internal" krever både applicationName og applicationHref. ' +
          'Faller tilbake til public-visning til begge er satt.',
      );
      brand = <PublicBrand />;
    }
  } else if (applicationName && applicationHref) {
    brand = <PublicBrand applicationName={applicationName} applicationHref={applicationHref} />;
  } else {
    brand = <PublicBrand />;
  }

  return (
    <header
      className={cl('header', className)}
      ref={ref}
      {...rest}
      data-scroll-state={hideOnScroll && !showHeader ? 'hidden' : undefined}
    >
      <div className="header-container">
        {brand}
        {children && <div className="header-content">{children}</div>}
      </div>
    </header>
  );
});
