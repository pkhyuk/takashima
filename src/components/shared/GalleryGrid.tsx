type GalleryGridProps = {
  items: { title: string; subtitle?: string }[]
}

const GalleryGrid = ({ items }: GalleryGridProps) => (
  <div className="gallery-grid">
    {items.map((item) => (
      <div className="gallery-card" key={item.title}>
        <div className="gallery-placeholder" />
        <div className="gallery-meta">
          <div className="gallery-title">{item.title}</div>
          {item.subtitle && (
            <div className="gallery-subtitle">{item.subtitle}</div>
          )}
        </div>
      </div>
    ))}
  </div>
)

export default GalleryGrid
