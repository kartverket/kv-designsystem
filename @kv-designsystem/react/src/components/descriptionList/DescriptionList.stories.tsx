import { Buildings2Icon } from '@navikt/aksel-icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, type CSSProperties } from 'react';
import { useArgs } from 'storybook/preview-api';
import { expect } from 'storybook/test';
import { Alert } from '../alert/Alert';
import { Card } from '../card/Card';
import { Tag } from '../tag/Tag';
import { Heading } from '../typography/heading/Heading';
import { Paragraph } from '../typography/paragraph/Paragraph';
import { DescriptionList, type DescriptionListProps } from './';
import { subcomponents } from './docs/subcomponents';
import { StorySettings } from '../../documentation/_shared/StorySettings';
import { ToggleGroup } from '../toggleGroup/ToggleGroup';

const meta = {
  component: DescriptionList,
  subcomponents,
  title: 'Komponenter/DescriptionList',
  parameters: { layout: 'padded', controls: { sort: 'none' } },
  // Keep the appearance controls after the layout controls in the generated props table.
  argTypes: {
    listOrientation: {
      options: ['vertical', 'horizontal'],
      control: { type: 'radio' },
      table: { category: 'Orientering' },
    },
    pairOrientation: {
      if: { arg: 'listOrientation', eq: 'vertical' },
      options: ['vertical', 'horizontal'],
      control: { type: 'radio' },
      table: { category: 'Orientering' },
    },
    listWrapBasis: {
      if: { arg: 'listOrientation', eq: 'horizontal' },
      options: ['min-width', 'content'],
      control: { type: 'radio' },
      table: { category: 'Orientering', defaultValue: { summary: 'min-width' } },
    },
    fluidTermWidth: {
      if: { arg: 'pairOrientation', eq: 'horizontal' },
      control: { type: 'boolean' },
      table: { category: 'Par', defaultValue: { summary: 'false' } },
    },
    gap: {
      table: { category: 'Avstand' },
    },
    rowGap: {
      table: { category: 'Avstand', defaultValue: { summary: '3' } },
    },
    columnGap: {
      if: { arg: 'listOrientation', eq: 'horizontal' },
      table: { category: 'Avstand', defaultValue: { summary: '5' } },
    },
    pairGap: {
      if: { arg: 'listOrientation', eq: 'vertical' },
      table: { category: 'Avstand', defaultValue: { summary: '5' } },
    },
    listColumnMinWidth: {
      if: { arg: 'listOrientation', eq: 'horizontal' },
      table: { category: 'Listekolonner', defaultValue: { summary: 'calc(350rem / 16)' } },
    },
    listColumnMaxWidth: {
      if: { arg: 'listOrientation', eq: 'horizontal' },
      table: { category: 'Listekolonner' },
    },
    listForceVerticalBelow: {
      if: { arg: 'listOrientation', eq: 'horizontal' },
      table: { category: 'Listekolonner', defaultValue: { summary: '400' } },
    },
    pairForceVerticalBelow: {
      if: { arg: 'pairOrientation', eq: 'horizontal' },
      table: { category: 'Par', defaultValue: { summary: '300' } },
    },
    'data-color': {
      table: { category: 'Utseende' },
    },
    'data-size': {
      table: { category: 'Utseende' },
    },
  },
} satisfies Meta<typeof DescriptionList>;

export default meta;
type Story = StoryObj<typeof meta>;

const horizontalStackedPairControls = {
  controls: {
    include: ['gap', 'rowGap', 'columnGap', 'listColumnMinWidth', 'listForceVerticalBelow'],
  },
};

const exampleTagsStyle: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 'var(--ds-size-2)',
  marginBottom: 'var(--ds-size-4)',
};

