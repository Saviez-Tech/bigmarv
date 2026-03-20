// hooks/use-theme-color.ts
import { Colors } from '@/constants/Colors';
import { useColorScheme } from './use-color-scheme';

type ThemeProps = {
  light?: string;
  dark?: string;
};

// Keys that exist inside Colors.light / Colors.dark
type ColorName = keyof typeof Colors.light;

export function useThemeColor(
  props: ThemeProps,
  colorName: ColorName
): string {
  const theme = useColorScheme() ?? 'dark';

  // If a direct override is passed via props, use it
  const colorFromProps = props[theme];
  if (colorFromProps) return colorFromProps;

  // Otherwise pull from Colors.light or Colors.dark
  return Colors[theme][colorName];
}