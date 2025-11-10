import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Filter, Sparkles, ChevronDown } from 'lucide-react';
import EventoModal from '../components/EventoModal';
import { eventiData } from '../data/productsData';

const EventiPage = () => {
    const [selectedEvento, setSelectedEvento] = useState(null);
    const [filtroMese, setFiltroMese] = useState('tutti');
    const [filtroAnno, setFiltroAnno] = useState('tutti');
    const [isLoading, setIsLoading] = useState(true);
    const [hoveredEvent, setHoveredEvent] = useState(null);

    const mesi = ['tutti', ...Array.from(new Set(eventiData.map(e => e.mese)))];
    const anni = ['tutti', ...Array.from(new Set(eventiData.map(e => e.anno)))];

    // Simula caricamento iniziale
    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    const eventiFiltrati = eventiData.filter(e => {
        const matchMese = filtroMese === 'tutti' || e.mese === filtroMese;
        const matchAnno = filtroAnno === 'tutti' || e.anno === filtroAnno;
        return matchMese && matchAnno;
    });

    // Animazione per il cambio filtro
    const handleFilterChange = (tipo, valore) => {
        setIsLoading(true);
        if (tipo === 'mese') setFiltroMese(valore);
        if (tipo === 'anno') setFiltroAnno(valore);
        setTimeout(() => setIsLoading(false), 500);
    };

    const handleQuickFilter = (mese, anno) => {
        setIsLoading(true);
        setFiltroMese(mese);
        setFiltroAnno(anno);
        setTimeout(() => setIsLoading(false), 500);
    };

    if (isLoading) {
        return (
            <section className="pt-28 pb-20 px-8 bg-gradient-to-br from-yellow-50 via-red-50 to-white min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="relative">
                        <Calendar className="w-20 h-20 text-red-600 animate-bounce mx-auto mb-4" />
                        <Sparkles className="w-8 h-8 text-yellow-500 absolute -top-2 -right-2 animate-pulse" />
                    </div>
                    <p className="text-xl font-semibold text-red-600 animate-pulse">
                        Caricamento eventi...
                    </p>
                </div>
            </section>
        );
    }

    return (
        <>
            <EventoModal evento={selectedEvento} onClose={() => setSelectedEvento(null)} />

            <section className="pt-28 pb-20 px-8 bg-gradient-to-br from-yellow-50 via-red-50 to-white min-h-screen">
                <div className="container mx-auto max-w-7xl">
                    {/* Header con animazione */}
                    <header className="text-center mb-14 animate-fade-in-up">
                        <div className="relative inline-block">
                            <Calendar className="mx-auto mb-5 text-red-600 w-20 h-20 stroke-[3] animate-float" />
                            <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full animate-ping opacity-75"></div>
                        </div>
                        <h1 className="text-5xl md:text-6xl font-extrabold text-red-600 tracking-tight mb-3 leading-tight animate-slide-down">
                            Eventi & Sagre
                        </h1>
                        <div className="w-24 h-1.5 bg-yellow-400 rounded-full mx-auto mb-5 animate-scale-x" />
                        <p className="text-xl md:text-2xl text-gray-700 font-semibold tracking-wide animate-fade-in delay-300">
                            Scopri dove trovare le nostre birre artigianali
                        </p>
                    </header>

                    {/* Filtri con animazioni */}
                    <section className="flex flex-col items-center space-y-8 mb-14 animate-fade-in delay-500">
                        <div className="flex items-center gap-2 text-red-600 font-semibold text-lg">
                            <Filter className="w-5 h-5 animate-pulse" />
                            <span>Filtra per mese e anno</span>
                        </div>

                        <div className="flex flex-wrap justify-center gap-6 max-w-md w-full">
                            <div className="relative group">
                                <select
                                    value={filtroMese}
                                    onChange={e => handleFilterChange('mese', e.target.value)}
                                    className="w-full md:w-48 px-6 py-3 border-2 border-red-600 rounded-full text-red-600 font-semibold bg-white transition-all duration-300 hover:bg-red-50 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-red-200 appearance-none cursor-pointer transform hover:scale-105"
                                    aria-label="Filtro mese"
                                >
                                    {mesi.map(mese => (
                                        <option key={mese} value={mese}>
                                            {mese.charAt(0).toUpperCase() + mese.slice(1)}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown className="w-4 h-4 text-red-600 absolute right-6 top-1/2 transform -translate-y-1/2 pointer-events-none transition-transform duration-300 group-hover:rotate-180" />
                            </div>

                            <div className="relative group">
                                <select
                                    value={filtroAnno}
                                    onChange={e => handleFilterChange('anno', e.target.value)}
                                    className="w-full md:w-48 px-6 py-3 border-2 border-yellow-500 rounded-full text-yellow-600 font-semibold bg-white transition-all duration-300 hover:bg-yellow-50 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-yellow-200 appearance-none cursor-pointer transform hover:scale-105"
                                    aria-label="Filtro anno"
                                >
                                    {anni.map(anno => (
                                        <option key={anno} value={anno}>
                                            {anno}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown className="w-4 h-4 text-yellow-600 absolute right-6 top-1/2 transform -translate-y-1/2 pointer-events-none transition-transform duration-300 group-hover:rotate-180" />
                            </div>
                        </div>

                        {/* Quick filters */}
                        <div className="flex flex-wrap justify-center gap-4 max-w-xs w-full animate-pop-in">
                            <button
                                onClick={() => handleQuickFilter('Settembre', 'tutti')}
                                className={`px-5 py-2 font-semibold rounded-full shadow-sm transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 ${filtroMese === 'Settembre' && filtroAnno === 'tutti'
                                        ? 'bg-yellow-500 text-red-700 shadow-lg ring-2 ring-yellow-300 scale-105'
                                        : 'bg-yellow-400 text-red-700 hover:bg-yellow-500 hover:shadow-md focus:ring-yellow-400'
                                    }`}
                            >
                                Settembre
                            </button>
                            <button
                                onClick={() => handleQuickFilter('tutti', '2025')}
                                className={`px-5 py-2 font-semibold rounded-full shadow-md transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 ${filtroAnno === '2025' && filtroMese === 'tutti'
                                        ? 'bg-red-700 text-white shadow-lg ring-2 ring-red-300 scale-105'
                                        : 'bg-red-600 text-white hover:bg-red-700 hover:shadow-md focus:ring-red-600'
                                    }`}
                            >
                                Solo 2025
                            </button>
                            <button
                                onClick={() => handleQuickFilter('tutti', 'tutti')}
                                className="px-5 py-2 bg-gray-200 text-gray-700 font-semibold rounded-full shadow-sm transition-all duration-300 transform hover:scale-105 hover:bg-gray-300 focus:outline-none focus:ring-4 focus:ring-gray-400"
                            >
                                Tutti gli eventi
                            </button>
                        </div>
                    </section>

                    {/* Grid Eventi con animazioni stagger */}
                    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
                        {eventiFiltrati.map((evento, index) => (
                            <article
                                key={evento.id}
                                onClick={() => setSelectedEvento(evento)}
                                onMouseEnter={() => setHoveredEvent(evento.id)}
                                onMouseLeave={() => setHoveredEvent(null)}
                                className="cursor-pointer rounded-3xl border-4 border-red-200 bg-white/95 p-8 flex flex-col justify-between shadow-sm hover:shadow-2xl hover:border-yellow-400 transition-all duration-500 transform hover:scale-[1.02] animate-fade-in-up group"
                                style={{ animationDelay: `${index * 100}ms` }}
                                role="button"
                                tabIndex={0}
                                onKeyDown={e => e.key === 'Enter' && setSelectedEvento(evento)}
                            >
                                <div className="flex justify-center mb-6 relative">
                                    <div className={`rounded-full bg-gradient-to-br from-red-600 to-red-700 p-5 shadow-lg transition-all duration-500 transform ${hoveredEvent === evento.id ? 'scale-110 rotate-12' : 'scale-100 rotate-0'
                                        }`}>
                                        <MapPin className="w-10 h-10 text-yellow-400 transition-transform duration-300 group-hover:scale-110" strokeWidth={2.5} />
                                    </div>
                                    <div className="absolute -top-1 -right-1">
                                        <Sparkles className="w-5 h-5 text-yellow-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />
                                    </div>
                                </div>

                                <div className="flex-1">
                                    <h3 className="text-2xl font-extrabold text-red-600 mb-3 group-hover:text-red-700 transition-colors duration-300">
                                        {evento.evento}
                                    </h3>
                                    <p className="flex items-center text-yellow-600 font-semibold mb-2 text-lg transition-colors duration-300 group-hover:text-yellow-700">
                                        <MapPin className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:scale-110" />
                                        {evento.luogo}
                                    </p>
                                    <p className="flex items-center text-gray-600 font-medium mb-4 transition-colors duration-300 group-hover:text-gray-700">
                                        <Calendar className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:scale-110" />
                                        {evento.mese} {evento.anno}
                                    </p>
                                    <p className="text-gray-700 text-sm leading-relaxed transition-colors duration-300 group-hover:text-gray-800">
                                        {evento.descrizione}
                                    </p>
                                </div>

                                <button
                                    className="mt-6 w-full py-3 rounded-full bg-gradient-to-r from-red-600 to-yellow-500 text-white font-bold hover:from-red-700 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-yellow-400 relative overflow-hidden group"
                                    aria-label={`Scopri di più su ${evento.evento}`}
                                >
                                    <span className="relative z-10">Scopri di più</span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </button>
                            </article>
                        ))}
                    </section>

                    {/* Nessun evento */}
                    {eventiFiltrati.length === 0 && (
                        <div className="py-12 text-center animate-bounce-in">
                            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                            <p className="text-2xl text-gray-500 font-semibold mb-4">
                                Nessun evento trovato per i filtri selezionati
                            </p>
                            <button
                                onClick={() => handleQuickFilter('tutti', 'tutti')}
                                className="px-6 py-3 bg-red-600 text-white font-semibold rounded-full hover:bg-red-700 transition-all duration-300 transform hover:scale-105"
                            >
                                Mostra tutti gli eventi
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
};

export default EventiPage;