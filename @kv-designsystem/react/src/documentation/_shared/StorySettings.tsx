import cl from 'clsx/lite';
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Card } from '../../components/card/Card';
import { Fieldset } from '../../components/fieldset/Fieldset';
import { Flex } from '../../components/layout/Flex';
import styles from './StorySettings.module.css';

type StorySettingsProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  placement?: 'top' | 'bottom';
};

export const StorySettings = forwardRef<HTMLDivElement, StorySettingsProps>(function StorySettings(
  { children, className, placement, ...rest },
  ref,
) {
  return (
    <Card
      data-size="sm"
      data-color="neutral"
      {...rest}
      className={cl(styles.root, 'kvdsc-story-settings', className)}
      data-placement={placement}
      ref={ref}
    >
      <Fieldset>
        <Fieldset.Legend>Innstillinger</Fieldset.Legend>
        <Flex data-color="accent">{children}</Flex>
      </Fieldset>
    </Card>
  );
});
