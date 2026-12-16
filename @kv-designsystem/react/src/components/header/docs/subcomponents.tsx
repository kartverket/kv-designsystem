import type { ComponentProps, FunctionComponent } from 'react';
import type { Header } from '..';

export const HeaderNav: FunctionComponent<
  Omit<ComponentProps<typeof Header.Nav>, 'data-size' | 'data-color'>
> = () => null;

export const HeaderNavItem: FunctionComponent<
  Omit<ComponentProps<typeof Header.NavItem>, 'data-size' | 'data-color'>
> = () => null;

export const HeaderActionsList: FunctionComponent<
  Omit<ComponentProps<typeof Header.ActionsList>, 'data-size' | 'data-color'>
> = () => null;

export const HeaderSearchButton: FunctionComponent<
  Omit<ComponentProps<typeof Header.SearchButton>, 'data-size' | 'data-color'>
> = () => null;

export const HeaderSearchPopover: FunctionComponent<
  Omit<ComponentProps<typeof Header.SearchPopover>, 'data-size' | 'data-color'>
> = () => null;

export const HeaderMenuButton: FunctionComponent<
  Omit<ComponentProps<typeof Header.MenuButton>, 'data-size' | 'data-color'>
> = () => null;

export const HeaderMenu: FunctionComponent<
  Omit<ComponentProps<typeof Header.Menu>, 'data-size' | 'data-color'>
> = () => null;
