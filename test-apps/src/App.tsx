import type { ReactNode } from 'react';
import {
  Button,
  ConsentBanner,
  Footer,
  Grid,
  Header,
  Heading,
  Link,
  Paragraph,
} from '@kv-designsystem/react';

function App({ children }: { children: ReactNode }) {
  return (
    <Grid gap={0} className="layout">
      <ConsentBanner>
        <Heading id="samtykkebanner-tittel" data-size="sm">
          Får vi samle informasjon om hvordan nettsiden brukes?
        </Heading>
        <Paragraph>
          Hvis du svarer ja, lagrer og analyserer vi informasjon som hjelper oss å forbedre
          nettsiden. På{' '}
          <Link href="#" style={{ color: 'inherit' }}>
            Erklæring om informasjonskapsler
          </Link>{' '}
          kan du endre valg og lese mer om hva vi lagrer og hvorfor. Denne finner du alltid nederst
          på siden
        </Paragraph>
        <form
          method="post"
          action="/api/consent"
          style={{ display: 'flex', gap: 'var(--ds-size-4)' }}
        >
          <Button name="action" type="submit">
            Ja
          </Button>
          <Button name="action" type="submit">
            Nei
          </Button>
        </form>
        <Paragraph data-size="sm">
          Vi lagrer også nødvendig informasjon som ikke kan velges bort. Dette gjør at nettsiden
          fungerer og er trygg.
        </Paragraph>
      </ConsentBanner>
      <Header applicationHref="#" applicationName="Tjenestetittel">
        <Header.MenuButton popovertarget="with-scroll" />
        <Header.Menu id="with-scroll">
          <Header.Nav>
            <li>
              <Heading data-size="sm">Eiendom</Heading>
              <ul>
                <Header.NavItem href="#">Alt om eiendom</Header.NavItem>
                <Header.NavItem href="#" aria-current="page">
                  Tinglysing av eiendom
                </Header.NavItem>
                <Header.NavItem href="#">Bestille fra grunnboken</Header.NavItem>
              </ul>
            </li>
            <li>
              <Heading>Skjema</Heading>
              <ul>
                <Header.NavItem href="#">Alle skjema</Header.NavItem>
                <Header.NavItem href="#">Skjøte</Header.NavItem>
                <Header.NavItem href="#">Pantedokument</Header.NavItem>
              </ul>
            </li>
          </Header.Nav>
        </Header.Menu>
      </Header>

      <main id="main" tabIndex={-1} className="main-container">
        {children}
      </main>

      <Footer>
        <Footer.List>
          <Footer.Item>
            <Heading data-size="2xs">Kontakt oss</Heading>
          </Footer.Item>
          <Footer.Item>
            <span>Telefon:</span>
            <Link aria-label="Ring Kartverket på telefon" href="tel:32118000">
              32 11 80 00
            </Link>
          </Footer.Item>
          <Footer.Item>
            <span>E-post: </span>
            <Link href="mailto:post@kartverket.no" aria-label="Send e-post til Kartverket">
              post@kartverket.no
            </Link>
          </Footer.Item>
          <Footer.Item>
            <Link href="https://www.kartverket.no/om-kartverket/kontakt-oss">
              Kontaktinfo og adresser
            </Link>
          </Footer.Item>
        </Footer.List>
        <Footer.List>
          <Footer.Item>
            <Heading data-size="2xs">Om nettstedet</Heading>
          </Footer.Item>
          <Footer.Item>
            <Link href="https://www.kartverket.no/om-kartverket/personvern">
              Personvernerklæring
            </Link>
          </Footer.Item>
          <Footer.Item>
            <Link href="https://eiendomsregisteret.kartverket.no/cookies">
              Erklæring om informasjonskapsler
            </Link>
          </Footer.Item>
          <Footer.Item>
            <Link href="#">Endre valg for informasjon vi kan lagre</Link>
          </Footer.Item>
          <Footer.Item>
            <Link href="https://uustatus.no/nb/erklaringer/publisert/b26daa41-074f-4153-88e6-8414c7732e03">
              Tilgjengelighetserklæring (uustatus.no)
            </Link>
          </Footer.Item>
        </Footer.List>
      </Footer>
    </Grid>
  );
}

export default App;
