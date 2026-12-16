import type { Meta, StoryObj } from '@storybook/react-vite';
import { colorAndSizeArgTypes } from '../../../../.storybook/utils/colorAndSizeArgTypes';
import { Label } from './Label';

const meta = {
  title: 'Komponenter/Typography/Label',
  component: Label,
  argTypes: colorAndSizeArgTypes,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Preview: Story = {
  args: {
    children: 'Fødselsnummer (11 sifre)',
  },
};
