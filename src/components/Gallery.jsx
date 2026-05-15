import { galleryContent, galleryImages } from '../data/siteData'

function Gallery() {
  return (
    <section id="galeria" className="scroll-mt-28 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--sea)]">
              {galleryContent.eyebrow}
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-none text-[color:var(--ink)] sm:text-5xl">
              {galleryContent.title}
            </h2>
          </div>
          <p className="max-w-2xl leading-8 text-[color:var(--muted)]">
            {galleryContent.description}
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          {galleryImages.map((image) => (
            <figure
              key={image.id}
              className={`group overflow-hidden rounded-[1.25rem] ${
                image.layout === 'featured'
                  ? 'lg:row-span-2'
                  : image.layout === 'wide'
                    ? 'lg:col-span-2'
                    : ''
              }`}
            >
              <img
                alt={image.alt}
                className={`w-full object-cover transition duration-500 group-hover:scale-105 ${
                  image.layout === 'featured'
                    ? 'h-80 sm:h-[30rem] lg:h-full'
                    : image.layout === 'wide'
                      ? 'h-64 sm:h-72'
                      : 'h-60'
                }`}
                decoding="async"
                loading="lazy"
                src={image.src}
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