export const Preview: Story = {
  args: {
    listOrientation: 'vertical',
    pairOrientation: 'horizontal',
  },
  render: (args) => {
    const [, updateArgs] = useArgs();
    // Storybook evaluates conditional controls from its args, not from the rendered component.
    useEffect(() => {
      if (args.listOrientation === 'horizontal' && args.pairOrientation !== 'vertical') {
        updateArgs({ pairOrientation: 'vertical' });
      }
    }, [args.listOrientation, args.pairOrientation, updateArgs]);

    const {
      listOrientation,
      listWrapBasis,
      pairOrientation,
      fluidTermWidth,
      pairForceVerticalBelow,
      pairGap,
      listColumnMinWidth,
      listColumnMaxWidth,
      listForceVerticalBelow,
      ...sharedProps
    } = args;
    const listProps: DescriptionListProps =
      listOrientation === 'horizontal'
        ? {
            ...sharedProps,
            listOrientation,
            listWrapBasis,
            listColumnMinWidth,
            listColumnMaxWidth,
            listForceVerticalBelow,
          }
        : pairOrientation === 'vertical'
          ? { ...sharedProps, listOrientation: 'vertical', pairOrientation, pairGap }
          : {
              ...sharedProps,
              listOrientation: 'vertical',
              pairOrientation: 'horizontal',
              pairGap,
              fluidTermWidth,
              pairForceVerticalBelow,
            };

    return (
      <DescriptionList {...listProps}>
        <DescriptionList.Item>
          <DescriptionList.Term>Adresse</DescriptionList.Term>
          <DescriptionList.Description>
            Kartverksveien 21, 3507 Hønefoss
          </DescriptionList.Description>
        </DescriptionList.Item>
        <DescriptionList.Item>
          <DescriptionList.Term>Gårdsnummer</DescriptionList.Term>
          <DescriptionList.Description>38</DescriptionList.Description>
        </DescriptionList.Item>
        <DescriptionList.Item>
          <DescriptionList.Term>Bruksnummer</DescriptionList.Term>
          <DescriptionList.Description>12</DescriptionList.Description>
        </DescriptionList.Item>
        <DescriptionList.Item>
          <DescriptionList.Term>Kommunenummer</DescriptionList.Term>
          <DescriptionList.Description>3305</DescriptionList.Description>
        </DescriptionList.Item>
        <DescriptionList.Item>
          <DescriptionList.Term>Eiendomstype</DescriptionList.Term>
          <DescriptionList.Description>Boligeiendom</DescriptionList.Description>
        </DescriptionList.Item>
      </DescriptionList>
    );
  },
};

const layouts = [
  {
    title: 'Par og innhold under hverandre',
    listOrientation: 'vertical',
    pairOrientation: 'vertical',
  },
  {
    title: 'Par i kolonner, innhold under hverandre',
    listOrientation: 'horizontal',
    pairOrientation: 'vertical',
    listColumnMinWidth: '250px',
  },
] as const;

const layoutItems = [
  { term: 'Adresse', description: 'Kartverksveien 21, 3507 Hønefoss' },
  { term: 'Gårdsnummer', description: '38' },
  { term: 'Bruksnummer', description: '12' },
  { term: 'Kommunenummer', description: '3305' },
  { term: 'Eiendomstype', description: 'Boligeiendom' },
  { term: 'Fylkesnummer', description: '33' },
] as const;

export const Layouts: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--ds-size-6)' }}>
      {layouts.map(({ title, ...layoutProps }) => (
        <section
          key={title}
          style={{
            padding: 'var(--ds-size-4)',
            outline: '1px dashed var(--ds-color-neutral-border-default)',
          }}
        >
          <Heading level={3} data-size="xs">
            {title}
          </Heading>
          <div style={{ ...exampleTagsStyle, marginTop: 'var(--ds-size-2)' }}>
            <Tag data-color="neutral" data-size="sm" variant="outline">
              listOrientation="{layoutProps.listOrientation}"
            </Tag>
            <Tag data-color="neutral" data-size="sm" variant="outline">
              pairOrientation="{layoutProps.pairOrientation}"
            </Tag>
          </div>
          <DescriptionList {...layoutProps}>
            {layoutItems.map(({ term, description }) => (
              <DescriptionList.Item key={term}>
                <DescriptionList.Term>{term}</DescriptionList.Term>
                <DescriptionList.Description>{description}</DescriptionList.Description>
              </DescriptionList.Item>
            ))}
          </DescriptionList>
        </section>
      ))}
    </div>
  ),
};

