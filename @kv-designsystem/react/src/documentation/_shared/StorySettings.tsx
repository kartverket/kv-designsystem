import cl from 'clsx/lite';
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Card } from '../../components/card/Card';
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
      data-size="md"
      data-color="neutral"
      variant="tinted"
      {...rest}
      className={cl(styles.root, 'kv-story-settings', className)}
      data-placement={placement}
      ref={ref}
    >
      <Flex>{children}</Flex>
    </Card>
  );
});
