type PageHeroProps = {
  heading: string
  subline?: string
  imageSrc?: string
  videoSrc?: string
}

const PageHero = ({ heading, subline, imageSrc, videoSrc }: PageHeroProps) => (
  <section className="hero">
    <div className="hero-media">
      {videoSrc ? (
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster={imageSrc}
        >
          <source src={videoSrc} />
        </video>
      ) : (
        <img className="hero-image" src={imageSrc} alt="" />
      )}
      <div className="hero-overlay" />
    </div>
    <div className="container hero-content">
      <p className="hero-subline">{subline}</p>
      <h1 className="hero-title">{heading}</h1>
    </div>
  </section>
)

export default PageHero