export const ContentSizedColumns: Story = {
  args: {
    listOrientation: 'horizontal',
    listWrapBasis: 'content',
    listColumnMinWidth: '12.5rem',
    listColumnMaxWidth: '500px',
  },
  parameters: {
    controls: { include: ['listWrapBasis', 'listColumnMinWidth', 'listColumnMaxWidth', 'columnGap'] },
  },
  render: (args) => (
    <DescriptionList {...args} style={{ maxWidth: '60rem' }}>
      <DescriptionList.Item>
        <DescriptionList.Term>Status</DescriptionList.Term>
        <DescriptionList.Description>Aktiv</DescriptionList.Description>
      </DescriptionList.Item>
      <DescriptionList.Item>
        <DescriptionList.Term>Beskrivelse av eiendommen</DescriptionList.Term>
        <DescriptionList.Description>
          Eiendommen omfatter flere bygninger og tilhørende uteområder.
        </DescriptionList.Description>
      </DescriptionList.Item>
      <DescriptionList.Item>
        <DescriptionList.Term>Ansvarlig enhet</DescriptionList.Term>
        <DescriptionList.Description>
          Eiendomsinformasjonen registreres og forvaltes av Kartverket.
        </DescriptionList.Description>
      </DescriptionList.Item>
      <DescriptionList.Item>
        <DescriptionList.Term>Type</DescriptionList.Term>
        <DescriptionList.Description>Bolig</DescriptionList.Description>
      </DescriptionList.Item>
    </DescriptionList>
  ),
  play: async ({ canvasElement, args }) => {
    const [first, second] = canvasElement.querySelectorAll('.kvds-description-list-item');
    const list = canvasElement.querySelector('.kvds-description-list');
    if (!first || !second || !list)
      throw new Error('DescriptionList or its items are missing');

    const previousWidth = canvasElement.style.width;
    try {
      canvasElement.style.width = '60rem';
      await expect(list).toHaveAttribute('data-list-wrap-basis', args.listWrapBasis ?? 'min-width');
      await expect(second.getBoundingClientRect().top).toBe(first.getBoundingClientRect().top);
      await expect(first.getBoundingClientRect().width).toBeGreaterThanOrEqual(
        12.5 * parseFloat(getComputedStyle(document.documentElement).fontSize) - 1,
      );
      await expect(second.getBoundingClientRect().width).toBeLessThanOrEqual(500);
      canvasElement.style.width = '40rem';
      if ((args.listWrapBasis ?? 'min-width') === 'min-width') {
        await expect(second.getBoundingClientRect().top).toBe(first.getBoundingClientRect().top);
      } else {
        await expect(second.getBoundingClientRect().top).toBeGreaterThanOrEqual(
          first.getBoundingClientRect().bottom,
        );
      }

      canvasElement.style.width = '20rem';
      await expect(first.getBoundingClientRect().left).toBe(second.getBoundingClientRect().left);
      await expect(first.getBoundingClientRect().width).toBeCloseTo(
        list.getBoundingClientRect().width,
        0,
      );
      await expect(first.getBoundingClientRect().bottom).toBeLessThanOrEqual(
        second.getBoundingClientRect().top,
      );
    } finally {
      canvasElement.style.width = previousWidth;
    }
  },
};

export const ListOrientation: Story = {
  args: { listOrientation: 'vertical' },
  render: (args) => {
    const [, updateArgs] = useArgs();
    const orientationProps: DescriptionListProps =
      args.listOrientation === 'horizontal'
        ? { listOrientation: 'horizontal', listColumnMinWidth: '15.625rem' }
        : {
            listOrientation: 'vertical',
            pairOrientation: 'horizontal',
            pairGap: 3,
            fluidTermWidth: false,
          };

    return (
      <>
        <StorySettings>
          <ToggleGroup
            aria-label="Listeorientering"
            value={args.listOrientation}
            onChange={(value) => {
              if (value !== 'vertical' && value !== 'horizontal') {
                throw new Error(`Ukjent listeorientering: ${value}`);
              }
              updateArgs({ listOrientation: value });
            }}
          >
            <ToggleGroup.Item value="vertical">Vertikal</ToggleGroup.Item>
            <ToggleGroup.Item value="horizontal">Horisontal</ToggleGroup.Item>
          </ToggleGroup>
        </StorySettings>
        <DescriptionList {...orientationProps} rowGap={4}>
          <DescriptionList.Item>
            <DescriptionList.Term>Navn</DescriptionList.Term>
            <DescriptionList.Description>Ola Nordmann</DescriptionList.Description>
          </DescriptionList.Item>
          <DescriptionList.Item>
            <DescriptionList.Term>E-post</DescriptionList.Term>
            <DescriptionList.Description>ola.nordmann@eksempel.no</DescriptionList.Description>
          </DescriptionList.Item>
          <DescriptionList.Item>
            <DescriptionList.Term>Telefon</DescriptionList.Term>
            <DescriptionList.Description>999 99 999</DescriptionList.Description>
          </DescriptionList.Item>
          <DescriptionList.Item>
            <DescriptionList.Term>Adresse</DescriptionList.Term>
            <DescriptionList.Description>Eksempelgata 21C</DescriptionList.Description>
          </DescriptionList.Item>
        </DescriptionList>
      </>
    );
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const list = canvasElement.querySelector('dl');

    await userEvent.click(canvas.getByRole('radio', { name: 'Horizontal' }));
    await expect(list).toHaveAttribute('data-list-orientation', 'horizontal');
    await expect(list).toHaveAttribute('data-list-wrap-basis', 'min-width');
    await expect(list).toHaveAttribute('data-pair-orientation', 'vertical');
    await expect(list).not.toHaveAttribute('data-pair-force-vertical-below');

    await userEvent.click(canvas.getByRole('radio', { name: 'Vertical' }));
    await expect(list).toHaveAttribute('data-list-orientation', 'vertical');
    await expect(list).toHaveAttribute('data-pair-orientation', 'horizontal');
    await expect(list).toHaveAttribute('data-pair-force-vertical-below', '300');
  },
};

