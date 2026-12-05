"use client";

import { Images } from "lucide-react";

export interface AlbumPhoto {
  id: number;
  url: string;
  title: string;
}

export interface AlbumConfig {
  id: string;
  folder: string;
  imageCount: number;
  imageExtension?: string;
  /** Optional explicit file names (e.g. ['1.jpeg', 'photo.png']) instead of 1..imageCount */
  imageNames?: string[];
  title?: string;
  noteHeading: string;
  noteParagraphs: string[];
  noteClosing?: string;
}

export interface AlbumItem extends AlbumConfig {
  photos: AlbumPhoto[];
}

export function buildAlbumPhotos(album: AlbumConfig): AlbumPhoto[] {
  const ext = album.imageExtension || "jpeg";
  if (album.imageNames && album.imageNames.length > 0) {
    return album.imageNames.map((name, i) => ({
      id: i + 1,
      url: `/images/albums/${album.folder}/${name}`,
      title: `${album.title || album.folder} - Photo ${i + 1}`,
    }));
  }

  return Array.from({ length: album.imageCount }, (_, i) => ({
    id: i + 1,
    url: `/images/albums/${album.folder}/${i + 1}.${ext}`,
    title: `${album.title || album.folder} - Photo ${i + 1}`,
  }));
}

interface AlbumCardProps {
  album: AlbumItem;
  onPhotoClick: (photoIndex: number) => void;
}

export default function AlbumCard({ album, onPhotoClick }: AlbumCardProps) {
  const photos = album.photos;
  const total = photos.length;
  const previewPhotos = photos.slice(0, 4);
  const extraCount = total > 4 ? total - 4 : 0;

  return (
    <div className="bg-gray-50/90 border border-gray-200 rounded-2xl p-5 sm:p-8 shadow-lg">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* WhatsApp-style Photo Collage */}
        <div className="lg:col-span-5">
          {total === 1 && (
            <div
              onClick={() => onPhotoClick(0)}
              className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group shadow-md bg-black/5"
            >
              <img
                src={previewPhotos[0].url}
                alt={previewPhotos[0].title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#00E083]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          )}

          {total === 2 && (
            <div className="grid grid-cols-2 gap-1.5 aspect-square rounded-2xl overflow-hidden shadow-md bg-white">
              {previewPhotos.map((photo, idx) => (
                <div
                  key={photo.id}
                  onClick={() => onPhotoClick(idx)}
                  className="relative h-full w-full overflow-hidden cursor-pointer group"
                >
                  <img
                    src={photo.url}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />
                </div>
              ))}
            </div>
          )}

          {total === 3 && (
            <div className="grid grid-cols-2 grid-rows-2 gap-1.5 aspect-square rounded-2xl overflow-hidden shadow-md bg-white">
              {previewPhotos.map((photo, idx) => (
                <div
                  key={photo.id}
                  onClick={() => onPhotoClick(idx)}
                  className={`relative h-full w-full overflow-hidden cursor-pointer group ${
                    idx === 0 ? "row-span-2" : ""
                  }`}
                >
                  <img
                    src={photo.url}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />
                </div>
              ))}
            </div>
          )}

          {total >= 4 && (
            <div className="grid grid-cols-2 grid-rows-2 gap-1.5 aspect-square rounded-2xl overflow-hidden shadow-md bg-white">
              {previewPhotos.map((photo, idx) => {
                const isLastWithOverlay = idx === 3 && extraCount > 0;
                return (
                  <div
                    key={photo.id}
                    onClick={() => onPhotoClick(idx)}
                    className="relative h-full w-full overflow-hidden cursor-pointer group"
                  >
                    <img
                      src={photo.url}
                      alt={photo.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {isLastWithOverlay ? (
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/65 to-black/55 group-hover:from-black/85 group-hover:via-black/75 group-hover:to-black/65 backdrop-blur-[1px] transition-all duration-300 flex items-center justify-center">
                        <span className="text-white text-3xl sm:text-4xl font-bold tracking-wide drop-shadow-md select-none">
                          {extraCount}+
                        </span>
                      </div>
                    ) : (
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {total > 0 && (
            <div className="mt-3 flex items-center justify-between text-sm text-[#444444]/70 px-1">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Images size={16} className="text-[#00E083]" />
                {total} {total === 1 ? "Photo" : "Photos"}
              </span>
              <button
                type="button"
                onClick={() => onPhotoClick(0)}
                className="text-[#00b86b] hover:text-[#009959] font-medium transition-colors"
              >
                View Album →
              </button>
            </div>
          )}
        </div>

        {/* Urdu Note beside the Collage */}
        <div
          dir="rtl"
          lang="ur"
          className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 text-right"
          style={{
            fontFamily:
              "'Noto Naskh Arabic', 'Noto Sans Arabic', 'Segoe UI', Tahoma, Arial, sans-serif",
          }}
        >
          <h3 className="text-xl sm:text-2xl font-bold text-[#444444] mb-5 leading-relaxed">
            {album.noteHeading}
          </h3>

          <div className="space-y-4 text-[#444444]/90 text-base sm:text-lg leading-loose">
            {album.noteParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          {album.noteClosing && (
            <p className="mt-6 pt-4 border-t border-gray-100 border-r-4 border-r-[#00E083] pr-4 font-semibold text-[#444444] text-base sm:text-lg leading-relaxed">
              {album.noteClosing}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
