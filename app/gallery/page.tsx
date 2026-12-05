"use client";
import { useState, useEffect } from 'react';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import AlbumCard, {
  AlbumConfig,
  AlbumItem,
  AlbumPhoto,
  buildAlbumPhotos,
} from '@/components/album-card';
import GalleryLightbox from '@/components/gallery-lightbox';

// ============================================================================
// 1. GALLERY IMAGES (Easy to edit!)
// Put images in public/images/gallery/ named 1.jpeg, 2.jpeg, 3.jpeg, ...
// Just update the number below to match how many images are in the folder.
// ============================================================================
const GALLERY_IMAGE_COUNT = 116;

const images: AlbumPhoto[] = Array.from({ length: GALLERY_IMAGE_COUNT }, (_, i) => ({
  id: i + 1,
  url: `/images/gallery/${i + 1}.jpeg`,
  title: `GRA Event Image ${i + 1}`,
}));

// ============================================================================
// 2. ALBUMS CONFIGURATION (Easy to edit!)
// To add a new album:
//   1. Put your photos inside public/images/albums/<folder>/
//      and name them 1.jpeg, 2.jpeg, 3.jpeg, ...
//   2. Copy an album object below and change:
//      - folder: your folder name (e.g. 'album2')
//      - imageCount: total number of photos in that folder
//      - imageExtension: 'jpeg' (or 'jpg', 'png', 'webp')
//      - noteHeading / noteParagraphs / noteClosing: the note shown beside it
// ============================================================================
const albumsConfig: AlbumConfig[] = [
  {
    id: 'album1',
    folder: 'album1',
    imageCount: 16,
    imageExtension: 'jpeg',
    title: 'GRA Highlight Album 1',
    noteHeading: 'گوجرانوالہ ریفریجریشن ایسوسی ایشن کی نمایاں کامیابی!',
    noteParagraphs: [
      'گوجرانوالہ چیمبر آف کامرس میں گوجرانوالہ ریفریجریشن ایسوسی ایشن کی نمایاں پوزیشن ایسوسی ایشن کے تمام ممبران کی انتھک محنت، اتحاد اور مشترکہ کاوشوں کا ثبوت ہے۔',
      'چیمبر کی اسٹینڈنگ کمیٹی کے چیئرمین کے اہم عہدے پر جناب علی مہر کی کامیابی پر دلی مبارکباد پیش کرتے ہیں۔',
      'یہ کامیابی پوری ایسوسی ایشن کے لیے باعثِ فخر ہے۔ دعا ہے کہ یہ کامیابیاں مستقبل میں بھی ہمارا مقدر بنیں۔',
    ],
    noteClosing: 'گوجرانوالہ ریفریجریشن ایسوسی ایشن — اتحاد، خدمت اور ترقی!',
  },
];

const albums: AlbumItem[] = albumsConfig.map((album) => ({
  ...album,
  photos: buildAlbumPhotos(album),
}));

interface LightboxState {
  items: AlbumPhoto[];
  index: number;
  showThumbnails?: boolean;
}

export default function Gallery() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [visibleImages, setVisibleImages] = useState<number[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-index'));
            setVisibleImages((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.gallery-image').forEach((img) => {
      observer.observe(img);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      <div className="pt-32 px-8 md:px-16">
        <h1 className="text-4xl font-bold text-[#444444] mb-4 animate-fadeIn">
          Our Gallery
        </h1>
        <p
          className="text-[#444444]/60 max-w-2xl mb-12 animate-fadeIn"
          style={{ animationDelay: '0.2s' }}
        >
          Explore our curated gallery showcasing the highlights of the Gujranwala
          Refrigeration Association&apos;s most recent event, featuring cutting-edge
          innovations in refrigeration and HVAC technology.
        </p>

        {/* Main Gallery Images */}
        <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-8 space-y-8 mb-20">
          {images.map((image, index) => (
            <div
              key={image.id}
              data-index={index}
              className={`gallery-image break-inside-avoid transition-all duration-700 ${
                visibleImages.includes(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-20'
              }`}
              onClick={() =>
                setLightbox({ items: images, index, showThumbnails: false })
              }
            >
              <div className="relative group cursor-pointer">
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full rounded-lg shadow-lg transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-[#00E083]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-black/70 text-white p-2 rounded-lg text-sm w-full">
                    <h3 className="font-semibold">{image.title}</h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Event Albums Section (shown at the last after all gallery images) */}
        {albums.length > 0 && (
          <section className="mb-20 pt-8 border-t border-gray-200">
            <h2 className="text-3xl font-bold text-[#444444] mb-3">
              Event Albums &amp; Highlights
            </h2>
            <p className="text-[#444444]/60 max-w-2xl mb-10">
              Click any photo in an album to browse the full collection.
            </p>

            <div className="space-y-10">
              {albums.map((album) => (
                <AlbumCard
                  key={album.id}
                  album={album}
                  onPhotoClick={(photoIndex) =>
                    setLightbox({
                      items: album.photos,
                      index: photoIndex,
                      showThumbnails: true,
                    })
                  }
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Fullscreen Image / Album Lightbox */}
      {lightbox !== null && (
        <GalleryLightbox
          items={lightbox.items}
          index={lightbox.index}
          showThumbnails={lightbox.showThumbnails}
          onClose={() => setLightbox(null)}
          onChangeIndex={(newIndex) =>
            setLightbox((prev) => (prev ? { ...prev, index: newIndex } : null))
          }
        />
      )}

      <Footer />
    </main>
  );
}



