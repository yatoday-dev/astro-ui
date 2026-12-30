/** The classes of the footer, one set for the Astro and the Svelte component. */
import type { ILink, ILinks, WidgetFooterProps } from './types';
import type { ILinkColumn } from '../LinkColumns/types';
import { cn } from '../../utils';

export const footerClasses = (
  classes: NonNullable<WidgetFooterProps['classes']>,
  containerClass?: string,
  isDark?: boolean
) => ({
  container: cn('not-prose border-t border-input py-0 md:py-0 lg:py-0', containerClass, classes.container),
  inner: cn('relative', isDark && 'dark'),
  main: cn('grid grid-cols-12 gap-4 gap-y-8 py-8 sm:gap-8 md:py-12', classes.main),
  brand: cn('col-span-12 lg:col-span-4', classes.brand),
  logo: cn('mb-2', classes.logo),
  secondary: cn('flex gap-1 text-sm', classes.secondary ?? 'text-muted-foreground'),
  secondaryLink: cn(
    'transition duration-150 ease-in-out hover:underline',
    classes.secondaryLink ?? 'hover:text-foreground'
  ),
  /** The parts of the columns, which stand in the grid beside the brand. */
  linkColumns: {
    column: cn('col-span-6 md:col-span-3 lg:col-span-2', classes.column),
    heading: classes.heading,
    list: classes.list,
    link: classes.link,
    linkActive: classes.linkActive,
    icon: classes.linkIcon,
  },
  base: cn('py-6 md:flex md:items-center md:justify-between md:py-8', classes.base),
  social: cn('-ms-2 mb-4 flex md:order-1 md:ms-4 md:mb-0', classes.social),
  socialLink: cn(
    'inline-flex items-center rounded-lg p-2.5 text-sm focus:ring-4 focus:outline-hidden',
    classes.socialLink ??
      'text-zinc-600 hover:bg-black/5 focus:ring-zinc-200 dark:text-zinc-400 dark:hover:bg-white/5 dark:focus:ring-zinc-700'
  ),
  socialIcon: cn('size-5', classes.socialIcon),
  note: cn('me-4 text-sm', classes.note ?? 'text-gray-500'),
});

/** In a footer the words of a link have always been markup. */
export const footerLink = ({ text, html, ...link }: ILink): ILink => ({ ...link, html: html ?? text });
export const footerColumns = (columns: ILinks[]): ILinkColumn[] =>
  columns.map((column) => ({ ...column, links: column.links?.map(footerLink) }));
