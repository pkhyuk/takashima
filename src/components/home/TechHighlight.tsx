import home from '../../content/home.json'

const TechHighlight = () => (
  <div className="tech-block">
    <h3 className="tech-title">{home.technology.title}</h3>
    {home.technology.body.map((paragraph) => (
      <p className="tech-paragraph" key={paragraph}>
        {paragraph}
      </p>
    ))}
  </div>
)

export default TechHighlight
