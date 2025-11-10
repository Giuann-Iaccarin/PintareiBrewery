import { Activity, ArrowLeft, Beer, Clock, Droplet, Facebook, Heart, Instagram, Leaf, Palette, Share2, Sparkles, Target, Video, Youtube } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { birreData, riduzioniData } from '../data/productsData';

const BeerDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [hoveredElement, setHoveredElement] = useState(null);
    const [isLiked, setIsLiked] = useState(false);

    const allProducts = [...birreData, ...riduzioniData];
    const beer = allProducts.find(b => b.id === parseInt(id));

    // Simula caricamento iniziale
    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    // Auto-rotate images if multiple exist
    useEffect(() => {
        if (beer?.immagini?.length > 1) {
            const interval = setInterval(() => {
                setCurrentImageIndex(prev => (prev + 1) % beer.immagini.length);
            }, 5000);
            return () => clearInterval(interval);
        }
    }, [beer?.immagini]);

    if (isLoading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-yellow-50 via-red-50 to-white px-4">
                <div className="text-center animate-fade-in-up">
                    <div className="relative">
                        <Beer className="w-24 h-24 text-red-600 animate-bounce mx-auto mb-6" />
                        <Sparkles className="w-8 h-8 text-yellow-500 absolute -top-2 -right-2 animate-pulse" />
                    </div>
                    <p className="text-xl font-semibold text-red-600 animate-pulse">
                        Caricamento prodotto...
                    </p>
                </div>
            </div>
        );
    }

    if (!beer) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-yellow-50 via-red-50 to-white px-4 animate-fade-in">
                <Beer className="w-24 h-24 text-red-300 mx-auto mb-6 animate-bounce" />
                <h1 className="text-3xl font-bold text-red-600 mb-4 animate-pop-in">Prodotto non trovato</h1>
                <button
                    onClick={() => navigate('/birre')}
                    className="px-6 py-3 bg-red-600 text-white rounded-full shadow-lg hover:bg-red-700 hover:scale-105 transition-all duration-300 transform font-bold animate-fade-in-up"
                >
                    Torna alla lista
                </button>
            </div>
        );
    }

    return (
        <section className="pt-16 pb-24 px-6 bg-gradient-to-br from-yellow-50 via-red-50 to-white min-h-screen font-sans text-gray-700 relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="fixed top-0 right-0 w-96 h-96 bg-gradient-to-br from-amber-200/20 to-red-200/20 rounded-full blur-3xl z-0 animate-float-slow"></div>
            <div className="fixed bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-red-200/20 to-amber-200/20 rounded-full blur-3xl z-0 animate-float-reverse"></div>

            <div className="relative z-10">
                {/* Header con animazione */}
                <div className="flex justify-center gap-4 mt-12 animate-fade-in-up">
                    <h1 className="text-5xl md:text-6xl font-extrabold text-red-600 text-center animate-stagger-fade-in">
                        {beer.nome}
                    </h1>
                </div>

                {/* Card principale */}
                <div className="max-w-6xl mx-auto bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden border border-gray-100 mt-12 transform transition-all duration-500 hover:shadow-3xl animate-fade-in-up delay-300">

                    {/* Carousel immagini migliorato */}
                    {beer.immagini?.length > 0 && (
                        <div className="relative h-80 md:h-96 overflow-hidden group">
                            {beer.immagini.map((img, idx) => (
                                <img
                                    key={idx}
                                    src={img}
                                    alt={`${beer.nome} ${idx + 1}`}
                                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out ${idx === currentImageIndex
                                            ? 'opacity-100 scale-100'
                                            : 'opacity-0 scale-105'
                                        }`}
                                    onLoad={() => setIsLoading(false)}
                                />
                            ))}

                            {/* Overlay con effetti */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-center justify-center p-4">
                                <div className="text-center transform transition-all duration-500 group-hover:scale-110">
                                    <Beer className="w-36 h-36 text-white/90 animate-float-slow" strokeWidth={3} />
                                    <Sparkles className="w-8 h-8 text-yellow-400 absolute top-4 right-4 animate-pulse" />
                                </div>
                            </div>

                            {/* Indicatori immagine */}
                            {beer.immagini.length > 1 && (
                                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                                    {beer.immagini.map((_, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setCurrentImageIndex(idx)}
                                            className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === currentImageIndex
                                                    ? 'bg-yellow-400 scale-125'
                                                    : 'bg-white/60 hover:bg-white'
                                                }`}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Contenuto dettagliato */}
                    <div className="p-8 md:p-10 space-y-8">

                        {/* Informazioni principali con animazioni */}
                        <div className="grid md:grid-cols-2 gap-8 animate-fade-in-up delay-400">
                            <div className="space-y-4">
                                <div className="group">
                                    <p className="text-xl font-semibold text-gray-600 transition-colors duration-300 group-hover:text-gray-700">
                                        {beer.sottotitolo}
                                    </p>
                                    <p className="text-gray-700 font-medium mt-1 transition-colors duration-300 group-hover:text-gray-800">
                                        {beer.tipo}
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-gray-600 flex items-center gap-2 transition-colors duration-300 hover:text-gray-800">
                                        <Target className="w-4 h-4 text-red-500" />
                                        <strong>Provenienza:</strong> {beer.provenienza}
                                    </p>
                                    <p className="text-gray-600 flex items-center gap-2 transition-colors duration-300 hover:text-gray-800">
                                        <Clock className="w-4 h-4 text-amber-500" />
                                        <strong>Scuola:</strong> {beer.scuola}
                                    </p>
                                </div>
                            </div>

                            {/* Parametri tecnici con animazioni */}
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { icon: Droplet, value: beer.gradazione, label: 'Alcool', color: 'red', delay: 0 },
                                    { icon: Leaf, value: beer.ibu || '-', label: 'IBU', color: 'green', delay: 100 },
                                    { icon: Palette, value: beer.ebc || '-', label: 'EBC', color: 'orange', delay: 200 },
                                    { icon: Activity, value: beer.plato || '-', label: '°Plato', color: 'amber', delay: 300 }
                                ].map((param, index) => (
                                    <div
                                        key={index}
                                        className={`group bg-${param.color}-50 rounded-xl p-4 text-center border-2 border-${param.color}-200 shadow-sm hover:shadow-2xl transition-all duration-500 transform hover:scale-105 animate-fade-in-up`}
                                        style={{ animationDelay: `${param.delay}ms` }}
                                        onMouseEnter={() => setHoveredElement(`param-${index}`)}
                                        onMouseLeave={() => setHoveredElement(null)}
                                    >
                                        <param.icon className={`mx-auto mb-2 w-6 h-6 text-${param.color}-600 transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-12`} />
                                        <div className={`text-2xl font-bold text-${param.color}-600 transition-colors duration-300 group-hover:text-${param.color}-700`}>
                                            {param.value}
                                        </div>
                                        <span className="text-sm text-gray-600 font-semibold transition-colors duration-300 group-hover:text-gray-700">
                                            {param.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Badge con animazioni */}
                        {beer.badge?.length > 0 && (
                            <div className="flex flex-wrap gap-3 animate-fade-in-up delay-500">
                                {beer.badge.map((b, idx) => (
                                    <span
                                        key={idx}
                                        className="bg-gradient-to-r from-yellow-100 to-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-bold shadow-sm hover:scale-105 transition-all duration-300 transform hover:shadow-md animate-pop-in"
                                        style={{ animationDelay: `${idx * 100}ms` }}
                                    >
                                        {b}
                                    </span>
                                ))}
                            </div>
                        )}

                        {/* Storia / descrizione */}
                        {(beer.descrizione || beer.storia) && (
                            <div className="group animate-fade-in-up delay-600">
                                <h2 className="text-2xl font-black text-red-600 mb-4 flex items-center gap-3 transition-colors duration-300 group-hover:text-red-700">
                                    <Sparkles className="w-6 h-6 text-yellow-500" />
                                    Storia & Descrizione
                                </h2>
                                <div className="space-y-4">
                                    {beer.storia && (
                                        <p className="text-gray-700 leading-relaxed transition-colors duration-300 group-hover:text-gray-800">
                                            {beer.storia}
                                        </p>
                                    )}
                                    {beer.descrizione && (
                                        <p className="text-gray-700 leading-relaxed transition-colors duration-300 group-hover:text-gray-800">
                                            {beer.descrizione}
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Note extra, temperatura, bicchiere */}
                        <div className="grid md:grid-cols-3 gap-6 animate-fade-in-up delay-700">
                            {[
                                { key: 'note_extra', title: 'Curiosità / Note', icon: Sparkles },
                                { key: 'temperatura_servizio', title: 'Temperatura di servizio', icon: Droplet },
                                { key: 'bicchiere_consigliato', title: 'Bicchiere consigliato', icon: Beer }
                            ].map((item, index) => (
                                beer[item.key] && (
                                    <div
                                        key={index}
                                        className="group p-4 bg-gradient-to-br from-gray-50 to-white rounded-2xl border-2 border-gray-200 hover:border-red-300 transition-all duration-500 transform hover:scale-105 hover:shadow-lg"
                                    >
                                        <h3 className="text-lg font-bold text-red-600 mb-2 flex items-center gap-2 transition-colors duration-300 group-hover:text-red-700">
                                            <item.icon className="w-5 h-5" />
                                            {item.title}
                                        </h3>
                                        <p className="text-gray-700 transition-colors duration-300 group-hover:text-gray-800">
                                            {beer[item.key]}
                                        </p>
                                    </div>
                                )
                            ))}
                        </div>

                        {/* Caratteristiche sensoriali */}
                        <div className="group animate-fade-in-up delay-800">
                            <h2 className="text-2xl font-black text-red-600 mb-4 flex items-center gap-3 transition-colors duration-300 group-hover:text-red-700">
                                <Palette className="w-6 h-6 text-amber-500" />
                                Caratteristiche sensoriali
                            </h2>
                            <div className="grid md:grid-cols-3 gap-6">
                                {[
                                    { key: 'aspetto', title: 'Aspetto', icon: Eye },
                                    { key: 'naso', title: 'Al naso', icon: Leaf },
                                    { key: 'bocca', title: 'In bocca', icon: Activity }
                                ].map((sense, index) => (
                                    beer[sense.key] && (
                                        <div
                                            key={index}
                                            className="group/card p-4 bg-white rounded-2xl border-2 border-gray-200 hover:border-amber-300 transition-all duration-500 transform hover:scale-105 hover:shadow-lg"
                                        >
                                            <h3 className="text-lg font-bold text-red-600 mb-2 flex items-center gap-2 transition-colors duration-300 group-hover/card:text-red-700">
                                                <sense.icon className="w-5 h-5" />
                                                {sense.title}
                                            </h3>
                                            <p className="text-gray-700 transition-colors duration-300 group-hover/card:text-gray-800">
                                                {beer[sense.key]}
                                            </p>
                                        </div>
                                    )
                                ))}
                            </div>
                        </div>

                        {/* Abbinamenti consigliati */}
                        {beer.abbinamenti && (
                            <div className="group animate-fade-in-up delay-900">
                                <h2 className="text-2xl font-black text-red-600 mb-4 flex items-center gap-3 transition-colors duration-300 group-hover:text-red-700">
                                    <UtensilsCrossed className="w-6 h-6 text-green-500" />
                                    Abbinamenti consigliati
                                </h2>
                                <div className="bg-gradient-to-r from-green-50 to-amber-50 rounded-2xl p-6 border-l-4 border-green-500 transform transition-all duration-300 hover:scale-[1.02]">
                                    <p className="text-gray-700 leading-relaxed transition-colors duration-300 group-hover:text-gray-800">
                                        {beer.abbinamenti}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Formati disponibili */}
                        {beer.formati?.length > 0 && (
                            <div className="group animate-fade-in-up delay-1000">
                                <h2 className="text-2xl font-black text-red-600 mb-4 flex items-center gap-3 transition-colors duration-300 group-hover:text-red-700">
                                    <Package className="w-6 h-6 text-blue-500" />
                                    Formati disponibili
                                </h2>
                                <div className="flex flex-wrap gap-3">
                                    {beer.formati.map((f, idx) => (
                                        <span
                                            key={idx}
                                            className="bg-gradient-to-r from-red-100 to-yellow-100 text-red-700 px-4 py-2 rounded-full font-bold text-sm border-2 border-red-200 shadow-sm hover:scale-105 transition-all duration-300 transform hover:shadow-md animate-pop-in"
                                            style={{ animationDelay: `${idx * 100}ms` }}
                                        >
                                            {f}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Pulsanti interazione */}
                        <div className="flex flex-wrap gap-4 mt-8 animate-fade-in-up delay-1100">
                            <button
                                className="group flex items-center gap-2 px-6 py-3 rounded-full bg-white border-2 border-red-600 text-red-600 shadow hover:bg-red-50 transition-all duration-300 transform hover:scale-105 hover:shadow-lg font-bold"
                                onClick={() => navigate('/birre')}
                            >
                                <ArrowLeft className="w-5 h-5 transform transition-transform duration-300 group-hover:-translate-x-1" />
                                Torna alla lista
                            </button>

                            <button
                                className="group flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 text-white shadow hover:bg-red-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg font-bold relative overflow-hidden"
                                onClick={() => {
                                    if (navigator.share) {
                                        navigator.share({
                                            title: `Scopri ${beer.nome} - Pintarei Brewery`,
                                            text: beer.descrizione,
                                            url: window.location.href
                                        });
                                    } else {
                                        navigator.clipboard.writeText(window.location.href);
                                        alert('Link copiato negli appunti!');
                                    }
                                }}
                            >
                                <Share2 className="w-5 h-5 relative z-10" />
                                <span className="relative z-10">Condividi</span>
                                <div className="absolute inset-0 bg-red-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </button>

                            <button
                                className={`group flex items-center gap-2 px-6 py-3 rounded-full border-2 ${isLiked
                                        ? 'bg-red-500 border-red-500 text-white'
                                        : 'bg-white border-red-600 text-red-600'
                                    } shadow hover:shadow-lg transition-all duration-300 transform hover:scale-105 font-bold`}
                                onClick={() => setIsLiked(!isLiked)}
                            >
                                <Heart
                                    className={`w-5 h-5 ${isLiked ? 'fill-current' : ''} transform transition-all duration-300 ${isLiked ? 'scale-110' : 'group-hover:scale-110'
                                        }`}
                                />
                                {isLiked ? 'Piaciuta' : 'Mi piace'}
                            </button>
                        </div>

                        {/* Links social dinamici */}
                        {beer.links?.length > 0 && (
                            <div className="mt-12 pt-8 border-t border-gray-200 animate-fade-in-up delay-1200">
                                <h2 className="text-2xl font-black text-red-600 mb-6 text-center flex items-center justify-center gap-3">
                                    <Sparkles className="w-6 h-6 text-yellow-500" />
                                    Scopri il prodotto sui social
                                    <Sparkles className="w-6 h-6 text-yellow-500" />
                                </h2>
                                <div className="flex flex-wrap justify-center gap-6">
                                    {beer.links.map((linkObj, idx) => {
                                        const [platform, url] = Object.entries(linkObj)[0];

                                        const platformMap = {
                                            facebook: { Icon: Facebook, bg: "bg-blue-600 hover:bg-blue-700", label: "Facebook" },
                                            instagram: { Icon: Instagram, bg: "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 hover:opacity-90", label: "Instagram" },
                                            youtube: { Icon: Youtube, bg: "bg-red-600 hover:bg-red-700", label: "YouTube" },
                                            tiktok: { Icon: Video, bg: "bg-black hover:bg-gray-800", label: "TikTok" }
                                        };

                                        if (!platformMap[platform]) return null;

                                        const { Icon, bg, label } = platformMap[platform];

                                        return (
                                            <a
                                                key={idx}
                                                href={url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`group/social flex flex-col items-center transition-all duration-300 transform hover:scale-110 animate-fade-in-up`}
                                                style={{ animationDelay: `${1300 + idx * 100}ms` }}
                                                title={label}
                                            >
                                                <div className={`flex items-center justify-center w-14 h-14 rounded-full shadow-lg ${bg} transform transition-all duration-300 group-hover/social:scale-110 group-hover/social:rotate-12`}>
                                                    <Icon className="w-7 h-7 text-white" />
                                                </div>
                                                <span className="text-sm text-gray-700 mt-2 font-semibold transition-colors duration-300 group-hover/social:text-gray-900">
                                                    {label}
                                                </span>
                                            </a>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

// Aggiungi le icone mancanti
const Eye = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
);

const UtensilsCrossed = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3v18h18M16 5l-4 4m0 0l4 4m-4-4v12" />
    </svg>
);

const Package = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
    </svg>
);

export default BeerDetailsPage;