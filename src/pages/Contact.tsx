import Section from '../components/layout/Section'
import contact from '../content/contact.json'
import site from '../content/site.json'

const Contact = () => (
  <div className="page">
    <Section label={site.labels.contact} title={contact.title}>
      <p className="lead">{contact.intro}</p>
      <form className="contact-form">
        {contact.fields.map((field) => (
          <label className="form-field" key={field.name}>
            <span className="form-label">{field.label}</span>
            {field.type === 'textarea' ? (
              <textarea name={field.name} rows={5} />
            ) : (
              <input type="text" name={field.name} />
            )}
          </label>
        ))}
        <button className="btn btn-primary" type="submit">
          送信
        </button>
        <p className="form-note">{contact.note}</p>
      </form>
    </Section>
  </div>
)

export default Contact
