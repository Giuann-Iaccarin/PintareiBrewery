import { useEffect } from 'react';
import { Beer, X, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BeerModal = ({ product, onClose }) => {
    const navigate = useNavigate();

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    if (!product) return <></>;

    const goToFullPage = () => {
        onClose(); // chiude il modal
        navigate(`/birre/${product.id}`);
    };

    return (
        <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-3xl max-w-4xl w-full my-8 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header colorato */}
                <div className={`${product.colore || 'bg-gray-200'} p-8 rounded-t-3xl relative`}>
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 z-50 bg-white/20 hover:bg-white/30 rounded-full p-2 transition"
                    >
                        <X className="w-6 h-6 text-white" />
                    </button>
                    <div className="flex items-center justify-between text-white">
                        <div>
                            <h3 className="text-4xl font-black mb-2">{product.nome || 'Nome non disponibile'}</h3>
                            <p className="text-xl font-semibold opacity-90">{product.sottotitolo || ''}</p>
                            {product.tipo && (
                                <p className="text-sm font-bold opacity-80 mt-1">{product.tipo}</p>
                            )}
                            {product.isRiduzione && (
                                <span className="mt-1 inline-block bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold">
                                    Riduzione di Birra
                                </span>
                            )}
                        </div>
                        {product.image ? (
                            <img
                                src={product.image}
                                alt={product.nome || 'Immagine prodotto'}
                                className="w-24 h-24 object-contain opacity-90"
                            />
                        ) : (
                            <Beer className="w-24 h-24 opacity-80" strokeWidth={2} />
                        )}
                    </div>
                </div>

                {/* Corpo del modal */}
                <div className="p-8 max-h-[70vh] overflow-y-auto space-y-6">
                    {product.badge?.length > 0 && (
                        <div className="flex gap-2 flex-wrap mb-6">
                            {product.badge.map((badge, idx) => (
                                <span
                                    key={idx}
                                    className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-bold"
                                >
                                    {badge}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Dati principali */}
                    {product.gradazione && (
                        <div className="grid md:grid-cols-4 gap-4 mb-8">
                            <div className="bg-red-50 rounded-xl p-4 text-center border-2 border-red-200">
                                <div className="text-3xl font-black text-red-600">{product.gradazione}</div>
                                <div className="text-sm text-gray-600 font-semibold mt-1">Alcool</div>
                            </div>
                            <div className="bg-yellow-50 rounded-xl p-4 text-center border-2 border-yellow-200">
                                <div className="text-3xl font-black text-yellow-600">{product.ibu || '-'}</div>
                                <div className="text-sm text-gray-600 font-semibold mt-1">IBU</div>
                            </div>
                            <div className="bg-orange-50 rounded-xl p-4 text-center border-2 border-orange-200">
                                <div className="text-3xl font-black text-orange-600">{product.ebc || '-'}</div>
                                <div className="text-sm text-gray-600 font-semibold mt-1">EBC</div>
                            </div>
                            <div className="bg-amber-50 rounded-xl p-4 text-center border-2 border-amber-200">
                                <div className="text-3xl font-black text-amber-600">{product.plato || '-'}</div>
                                <div className="text-sm text-gray-600 font-semibold mt-1">°Plato</div>
                            </div>
                        </div>
                    )}

                    {/* Pulsante Vai alla pagina completa */}
                    <div className="flex justify-center mb-6">
                        <button
                            onClick={goToFullPage}
                            className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-full shadow-lg hover:bg-red-700 hover:scale-105 transition transform duration-200"
                        >
                            Vai alla pagina completa
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Descrizione e caratteristiche */}
                    <div className="space-y-6">
                        {product.descrizione && (
                            <div>
                                <h4 className="text-xl font-black text-red-600 mb-3">Descrizione</h4>
                                <p className="text-gray-700 leading-relaxed">{product.descrizione}</p>
                            </div>
                        )}

                        {product.aspetto && (
                            <div className="border-t-2 border-gray-200 pt-6">
                                <h4 className="text-xl font-black text-red-600 mb-3">Caratteristiche</h4>
                                <div className="space-y-3">
                                    <div>
                                        <strong className="text-red-600">Aspetto:</strong>
                                        <p className="text-gray-700 leading-relaxed">{product.aspetto}</p>
                                    </div>
                                    <div>
                                        <strong className="text-red-600">Al naso:</strong>
                                        <p className="text-gray-700 leading-relaxed">{product.naso}</p>
                                    </div>
                                    <div>
                                        <strong className="text-red-600">In bocca:</strong>
                                        <p className="text-gray-700 leading-relaxed">{product.bocca}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {product.abbinamenti && (
                            <div className="border-t-2 border-gray-200 pt-6">
                                <h4 className="text-xl font-black text-red-600 mb-3">Abbinamenti Consigliati</h4>
                                <p className="text-gray-700 leading-relaxed">{product.abbinamenti}</p>
                            </div>
                        )}

                        {product.formati?.length > 0 && (
                            <div className="border-t-2 border-gray-200 pt-6">
                                <h4 className="text-xl font-black text-red-600 mb-3">Formati Disponibili</h4>
                                <div className="flex flex-wrap gap-3">
                                    {product.formati.map((formato, idx) => (
                                        <span
                                            key={idx}
                                            className="bg-gradient-to-r from-red-100 to-yellow-100 text-red-700 px-4 py-2 rounded-full font-bold text-sm border-2 border-red-200"
                                        >
                                            {formato}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BeerModal;
