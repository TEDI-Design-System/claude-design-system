import * as React from 'react';

/**
 * Link from @tedi-design-system/react@22.0.0-rc.13 (stories: ./src/tedi/components/navigation/link/link.stories.tsx).
 */
export interface LinkProps<C extends React.ElementType = 'a'> {
  /** Button visual type. Defaults to `primary` on Button and `link` on Link. */
  visualType?: T;
  /** Color scheme of the button. Allowed colors depend on `visualType`: primary: default, success, danger, inverted; secondary: default, inverted; neutral: default, danger, inverted; link: default, inverted, text. */
  color?: ButtonColorByType[T];
  /** Button children */
  children: React.ReactNode;
  /** Additional custom class name. */
  className?: string;
  /** If button should take all the space it has */
  fullWidth?: boolean;
  /** Button size. The 'extra-small' size is only intended for icon-only buttons (use with the `icon` prop). */
  size?: 'default' | 'small' | 'extra-small';
  /** Name of the icon when button only has an icon in it. */
  icon?: string | IconWithoutBackgroundProps;
  /** Name of the icon we want to show on the left. */
  iconLeft?: string | IconWithoutBackgroundProps;
  /** Name of the icon we want to show on the right. */
  iconRight?: string | IconWithoutBackgroundProps;
  /** Underline the button text Whether the link should be underlined by default */
  underline?: boolean;
  /** If button is active and should keep its hover state. */
  isHovered?: boolean;
  /** If button is active and should keep it's active state. */
  isActive?: boolean;
  /** Shows a spinner and blocks activation: `onClick` is not called, forms don't submit and links don't navigate. The button stays focusable. Screen readers hear the loading label when the focused button switches into this state (needs `AccessibilityProvider`, built into `Layout`), and as the button's description when it is focused while loading. */
  isLoading?: boolean;
  /** What screen readers hear while `isLoading`. Say what is happening, e.g. "Saving". */
  loadingLabel?: string;
  /** Skip applying button/link styles Useful when you just want to use Button or Link logic without the styles In this case icon, iconLeft and iconRight are ignored */
  noStyle?: boolean;
  /** Internal use only */
  renderWrapperElement?: unknown;
  /** Automatically show tooltip for icon-only buttons. */
  showTooltip?: boolean;
  /** If true, the icon will be placed in a separate column */
  iconStandalone?: boolean;
  /** Render as custom component */
  as?: C;
  ref?: PolymorphicRef<C>;
  /** Default breakpoint for SSR, the component is rendered with this breakpoint props on the server-side. */
  defaultServerBreakpoint?: Breakpoint;
  sm?: Partial<ButtonContentProps<C, InternalLinkProps, AllowedTags, "link"> & { underline?: boolean; }>;
  md?: Partial<ButtonContentProps<C, InternalLinkProps, AllowedTags, "link"> & { underline?: boolean; }>;
  lg?: Partial<ButtonContentProps<C, InternalLinkProps, AllowedTags, "link"> & { underline?: boolean; }>;
  xl?: Partial<ButtonContentProps<C, InternalLinkProps, AllowedTags, "link"> & { underline?: boolean; }>;
  xxl?: Partial<ButtonContentProps<C, InternalLinkProps, AllowedTags, "link"> & { underline?: boolean; }>;
}

// Referenced types, resolved one level deep (see the story source for the rest).
type ButtonColorByType = {
    primary: 'default' | 'success' | 'danger' | 'inverted';
    secondary: 'default' | 'inverted';
    neutral: 'default' | 'danger' | 'inverted';
    link: 'default' | 'inverted' | 'text';
};
interface IconWithoutBackgroundProps extends IconSharedProps {
    backgroundColor?: undefined;
    /**
     * @deprecated Use `backgroundColor` instead.
     */
    background?: undefined;
    /**
     * Display mode of the icon. `inline` sizes it to the surrounding text.
     * @default block
     */
    display?: 'block' | 'inline';
}
type PolymorphicRef<C extends React.ElementType> = React.ComponentPropsWithRef<C>['ref'];
type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
type ButtonContentProps<C extends React.ElementType, P extends Record<string, UnknownType>, A, D extends ButtonType = 'primary'> = PolymorphicComponentPropWithRef<AllowedHTMLTags<C, A>, ButtonVisualProps<D> & {
    /**
     * Button children
     */
    children: React.ReactNode;
    /**
     * Additional custom class name.
     */
    className?: string;
    /**
     * If button should take all the space it has
     */
    fullWidth?: boolean;
    /**
     * Button size. The 'extra-small' size is only intended for icon-only buttons (use with the `icon` prop).
     */
    size?: 'default' | 'small' | 'extra-small';
    /**
     * Name of the icon when button only has an icon in it.
     */
    icon?: string | IconWithoutBackgroundProps;
    /**
     * Name of the icon we want to show on the left.
     */
    iconLeft?: string | IconWithoutBackgroundProps;
    /**
     * Name of the icon we want to show on the right.
     */
    iconRight?: string | IconWithoutBackgroundProps;
    /**
     * Underline the button text
     */
    underline?: boolean;
    /**
     * If button is active and should keep its hover state.
     */
    isHovered?: boolean;
    /**
     * If button is active and should keep it's active state.
     */
    isActive?: boolean;
    /**
     * Shows a spinner and blocks activation: `onClick` is not called, forms don't submit and links
     * don't navigate. The button stays focusable. Screen readers hear the loading label when the
     * focused button switches into this state (needs `AccessibilityProvider`,
     * built into `Layout`), and as the button's description when it is focused while loading.
     * @default false
     */
    isLoading?: boolean;
    /**
     * What screen readers hear while `isLoading`. Say what is happening, e.g. "Saving".
     * @default the `button.loading` label
     */
    loadingLabel?: string;
    /**
     * Skip applying button/link styles
     * Useful when you just want to use Button or Link logic without the styles
     * In this case icon, iconLeft and iconRight are ignored
     */
    noStyle?: boolean;
    /**
     * Internal use only
     */
    renderWrapperElement?: unknown;
    /**
     * Automatically show tooltip for icon-only buttons.
     * @default true
     */
    showTooltip?: boolean;
} & P>;
type InternalLinkProps = {
    /**
     * If true, the icon will be placed in a separate column
     */
    iconStandalone?: boolean;
};
type AllowedTags = 'a' | React.ComponentType<UnknownType>;
