<script lang="ts">
  import type { IMenuLink, SvelteWidgetNavbarProps } from './types';
  import './navbar.css';
  import { onMount } from 'svelte';
  import Button from '../Button/Button.svelte';
  import DarkMode from '../DarkMode/DarkMode.svelte';
  import LinkColumns from '../LinkColumns/LinkColumns.svelte';
  import WidgetWrapper from '../WidgetWrapper/WidgetWrapper.svelte';
  import { inlineHandler } from '../LinkColumns/inline-handler';
  import ToggleMenu from './ToggleMenu.svelte';
  import { navbarClasses } from './classes';
  import { setupNavbar } from './navbar';
  import { panelColumns } from './types';
  import { isCurrentPath } from '../../utils';

  let {
    id = 'header',
    links = [],
    actions = [],
    isSticky = false,
    isDark = false,
    showToggleTheme = false,
    initialMode = 'system',
    position = 'center',
    breakpoint = 'md',
    panels = 'dropdown',
    foldedPanels = 'open',
    labels = {},
    classes = {},
    scrollOffset = 60,
    as = 'header',
    toggleMenuLabel = 'Toggle Menu',
    class: className,
    containerClass,
    bg,
    top,
    bottom,
    logo,
    toggleMenu,
    quickActions,
    foldedMenu,
    actionsSlot,
    trigger,
    panel,
    renderIcon,
    ref = $bindable(null),
    ...restProps
  }: SvelteWidgetNavbarProps = $props();

  const part = $derived(
    navbarClasses({
      breakpoint,
      panels,
      foldedPanels,
      position,
      classes,
      isSticky,
      isDark,
      class: className as string | undefined,
      containerClass,
    })
  );
  const menuId = $derived(`${id}-menu`);
  const pathname = typeof window === 'undefined' ? '' : window.location.pathname;
  const hasPanel = (item: IMenuLink) => !!(item.links?.length || (panel && item.key));
  const isCurrent = (item: IMenuLink) => item.active ?? isCurrentPath(item.href, pathname);
  const widthOf = (item: IMenuLink) => item.width ?? (item.mega && panels === 'dropdown' ? 'full' : 'fit');

  onMount(() => (ref ? setupNavbar(ref) : undefined));
</script>

{#snippet words(item: IMenuLink)}
  {#snippet usual()}
    {#if item.icon && renderIcon}
      <span class="me-1 size-4" aria-hidden="true">{@render renderIcon(item.icon)}</span>
    {/if}
    {#if item.html}{@html item.html}{:else}{item.text}{/if}
  {/snippet}
  {#if trigger}{@render trigger(item, usual)}{:else}{@render usual()}{/if}
{/snippet}

<WidgetWrapper
  {id}
  {isDark}
  {bg}
  {as}
  before={top}
  after={bottom}
  class={part.header}
  containerClass={part.container}
  bind:ref
  data-yt-navbar
  data-panels={panels}
  data-yt-sticky-header={isSticky ? '' : undefined}
  data-scroll-offset={scrollOffset}
  data-fold-query={part.foldQuery}
  data-pinned-classes={part.pinned}
  data-unpinned-classes={part.unpinned}
  {...restProps}
>
  <div class={part.row} data-yt-navbar-row>
    <div class={part.brand}>
      {#if logo}{@render logo()}{:else}<span>Logo</span>{/if}
      <div class={part.toggle}>
        {@render quickActions?.()}
        {#if toggleMenu}
          {@render toggleMenu()}
        {:else}
          <ToggleMenu label={labels.toggle ?? toggleMenuLabel} controls={menuId} />
        {/if}
      </div>
    </div>

    <div id={menuId} popover="auto" class={part.menu} data-yt-navbar-menu>
      {#if foldedMenu}<div class={part.foldedMenu}>{@render foldedMenu()}</div>{/if}
      <nav class={part.nav(!!foldedMenu)} aria-label={labels.nav ?? 'Main navigation'}>
        <ul class={part.list}>
          {#each links as item, index}
            {@const panelId = `${id}-panel-${item.key ?? index}`}
            {@const width = widthOf(item)}
            <li data-yt-navbar-item>
              <div class={part.head} data-yt-navbar-head>
                {#if hasPanel(item) && !item.split && foldedPanels === 'open'}
                  <p class={part.foldedHeading}>{@render words(item)}</p>
                {/if}
                {#if !hasPanel(item) || item.split}
                  <a
                    href={item.href}
                    aria-label={item.ariaLabel}
                    aria-current={isCurrent(item) ? 'page' : undefined}
                    class={part.link(isCurrent(item), hasPanel(item) && item.split)}
                    use:inlineHandler={item.onclick}
                    {...item.attrs}
                  >
                    {@render words(item)}
                  </a>
                {/if}
                {#if hasPanel(item)}
                  <button
                    type="button"
                    aria-label={item.split
                      ? (labels.panel ?? '{text}: more').replace('{text}', item.text ?? '')
                      : item.ariaLabel}
                    aria-expanded="false"
                    aria-controls={panelId}
                    class={part.trigger(item.split)}
                    data-yt-navbar-trigger
                  >
                    {#if !item.split}{@render words(item)}{/if}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      class={part.chevron}
                      aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg
                    >
                  </button>
                {/if}
              </div>
              {#if hasPanel(item)}
                {#snippet columns()}
                  {#if item.links}
                    <LinkColumns
                      columns={panelColumns(item)}
                      look={item.look ?? (item.mega ? 'tiles' : 'rows')}
                      class={part.columns(width, item.mega)}
                      classes={part.linkColumns(item.mega)}
                      style={`--yt-navbar-columns: repeat(${item.links.length}, minmax(0, 1fr))`}
                      {renderIcon}
                      data-yt-navbar-columns
                    />
                  {/if}
                {/snippet}
                <div id={panelId} class={part.panel(width, item.mega)} data-width={width} data-yt-navbar-panel>
                  <div>
                    {#if panel}{@render panel(item, columns)}{:else}{@render columns()}{/if}
                  </div>
                </div>
              {/if}
            </li>
          {/each}
        </ul>
      </nav>

      <div class={part.actions} data-yt-actions>
        <div class={part.actionsInner}>
          <div class="flex">
            {#if showToggleTheme}
              <DarkMode {initialMode} label={labels.theme} class={part.darkMode} iconClass={part.darkModeIcon} />
            {/if}
          </div>
          {#if actionsSlot}
            {@render actionsSlot()}
          {:else if actions.length}
            <span class="ms-4">
              {#each actions as { class: own, ...button }}
                <Button {...button} class={part.action(own as string)} />
              {/each}
            </span>
          {/if}
        </div>
      </div>
    </div>
  </div>
</WidgetWrapper>
