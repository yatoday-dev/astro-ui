import type { SvelteWidgetNavbarProps, WidgetNavbarProps } from '../WidgetNavbar/types';

export type WidgetNavbarFlyoutProps = Omit<WidgetNavbarProps, 'panels'>;
export type SvelteWidgetNavbarFlyoutProps = Omit<SvelteWidgetNavbarProps, 'panels'>;
