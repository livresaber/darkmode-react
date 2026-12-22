import type { JSX } from 'react';

export interface DarkModeReactProps {
  /** Hide the text label (icon only) */
  hiddenLabel?: boolean;
  /** Hide the sun/moon icon (label only) */
  hiddenIcon?: boolean;
  /** Label shown while dark mode is active. Default: "DarkMode" */
  labelDark?: string;
  /** Label shown while light mode is active. Default: "LightMode" */
  labelLight?: string;
  'data-testid'?: string;
}

declare function DarkModeReact(props: DarkModeReactProps): JSX.Element;

export default DarkModeReact;
