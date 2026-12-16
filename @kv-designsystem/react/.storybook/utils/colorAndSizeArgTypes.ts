import type { Color, SeverityColors, Size } from '@digdir/designsystemet-types';
import type { InputType } from 'storybook/internal/types';

const colorNames: Record<Color | SeverityColors, true> = {
  accent: true,
  'support-1': true,
  'support-2': true,
  neutral: true,
  info: true,
  success: true,
  warning: true,
  danger: true,
};

const sizes: Size[] = ['sm', 'md', 'lg'];

const createArgType = (options: string[], description: string): InputType => ({
  options,
  description,
  control: { type: options.length <= 5 ? 'radio' : 'select' },
  table: { type: { summary: options.map((option) => `"${option}"`).join(' | ') } },
});

export const colorAndSizeArgTypes = {
  'data-size': createArgType(sizes, 'Changes the size of the component and its descendants.'),
  'data-color': createArgType(
    Object.keys(colorNames),
    'Changes the color of the component and its descendants.',
  ),
};
