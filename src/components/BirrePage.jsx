import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Beer, Filter, ArrowRight, Sparkles } from 'lucide-react';
import BeerModal from './BeerModal';
import { birreData, riduzioniData } from '../data/productsData';

const PAGE_SIZE = 8;

const BirrePage = () => {
    const [selectedBeer, setSelectedBeer] = useState(null);
    const [filtroStile, setFiltroStile] = useState('tutti');
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
    const [isLoading, setIsLoading] = useState(true);
    const [hoveredCard, setHoveredCard] = useState(null);
    const navigate = useNavigate();

    const stili = ['tutti', 'Lager', 'Ale', 'IPA', 'Porter', 'Riduzione'];
    const allProducts = [...birreData, ...riduzioniData];

    // Simula caricamento iniziale
    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    const birreFiltrate = filtroStile === 'tutti'
        ? allProducts
        : allProducts.filter(b => b.categoria === filtroStile);

    const prodottiDaMostrare = birreFiltrate.slice(0, visibleCount);

    const handleMostraAltri = () => {
        setVisibleCount(prev => prev + PAGE_SIZE);
        // Effetto scroll smooth dopo il caricamento
        setTimeout(() => {
            window.scrollTo({
                top: document.documentElement.scrollHeight - 800,
                behavior: 'smooth'
            });
        }, 100);
    };

    // Animazione per il cambio filtro
    const handleFilterChange = (stile) => {
        setIsLoading(true);
        setFiltroStile(stile);
        setVisibleCount(PAGE_SIZE);
        setTimeout(() => setIsLoading(false), 600);
    };

    if (isLoading) {
        return (
            <section className="pt-28 pb-20 px-8 bg-gradient-to-br from-yellow-50 via-red-50 to-white min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="relative">
                        <Beer className="w-20 h-20 text-red-600 animate-bounce mx-auto mb-4" />
                        <Sparkles className="w-8 h-8 text-yellow-500 absolute -top-2 -right-2 animate-pulse" />
                    </div>
                    <p className="text-xl font-semibold text-red-600 animate-pulse">
                        Caricamento prodotti...
                    </p>
                </div>
            </section>
        );
    }

    return (
        <>
            {selectedBeer && (
                <BeerModal
                    product={selectedBeer}
                    onClose={() => setSelectedBeer(null)}
                />
            )}

            <section className="pt-28 pb-20 px-8 bg-gradient-to-br from-yellow-50 via-red-50 to-white min-h-screen">
                <div className="container mx-auto max-w-7xl">
                    {/* Header con animazione */}
                    <header className="text-center mb-14 animate-fade-in-up">
                        <div className="relative inline-block">
                            <Beer className="mx-auto mb-5 text-red-600 w-20 h-20 stroke-[3] animate-float" />
                            <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full animate-ping opacity-75"></div>
                        </div>
                        <h1 className="text-5xl md:text-6xl font-extrabold text-red-600 tracking-tight mb-3 leading-tight animate-slide-down">
                            I NOSTRI PRODOTTI
                        </h1>
                        <div className="w-24 h-1.5 bg-yellow-400 rounded-full mx-auto mb-5 animate-scale-x" />
                        <p className="text-xl md:text-2xl text-gray-700 font-semibold tracking-wide animate-fade-in delay-300">
                            Scopri birre artigianali e riduzioni uniche
                        </p>
                    </header>

                    {/* Filtri con animazioni */}
                    <section className="flex flex-col items-center space-y-8 mb-14 animate-fade-in delay-500">
                        <div className="flex items-center gap-2 text-red-600 font-semibold text-lg">
                            <Filter className="w-5 h-5 animate-pulse" />
                            <span>Filtra per stile</span>
                        </div>
                        <div className="flex flex-wrap justify-center gap-4 max-w-md w-full">
                            {stili.map((stile, index) => (
                                <button
                                    key={stile}
                                    onClick={() => handleFilterChange(stile)}
                                    className={`px-5 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${filtroStile === stile
                                            ? 'bg-red-600 text-white shadow-lg scale-105 ring-2 ring-red-300 ring-opacity-50'
                                            : 'bg-white text-red-600 border-2 border-red-600 hover:bg-red-50 hover:shadow-md'
                                        } animate-pop-in`}
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    {stile.charAt(0).toUpperCase() + stile.slice(1)}
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Grid prodotti con animazioni stagger */}
                    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {prodottiDaMostrare.map((prod, index) => (
                            <article
                                key={prod.id}
                                className="group cursor-pointer rounded-3xl border-4 border-red-200 bg-white/95 p-6 flex flex-col justify-between shadow-sm hover:shadow-2xl hover:border-yellow-400 transition-all duration-500 transform hover:scale-[1.03] animate-fade-in-up"
                                style={{ animationDelay: `${index * 100}ms` }}
                                onMouseEnter={() => setHoveredCard(prod.id)}
                                onMouseLeave={() => setHoveredCard(null)}
                            >
                                <div
                                    className={`h-56 ${prod.colore} rounded-2xl flex items-center justify-center relative overflow-hidden mb-5 group-hover:shadow-lg transition-all duration-500 ${hoveredCard === prod.id ? 'brightness-110' : 'brightness-100'
                                        }`}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
                                    <div className="absolute top-3 right-3">
                                        <Sparkles className="w-5 h-5 text-yellow-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    </div>
                                    <Beer
                                        className={`w-28 h-28 text-white/90 transition-all duration-500 transform ${hoveredCard === prod.id ? 'scale-125 rotate-12' : 'scale-100 rotate-0'
                                            }`}
                                        strokeWidth={2.5}
                                    />
                                </div>

                                <div className="flex-1 flex flex-col">
                                    <div className="flex flex-wrap gap-2 mb-3">
                                        {prod.badge.map((badge, idx) => (
                                            <span
                                                key={idx}
                                                className="bg-gradient-to-r from-yellow-100 to-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-bold transform transition-all duration-300 hover:scale-105"
                                            >
                                                {badge}
                                            </span>
                                        ))}
                                    </div>

                                    <h3 className="text-2xl font-extrabold text-red-600 mb-1 group-hover:text-red-700 transition-colors duration-300">
                                        {prod.nome}
                                    </h3>
                                    <p className="text-sm text-gray-500 font-medium mb-3">{prod.sottotitolo}</p>
                                    <p className="text-gray-600 font-medium mb-4">{prod.tipo}</p>

                                    <div className="flex items-center justify-between pt-3 border-t-2 border-gray-200 mb-4 group-hover:border-yellow-400 transition-colors duration-300">
                                        <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                                            Gradazione
                                        </span>
                                        <span className="text-2xl font-black text-yellow-500 transform transition-transform duration-300 group-hover:scale-110">
                                            {prod.gradazione}
                                        </span>
                                    </div>

                                    {/* Pulsanti con animazioni */}
                                    <div className="flex flex-col gap-3 mt-auto">
                                        <button
                                            onClick={() => setSelectedBeer(prod)}
                                            className="w-full py-3 rounded-full bg-gradient-to-r from-red-600 to-yellow-500 text-white font-bold hover:from-red-700 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl relative overflow-hidden group"
                                        >
                                            <span className="relative z-10">Scopri di più</span>
                                            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        </button>

                                        <button
                                            onClick={() => navigate(`/birre/${prod.id}`)}
                                            className="w-full py-3 rounded-full bg-white border-2 border-red-600 text-red-600 font-bold flex items-center justify-center gap-2 hover:bg-red-50 transition-all duration-300 transform hover:scale-105 group"
                                        >
                                            Vai alla pagina
                                            <ArrowRight className="w-5 h-5 transform transition-transform duration-300 group-hover:translate-x-1" />
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </section>

                    {/* Mostra altri con animazione */}
                    {visibleCount < birreFiltrate.length && (
                        <div className="text-center mt-12 animate-fade-in">
                            <button
                                onClick={handleMostraAltri}
                                className="px-8 py-4 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl relative overflow-hidden group"
                            >
                                <span className="relative z-10">
                                    Mostra altri prodotti ({birreFiltrate.length - visibleCount} rimanenti)
                                </span>
                                <div className="absolute inset-0 bg-red-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </button>
                        </div>
                    )}

                    {/* Nessun prodotto */}
                    {birreFiltrate.length === 0 && (
                        <div className="py-12 text-center animate-bounce-in">
                            <Beer className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                            <p className="text-2xl text-gray-500 font-semibold">
                                Nessun prodotto trovato per il filtro selezionato
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
};

export default BirrePage;