export const FluidTermWidth: Story = {
  args: { listOrientation: 'vertical', pairOrientation: 'horizontal', fluidTermWidth: true },
  parameters: {
    controls: {
      include: ['fluidTermWidth', 'pairGap', 'pairForceVerticalBelow'],
    },
  },
  render: (args, { viewMode, initialArgs }) => (
    <DescriptionList {...(viewMode === 'docs' ? initialArgs : args)} style={{ maxWidth: '50rem' }}>
      <DescriptionList.Item>
        <DescriptionList.Term>Adresse</DescriptionList.Term>
        <DescriptionList.Description>Kartverksveien 21</DescriptionList.Description>
      </DescriptionList.Item>
      <DescriptionList.Item>
        <DescriptionList.Term>Gårdsnummer</DescriptionList.Term>
        <DescriptionList.Description>38</DescriptionList.Description>
      </DescriptionList.Item>
      <DescriptionList.Item>
        <DescriptionList.Term>Kommunenummer</DescriptionList.Term>
        <DescriptionList.Description>3305</DescriptionList.Description>
      </DescriptionList.Item>
      <DescriptionList.Item>
        <DescriptionList.Term>Type</DescriptionList.Term>
        <DescriptionList.Description>Boligeiendom</DescriptionList.Description>
      </DescriptionList.Item>
    </DescriptionList>
  ),
};

export const NarrowHorizontal: Story = {
  args: { listOrientation: 'horizontal', pairOrientation: 'vertical' },
  parameters: horizontalStackedPairControls,
  render: (args, { viewMode, initialArgs }) => {
    const exampleArgs = viewMode === 'docs' ? initialArgs : args;
    return (
      <div style={{ width: 'min(100%, 20rem)' }}>
        <div style={exampleTagsStyle}>
          <Tag data-color="neutral" data-size="sm" variant="outline">
            listOrientation="{exampleArgs.listOrientation ?? 'vertical'}"
          </Tag>
          <Tag data-color="neutral" data-size="sm" variant="outline">
            pairOrientation="{exampleArgs.pairOrientation ?? 'horizontal'}"
          </Tag>
        </div>
        <DescriptionList {...exampleArgs}>
          <DescriptionList.Item>
            <DescriptionList.Term>Adresse</DescriptionList.Term>
            <DescriptionList.Description>Kartverksveien 21</DescriptionList.Description>
          </DescriptionList.Item>
          <DescriptionList.Item>
            <DescriptionList.Term>Gårdsnummer</DescriptionList.Term>
            <DescriptionList.Description>38</DescriptionList.Description>
          </DescriptionList.Item>
          <DescriptionList.Item>
            <DescriptionList.Term>
              <Buildings2Icon title="Eiendom" />
            </DescriptionList.Term>
            <DescriptionList.Description>Kartverksveien 22</DescriptionList.Description>
          </DescriptionList.Item>
        </DescriptionList>
      </div>
    );
  },
};

