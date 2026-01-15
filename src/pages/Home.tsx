import PageHero from '../components/layout/PageHero'
import Section from '../components/layout/Section'
import CompanySummary from '../components/home/CompanySummary'
import ServiceCards from '../components/home/ServiceCards'
import TechHighlight from '../components/home/TechHighlight'
import TrustBlock from '../components/home/TrustBlock'
import home from '../content/home.json'
import site from '../content/site.json'

const Home = () => (
  <div className="page">
    <PageHero
      heading={home.hero.heading}
      subline={home.hero.subline}
      imageSrc={home.hero.image}
      videoSrc={home.hero.video || undefined}
    />
    <Section label={site.labels.services} title="事業領域">
      <ServiceCards />
    </Section>
    <Section label={site.labels.technology} title="技術と品質">
      <TechHighlight />
    </Section>
    <Section label={site.labels.trust} title={home.trust.title} tone="neutral">
      <TrustBlock />
    </Section>
    <Section label={site.labels.company} title={home.companySummary.title}>
      <CompanySummary />
    </Section>
  </div>
)

export default Home
