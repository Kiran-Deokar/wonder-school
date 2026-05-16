import { motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import ChatAssistant from './ChatAssistant';
import { ImageWithFallback } from './figma/ImageWithFallback';
import award1 from '../assets/award1.jpg';
import award2 from '../assets/award 2.jpg';
import award3 from '../assets/award3.jpg';
import award4 from '../assets/Award4.jpg';
import award5 from '../assets/Award5.jpg';
import seminar1 from '../assets/seminar1.jpg';
import seminar2 from '../assets/seminar2.jpg';
import seminar3 from '../assets/seminar3.jpg';
import seminar4 from '../assets/seminar4.jpg';
import seminarVideo from '../assets/Seminar video.mp4';
import classFun from '../assets/ClassFun.png';
import Portfolio from '../assets/Portfolio.png';
import LearningTime from '../assets/LearningTime.png';
import BestFriend from '../assets/BestFriend.png';
import StoryTime from '../assets/StoryTime.png';
import ArtClass from '../assets/ArtClass.png';
import Art from '../assets/Art.png';
import PlayTime from '../assets/PlayTime.jpg';
import Achievement from '../assets/Achievement.png';
import RudreshSirAward from '../assets/Rudresh Sir Award.png';

import { X } from 'lucide-react';

interface ModalContent {
  type: 'image' | 'video';
  src: string;
  alt?: string;
  poster?: string;
  title?: string;
  previewWidth?: string; // Added for custom preview width
  previewHeight?: string; // Added for custom preview height
}

export default function Gallery() {
  const containerRef = useRef(null);
  const [preview, setPreview] = useState<null | ModalContent>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -50]);

  useEffect(() => {
    if (!preview) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreview(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [preview]);

  const awards = [
    {
      url: RudreshSirAward,
      title: 'Pride of our Company',
      emoji: '🏆',
      frameClassName: 'h-[280px]',
      imageClassName: 'object-contain bg-gray-100',
      previewWidth: 'max-w-4xl', // Larger preview for award images
      previewHeight: 'max-h-[85vh]', // Taller preview for award images
    },
    {
      url: award1,
      title: 'Award 1',
      emoji: '🎖️',
      frameClassName: 'h-[280px]',
      imageClassName: 'object-contain bg-gray-100',
      previewWidth: 'max-w-3xl',
      previewHeight: 'max-h-[80vh]',
    },
    {
      url: award2,
      title: 'Award 2',
      emoji: '🥇',
      frameClassName: 'h-[280px]',
      imageClassName: 'object-contain bg-gray-100',
      previewWidth: 'max-w-3xl',
      previewHeight: 'max-h-[80vh]',
    },
    {
      url: award3,
      title: 'Award 3',
      emoji: '🥈',
      frameClassName: 'h-[280px]',
      imageClassName: 'object-contain bg-gray-100',
      previewWidth: 'max-w-3xl',
      previewHeight: 'max-h-[80vh]',
    },
    {
      url: award4,
      title: 'Award 4',
      emoji: '🥉',
      frameClassName: 'h-[280px]',
      imageClassName: 'object-contain bg-gray-100',
      previewWidth: 'max-w-3xl',
      previewHeight: 'max-h-[80vh]',
    },
    {
      url: award5,
      title: 'Award 5',
      emoji: '🏅',
      frameClassName: 'h-[280px]',
      imageClassName: 'object-contain bg-gray-100',
      previewWidth: 'max-w-3xl',
      previewHeight: 'max-h-[80vh]',
    },
  ];
  
  const seminars = [
    { type: 'video' as const, src: seminarVideo },
    { type: 'image' as const, src: seminar1 },
    { type: 'image' as const, src: seminar2 },
    { type: 'image' as const, src: seminar3 },
    { type: 'image' as const, src: seminar4 },
  ];

  const galleryImages = [
    {
      url: classFun,
      title: 'Classroom Fun',
      emoji: '📚',
      frameClassName: 'h-[280px]',
      imageClassName: 'object-contain bg-gray-100',
      previewWidth: 'max-w-2xl', // Standard preview for gallery images
      previewHeight: 'max-h-[70vh]',
    },
    {
      url: Portfolio,
      title: 'Happy Smiles',
      emoji: '😊',
      frameClassName: 'h-[280px]',
      imageClassName: 'object-contain bg-gray-100',
      previewWidth: 'max-w-2xl',
      previewHeight: 'max-h-[70vh]',
    },
    {
      url: LearningTime,
      title: 'Learning Time',
      emoji: '🎨',
      frameClassName: 'h-[280px]',
      imageClassName: 'object-contain bg-gray-100',
      previewWidth: 'max-w-2xl',
      previewHeight: 'max-h-[70vh]',
    },
    {
      url: BestFriend,
      title: 'Best Friends',
      emoji: '👫',
      frameClassName: 'h-[280px]',
      imageClassName: 'object-contain bg-gray-100',
      previewWidth: 'max-w-2xl',
      previewHeight: 'max-h-[70vh]',
    },
    {
      url: PlayTime,
      title: 'Playtime',
      emoji: '🎮',
      frameClassName: 'h-[280px]',
      imageClassName: 'object-cover',
      previewWidth: 'max-w-2xl',
      previewHeight: 'max-h-[70vh]',
    },
    {
      url: ArtClass,
      title: 'Art Class',
      emoji: '🖌️',
      frameClassName: 'h-[280px]',
      imageClassName: 'object-contain bg-gray-100',
      previewWidth: 'max-w-2xl',
      previewHeight: 'max-h-[70vh]',
    },
    {
      url: StoryTime,
      title: 'Story Time',
      emoji: '📖',
      frameClassName: 'h-[280px]',
      imageClassName: 'object-contain bg-gray-100',
      previewWidth: 'max-w-2xl',
      previewHeight: 'max-h-[70vh]',
    },
    {
      url: Achievement,
      title: 'Achievement',
      emoji: '🌳',
      frameClassName: 'h-[280px]',
      imageClassName: 'object-contain bg-gray-100',
      previewWidth: 'max-w-3xl', // Achievement image gets larger preview
      previewHeight: 'max-h-[80vh]',
    },
    {
      url: Art,
      title: 'Building Dreams',
      emoji: '🧱',
      frameClassName: 'h-[280px]',
      imageClassName: 'object-contain bg-gray-100',
      previewWidth: 'max-w-2xl',
      previewHeight: 'max-h-[70vh]',
    },
  ];

  // Distribute images into 3 columns for masonry layout
  const column1 = galleryImages.filter((_, i) => i % 3 === 0);
  const column2 = galleryImages.filter((_, i) => i % 3 === 1);
  const column3 = galleryImages.filter((_, i) => i % 3 === 2);

  return (
    <section
      id="gallery"
      ref={containerRef}
      className="py-20 bg-gradient-to-b from-purple-50 via-pink-50 to-yellow-50 relative overflow-hidden"
    >
      {/* Chat Assistant */}
      <ChatAssistant />
      {/* Decorative Elements */}
      <motion.div
        className="absolute top-10 left-10 text-8xl opacity-10"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      >
        📸
      </motion.div>
      <motion.div
        className="absolute bottom-10 right-10 text-7xl opacity-10"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        🎨
      </motion.div>

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-block text-6xl mb-4"
            animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            📸
          </motion.div>
          <h2 className="inline-block text-4xl md:text-6xl mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent leading-[1.25] pb-2 overflow-visible">
            Kids Gallery
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Capturing the joy, wonder, and magic of learning! ✨
          </p>
        </motion.div>

        {/* Masonry Grid with Parallax */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Column 1 */}
          <motion.div style={{ y: y1 }} className="space-y-6">
            {column1.map((image, index) => (
              <GalleryCard
                key={index}
                image={image}
                index={index}
                onOpen={() => setPreview({ 
                  type: 'image', 
                  src: image.url, 
                  title: image.title,
                  previewWidth: image.previewWidth,
                  previewHeight: image.previewHeight
                })}
              />
            ))}
          </motion.div>

          {/* Column 2 */}
          <motion.div style={{ y: y2 }} className="space-y-6">
            {column2.map((image, index) => (
              <GalleryCard
                key={index}
                image={image}
                index={index}
                onOpen={() => setPreview({ 
                  type: 'image', 
                  src: image.url, 
                  title: image.title,
                  previewWidth: image.previewWidth,
                  previewHeight: image.previewHeight
                })}
              />
            ))}
          </motion.div>

          {/* Column 3 */}
          <motion.div style={{ y: y3 }} className="space-y-6">
            {column3.map((image, index) => (
              <GalleryCard
                key={index}
                image={image}
                index={index}
                onOpen={() => setPreview({ 
                  type: 'image', 
                  src: image.url, 
                  title: image.title,
                  previewWidth: image.previewWidth,
                  previewHeight: image.previewHeight
                })}
              />
            ))}
          </motion.div>
        </div>

        {/* Awards Section */}
        <motion.div
          id="awards"
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl md:text-4xl text-center mb-8 text-gray-800">Awards</h3>
          
          {/* Mobile: Single column */}
          <div className="grid grid-cols-1 md:hidden gap-4">
            {awards.map((award, index) => (
              <GalleryCard
                key={index}
                image={award}
                index={index}
                onOpen={() => setPreview({ 
                  type: 'image', 
                  src: award.url, 
                  title: award.title,
                  previewWidth: award.previewWidth,
                  previewHeight: award.previewHeight
                })}
              />
            ))}
          </div>
          
          {/* Desktop: 3-column masonry */}
          <div className="hidden md:block">
            <div className="grid grid-cols-3 gap-6">
              {/* Column 1 - Awards 0, 3 */}
              <motion.div style={{ y: y1 }} className="space-y-6">
                <GalleryCard
                  key={0}
                  image={awards[0]}
                  index={0}
                  onOpen={() => setPreview({ 
                    type: 'image', 
                    src: awards[0].url, 
                    title: awards[0].title,
                    previewWidth: awards[0].previewWidth,
                    previewHeight: awards[0].previewHeight
                  })}
                />
                <GalleryCard
                  key={3}
                  image={awards[3]}
                  index={3}
                  onOpen={() => setPreview({ 
                    type: 'image', 
                    src: awards[3].url, 
                    title: awards[3].title,
                    previewWidth: awards[3].previewWidth,
                    previewHeight: awards[3].previewHeight
                  })}
                />
              </motion.div>

              {/* Column 2 - Awards 1, 4 */}
              <motion.div style={{ y: y2 }} className="space-y-6">
                <GalleryCard
                  key={1}
                  image={awards[1]}
                  index={1}
                  onOpen={() => setPreview({ 
                    type: 'image', 
                    src: awards[1].url, 
                    title: awards[1].title,
                    previewWidth: awards[1].previewWidth,
                    previewHeight: awards[1].previewHeight
                  })}
                />
                <GalleryCard
                  key={4}
                  image={awards[4]}
                  index={4}
                  onOpen={() => setPreview({ 
                    type: 'image', 
                    src: awards[4].url, 
                    title: awards[4].title,
                    previewWidth: awards[4].previewWidth,
                    previewHeight: awards[4].previewHeight
                  })}
                />
              </motion.div>

              {/* Column 3 - Awards 2, 5 */}
              <motion.div style={{ y: y3 }} className="space-y-6">
                <GalleryCard
                  key={2}
                  image={awards[2]}
                  index={2}
                  onOpen={() => setPreview({ 
                    type: 'image', 
                    src: awards[2].url, 
                    title: awards[2].title,
                    previewWidth: awards[2].previewWidth,
                    previewHeight: awards[2].previewHeight
                  })}
                />
                <GalleryCard
                  key={5}
                  image={awards[5]}
                  index={5}
                  onOpen={() => setPreview({ 
                    type: 'image', 
                    src: awards[5].url, 
                    title: awards[5].title,
                    previewWidth: awards[5].previewWidth,
                    previewHeight: awards[5].previewHeight
                  })}
                />
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Seminars & Training Section */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl md:text-4xl text-center mb-8 text-gray-800">Seminars & Training</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {seminars.map((item, i) => (
              <motion.div
                key={`seminar-${i}`}
                className={`relative overflow-hidden rounded-2xl bg-white shadow-xl border border-gray-100 group cursor-pointer ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                onClick={() =>
                  setPreview({
                    type: item.type,
                    src: item.src,
                    title: item.type === 'video' ? 'Seminar Video' : `Seminar ${i}`,
                    previewWidth: 'max-w-4xl', // Videos get larger preview
                    previewHeight: 'max-h-[85vh]',
                  })
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setPreview({
                      type: item.type,
                      src: item.src,
                      title: item.type === 'video' ? 'Seminar Video' : `Seminar ${i}`,
                      previewWidth: 'max-w-4xl',
                      previewHeight: 'max-h-[85vh]',
                    });
                  }
                }}
              >
                <div className={i === 0 ? 'aspect-[16/9] md:aspect-[3/2] relative overflow-hidden bg-black' : 'aspect-[4/3] relative overflow-hidden bg-black'}>
                  {item.type === 'video' ? (
                    <video
                      src={item.src}
                      className="w-full h-full object-cover block"
                      poster={seminar1}
                      controls
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      onLoadedMetadata={(e) => {
                        const v = e.currentTarget as HTMLVideoElement;
                        const p = v.play();
                        if (p && typeof p.then === 'function') {
                          p.catch(() => {/* ignore autoplay block */});
                        }
                      }}
                    />
                  ) : (
                    <ImageWithFallback
                      src={item.src}
                      alt={`Seminar ${i}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-3 left-3 text-white/90 text-xs px-2 py-1 rounded-full bg-black/40 backdrop-blur-sm">
                  {item.type === 'video' ? 'Seminar Video' : 'Seminar Photo'}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Fun Facts Section */}
        <motion.div
          className="mt-20 bg-gradient-to-r from-red-400 via-yellow-400 to-blue-400 rounded-3xl p-12 text-center shadow-2xl relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          {/* Floating Elements */}
          <motion.div
            className="absolute top-5 left-5 text-4xl"
            animate={{ rotate: [0, 10, -10, 0], y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            🎈
          </motion.div>
          <motion.div
            className="absolute top-10 right-10 text-5xl"
            animate={{ rotate: [0, -10, 10, 0], y: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
          >
            🌟
          </motion.div>
          <motion.div
            className="absolute bottom-5 left-1/4 text-4xl"
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
          >
            ⭐
          </motion.div>

          <div className="relative z-10">
            <motion.div
              className="text-7xl mb-6"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🎉
            </motion.div>
            <h3 className="text-3xl md:text-4xl text-white mb-4">
              Every Child Deserves Wonder!
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Join 200+ preschools creating magical learning experiences with Wonder Learning!
            </p>
            <motion.a
              href="https://wa.me/919766468566?text=Hi! I'm ready to start my journey with Wonder Learning."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-orange-600 px-10 py-4 rounded-full shadow-xl"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Journey! 🚀
            </motion.a>
          </div>
        </motion.div>

        {/* Preview Modal - Updated with dynamic sizing */}
        {preview && (
          <div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3"
            onClick={() => setPreview(null)}
            role="dialog"
            aria-modal="true"
          >
            <div
              className={`relative w-full ${preview.previewWidth || 'max-w-2xl sm:max-w-3xl md:max-w-4xl'} max-h-[80vh] bg-transparent rounded-xl overflow-hidden`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                aria-label="Close preview"
                className="absolute -top-2 -right-2 z-10 bg-white/95 hover:bg-white text-gray-800 rounded-full w-8 h-8 flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105"
                onClick={() => setPreview(null)}
              >
                <X size={18} />
              </button>

              {/* Content Container */}
              <div className="w-full h-full flex flex-col">
                {/* Media Container */}
                <div className="flex-1 min-h-0 flex items-center justify-center">
                  {preview.type === 'video' ? (
                    <video
                      src={preview.src}
                      className={`w-full h-full object-contain ${preview.previewHeight || 'max-h-[75vh]'} rounded-lg shadow-2xl`}
                      controls
                      autoPlay
                      playsInline
                    />
                  ) : (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <ImageWithFallback
                        src={preview.src}
                        alt={preview.title || 'Preview'}
                        className={`max-w-full ${preview.previewHeight || 'max-h-[75vh]'} w-auto h-auto object-contain rounded-lg shadow-2xl`}
                      />
                    </div>
                  )}
                </div>

                {/* Title Bar */}
                {preview.title && (
                  <div className="px-4 py-2 mt-2 bg-black/50 backdrop-blur-md rounded-lg mx-auto">
                    <h3 className="text-sm font-medium text-white text-center">
                      {preview.title}
                    </h3>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function GalleryCard({
  image,
  index,
  onOpen,
}: {
  image: any;
  index: number;
  onOpen?: () => void;
}) {
  return (
    <motion.div
      className="relative group rounded-3xl overflow-hidden shadow-xl bg-white cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.05, rotate: Math.random() > 0.5 ? 2 : -2 }}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (!onOpen) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
    >
      {/* Image Container with fixed height */}
      <div className={['relative overflow-hidden', image.frameClassName || 'h-[280px]'].filter(Boolean).join(' ')}>
        <ImageWithFallback
          src={image.url}
          alt={image.title}
          className={[
            'w-full h-full transition-transform duration-500 group-hover:scale-110',
            image.imageClassName || 'object-cover',
          ].filter(Boolean).join(' ')}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Title and Emoji */}
        <div className="absolute bottom-0 left-0 right-0 p-3 md:p-6 text-white md:transform md:translate-y-full md:group-hover:translate-y-0 md:transition-transform md:duration-300">
          <div className="flex items-center gap-2 md:gap-3">
            <motion.span
              className="text-2xl md:text-4xl"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {image.emoji}
            </motion.span>
            <h3 className="text-sm md:text-xl font-medium">{image.title}</h3>
          </div>
        </div>
      </div>

      {/* Floating Emoji on Hover */}
      <motion.div
        className="absolute top-4 right-4 text-5xl pointer-events-none"
        initial={{ scale: 0, rotate: -180 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 200, delay: index * 0.05 }}
      >
        {image.emoji}
      </motion.div>

      {/* Corner Decoration */}
      <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br from-yellow-300 to-orange-300 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
    </motion.div>
  );
}