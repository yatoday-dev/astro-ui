<script lang="ts">
  import type { SvelteWidgetFooterProps } from './types';
  import LinkColumns from '../LinkColumns/LinkColumns.svelte';
  import WidgetWrapper from '../WidgetWrapper/WidgetWrapper.svelte';
  import { inlineHandler } from '../LinkColumns/inline-handler';
  import { footerClasses, footerColumns, footerLink } from './classes';

  let {
    socialLinks = [],
    secondaryLinks = [],
    links = [],
    note = '',
    homeHref = '/',
    classes = {},
    containerClass,
    as = 'footer',
    isDark = false,
    theme: _theme,
    bg,
    top,
    beforeMain,
    brand,
    logo,
    subscribe,
    columns,
    afterMain,
    base,
    social,
    noteSlot,
    bottom,
    renderIcon,
    ref = $bindable(null),
    ...restProps
  }: SvelteWidgetFooterProps = $props();

  const part = $derived(footerClasses(classes, containerClass, isDark));
</script>

<WidgetWrapper
  {isDark}
  {bg}
  {as}
  before={top}
  after={bottom}
  containerClass={part.container}
  bind:ref
  {...restProps}
>
  <div class={part.inner}>
    {@render beforeMain?.()}
    <div class={part.main}>
      {#if brand}
        {@render brand()}
      {:else}
        <div class={part.brand}>
          <div class={part.logo}>
            {#if logo}
              {@render logo()}
            {:else}
              <a class="inline-block text-xl font-medium" href={homeHref}>Logo</a>
            {/if}
          </div>
          {#if secondaryLinks.length}
            <div class={part.secondary}>
              {#each secondaryLinks.map(footerLink) as { html, href, ariaLabel, onclick, attrs }, index}
                {#if index !== 0}<span> · </span>{/if}
                <a class={part.secondaryLink} {href} aria-label={ariaLabel} use:inlineHandler={onclick} {...attrs}>{@html html}</a>
              {/each}
            </div>
          {/if}
          {@render subscribe?.()}
        </div>
      {/if}
      {#if columns}
        {@render columns()}
      {:else}
        <LinkColumns
          columns={footerColumns(links)}
          look="text"
          class="contents"
          classes={part.linkColumns}
          {renderIcon}
        />
      {/if}
    </div>
    {@render afterMain?.()}
    {#if base}
      {@render base()}
    {:else}
      <div class={part.base}>
        {#if social}
          {@render social()}
        {:else if socialLinks.length}
          <ul class={part.social}>
            {#each socialLinks.map(footerLink) as { ariaLabel, href, html, icon, onclick, attrs }}
              <li>
                <a class={part.socialLink} aria-label={ariaLabel} {href} use:inlineHandler={onclick} {...attrs}>
                  {#if icon && renderIcon}
                    <span class={part.socialIcon} aria-hidden="true">{@render renderIcon(icon)}</span>
                  {/if}
                  {@html html}
                </a>
              </li>
            {/each}
          </ul>
        {/if}
        <div class={part.note}>
          {#if noteSlot}{@render noteSlot()}{:else}{@html note}{/if}
        </div>
      </div>
    {/if}
  </div>
</WidgetWrapper>
