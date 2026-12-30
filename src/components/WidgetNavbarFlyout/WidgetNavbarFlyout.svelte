<script lang="ts">
  import type { SvelteWidgetNavbarFlyoutProps } from './types';
  import WidgetNavbar from '../WidgetNavbar/WidgetNavbar.svelte';

  let { ref = $bindable(null), ...props }: SvelteWidgetNavbarFlyoutProps = $props();
</script>

<WidgetNavbar {...props} bind:ref panels="flyout" />
