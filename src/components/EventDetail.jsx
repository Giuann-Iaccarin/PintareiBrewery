import { ArrowLeft, Beer, Calendar, ChevronRight, Facebook, MapPin, Music, Sparkles, Star, Users, UtensilsCrossed } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { eventiData } from '../data/productsData';
import EventDetailGallery from './EventDetailGallery';

const EventDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [hoveredCard, setHoveredCard] = useState(null);

    const evento = eventiData.find(e => e.id.toString() === id);

    // Simula caricamento iniziale
    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 via-white to-amber-50">
                <div className="text-center animate-fade-in-up">
                    <div className="relative">
                        <Beer className="w-24 h-24 text-red-600 animate-bounce mx-auto mb-6" />
                        <Sparkles className="w-8 h-8 text-yellow-500 absolute -top-2 -right-2 animate-pulse" />
                    </div>
                    <p className="text-xl font-semibold text-red-600 animate-pulse">
                        Caricamento evento...
                    </p>
                </div>
            </div>
        );
    }

    if (!evento) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 via-white to-amber-50 animate-fade-in">
                <div className="text-center">
                    <Beer className="w-24 h-24 text-red-300 mx-auto mb-6 animate-bounce" strokeWidth={1.5} />
                    <p className="text-3xl font-black text-red-600 mb-4 animate-pop-in">Evento non trovato</p>
                    <button
                        onClick={() => navigate('/eventi')}
                        className="bg-red-600 text-white px-8 py-3 rounded-full font-bold hover:bg-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg animate-fade-in-up"
                    >
                        Torna agli Eventi
                    </button>
                </div>
            </div>
        );
    }

    return (
        <section className="pt-24 pb-24 px-6 bg-gradient-to-b from-gray-50 via-white to-amber-50 min-h-screen">
            {/* Background decorative elements */}
            <div className="fixed top-0 right-0 w-96 h-96 bg-gradient-to-br from-amber-200/20 to-red-200/20 rounded-full blur-3xl z-0 animate-float-slow"></div>
            <div className="fixed bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-red-200/20 to-amber-200/20 rounded-full blur-3xl z-0 animate-float-reverse"></div>

            <div className="container mx-auto max-w-6xl relative z-10">
                {/* Back Button con animazione */}
                <button
                    onClick={() => navigate(-1)}
                    className="mb-8 flex items-center gap-2 text-red-600 font-bold hover:text-red-700 transition-all duration-300 transform hover:-translate-x-1 group animate-fade-in-up"
                >
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" strokeWidth={2.5} />
                    Torna indietro
                </button>

                {/* Hero Header con animazioni */}
                <div className="relative bg-gradient-to-br from-red-600 via-red-500 to-amber-600 rounded-3xl overflow-hidden mb-12 shadow-2xl animate-fade-in-up">
                    {/* Decorazioni animate */}
                    <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-10 left-10 w-40 h-40 bg-yellow-300 rounded-full blur-3xl animate-pulse-slow"></div>
                        <div className="absolute bottom-10 right-10 w-48 h-48 bg-white rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
                    </div>

                    {/* Pattern animato */}
                    <div className="absolute inset-0 opacity-10 animate-move-pattern" style={{
                        backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)'
                    }}></div>

                    <div className="relative z-10 p-12 md:p-16 text-center">
                        <div className="inline-block bg-white/20 backdrop-blur-md p-5 rounded-full mb-8 transform transition-all duration-500 hover:scale-110 hover:rotate-12 animate-bounce-in">
                            <Calendar className="w-20 h-20 text-yellow-300" strokeWidth={2.5} />
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-2xl leading-tight animate-stagger-fade-in">
                            {evento.evento}
                        </h1>
                        <div className="flex flex-wrap items-center justify-center gap-4 mb-6 animate-fade-in-up delay-300">
                            <div className="flex items-center gap-2 bg-yellow-400 text-red-700 px-6 py-3 rounded-full font-bold text-lg shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                                <MapPin className="w-5 h-5" strokeWidth={2.5} />
                                {evento.luogo}
                            </div>
                            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-full font-bold text-lg shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                                <Calendar className="w-5 h-5" strokeWidth={2.5} />
                                {evento.mese} {evento.anno}
                            </div>
                        </div>
                        <p className="text-yellow-200 text-xl font-semibold max-w-3xl mx-auto animate-fade-in delay-500">
                            Vieni a scoprire i sapori autentici del Sannio e le nostre birre artigianali
                        </p>
                    </div>
                </div>

                {/* Info Cards Grid con animazioni stagger */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {[
                        {
                            icon: Calendar,
                            title: 'Data Evento',
                            mainText: evento.mese,
                            subText: evento.anno,
                            color: 'red',
                            delay: 0
                        },
                        {
                            icon: MapPin,
                            title: 'Location',
                            mainText: evento.luogo,
                            subText: 'Valle Vitulanese',
                            color: 'yellow',
                            delay: 100
                        },
                        {
                            icon: Beer,
                            title: 'Birre Disponibili',
                            mainText: '4 Birre',
                            subText: 'In degustazione',
                            color: 'amber',
                            delay: 200
                        },
                        {
                            icon: Users,
                            title: 'Tipo Evento',
                            mainText: 'Per Tutti',
                            subText: 'Family friendly',
                            color: 'green',
                            delay: 300
                        }
                    ].map((card, index) => {
                        const Icon = card.icon;
                        return (
                            <div
                                key={index}
                                className="group relative bg-white rounded-2xl p-6 shadow-xl border-t-4 hover:shadow-2xl transition-all duration-500 transform hover:scale-105 animate-fade-in-up"
                                style={{
                                    animationDelay: `${card.delay}ms`,
                                    borderColor: `var(--${card.color}-600)`
                                }}
                                onMouseEnter={() => setHoveredCard(index)}
                                onMouseLeave={() => setHoveredCard(null)}
                            >
                                {/* Hover effect */}
                                <div className={`absolute inset-0 bg-gradient-to-br from-${card.color}-50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

                                <div className="relative z-10">
                                    <div className={`bg-${card.color}-100 p-4 rounded-xl w-fit mb-4 transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-12`}>
                                        <Icon className={`w-8 h-8 text-${card.color}-600`} strokeWidth={2.5} />
                                    </div>
                                    <h3 className="font-black text-gray-800 mb-2 transition-colors duration-300 group-hover:text-gray-900">
                                        {card.title}
                                    </h3>
                                    <p className={`text-${card.color}-700 text-2xl font-black transition-colors duration-300 group-hover:text-${card.color}-800`}>
                                        {card.mainText}
                                    </p>
                                    <p className="text-gray-600 font-semibold text-sm transition-colors duration-300 group-hover:text-gray-700">
                                        {card.subText}
                                    </p>
                                </div>

                                {/* Animated arrow on hover */}
                                <ChevronRight className={`absolute bottom-6 right-6 w-5 h-5 text-${card.color}-600 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300`} />
                            </div>
                        );
                    })}
                </div>

                {/* Descrizione & Highlights */}
                <div className="grid lg:grid-cols-3 gap-8 mb-12">
                    {/* Descrizione */}
                    <div className="lg:col-span-2 animate-fade-in-up delay-400">
                        <div className="group bg-white rounded-3xl p-8 shadow-xl border-2 border-gray-200 hover:border-red-300 transition-all duration-500 transform hover:scale-[1.01]">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
                                <h2 className="text-3xl font-black text-red-600 transition-colors duration-300 group-hover:text-red-700">
                                    L'Evento
                                </h2>
                            </div>
                            <p className="text-gray-700 text-lg leading-relaxed mb-6 transition-colors duration-300 group-hover:text-gray-800">
                                {evento.descrizione}
                            </p>
                            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-2xl p-6 border-l-4 border-amber-500 transform transition-all duration-300 hover:scale-[1.02] group/note">
                                <p className="text-gray-700 leading-relaxed transition-colors duration-300 group-hover/note:text-gray-800">
                                    <span className="font-black text-amber-700">Pintarei Brewery</span> sarà presente con il suo
                                    stand dedicato, dove potrete degustare tutte le nostre birre artigianali e scoprire i sapori
                                    autentici del <span className="font-bold text-amber-700">Sannio beneventano</span>.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Highlights con animazioni stagger */}
                    <div className="space-y-4">
                        {[
                            {
                                icon: Beer,
                                title: 'Degustazione',
                                description: 'Tutte le birre Pintarei disponibili al nostro stand',
                                color: 'yellow',
                                delay: 500
                            },
                            {
                                icon: UtensilsCrossed,
                                title: 'Prodotti Locali',
                                description: 'Sapori e specialità della Valle Vitulanese',
                                color: 'green',
                                delay: 600
                            },
                            {
                                icon: Music,
                                title: 'Musica Live',
                                description: 'Atmosfera festosa e conviviale',
                                color: 'blue',
                                delay: 700
                            },
                            {
                                icon: Sparkles,
                                title: 'Tradizione',
                                description: 'Sagra autentica della cultura sannita',
                                color: 'purple',
                                delay: 800
                            }
                        ].map((highlight, index) => {
                            const Icon = highlight.icon;
                            return (
                                <div
                                    key={index}
                                    className={`group bg-gradient-to-br from-${highlight.color}-50 to-${highlight.color}-100 rounded-2xl p-6 shadow-lg border-2 border-${highlight.color}-300 hover:shadow-2xl transition-all duration-500 transform hover:scale-105 animate-fade-in-up`}
                                    style={{ animationDelay: `${highlight.delay}ms` }}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className={`bg-${highlight.color}-500 p-3 rounded-xl transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-12`}>
                                            <Icon className="w-6 h-6 text-white" strokeWidth={2.5} />
                                        </div>
                                        <div>
                                            <h3 className={`font-black text-${highlight.color}-800 mb-2 transition-colors duration-300 group-hover:text-${highlight.color}-900`}>
                                                {highlight.title}
                                            </h3>
                                            <p className={`text-${highlight.color}-700 text-sm leading-relaxed transition-colors duration-300 group-hover:text-${highlight.color}-800`}>
                                                {highlight.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Gallery */}
                <div className="mb-12 animate-fade-in-up delay-900">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
                        <h2 className="text-4xl font-black text-red-600">Galleria Foto</h2>
                    </div>
                    <EventDetailGallery immagini={evento.immagini} />
                </div>

                {/* CTA Section con animazioni */}
                <div className="bg-gradient-to-r from-red-600 via-red-500 to-amber-600 rounded-3xl p-10 md:p-16 text-center shadow-2xl relative overflow-hidden animate-fade-in-up delay-1000">
                    {/* Decorazioni animate */}
                    <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-0 left-1/4 w-40 h-40 bg-yellow-300 rounded-full blur-3xl animate-float"></div>
                        <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-white rounded-full blur-3xl animate-float-reverse" style={{ animationDelay: '0.5s' }}></div>
                    </div>

                    <div className="relative z-10">
                        <Beer className="w-20 h-20 text-yellow-400 mx-auto mb-6 transform transition-all duration-500 hover:scale-110 hover:rotate-12" strokeWidth={2.5} />
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 animate-pop-in">
                            Ci vediamo alla sagra!
                        </h2>
                        <p className="text-yellow-200 text-xl font-semibold mb-8 max-w-2xl mx-auto animate-fade-in delay-300">
                            Passa a trovarci allo stand Pintarei Brewery e scopri le nostre birre artigianali
                        </p>

                        <div className="flex flex-wrap gap-4 justify-center mb-8 animate-fade-in-up delay-500">
                            {evento.facebook && (
                                <a
                                    href={evento.facebook}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center gap-3 bg-white text-red-600 px-8 py-4 rounded-full font-black text-lg hover:bg-yellow-400 hover:text-red-700 transition-all duration-300 transform hover:scale-105 shadow-xl relative overflow-hidden"
                                >
                                    <Facebook className="w-6 h-6 relative z-10" strokeWidth={2.5} />
                                    <span className="relative z-10">Pagina Facebook</span>
                                    <div className="absolute inset-0 bg-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </a>
                            )}
                            <button
                                onClick={() => navigate('/contatti')}
                                className="group bg-yellow-400 text-red-700 px-8 py-4 rounded-full font-black text-lg hover:bg-white transition-all duration-300 transform hover:scale-105 shadow-xl border-2 border-white relative overflow-hidden"
                            >
                                <span className="relative z-10">Contattaci</span>
                                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </button>
                        </div>

                        <div className="inline-flex items-center gap-3 bg-yellow-400/20 backdrop-blur-md border-2 border-yellow-400 rounded-2xl px-8 py-4 transform transition-all duration-300 hover:scale-105 animate-pulse-slow">
                            <Star className="w-6 h-6 text-yellow-300" strokeWidth={2.5} />
                            <p className="text-white font-bold text-lg">
                                Degustazione gratuita delle nostre 4 birre artigianali
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EventDetail;