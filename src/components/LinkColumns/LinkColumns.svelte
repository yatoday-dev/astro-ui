<script lang="ts">
  import type { SvelteLinkColumnsProps } from './types';
  import { cn, isCurrentPath } from '../../utils';
  import { inlineHandler } from './inline-handler';
  import { linkColumnsClasses } from './theme-variants';

  let {
    columns = [],
    look = 'rows',
    class: className,
    classes = {},
    renderIcon,
    ...rest
  }: SvelteLinkColumnsProps = $props();

  const part = $derived(linkColumnsClasses(look, classes, cn));
  const pathname = typeof window === 'undefined' ? '' : window.location.pathname;
</script>

<div class={cn(className)} {...rest}>
  {#each columns as { title, href, icon, links = [] }}
    <div class={part.column}>
      {#if title}
        <svelte:element
          this={href ? 'a' : 'p'}
          {href}
          class={cn(href && 'hover:text-link', part.heading)}
        >
          {#if icon && renderIcon}
            <span class={part.headingIcon} aria-hidden="true">{@render renderIcon(icon)}</span>
          {/if}
          {title}
        </svelte:element>
      {/if}
      {#if links.length > 0}
        <ul class={part.list}>
          {#each links as link}
            {@const isCurrent = link.active ?? isCurrentPath(link.href, pathname)}
            <li>
              <a
                href={link.href}
                aria-label={link.ariaLabel}
                aria-current={isCurrent ? 'page' : undefined}
                class={cn(part.link, isCurrent && ['link-active', part.linkActive])}
                use:inlineHandler={link.onclick}
                {...link.attrs}
              >
                {#if link.icon && renderIcon}
                  <span class={part.icon} aria-hidden="true">{@render renderIcon(link.icon)}</span>
                {/if}
                <span class="flex min-w-0 flex-col">
                  <span class={part.text}>
                    {#if link.html}{@html link.html}{:else}{link.text}{/if}
                  </span>
                  {#if link.description}
                    <span class={part.description}>{link.description}</span>
                  {/if}
                </span>
              </a>
            </li>
          {/each}
        </ul>
      {/if}
    </div>
  {/each}
</div>
