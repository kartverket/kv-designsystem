import { type ReactNode } from "react";
import { Table } from "../../../components/table/Table";

type TableRow = {
  gridPlacement?: string;
  container: string;
  width: ReactNode;
  spacing: ReactNode;
  comment?: ReactNode;
};

type LayoutTableProps = {
  rows: TableRow[];
  showGridPlacement?: boolean;
};

function MultilineText({ lines }: { lines: string[] }) {
  return <span style={{ whiteSpace: "pre-line" }}>{lines.join("\n")}</span>;
}

function LayoutTable({ rows, showGridPlacement = false }: LayoutTableProps) {
  return (
    <Table zebra border className="sb-unstyled" style={{ margin: "16px 0px" }}>
      <colgroup>
        {showGridPlacement && <col style={{ width: "14%" }} />}
        <col style={{ width: showGridPlacement ? "13%" : "15%" }} />
        <col style={{ width: showGridPlacement ? "13%" : "15%" }} />
        <col style={{ width: showGridPlacement ? "30%" : "35%" }} />
        <col style={{ width: showGridPlacement ? "30%" : "35%" }} />
      </colgroup>

      <Table.Head>
        <Table.Row>
          {showGridPlacement && (
            <Table.HeaderCell scope="col">Plassering i gridet</Table.HeaderCell>
          )}
          <Table.HeaderCell scope="col">Container</Table.HeaderCell>
          <Table.HeaderCell scope="col">Bredde</Table.HeaderCell>
          <Table.HeaderCell scope="col">Avstander</Table.HeaderCell>
          <Table.HeaderCell scope="col">Kommentar</Table.HeaderCell>
        </Table.Row>
      </Table.Head>

      <Table.Body>
        {rows.map((row) => (
          <Table.Row key={row.container}>
            {showGridPlacement && <Table.Cell>{row.gridPlacement}</Table.Cell>}
            <Table.Cell>{row.container}</Table.Cell>
            <Table.Cell>{row.width}</Table.Cell>
            <Table.Cell>{row.spacing}</Table.Cell>
            <Table.Cell>{row.comment}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
}

// oxfmt-ignore
const gutterSizes: {
  screenWidth: string;
  gutter: string;
}[] = [
  { screenWidth: "> 768px", gutter: "size-10 (40px)" },
  { screenWidth: "481px - 767px", gutter: "size-6 (24px)" },
  { screenWidth: "<= 480px", gutter: "size-4 (16px)" },
];

// oxfmt-ignore
const articleAndSchemaData: TableRow[] = [
  {
    container: "Main content",
    width: "Max 60 rem (960px)",
    spacing: (
      <MultilineText
        lines={[
          "Margin-top: size-14 (56px)",
          "Margin-bottom: size-18 (72px)",
          "Gutter left og right: size-10 (40px)",
        ]}
      />
    ),
    comment:
      "Gir større plass for bilder, tabeller, diagrammer, infobokser, kodeeksempler, o.l.",
  },
  {
    container: "Prose",
    width: "Max 44,25 rem (708px)",
    spacing: "Size-0 (legg på spesifikk komponent)",
    comment:
      "Ligger som en class på Main content container, og påvirker kun tekstlig innhold.",
  },
];

// oxfmt-ignore
const mainWithInfobox: TableRow[] = [
  {
    container: "Content + Aside",
    width: "81 rem (max 1296px)",
    spacing: (
      <MultilineText
        lines={[
          "Margin-top: size-14 (56px)",
          "Margin-bottom: size-18 (72px)",
          "Column-gap: size-10 (40px)",
        ]}
      />
    ),
  },
  {
    container: "Main content",
    width: (
      <MultilineText lines={["Min 20 rem (320px)", "Max 60 rem (960px)"]} />
    ),
    spacing: "Size-0 på alle sider",
  },
  {
    container: "Aside",
    width: (
      <MultilineText
        lines={["Min 17,5 rem (280px)", "Max 44,25 rem (708px)"]}
      />
    ),
    spacing: "Padding på alle sider: size-6 (24px)",
    comment: "På liten skjerm går Aside under Main content",
  },
];

// oxfmt-ignore
const mainWithAside: TableRow[] = [
  {
    container: "Panel-layout (max-width & centered)",
    width: "Max 120 rem (1920px)",
    spacing: (
      <MultilineText
        lines={[
          "Margin-bottom: size-18 (72px)",
          "Gutter left og right: size-10 (40px)",
          "Column-gap: size-10 (40px)",
        ]}
      />
    ),
    comment:
      "Ved bruk av Hero, skal denne containeren få margin-top: size-14 (56px).",
  },
  {
    container: "Sidepanel",
    width: (
      <MultilineText lines={["Min 17,5 rem (280px)", "Max 26 rem (416x)"]} />
    ),
    spacing: "Padding på alle sider: size-6 (24px)",
  },
  {
    container: "Main content",
    width: (
      <MultilineText
        lines={["Min 20 rem (320px)", "Max 100 rem (1600px)", ""]}
      />
    ),
    spacing: "Size-0 på alle sider",
    comment: "Innholdet blir sentrert horisontal",
  },
];

// oxfmt-ignore
const mainWithAsideAndHero: TableRow[] = [
  {
    gridPlacement: "Hele gridet",
    container: "Content",
    width: "2x2 grid, full bredde",
    spacing: "Ingen",
  },
  {
    gridPlacement: "Rad 1, kolonne 1 og 2",
    container: "Hero/Banner",
    width: "Full bredde min-height: 15 rem (240px)",
    spacing: (
      <MultilineText
        lines={[
          "Padding-top og -bottom: size-14 (56px)",
          "Padding left og right: size-10 (40px)",
        ]}
      />
    ),
    comment: "Ved bruk av Hero, kan sidetittelen stå her.",
  },
  {
    gridPlacement: "Rad 1, kolonne 1 og 2",
    container: "Page title",
    width: "Max 120 rem (1920px)",
    spacing: (
      <MultilineText
        lines={[
          "Padding-top: size-14 (56px)",
          "Padding-bottom: anbefalt spacing ut i fra valgt Heading-størrelse",
        ]}
      />
    ),
    comment:
      "Plasseres over Panel layout containeren. Plasser tittelen slik at den er på linje med hovedinnholdet i main content.",
  },
  {
    gridPlacement: "Sub-grid som fyller rad 2, kolonne 1 og 2",
    container: "Panel-layout",
    width: "1x2 grid, max 120 rem (1920px)",
    spacing: (
      <MultilineText
        lines={[
          "Padding-top: size-14 (56px)",
          "Padding-bottom: size-18 (72px)",
          "Gutter left og right: size-10 (40px)",
          "Column-gap: size-10 (40px)",
        ]}
      />
    ),
    comment:
      "Ved bruk av Hero, skal denne containeren få margin-top: size-14 (56px).",
  },
  {
    gridPlacement: "Subgrid: rad 1, kolonne 1 eller 2",
    container: "Sidepanel",
    width: (
      <MultilineText lines={["Min 17,5 rem (280px)", "Max 26 rem (416px)"]} />
    ),
    spacing: "Padding på alle sider: size-6 (24px)",
  },
  {
    gridPlacement: "Subgrid: rad 1, kolonne 1 eller 2",
    container: "Main content",
    width: (
      <MultilineText lines={["Min 20 rem (320px)", "Max 100 rem (1600px)"]} />
    ),
    spacing: "Size-0 på alle sider",
  },
];

// oxfmt-ignore
const fullWidthWithAside: TableRow[] = [
  {
    container: "Panel-layout (full width)",
    width: "Full bredde",
    spacing: "Size-0",
  },
  {
    container: "Sidepanel",
    width: (
      <MultilineText lines={["Min 17,5 rem (280px)", "Max 26 rem (416px)"]} />
    ),
    spacing: (
      <MultilineText
        lines={["Margin: size-0", "Padding på alle sider: size-6 (24px)"]}
      />
    ),
  },
  {
    container: "Main content",
    width: (
      <MultilineText lines={["Min 20 rem (320px)", "Max 81 rem (1296px)"]} />
    ),
    spacing: (
      <MultilineText
        lines={[
          "Top: size-14 (56px)",
          "Bottom: size-18 (72px)",
          "Padding left og right: (40px)",
          "Margin-inline: auto",
        ]}
      />
    ),
    comment: (
      <MultilineText
        lines={[
          "Maksbredden kan justeres opp om innholdstypen tillater det. Hvis du vil at Main content skal fylle hele bredden, må du overskrive max-width til 100%.",
          "Kartløsninger o.l. skal ikke ha top og bottom spacing.",
        ]}
      />
    ),
  },
];

export function GutterTable() {
  return (
    <Table zebra border className="sb-unstyled">
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell scope="col">Skjermbredde</Table.HeaderCell>
          <Table.HeaderCell scope="col">
            Gutter/Margin til body
          </Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {gutterSizes.map((row) => (
          <Table.Row key={row.screenWidth}>
            <Table.Cell>{row.screenWidth}</Table.Cell>
            <Table.Cell>{row.gutter}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
}

export function ArticleAndSchemaTable() {
  return <LayoutTable rows={articleAndSchemaData} />;
}

export function MainWithInfoboxTable() {
  return <LayoutTable rows={mainWithInfobox} />;
}

export function MainWithAsideTable() {
  return <LayoutTable rows={mainWithAside} />;
}

export function MainWithAsideAndHeroTable() {
  return <LayoutTable showGridPlacement rows={mainWithAsideAndHero} />;
}

export function FullWidthWithAsideTable() {
  return <LayoutTable rows={fullWidthWithAside} />;
}
