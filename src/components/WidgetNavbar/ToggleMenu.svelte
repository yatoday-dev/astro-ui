<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    label = 'Toggle Menu',
    controls,
    class: className = 'flex flex-col h-12 w-12 rounded-sm justify-center items-center cursor-pointer group',
    children,
  }: { label?: string; controls?: string; class?: string; children?: Snippet } = $props();

  const line = 'h-0.5 w-6 my-1 rounded-full bg-current transition ease transform duration-200 opacity-80';
</script>

<button
  type="button"
  class={className}
  aria-label={label}
  aria-expanded="false"
  aria-controls={controls}
  popovertarget={controls}
  data-yt-toggle-menu
>
  <span class="sr-only">{label}</span>
  {#if children}
    {@render children()}
  {:else}
    <span aria-hidden="true" class="{line} group-[.expanded]:rotate-45 group-[.expanded]:translate-y-2.5"></span>
    <span aria-hidden="true" class="{line} group-[.expanded]:opacity-0"></span>
    <span aria-hidden="true" class="{line} group-[.expanded]:-rotate-45 group-[.expanded]:-translate-y-2.5"></span>
  {/if}
</button>
