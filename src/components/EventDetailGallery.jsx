import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const EventDetailGallery = ({ immagini }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);

    const prevImage = () => setCurrentIndex((idx) => (idx === 0 ? immagini.length - 1 : idx - 1));
    const nextImage = () => setCurrentIndex((idx) => (idx === immagini.length - 1 ? 0 : idx + 1));

    return (
        <div className="w-full max-w-5xl mx-auto my-16 px-4 sm:px-6">
            {/* Carousel principale */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-red-200">
                <img
                    src={immagini[currentIndex]}
                    alt={`Immagine evento ${currentIndex + 1}`}
                    className="w-full h-[450px] sm:h-[500px] md:h-[550px] object-cover cursor-pointer transition-transform duration-300 hover:scale-105"
                    onClick={() => setLightboxOpen(true)}
                    loading="lazy"
                />

                {/* Frecce */}
                <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-red-600/70 hover:bg-red-700/90 text-white p-3 rounded-full shadow-lg transition"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-red-600/70 hover:bg-red-700/90 text-white p-3 rounded-full shadow-lg transition"
                >
                    <ChevronRight className="w-6 h-6" />
                </button>

                {/* Contatore */}
                <div className="absolute bottom-4 right-6 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {currentIndex + 1} / {immagini.length}
                </div>
            </div>

            {/* Lightbox Overlay */}
            {lightboxOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-95 flex items-center justify-center z-50 p-4 transition-opacity duration-300"
                    onClick={() => setLightboxOpen(false)}
                >
                    <button
                        onClick={() => setLightboxOpen(false)}
                        className="absolute top-6 right-6 text-white p-3 rounded-full bg-red-600/80 hover:bg-red-700/90 transition shadow-lg"
                    >
                        <X className="w-6 h-6" />
                    </button>
                    <button
                        onClick={prevImage}
                        className="absolute left-6 top-1/2 -translate-y-1/2 text-white p-4 rounded-full bg-red-600/70 hover:bg-red-700/90 transition shadow-lg"
                    >
                        <ChevronLeft className="w-8 h-8" />
                    </button>
                    <img
                        src={immagini[currentIndex]}
                        alt={`Immagine evento ${currentIndex + 1}`}
                        className="max-h-[90vh] max-w-[90vw] rounded-2xl shadow-2xl"
                    />
                    <button
                        onClick={nextImage}
                        className="absolute right-6 top-1/2 -translate-y-1/2 text-white p-4 rounded-full bg-red-600/70 hover:bg-red-700/90 transition shadow-lg"
                    >
                        <ChevronRight className="w-8 h-8" />
                    </button>
                </div>
            )}

            {/* Miniature */}
            <div className="mt-6 flex justify-center gap-3 overflow-x-auto scrollbar-thin scrollbar-thumb-red-600 scrollbar-track-gray-200">
                {immagini.map((img, idx) => (
                    <img
                        key={idx}
                        src={img}
                        alt={`Thumbnail ${idx + 1}`}
                        className={`w-24 h-24 object-cover rounded-xl cursor-pointer transform transition duration-300 
              hover:scale-110 hover:shadow-xl border-4 ${currentIndex === idx ? 'border-red-600' : 'border-transparent'}`}
                        onClick={() => setCurrentIndex(idx)}
                        loading="lazy"
                    />
                ))}
            </div>
        </div>
    );
};

export default EventDetailGallery;
