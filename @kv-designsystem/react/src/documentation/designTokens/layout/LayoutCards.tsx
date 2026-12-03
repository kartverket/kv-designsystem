import { Card } from '../../../components/card/Card';
import { Heading } from '../../../components/typography/heading/Heading';
import { Tag } from '../../../components/tag/Tag';
import ArticleImage from '../../../../assets/img/Layout_Mini_Article.png';
import SchemaImage from '../../../../assets/img/Layout_Mini_Schema.png';
import InfoboxImage from '../../../../assets/img/Layout_Mini_Infobox.png';
import AsideImage from '../../../../assets/img/Layout_Mini_Aside.png';
import MapImage from '../../../../assets/img/Layout_Mini_Map.png';
import DashboardImage from '../../../../assets/img/Layout_Mini_Dashboard.png';
import FullwidthAsideImage from '../../../../assets/img/Layout_Mini_FullwidthAside.png';
import classes from '../../styles/layout.module.css';

type LayoutCardData = {
  imageSource: string;
  altText: string;
  heading: string;
  href: string;
};

type LayoutCardProps = LayoutCardData & {
  tag: string;
};

type LayoutCardsGridProps = {
  cardData: LayoutCardData[];
  tag: string;
};

function LayoutCard({ imageSource, altText, heading, href, tag }: LayoutCardProps) {
  return (
    <Card className="sb-unstyled">
      <Card.Block>
        <img src={imageSource} alt={altText} />
      </Card.Block>
      <Card.Block>
        <Tag data-color="support-2">{tag}</Tag>
        <Heading>
          <a href={href}>{heading}</a>
        </Heading>
      </Card.Block>
    </Card>
  );
}

function LayoutCardsGrid({ cardData, tag }: LayoutCardsGridProps) {
  return (
    <div className={`${classes.grid} sb-unstyled`}>
      {cardData.map((card) => (
        <LayoutCard key={card.heading} {...card} tag={tag} />
      ))}
    </div>
  );
}

const centeredLayoutData: LayoutCardData[] = [
  {
    imageSource: ArticleImage,
    altText: 'Illustrasjon av artikkellayout',
    heading: 'Artikkel-/informasjonsside',
    href: '',
  },
  {
    imageSource: SchemaImage,
    altText: 'Illustrasjon av skjemalayout',
    heading: 'Skjema-/registreringsside',
    href: '',
  },
  {
    imageSource: InfoboxImage,
    altText: 'Illustrasjon av layout med infoboks',
    heading: 'Hovedinnhold med infoboks',
    href: '',
  },
  {
    imageSource: AsideImage,
    altText: 'Illustrasjon av layout med sidepanel',
    heading: 'Hovedinnhold med sidepanel',
    href: '',
  },
];

const fullwidthLayoutData: LayoutCardData[] = [
  {
    imageSource: MapImage,
    altText: 'Illustrasjon av kartløsning',
    heading: 'Kartløsning',
    href: '',
  },
  {
    imageSource: DashboardImage,
    altText: 'Illustrasjon av dashboard',
    heading: 'Dashboard',
    href: '',
  },
  {
    imageSource: FullwidthAsideImage,
    altText: 'Illustrasjon av layout med sidepanel',
    heading: 'Sidepanel til hovedinnhold',
    href: '',
  },
];

export function CenteredLayoutCards() {
  return <LayoutCardsGrid cardData={centeredLayoutData} tag="Sentrert" />;
}

export function FullwidthLayoutCards() {
  return <LayoutCardsGrid cardData={fullwidthLayoutData} tag="Fullbredde" />;
}