export const CustomWrapPoints: Story = {
  args: { listOrientation: 'horizontal', pairOrientation: 'vertical' },
  parameters: {
    controls: { include: ['listForceVerticalBelow'] },
  },
  render: (args, { viewMode, initialArgs }) => {
    const exampleArgs = viewMode === 'docs' ? initialArgs : args;
    return (
      <div style={{ width: 'min(100%, 55rem)' }}>
        <div style={exampleTagsStyle}>
          <Tag data-color="neutral" data-size="sm" variant="outline">
            listOrientation="{exampleArgs.listOrientation ?? 'horizontal'}"
          </Tag>
          <Tag data-color="neutral" data-size="sm" variant="outline">
            listForceVerticalBelow={exampleArgs.listForceVerticalBelow ?? 400}
          </Tag>
        </div>
        <DescriptionList {...exampleArgs}>
          <DescriptionList.Item>
            <DescriptionList.Term>Adresse</DescriptionList.Term>
            <DescriptionList.Description>Kartverksveien 21</DescriptionList.Description>
          </DescriptionList.Item>
          <DescriptionList.Item>
            <DescriptionList.Term>Gårdsnummer</DescriptionList.Term>
            <DescriptionList.Description>38</DescriptionList.Description>
          </DescriptionList.Item>
        </DescriptionList>
      </div>
    );
  },
};

export const PercentageWidth: Story = {
  render: () => (
    <div style={{ width: 'min(100%, 800px)' }}>
      <div style={exampleTagsStyle}>
        <Tag data-color="neutral" data-size="sm" variant="outline">
          style.width="50%"
        </Tag>
        <Tag data-color="neutral" data-size="sm" variant="outline">
          listOrientation="horizontal"
        </Tag>
        <Tag data-color="neutral" data-size="sm" variant="outline">
          pairOrientation="vertical"
        </Tag>
      </div>
      <DescriptionList listOrientation="horizontal" style={{ width: '50%' }}>
        <DescriptionList.Item>
          <DescriptionList.Term>Adresse</DescriptionList.Term>
          <DescriptionList.Description>
            Kartverksveien 21, 3507 Hønefoss
          </DescriptionList.Description>
        </DescriptionList.Item>
        <DescriptionList.Item>
          <DescriptionList.Term>Gårdsnummer</DescriptionList.Term>
          <DescriptionList.Description>38</DescriptionList.Description>
        </DescriptionList.Item>
      </DescriptionList>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('dl')).toHaveAttribute(
      'data-pair-orientation',
      'vertical',
    );
  },
};

export const WithIcon: Story = {
  args: { listOrientation: 'horizontal', pairOrientation: 'vertical' },
  parameters: horizontalStackedPairControls,
  render: (args, { viewMode, initialArgs }) => {
    const exampleArgs = viewMode === 'docs' ? initialArgs : args;
    return (
      <div>
        <div style={exampleTagsStyle}>
          <Tag data-color="neutral" data-size="sm" variant="outline">
            listOrientation="{exampleArgs.listOrientation ?? 'vertical'}"
          </Tag>
          <Tag data-color="neutral" data-size="sm" variant="outline">
            pairOrientation="{exampleArgs.pairOrientation ?? 'horizontal'}"
          </Tag>
        </div>
        <DescriptionList {...exampleArgs} style={{ maxWidth: '36rem' }}>
          <DescriptionList.Item>
            <DescriptionList.Term>
              <Buildings2Icon title="Eiendom" />
            </DescriptionList.Term>
            <DescriptionList.Description>
              <Paragraph>
                Kartverksveien 21 har flere registrerte bygninger og tilhører samme eiendom.
              </Paragraph>
            </DescriptionList.Description>
          </DescriptionList.Item>
          <DescriptionList.Item>
            <DescriptionList.Term>
              <Buildings2Icon title="Eiendom" />
            </DescriptionList.Term>
            <DescriptionList.Description>
              <Paragraph>Kartverksveien 22</Paragraph>
            </DescriptionList.Description>
          </DescriptionList.Item>
        </DescriptionList>
      </div>
    );
  },
};

export const CircleColors: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 16rem), 1fr))',
        gap: 'var(--ds-size-6)',
      }}
    >
      {(['neutral', 'accent', 'support-1', 'support-2'] as const).map((color) => (
        <div key={color}>
          <div style={exampleTagsStyle}>
            <Tag data-color="neutral" data-size="sm" variant="outline">
              data-color="{color}"
            </Tag>
          </div>
          <DescriptionList data-color={color}>
            <DescriptionList.Item>
              <DescriptionList.Term variant="icon-circle">
                <Buildings2Icon title="Eiendom" />
              </DescriptionList.Term>
              <DescriptionList.Description>Kartverksveien 21</DescriptionList.Description>
            </DescriptionList.Item>
          </DescriptionList>
        </div>
      ))}
    </div>
  ),
};

const customCircleSizeStyle: CSSProperties & {
  '--kvdsc-description-list-circle-size': string;
  '--kvdsc-description-list-circle-icon-size': string;
} = {
  maxWidth: '25rem',
  '--kvdsc-description-list-circle-size': 'var(--ds-size-12)',
  '--kvdsc-description-list-circle-icon-size': 'var(--ds-size-8)',
};

