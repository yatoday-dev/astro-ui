import type { WidgetWrapperProps, SvelteWidgetWrapperProps } from '../WidgetWrapper/types';
import type { HeroSectionProps } from '../HeroSection/types';
import type { SliderLabels } from '../SwiperSlider/types';

export type WidgetHeroSliderProps = {
  items?: HeroSectionProps[];
  height?: string;
  isAfterContent?: boolean;
  withPagination?: boolean;
  withNavigation?: boolean;
  labels?: SliderLabels;
} & WidgetWrapperProps;

export type SvelteWidgetHeroSliderProps = {
  items?: HeroSectionProps[];
  height?: string;
  isAfterContent?: boolean;
  withPagination?: boolean;
  withNavigation?: boolean;
  labels?: SliderLabels;
} & SvelteWidgetWrapperProps;
