import type { ToAction } from '../../types';
import type { WidgetWrapperProps, SvelteWidgetWrapperProps } from '../WidgetWrapper/types.ts';
import type { ILink, ILinkColumn } from '../LinkColumns/types';
import type { LinkColumnsLook } from '../LinkColumns/theme-variants';
import type { Snippet } from 'svelte';
import type { NavbarBreakpoint } from './breakpoints';

export type { ILink } from '../LinkColumns/types';

/** An item of the menu, a column of a mega panel, or a link in it. */
export interface IMenuLink extends ILink {
  links?: IMenuLink[];
  /** On an item of the menu: its `links` are columns, each with its title and its own `links`. */
  mega?: boolean;
  /**
   * Names the item's slots: `panel-<key>` replaces what its panel holds, `panel-<key>-before` and `panel-<key>-after` add to
   * it, `trigger-<key>` replaces the words in the bar. An item with a panel in a slot needs no `links`.
   */
  key?: string;
  /** How wide the panel is: as its content (`fit`) or as the whole bar (`full`). */
  width?: 'fit' | 'full';
  /** How the links of the panel are drawn. */
  look?: LinkColumnsLook;
  /** The item is a page too: its words lead to `href`, and the chevron beside them opens the panel. */
  split?: boolean;
}

/**
 * The parts of the navbar a site may give classes to. A part is its geometry and its colours: a class given here replaces the
 * colours and wins over the geometry.
 */
export type NavbarPart =
  | 'header'
  | 'container'
  | 'row'
  | 'brand'
  | 'toggle'
  | 'menu'
  | 'nav'
  | 'list'
  | 'links'
  | 'linkActive'
  | 'chevron'
  | 'foldedHeading'
  | 'panel'
  | 'dropdown'
  | 'dropdownLinks'
  | 'megaMenu'
  | 'columns'
  | 'column'
  | 'megaHeading'
  | 'linkIcon'
  | 'linkText'
  | 'linkDescription'
  | 'actions'
  | 'action'
  | 'darkMode'
  | 'darkModeIcon'
  | 'pinned'
  | 'unpinned';

/** The words nobody sees but a screen reader says. */
export interface NavbarLabels {
  /** The menu itself. */
  nav?: string;
  /** The button that shows the folded menu. */
  toggle?: string;
  /** The button that changes the theme. */
  theme?: string;
  /** The chevron of a `split` item, `{text}` standing for its words. */
  panel?: string;
}

export type WidgetNavbarProps = {
  links?: IMenuLink[];
  actions?: ToAction[];
  isSticky?: boolean;
  isDark?: boolean;
  showToggleTheme?: boolean;
  initialMode?: 'light' | 'dark' | 'system' | 'light:only' | 'dark:only';
  position?: 'center' | 'left' | 'right';
  /**
   * The width from which the links are laid out in a row; below it they fold into the menu behind the burger. Defaults to
   * `md`. A site with many links takes a wider one, e.g. `lg`.
   */
  breakpoint?: NavbarBreakpoint;
  /** `dropdown`: each item opens a panel of its own. `flyout`: one panel moves and changes its size from item to item. */
  panels?: 'dropdown' | 'flyout';
  /** The panels in the folded menu: all of them open, or each closed until its item is pressed. */
  foldedPanels?: 'open' | 'closed';
  labels?: NavbarLabels;
  classes?: Partial<Record<NavbarPart, string>>;
  /** How far the page is scrolled before a sticky header takes the `pinned` classes. */
  scrollOffset?: number;
  /** The same as `labels.toggle`. */
  toggleMenuLabel?: string;
  /** The content of the slots as markup by their names, from a component that wraps this one and passes its own on. */
  slots?: Record<string, string>;
} & Omit<WidgetWrapperProps, 'classes'>;

export type SvelteWidgetNavbarProps = Omit<WidgetNavbarProps, 'slots' | 'bg'> &
  Omit<SvelteWidgetWrapperProps, 'classes'> & {
    logo?: Snippet;
    toggleMenu?: Snippet;
    quickActions?: Snippet;
    foldedMenu?: Snippet;
    actionsSlot?: Snippet;
    top?: Snippet;
    bottom?: Snippet;
    /** Draws the words of an item in the bar; the second argument draws the usual ones. */
    trigger?: Snippet<[IMenuLink, Snippet]>;
    /** Draws what an item's panel holds; the second argument draws its columns. An item without `links` needs a `key` for it. */
    panel?: Snippet<[IMenuLink, Snippet]>;
    /** Draws an icon by its name: Svelte has no `astro-icon`. */
    renderIcon?: Snippet<[string]>;
  };

/** The columns of a panel: those of a mega panel with their titles, or the links of a plain one in a single column. */
export const panelColumns = ({ links = [], mega }: IMenuLink): ILinkColumn[] =>
  mega ? links.map(({ text, href, icon, links: rows }) => ({ title: text, href, icon, links: rows })) : [{ links }];
