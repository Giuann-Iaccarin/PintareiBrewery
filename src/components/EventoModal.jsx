import React, { useEffect } from 'react';
import { X, Calendar, MapPin, Beer, UtensilsCrossed, Music, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EventoModal = ({ evento, onClose }) => {
    const navigate = useNavigate();

    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleEsc);
        return () => document.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (!evento) return null;

    const goToDetail = () => {
        onClose();
        navigate(`/eventi/${evento.id}`);
    };

    const condividiEvento = () => {
        onClose();

        // Se esiste un linkEvento personalizzato
        if (evento.linkEvento) {
            window.open(evento.linkEvento, '_blank');
            return;
        }

        const shareUrl = `${window.location.origin}/eventi/${evento.id}`;
        if (navigator.share) {
            navigator.share({
                title: evento.evento,
                text: 'Scopri questo evento Pintarei Brewery!',
                url: shareUrl
            }).catch(() => { });
        } else {
            navigator.clipboard.writeText(shareUrl);
            alert('Link evento copiato negli appunti!');
        }
    };

    return (
        <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={onClose}
            aria-modal="true"
            role="dialog"
            aria-labelledby="modal-title"
            aria-describedby="modal-desc"
            tabIndex={-1}
        >
            <div
                className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl overflow-hidden transform transition-all duration-300 scale-100"
                onClick={(e) => e.stopPropagation()}
                tabIndex={0}
            >
                {/* Header */}
                <div className="relative h-60 bg-gradient-to-br from-red-600 via-red-500 to-amber-600 overflow-hidden">
                    <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-300 rounded-full blur-3xl animate-pulse"></div>
                        <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                    </div>

                    <div className="absolute inset-0 opacity-10"
                        style={{
                            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)'
                        }}
                    ></div>

                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all transform hover:scale-110 hover:rotate-90 duration-300 z-10"
                        aria-label="Chiudi modal"
                    >
                        <X className="w-6 h-6 text-white" strokeWidth={2.5} />
                    </button>

                    <div className="relative h-full flex flex-col items-center justify-center text-center px-8">
                        <div className="bg-white/20 backdrop-blur-md p-4 rounded-full mb-6 animate-bounce">
                            <Calendar className="w-16 h-16 text-yellow-300" strokeWidth={2.5} />
                        </div>
                        <h3 id="modal-title" className="text-4xl md:text-5xl font-black text-white mb-4 drop-shadow-2xl leading-tight">
                            {evento.evento}
                        </h3>
                    </div>
                </div>

                {/* Body */}
                <div className="p-8 md:p-10 max-h-[60vh] overflow-y-auto">
                    <div className="grid md:grid-cols-3 gap-6 mb-8">
                        {/* Quando */}
                        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 border-2 border-red-300 shadow-lg">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="bg-red-600 p-2 rounded-lg">
                                    <Calendar className="w-6 h-6 text-white" strokeWidth={2.5} />
                                </div>
                                <span className="font-black text-red-600 text-sm uppercase tracking-wide">Quando</span>
                            </div>
                            <p className="text-2xl font-black text-red-700">{evento.data}</p>
                            <p className="text-sm text-red-600 font-semibold mt-1">Segna la data!</p>
                        </div>

                        {/* Dove */}
                        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl p-6 border-2 border-yellow-300 shadow-lg">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="bg-yellow-600 p-2 rounded-lg">
                                    <MapPin className="w-6 h-6 text-white" strokeWidth={2.5} />
                                </div>
                                <span className="font-black text-yellow-700 text-sm uppercase tracking-wide">Dove</span>
                            </div>
                            <p className="text-lg font-black text-yellow-800 leading-tight">{evento.luogo}</p>
                            <p className="text-sm text-yellow-700 font-semibold mt-1">Valle Vitulanese</p>
                        </div>

                        {/* Birre */}
                        <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl p-6 border-2 border-amber-300 shadow-lg">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="bg-amber-600 p-2 rounded-lg">
                                    <Beer className="w-6 h-6 text-white" strokeWidth={2.5} />
                                </div>
                                <span className="font-black text-amber-700 text-sm uppercase tracking-wide">Birre</span>
                            </div>
                            <p className="text-lg font-black text-amber-800">4 Birre</p>
                            <p className="text-sm text-amber-700 font-semibold mt-1">In degustazione</p>
                        </div>
                    </div>

                    {/* Descrizione */}
                    <div className="bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg mb-6">
                        <h4 className="font-black text-2xl text-red-600 mb-4 flex items-center gap-2">
                            <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
                            L'Evento
                        </h4>
                        <p id="modal-desc" className="text-gray-700 text-lg leading-relaxed">
                            {evento.descrizione}
                        </p>
                    </div>

                    {/* Highlights */}
                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-xl p-5 border-l-4 border-yellow-500">
                            <div className="flex items-start gap-3">
                                <Beer className="w-6 h-6 text-yellow-600" />
                                <div>
                                    <h5 className="font-bold text-yellow-800 mb-1">Degustazione Birre</h5>
                                    <p className="text-sm text-yellow-700">Tutte le nostre birre artigianali disponibili</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5 border-l-4 border-green-500">
                            <div className="flex items-start gap-3">
                                <UtensilsCrossed className="w-6 h-6 text-green-600" />
                                <div>
                                    <h5 className="font-bold text-green-800 mb-1">Prodotti Locali</h5>
                                    <p className="text-sm text-green-700">Sapori autentici del Sannio</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-blue-50 to-sky-50 rounded-xl p-5 border-l-4 border-blue-500">
                            <div className="flex items-start gap-3">
                                <Music className="w-6 h-6 text-blue-600" />
                                <div>
                                    <h5 className="font-bold text-blue-800 mb-1">Musica Live</h5>
                                    <p className="text-sm text-blue-700">Atmosfera festosa e conviviale</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-5 border-l-4 border-purple-500">
                            <div className="flex items-start gap-3">
                                <Users className="w-6 h-6 text-purple-600" />
                                <div>
                                    <h5 className="font-bold text-purple-800 mb-1">Per Tutti</h5>
                                    <p className="text-sm text-purple-700">Evento family-friendly</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="bg-gradient-to-r from-red-600 via-red-500 to-amber-600 rounded-2xl p-8 text-center shadow-2xl relative overflow-hidden">
                        <div className="absolute inset-0 opacity-20">
                            <div className="absolute top-0 left-1/4 w-32 h-32 bg-yellow-300 rounded-full blur-2xl animate-pulse"></div>
                            <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-white rounded-full blur-2xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                        </div>

                        <div className="relative z-10">
                            <p className="text-white text-2xl font-black mb-2">Ci vediamo alla sagra!</p>
                            <p className="text-yellow-200 font-semibold mb-6">Vieni a trovarci allo stand Pintarei Brewery</p>

                            <div className="flex flex-wrap gap-4 justify-center">
                                <button
                                    onClick={goToDetail}
                                    className="bg-white text-red-600 px-8 py-4 rounded-full font-black text-lg hover:bg-yellow-400 hover:text-red-700 transition transform hover:scale-105 shadow-xl"
                                >
                                    Maggiori Info
                                </button>

                                <button
                                    onClick={condividiEvento}
                                    className="bg-yellow-400 text-red-700 px-8 py-4 rounded-full font-black text-lg hover:bg-white transition transform hover:scale-105 shadow-xl border-2 border-white"
                                >
                                    Condividi Evento
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventoModal;
