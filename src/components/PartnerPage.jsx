import { useState, useEffect } from 'react';
import { ArrowRight, Award, Facebook, MapPin, Phone, Users, Sparkles, Heart } from 'lucide-react';
import { partnerData } from '../data/productsData';

const PartnerPage = ({ navigate }) => {
    const [hoveredPartner, setHoveredPartner] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [visiblePartners, setVisiblePartners] = useState([]);

    // Simula caricamento iniziale
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
            // Animazione di entrata sequenziale per i partner
            partnerData.forEach((_, index) => {
                setTimeout(() => {
                    setVisiblePartners(prev => [...prev, index]);
                }, index * 150);
            });
        }, 800);
        return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
        return (
            <section className="min-h-screen pt-28 pb-24 px-6 sm:px-8 relative flex items-center justify-center"
                style={{
                    background: 'linear-gradient(135deg, #fff8ef 0%, #fff2e0 60%, #fff9f5 100%)'
                }}
            >
                <div className="text-center">
                    <div className="relative">
                        <Users className="w-20 h-20 text-red-600 animate-bounce mx-auto mb-4" />
                        <Sparkles className="w-8 h-8 text-yellow-500 absolute -top-2 -right-2 animate-pulse" />
                    </div>
                    <p className="text-xl font-semibold text-red-600 animate-pulse">
                        Caricamento partner...
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section
            className="min-h-screen pt-28 pb-24 px-6 sm:px-8 relative overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, #fff8ef 0%, #fff2e0 60%, #fff9f5 100%)'
            }}
        >
            {/* Sfondo decorativo animato */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-amber-200/30 to-red-200/30 rounded-full blur-3xl z-0 animate-float-slow"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-red-200/30 to-amber-200/30 rounded-full blur-3xl z-0 animate-float-reverse"></div>

            {/* Particelle decorative */}
            <div className="absolute inset-0 z-0">
                {[...Array(15)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-2 h-2 bg-yellow-400/40 rounded-full animate-float"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${3 + Math.random() * 4}s`
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10 container mx-auto max-w-7xl">
                {/* Header con animazioni */}
                <div className="text-center mb-20 animate-fade-in-up">
                    <div className="flex items-center justify-center gap-3 mb-6 animate-slide-in">
                        <div className="h-px w-12 bg-gradient-to-r from-transparent to-red-600 animate-expand-width"></div>
                        <span className="text-red-700 font-black text-sm tracking-widest uppercase animate-pop-in">
                            Community
                        </span>
                        <div className="h-px w-12 bg-gradient-to-l from-transparent to-red-600 animate-expand-width-reverse"></div>
                    </div>

                    <div className="mb-8 animate-bounce-in">
                        <div className="relative inline-flex items-center justify-center">
                            <div className="absolute inset-0 bg-gradient-to-r from-red-400/30 to-yellow-400/30 rounded-full blur-2xl animate-pulse-slow"></div>
                            <div className="relative bg-white/80 backdrop-blur-md p-4 rounded-full border-2 border-red-300/50 shadow-lg transition-all duration-500 hover:scale-110 hover:rotate-12">
                                <Users className="w-16 h-16 text-red-600" strokeWidth={2} />
                            </div>
                        </div>
                    </div>

                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-4 animate-stagger-fade-in">
                        <span className="text-red-700 block animate-slide-down">I Nostri</span>
                        <span className="bg-gradient-to-r from-yellow-500 to-amber-600 bg-clip-text text-transparent animate-gradient-shift">
                            Partner Locali
                        </span>
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-700 font-bold max-w-2xl mx-auto mt-6 animate-fade-in delay-500">
                        Collaboriamo con le eccellenze del Sannio per promuovere la qualità e
                        la tradizione della nostra terra 🍺
                    </p>
                </div>

                {/* Partner Cards con animazioni stagger */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                    {partnerData.map((partner, index) => (
                        <div
                            key={partner.id}
                            className={`group relative flex flex-col justify-between bg-white/80 backdrop-blur-md border-2 border-red-200 rounded-3xl p-8 transition-all duration-500 shadow-lg hover:shadow-2xl hover:-translate-y-2 min-h-[380px] transform ${visiblePartners.includes(index)
                                ? 'opacity-100 translate-y-0'
                                : 'opacity-0 translate-y-8'
                                }`}
                            style={{
                                transitionDelay: `${index * 0.1}s`,
                                animationDelay: `${index * 0.15}s`
                            }}
                            onMouseEnter={() => setHoveredPartner(partner.id)}
                            onMouseLeave={() => setHoveredPartner(null)}
                        >
                            {/* Effetto glow su hover */}
                            <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br from-red-500/10 to-yellow-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${hoveredPartner === partner.id ? 'animate-pulse-glow' : ''
                                }`}></div>

                            <div className="relative z-10">
                                {/* Tag */}
                                <div className="inline-flex items-center gap-2 mb-3 animate-fade-in">
                                    <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
                                    <span className="text-xs font-black text-red-600 tracking-widest uppercase">
                                        {partner.tag}
                                    </span>
                                </div>

                                {/* Icon */}
                                <div className="mb-4 transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-12">
                                    <div className="bg-gradient-to-br from-red-600 to-red-700 w-fit p-3 rounded-xl shadow-md relative overflow-hidden">
                                        <Award className="w-7 h-7 text-yellow-400 relative z-10" strokeWidth={2.5} />
                                        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    </div>
                                </div>

                                {/* Info principale */}
                                <h3 className="text-2xl font-black text-red-600 mb-2 transition-colors duration-300 group-hover:text-red-700">
                                    {partner.nome}
                                </h3>
                                <p className="text-gray-700 font-semibold mb-2 transition-colors duration-300 group-hover:text-gray-800">
                                    {partner.descrizione}
                                </p>

                                {/* Contatti */}
                                <div className="text-gray-700 font-medium mb-2 space-y-1">
                                    <p className="transition-colors duration-300 group-hover:text-gray-800">
                                        <span className="font-bold">Telefono:</span> {partner.telefono}
                                    </p>
                                    <p className="transition-colors duration-300 group-hover:text-gray-800">
                                        <span className="font-bold">Email:</span> {partner.email}
                                    </p>
                                    <p className="transition-colors duration-300 group-hover:text-gray-800">
                                        <span className="font-bold">Luogo:</span> {partner.luogo}
                                    </p>
                                </div>
                            </div>

                            {/* Action Bubbles */}
                            <div className="flex items-center gap-4 mt-auto relative z-10">
                                <a
                                    href={`tel:${partner.telefono}`}
                                    className="group/bubble bg-red-600 hover:bg-red-700 p-3 rounded-full shadow-md transition-all duration-300 transform hover:scale-110 hover:rotate-12 relative overflow-hidden"
                                    title="Chiama"
                                >
                                    <Phone className="w-5 h-5 text-white relative z-10" />
                                    <div className="absolute inset-0 bg-red-700 opacity-0 group-hover/bubble:opacity-100 transition-opacity duration-300"></div>
                                </a>
                                <a
                                    href={partner.facebook}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group/bubble bg-blue-600 hover:bg-blue-700 p-3 rounded-full shadow-md transition-all duration-300 transform hover:scale-110 hover:rotate-12 relative overflow-hidden"
                                    title="Facebook"
                                >
                                    <Facebook className="w-5 h-5 text-white relative z-10" />
                                    <div className="absolute inset-0 bg-blue-700 opacity-0 group-hover/bubble:opacity-100 transition-opacity duration-300"></div>
                                </a>
                                <a
                                    href={partner.mappa}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group/bubble bg-yellow-500 hover:bg-yellow-600 p-3 rounded-full shadow-md transition-all duration-300 transform hover:scale-110 hover:rotate-12 relative overflow-hidden"
                                    title="Apri su mappa"
                                >
                                    <MapPin className="w-5 h-5 text-white relative z-10" />
                                    <div className="absolute inset-0 bg-yellow-600 opacity-0 group-hover/bubble:opacity-100 transition-opacity duration-300"></div>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA finale con animazioni */}
                <div className="bg-gradient-to-r from-red-700 to-red-800 rounded-3xl p-12 text-center text-white shadow-2xl border-2 border-red-600/50 relative overflow-hidden animate-fade-in-up delay-700">
                    {/* Effetto background animato */}
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 left-0 w-32 h-32 bg-yellow-400 rounded-full blur-2xl animate-float"></div>
                        <div className="absolute bottom-0 right-0 w-40 h-40 bg-amber-500 rounded-full blur-2xl animate-float-reverse"></div>
                    </div>

                    <div className="relative z-10">
                        <h2 className="text-3xl sm:text-4xl font-black mb-4 animate-pop-in">
                            Vuoi diventare un nostro partner?
                        </h2>
                        <p className="text-red-100 font-semibold mb-8 max-w-2xl mx-auto animate-fade-in delay-300">
                            Unisciti alla nostra rete di artigiani, ristoratori e produttori
                            locali. Insieme raccontiamo il gusto autentico del Sannio!
                        </p>
                        <button
                            onClick={() => navigate('/contatti')}
                            className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-400 to-amber-500 text-red-700 px-8 py-4 rounded-full font-black text-lg hover:scale-105 hover:from-yellow-300 hover:to-amber-400 transition transform shadow-lg"
                        >
                            CONTATTACI
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Footer note */}
                <div className="text-center mt-16 text-gray-600 font-semibold animate-fade-in delay-1000">
                    <p className="flex items-center justify-center gap-2">
                        <Heart className="w-5 h-5 text-red-500 animate-pulse" fill="currentColor" />
                        🍻 Insieme costruiamo il futuro delle birre artigianali nel{' '}
                        <span className="text-red-700 font-bold">Sannio Beneventano</span>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default PartnerPage;