export const CustomCircleSizes: Story = {
  render: () => (
    <DescriptionList style={customCircleSizeStyle}>
      <DescriptionList.Item>
        <DescriptionList.Term variant="icon-circle">
          <Buildings2Icon title="Eiendom" />
        </DescriptionList.Term>
        <DescriptionList.Description>Kartverksveien 21</DescriptionList.Description>
      </DescriptionList.Item>
      <DescriptionList.Item>
        <DescriptionList.Term variant="icon-circle">
          <Buildings2Icon title="Eiendom" />
        </DescriptionList.Term>
        <DescriptionList.Description>
          <Paragraph data-size="sm">
            Kartverksveien 22 har flere registrerte bygninger og tilhører samme eiendom.
          </Paragraph>
        </DescriptionList.Description>
      </DescriptionList.Item>
    </DescriptionList>
  ),
};

export const CustomGaps: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '2rem' }}>
      <div>
        <div style={exampleTagsStyle}>
          <Tag data-color="neutral" data-size="sm" variant="outline">
            gap=6
          </Tag>
          <Tag data-color="neutral" data-size="sm" variant="outline">
            rowGap=8
          </Tag>
          <Tag data-color="neutral" data-size="sm" variant="outline">
            pairGap=4
          </Tag>
        </div>
        <DescriptionList gap={6} rowGap={8} pairGap={4}>
          <DescriptionList.Item>
            <DescriptionList.Term>Adresse</DescriptionList.Term>
            <DescriptionList.Description>Kartverksveien 21</DescriptionList.Description>
          </DescriptionList.Item>
          <DescriptionList.Item>
            <DescriptionList.Term>Gårdsnummer</DescriptionList.Term>
            <DescriptionList.Description>38</DescriptionList.Description>
          </DescriptionList.Item>
        </DescriptionList>
      </div>
      <div>
        <div style={exampleTagsStyle}>
          <Tag data-color="neutral" data-size="sm" variant="outline">
            listOrientation="horizontal"
          </Tag>
          <Tag data-color="neutral" data-size="sm" variant="outline">
            gap=6
          </Tag>
          <Tag data-color="neutral" data-size="sm" variant="outline">
            columnGap=8
          </Tag>
        </div>
        <DescriptionList listOrientation="horizontal" gap={6} columnGap={8}>
          <DescriptionList.Item>
            <DescriptionList.Term>Adresse</DescriptionList.Term>
            <DescriptionList.Description>Kartverksveien 21</DescriptionList.Description>
          </DescriptionList.Item>
          <DescriptionList.Item>
            <DescriptionList.Term>Gårdsnummer</DescriptionList.Term>
            <DescriptionList.Description>38</DescriptionList.Description>
          </DescriptionList.Item>
        </DescriptionList>
      </div>
    </div>
  ),
};

export const InContainers: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--ds-size-6)' }}>
      <Card style={{ width: 'min(100%, 50rem)' }}>
        <Heading level={2} data-size="xs">
          Eiendomsopplysninger
        </Heading>
        <DescriptionList>
          <DescriptionList.Item>
            <DescriptionList.Term>Adresse</DescriptionList.Term>
            <DescriptionList.Description>
              Kartverksveien 21, 3507 Hønefoss
            </DescriptionList.Description>
          </DescriptionList.Item>
          <DescriptionList.Item>
            <DescriptionList.Term>Gårdsnummer</DescriptionList.Term>
            <DescriptionList.Description>38</DescriptionList.Description>
          </DescriptionList.Item>
        </DescriptionList>
      </Card>
      <Alert data-color="info" style={{ width: 'min(100%, 50rem)' }}>
        <Heading level={2} data-size="xs">
          Eiendommen er funnet
        </Heading>
        <DescriptionList listOrientation="horizontal" pairOrientation="vertical">
          <DescriptionList.Item>
            <DescriptionList.Term>Adresse</DescriptionList.Term>
            <DescriptionList.Description>
              Kartverksveien 21, 3507 Hønefoss
            </DescriptionList.Description>
          </DescriptionList.Item>
          <DescriptionList.Item>
            <DescriptionList.Term>Gårdsnummer</DescriptionList.Term>
            <DescriptionList.Description>38</DescriptionList.Description>
          </DescriptionList.Item>
        </DescriptionList>
      </Alert>
    </div>
  ),
};
