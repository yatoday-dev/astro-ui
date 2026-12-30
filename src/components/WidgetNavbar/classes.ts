/** The classes of the navbar, one set for the Astro and the Svelte component. */
import type { WidgetNavbarProps } from './types';
import navbarBreakpoints from './breakpoints';
import { cn } from '../../utils';

type Options = Required<Pick<WidgetNavbarProps, 'breakpoint' | 'panels' | 'foldedPanels' | 'position' | 'classes'>> &
  Pick<WidgetNavbarProps, 'isSticky' | 'isDark' | 'class' | 'containerClass'>;

export const navbarClasses = ({
  breakpoint,
  panels,
  foldedPanels,
  position,
  classes,
  isSticky,
  isDark,
  class: className,
  containerClass,
}: Options) => {
  const bp = navbarBreakpoints[breakpoint];
  const isFlyout = panels === 'flyout';
  const isOpenFolded = foldedPanels === 'open';
  const pinned = classes.pinned ?? bp.pinned;
  const unpinned = classes.unpinned ?? '';
  const link = cn(
    'flex items-center px-4 py-3 whitespace-nowrap',
    classes.links ?? 'hover:text-link dark:hover:text-white'
  );
  const heading = classes.megaHeading ?? 'text-foreground/50';

  return {
    pinned,
    unpinned,
    foldQuery: bp.foldQuery,
    header: cn(
      isSticky ? 'sticky' : 'relative',
      '-top-px z-40 w-full flex-none transition-opacity ease-in-out data-menu-open:bg-background',
      isDark && 'dark',
      className,
      classes.header,
      unpinned
    ),
    container: cn('max-w-7xl py-0 2xl:max-w-screen-2xl md:mx-auto md:py-0 lg:py-0', containerClass, classes.container),
    row: cn('relative mx-auto w-full py-3', position === 'center' ? bp.rowCenter : bp.row, classes.row),
    brand: cn('flex items-center justify-between', position === 'right' && 'me-auto', classes.brand),
    toggle: cn(bp.toggle, classes.toggle),
    menu: cn(bp.menu, classes.menu),
    foldedMenu: cn(bp.folded, 'min-h-0 flex-1 overflow-y-auto overscroll-contain'),
    /**
     * The links, when the folded menu has a content of its own, are for the bar alone. Importantly so, both ways: the sites
     * made from the template carry a script that puts `hidden` on the `nav` of the header whenever a page is shown.
     */
    nav: (hasFoldedMenu: boolean) => cn(bp.nav, hasFoldedMenu ? bp.navHidden : bp.navShown, classes.nav),
    list: cn(bp.list, !isFlyout && bp.words, classes.list),
    /** The flyout is a box of its own and writes as the page does; a dropdown writes as the bar it hangs from. */
    head: cn('flex items-center', isFlyout && bp.words),
    link: (isCurrent?: boolean, isSplit?: boolean) =>
      cn(link, isSplit && bp.splitLink, isCurrent && ['link-active', classes.linkActive]),
    foldedHeading: cn(
      bp.folded,
      'px-4 py-3 whitespace-nowrap',
      isFlyout && ['text-base font-semibold tracking-wider uppercase', heading],
      classes.foldedHeading
    ),
    trigger: (isSplit?: boolean) =>
      cn('group w-full cursor-pointer gap-0.5', link, isSplit && bp.splitTrigger, isOpenFolded && bp.unfolded),
    chevron: cn(isOpenFolded && bp.unfoldedIcon, bp.chevron, classes.chevron),
    panel: (width: 'fit' | 'full', isMega?: boolean) =>
      cn(
        bp.panel,
        !isOpenFolded && bp.panelClosed,
        width === 'full' ? bp.panelFull : bp.panelFit,
        isFlyout ? bp.flyout : bp.dropdown,
        (isMega || isFlyout ? classes.megaMenu : classes.dropdown) ?? bp.surface,
        classes.panel
      ),
    columns: (width: 'fit' | 'full', isMega?: boolean) => {
      if (isMega) return cn(width === 'full' ? bp.columnsFull : bp.columnsFit, classes.columns);

      return isFlyout ? bp.flyoutRows : bp.dropdownRows;
    },
    /** The parts of the columns themselves. */
    linkColumns: (isMega?: boolean) => ({
      column: cn(isMega && bp.column, classes.column),
      heading,
      link: cn(
        !isMega && !isFlyout && 'rounded-sm px-5',
        classes.dropdownLinks ?? 'hover:bg-black/10 hover:text-link dark:hover:bg-white/10 dark:hover:text-white'
      ),
      linkActive: classes.linkActive,
      icon: classes.linkIcon,
      text: classes.linkText,
      description: classes.linkDescription,
    }),
    actions: cn(bp.actions, position === 'left' && bp.actionsEnd, classes.actions),
    actionsInner: bp.actionsInner,
    darkMode: classes.darkMode,
    darkModeIcon: cn(bp.darkModeIcon, classes.darkModeIcon),
    action: (own?: string | null) => cn(bp.action, classes.action, own),
  };
};
