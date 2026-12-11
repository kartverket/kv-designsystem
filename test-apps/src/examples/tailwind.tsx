import { Heading, Link, Button, Paragraph, Grid } from '@kv-designsystem/react';
import { MyCard } from './card';

export default function TailwindTest() {
  const isTailwindEnabled = new URLSearchParams(window.location.search).get('tailwind') === '1';

  return (
    <Grid>
      <div>
        <Heading level={1}>Tailwind-test</Heading>
        <Paragraph>Scroll ned og opp for å teste Header med og uten Tailwind.</Paragraph>
      </div>
      <MyCard />
      <Paragraph>
        <Button asChild variant={isTailwindEnabled ? 'secondary' : 'primary'}>
          <Link href={isTailwindEnabled ? '?example=tailwind' : '?example=tailwind&tailwind=1'}>
            {isTailwindEnabled ? 'Deaktiver Tailwind' : 'Aktiver Tailwind'}
          </Link>
        </Button>
      </Paragraph>
    </Grid>
  );
}
