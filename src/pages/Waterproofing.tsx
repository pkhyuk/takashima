import Section from '../components/layout/Section'
import GalleryGrid from '../components/shared/GalleryGrid'
import services from '../content/services.json'
import site from '../content/site.json'

const Waterproofing = () => {
  const data = services.waterproofing
  return (
    <div className="page">
      <Section label={site.labels.services} title={data.title}>
        <p className="lead">{data.intro}</p>
        <ul className="feature-list">
          {data.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </Section>
      <Section label="Works" title="施工実績" tone="neutral">
        <GalleryGrid items={data.works} />
      </Section>
    </div>
  )
}

export default Waterproofing
