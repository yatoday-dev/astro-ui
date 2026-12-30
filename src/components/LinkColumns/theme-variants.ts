/**
 * The looks of a column of links. A part is its geometry (`parts`) and its colours (`colors`): a class the caller gives for
 * the part replaces its colours and wins over its geometry. `linkActive` is added to `link` on the page that is open.
 */
const linkColumnsLooks = {
  rows: {
    parts: {
      column: '',
      heading: 'mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase',
      headingIcon: 'size-4',
      list: 'flex flex-col',
      link: 'flex items-center gap-2 rounded-md px-3 py-2',
      linkActive: '',
      icon: 'size-4 shrink-0',
      text: '',
      description: 'text-xs leading-snug font-normal normal-case',
    },
    colors: {
      heading: 'text-foreground/50',
      link: 'hover:bg-black/10 hover:text-link dark:hover:bg-white/10 dark:hover:text-white',
      icon: 'opacity-70',
      description: 'text-muted-foreground',
    },
  },
  tiles: {
    parts: {
      column: '',
      heading: 'mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase',
      headingIcon: 'size-4',
      list: 'flex flex-col',
      link: 'group -mx-2 flex items-start gap-3 rounded-md px-2 py-2',
      linkActive: '',
      icon: 'mt-0.5 size-8 shrink-0 rounded-md p-1.75',
      text: 'leading-tight font-medium',
      description: 'mt-0.5 text-xs leading-snug font-normal normal-case',
    },
    colors: {
      heading: 'text-foreground/50',
      link: 'hover:bg-black/10 hover:text-link dark:hover:bg-white/10 dark:hover:text-white',
      icon: 'bg-foreground/6 text-foreground/70 group-hover:bg-foreground/10',
      description: 'text-muted-foreground',
    },
  },
  text: {
    parts: {
      column: '',
      heading: 'mb-2 flex items-center gap-1.5 font-medium',
      headingIcon: 'size-4',
      list: 'flex flex-col gap-2 pb-2 text-sm',
      link: 'inline-flex items-start gap-1.5 transition duration-150 ease-in-out hover:underline',
      linkActive: '',
      icon: 'mt-0.5 size-4 shrink-0',
      text: '',
      description: 'text-xs',
    },
    colors: {
      heading: 'text-foreground',
      link: 'text-muted-foreground hover:text-foreground',
      icon: '',
      description: 'text-muted-foreground',
    },
  },
} as const;

export type LinkColumnsLook = keyof typeof linkColumnsLooks;
export type LinkColumnsPart = keyof (typeof linkColumnsLooks)['rows']['parts'];

/** The classes of every part of a look, with the caller's own. */
export const linkColumnsClasses = (
  look: LinkColumnsLook,
  classes: Partial<Record<LinkColumnsPart, string>>,
  cn: (...classes: (string | undefined)[]) => string
): Record<LinkColumnsPart, string> => {
  const { parts, colors } = linkColumnsLooks[look];
  const colorOf: Partial<Record<LinkColumnsPart, string>> = colors;

  return Object.fromEntries(
    (Object.keys(parts) as LinkColumnsPart[]).map((part) => [part, cn(parts[part], classes[part] ?? colorOf[part])])
  ) as Record<LinkColumnsPart, string>;
};

export default linkColumnsLooks;
