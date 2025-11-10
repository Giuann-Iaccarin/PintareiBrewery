import React, { useRef } from 'react';
import { Award, Beer, Calendar, ChevronDown, ChevronRight, MapPin, Users, Wheat } from 'lucide-react';
import AnimateOnScroll from './AnimateOnScroll';

const birreData = [
    {
        id: 1,
        nome: 'Light Lager',
        sottotitolo: 'Leggera e brillante',
        tipo: 'Standard American Beer',
        gradazione: '4.7%',
        ibu: '21',
        ebc: '4.3',
        plato: '11.7',
        colore: 'bg-yellow-300',
        provenienza: 'Italia',
        scuola: 'Anglosassone / Standard American Beer',
        aspetto: 'Da paglierino pallido ad oro pallido. Chiara e brillante, buona persistenza della schiuma',
        naso: 'Il delicato aroma del luppolo viene supportato da un piacevole aroma di malto',
        bocca: 'Basso tenore di amaro da luppolo, gusto maltato combinato ai sapori "dolci" derivanti dall\'aggiunta di determinati cereali, i bassi livelli di fruttato, la fermentazione pulita. Il corpo leggero, la buona carbonatazione, creano una buona sensazione vellutata',
        descrizione: 'Birra chiara, solitamente a bassa fermentazione, la nostra lager invece non lo è propriamente, grazie all\'utilizzo di lieviti e procedure utilizzate sia nella bassa che nell\'alta fermentazione. Il risultato è una birra leggera, rifrescante ben attenuata, più resistente al caldo estivo, con un profilo aromatico floreale / terroso moderato.',
        abbinamenti: 'Pizze, focacce e panini con salumi poco stagionati, formaggi freschi con vegetali e pomodori, pasta con condimenti leggeri, pasta con frutti di mare, carni bianche non salsate, insalate di pollo, pesci bianchi cotti a vapore o alla griglia',
        formati: ['33cl', '75cl', 'Fusti 10L', 'Fusti 30L'],
        badge: ['Piacere Italiano', 'Estate']
    },
    {
        id: 2,
        nome: 'Strega Rossa',
        sottotitolo: 'Carattere intenso',
        tipo: 'Irish Red Ale',
        gradazione: '5.8%',
        ibu: '28',
        ebc: '18',
        plato: '13.2',
        colore: 'bg-red-600',
        provenienza: 'Italia',
        scuola: 'Irlandese',
        aspetto: 'Color ambrato con riflessi ramati, schiuma persistente color crema',
        naso: 'Note di caramello e malto tostato con sentori di biscotto',
        bocca: 'Corpo medio con equilibrato amaro, note maltate dolci e finale pulito',
        descrizione: 'Una red ale dal carattere deciso che omaggia le tradizioni irlandesi con un tocco sannita.',
        abbinamenti: 'Carni rosse alla griglia, formaggi stagionati, spezzatini e brasati',
        formati: ['33cl', '75cl', 'Fusti 10L', 'Fusti 30L'],
        badge: ['Sapore Artigiano', 'Tradizione']
    },
    {
        id: 3,
        nome: 'Janara IPA',
        sottotitolo: 'Luppolata e aromatica',
        tipo: 'India Pale Ale',
        gradazione: '6.5%',
        ibu: '45',
        ebc: '12',
        plato: '15.5',
        colore: 'bg-orange-400',
        provenienza: 'Italia',
        scuola: 'Americana',
        aspetto: 'Color oro carico, schiuma bianca compatta e persistente',
        naso: 'Esplosione di aromi tropicali, agrumi e resina di pino',
        bocca: 'Amaro deciso ma bilanciato, note di pompelmo e passion fruit, finale secco',
        descrizione: 'IPA ispirata alla leggenda delle janare beneventane, intensa e misteriosa come le streghe del Sannio.',
        abbinamenti: 'Fritture, cibi speziati, curry, formaggi erborinati, hamburger gourmet',
        formati: ['33cl', '75cl', 'Fusti 10L', 'Fusti 30L'],
        badge: ['Intensità', 'Carattere']
    },
    {
        id: 4,
        nome: 'Fortore Scura',
        sottotitolo: 'Ricca e avvolgente',
        tipo: 'Porter',
        gradazione: '5.5%',
        ibu: '32',
        ebc: '45',
        plato: '14.8',
        colore: 'bg-amber-900',
        provenienza: 'Italia',
        scuola: 'Inglese',
        aspetto: 'Marrone scuro quasi nero, schiuma color nocciola persistente',
        naso: 'Note di caffè, cioccolato fondente, caramello tostato',
        bocca: 'Corpo pieno e cremoso, sapori di cioccolato e caffè con finale leggermente tostato',
        descrizione: 'Porter scura dedicata al fiume Fortore, ricca e complessa come le terre che attraversa.',
        abbinamenti: 'Arrosti, selvaggina, brasati, dolci al cioccolato, formaggi a pasta dura',
        formati: ['33cl', '75cl', 'Fusti 10L', 'Fusti 30L'],
        badge: ['Ricchezza', 'Corpo Pieno']
    }
];

const eventiData = [
    { id: 1, evento: 'Sagra della Castagna', luogo: 'Serino (AV)', data: 'Ottobre 2025', mese: 'Ottobre', descrizione: 'Una festa dedicata ai sapori autunnali con degustazioni di castagne e prodotti tipici locali.' },
    { id: 2, evento: 'Festa del Vino', luogo: 'Solopaca (BN)', data: 'Settembre 2025', mese: 'Settembre', descrizione: 'Celebrazione della tradizione enologica del Sannio con abbinamenti vino e birra artigianale.' },
    { id: 3, evento: 'Sagra del Tartufo', luogo: 'Bagnoli Irpino (AV)', data: 'Novembre 2025', mese: 'Novembre', descrizione: 'Il meglio dei prodotti del bosco incontra le nostre birre artigianali.' },
    { id: 4, evento: 'Festa della Birra', luogo: 'Benevento', data: 'Agosto 2025', mese: 'Agosto', descrizione: 'Il grande evento estivo dedicato alla birra artigianale campana.' },
    { id: 5, evento: 'Sagra della Porchetta', luogo: 'San Bartolomeo in Galdo (BN)', data: 'Luglio 2025', mese: 'Luglio', descrizione: 'Tradizione gastronomica e birre artigianali in perfetta armonia.' },
    { id: 6, evento: 'Festival del Peperoncino', luogo: 'Altavilla Irpina (AV)', data: 'Settembre 2025', mese: 'Settembre', descrizione: 'Sapori piccanti e birre luppolate per un\'esperienza indimenticabile.' }
];

const partnerData = [
    { id: 1, nome: 'Ristorante La Taverna del Sannio', descrizione: 'Cucina tradizionale beneventana dal 1985' },
    { id: 2, nome: 'Pizzeria Antica Tradizione', descrizione: 'Le migliori pizze del territorio' },
    { id: 3, nome: 'Enoteca Vini & Sapori', descrizione: 'Selezione di vini e birre artigianali' },
    { id: 4, nome: 'Trattoria Il Grano Antico', descrizione: 'Piatti della tradizione contadina' },
    { id: 5, nome: 'Osteria del Borgo', descrizione: 'Sapori autentici nel cuore di Benevento' },
    { id: 6, nome: 'Locanda dei Sapori', descrizione: 'Cucina casalinga e prodotti locali' }
];

const HomePage = ({ navigate }) => {
    const birreRef = useRef(null);
    return (
        <>
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-red-600 via-red-500 to-red-700 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-20 left-10 w-96 h-96 bg-yellow-400 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
                </div>

                <div className="absolute left-10 top-1/4 opacity-20">
                    <Wheat className="w-32 h-32 text-yellow-300 transform -rotate-12" />
                </div>
                <div className="absolute right-10 top-1/4 opacity-20">
                    <Wheat className="w-32 h-32 text-yellow-300 transform rotate-12" />
                </div>

                <AnimateOnScroll animation="fade-up">
                    <div className="relative z-10 text-center px-6">
                        <div className="mb-8 inline-block">
                            <Beer className="w-32 h-32 text-yellow-400 drop-shadow-2xl mx-auto animate-pulse" strokeWidth={2} />
                        </div>
                        <h1 className="text-7xl md:text-9xl font-black text-white mb-6 drop-shadow-2xl tracking-tighter">
                            PINTAREI
                        </h1>
                        <p className="text-3xl md:text-4xl font-bold text-yellow-300 mb-8 tracking-wide">
                            BREWERY
                        </p>
                        <p className="text-xl md:text-2xl text-white max-w-3xl mx-auto mb-4 font-medium">
                            Birra Artigianale del Sannio Beneventano
                        </p>
                        <p className="text-2xl text-yellow-200 mb-12 font-bold">
                            Piacere Italiano • Sapore Artigiano • Tradizione Sannita
                        </p>
                        <button
                            onClick={() => {
                                birreRef.current.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="inline-flex items-center bg-yellow-400 text-red-600 px-10 py-5 rounded-full font-black text-lg hover:bg-yellow-300 transition transform hover:scale-110 shadow-2xl"
                        >
                            SCOPRI LE BIRRE
                            <ChevronDown className="ml-3 w-6 h-6 animate-bounce" />
                        </button>
                    </div>
                </AnimateOnScroll>
            </section>

            {/* Chi Siamo - Version Locale Enhanced */}
            <section className="py-24 px-6 bg-gradient-to-b from-amber-50 via-white to-amber-50 relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-200/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-200/20 rounded-full blur-3xl"></div>

                <div className="container mx-auto max-w-6xl relative z-10">
                    <div className="text-center mb-16">
                        <div className="inline-block mb-6">
                            <div className="flex items-center justify-center space-x-3 mb-4">
                                <div className="w-16 h-1 bg-red-600 rounded"></div>
                                <Wheat className="w-10 h-10 text-red-600" strokeWidth={2.5} />
                                <div className="w-16 h-1 bg-red-600 rounded"></div>
                            </div>
                        </div>
                        <h2 className="text-5xl md:text-6xl font-black text-red-600 mb-4 tracking-tight">
                            DAL SANNIO CON PASSIONE
                        </h2>
                        <p className="text-xl text-gray-600 italic font-medium">La nostra storia, le nostre radici</p>
                    </div>

                    {/* Main Content */}
                    <div className="grid lg:grid-cols-5 gap-8 mb-16">
                        {/* Story Text - 3 columns */}
                        <div className="lg:col-span-3 space-y-6">
                            <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-yellow-400/30">
                                <div className="flex items-start space-x-4 mb-6">
                                    <div className="bg-gradient-to-br from-red-600 to-red-700 p-3 rounded-2xl">
                                        <Beer className="w-8 h-8 text-yellow-400" strokeWidth={2.5} />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-red-600 mb-2">L'Origine</h3>
                                        <p className="text-gray-600 font-semibold">Dove tutto ha avuto inizio</p>
                                    </div>
                                </div>
                                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                                    Il birrificio artigianale <span className="font-black text-red-600">Pintarei</span> nasce a <span className="font-bold text-red-600">Campoli Del Monte Taburno</span>,
                                    paesino del Sannio a ridosso del Monte Taburno, nella splendida <span className="font-bold text-yellow-700">Valle Vitulanese</span>,
                                    famosa per i verdi paesaggi, case rurali in pietra, per le abilità artigianali, per le cose naturali e saporite di una volta
                                    e per le innumerevoli sagre.
                                </p>
                                <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl">
                                    <p className="text-gray-700 leading-relaxed">
                                        <span className="font-bold text-amber-700">Il nome PINTAREI</span> nasce da un'intuizione:
                                        <span className="italic"> "pinta"</span> intesa come unità di misura della birra e il termine greco
                                        <span className="italic"> "rei"</span> (scorre), quindi <span className="font-bold">la birra scorre</span>.
                                        La birra artigianale è un prodotto vivo, in continuo movimento, si evolve nei sapori, nei colori, nei gusti,
                                        nelle sensazioni, nelle emozioni.
                                    </p>
                                </div>
                            </div>

                            <div className="bg-gradient-to-br from-red-600 via-red-500 to-red-700 rounded-3xl p-8 shadow-2xl text-white">
                                <h3 className="text-2xl font-black mb-4 flex items-center">
                                    <MapPin className="w-8 h-8 mr-3 text-yellow-400" strokeWidth={2.5} />
                                    Una Cantina Storica
                                </h3>
                                <div className="space-y-4 text-yellow-50 leading-relaxed">
                                    <p>
                                        La struttura del microbirrificio nasce in una <span className="font-bold text-yellow-300">storica cantina locale
                                            di vini in pietra</span>, ereditata dai nonni, rimodernata mantenendo lo stile originale e resa funzionale
                                        con moderne tecnologie brassicole.
                                    </p>
                                    <p>
                                        La ricerca delle materie prime e la semplicità delle tecniche di brassaggio donano alle nostre birre
                                        gusti e profumi inconfondibili. Il tocco che le rende uniche è <span className="font-bold text-yellow-300">l'amore
                                            con cui le curiamo</span>, ma più di tutto è <span className="font-bold text-yellow-300">la professionalità</span> il
                                        vero ingrediente segreto delle nostre birre.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Info Cards - 2 columns */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-white rounded-2xl p-6 shadow-xl border-l-8 border-red-600 hover:shadow-2xl transition transform hover:scale-105">
                                <div className="flex items-center space-x-4 mb-4">
                                    <div className="bg-red-100 p-4 rounded-xl">
                                        <MapPin className="w-10 h-10 text-red-600" strokeWidth={2.5} />
                                    </div>
                                    <div>
                                        <h4 className="font-black text-xl text-red-600">Fondato a</h4>
                                        <p className="text-sm text-gray-600 font-semibold">La nostra casa</p>
                                    </div>
                                </div>
                                <p className="text-gray-700 font-bold text-lg">
                                    Campoli Del Monte Taburno (BN)
                                </p>
                                <p className="text-gray-600 text-sm mt-2">
                                    Via Nino Bixio, 11
                                </p>
                            </div>

                            <div className="bg-white rounded-2xl p-6 shadow-xl border-l-8 border-yellow-500 hover:shadow-2xl transition transform hover:scale-105">
                                <div className="flex items-center space-x-4 mb-4">
                                    <div className="bg-yellow-100 p-4 rounded-xl">
                                        <Calendar className="w-10 h-10 text-yellow-600" strokeWidth={2.5} />
                                    </div>
                                    <div>
                                        <h4 className="font-black text-xl text-yellow-700">Anno Fondazione</h4>
                                        <p className="text-sm text-gray-600 font-semibold">Dal</p>
                                    </div>
                                </div>
                                <p className="text-gray-700 font-black text-4xl">
                                    2019
                                </p>
                                <p className="text-gray-600 text-sm mt-2">
                                    Oltre 5 anni di passione
                                </p>
                            </div>

                            <div className="bg-white rounded-2xl p-6 shadow-xl border-l-8 border-green-600 hover:shadow-2xl transition transform hover:scale-105">
                                <div className="flex items-center space-x-4 mb-4">
                                    <div className="bg-green-100 p-4 rounded-xl">
                                        <Award className="w-10 h-10 text-green-600" strokeWidth={2.5} />
                                    </div>
                                    <div>
                                        <h4 className="font-black text-xl text-green-700">I Nostri Valori</h4>
                                        <p className="text-sm text-gray-600 font-semibold">Ciò in cui crediamo</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-2 bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border-2 border-green-300">
                                    <span className="text-3xl">🇮🇹</span>
                                    <p className="text-green-700 font-black text-2xl">
                                        Made in Italy
                                    </p>
                                </div>
                            </div>

                            <div className="bg-gradient-to-br from-amber-100 to-yellow-100 rounded-2xl p-6 shadow-xl border-2 border-amber-400">
                                <div className="text-center">
                                    <Wheat className="w-12 h-12 text-amber-700 mx-auto mb-3" strokeWidth={2.5} />
                                    <h4 className="font-black text-lg text-amber-800 mb-2">Tradizione & Modernità</h4>
                                    <p className="text-amber-700 text-sm leading-relaxed">
                                        Cantina in pietra del passato, tecnologie del futuro
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Quote Section */}
                    <div className="relative">
                        <div className="bg-gradient-to-r from-amber-100 via-yellow-50 to-amber-100 rounded-3xl p-12 border-4 border-yellow-400/50 shadow-2xl">
                            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-red-600 p-4 rounded-full shadow-xl">
                                <Beer className="w-12 h-12 text-yellow-400" strokeWidth={2.5} />
                            </div>
                            <div className="text-center mt-6">
                                <p className="text-3xl md:text-4xl font-black text-red-600 mb-6 italic leading-relaxed">
                                    "Una birra viva che evolve, come il territorio che la genera"
                                </p>
                                <div className="flex items-center justify-center space-x-8 text-gray-700 flex-wrap gap-4">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                                        <span className="font-bold">Valle Vitulanese</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                        <span className="font-bold">Monte Taburno</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <div className="w-3 h-3 bg-amber-600 rounded-full"></div>
                                        <span className="font-bold">Sannio Autentico</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Highlight Birre */}
            <section ref={birreRef} className="py-24 px-6 bg-gray-100">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl md:text-6xl font-black text-red-600 mb-6 tracking-tight">LE NOSTRE BIRRE</h2>
                        <div className="w-32 h-2 bg-yellow-400 mx-auto mb-8"></div>
                        <p className="text-xl text-gray-600 font-medium">Quattro personalità uniche, un'unica passione</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto aos-stagger">
                        {birreData.slice(0, 3).map((birra) => (
                            <AnimateOnScroll key={birra.id} animation="fade-up" className="">
                                <div
                                    className="group bg-white rounded-3xl shadow-xl overflow-hidden transform hover:scale-105 hover:shadow-2xl transition duration-300 border-4 border-transparent hover:border-yellow-400 micro-raise micro-press"
                                >
                                    <div className={`h-48 ${birra.colore} flex items-center justify-center relative overflow-hidden`}>
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                                        <Beer className="relative w-24 h-24 text-white/90 group-hover:scale-110 transition duration-300" strokeWidth={2.5} />
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-2xl font-black text-red-600 mb-1">{birra.nome}</h3>
                                        <p className="text-sm text-gray-500 font-semibold mb-3">{birra.sottotitolo}</p>
                                        <div className="flex items-center justify-between pt-4 border-t-2 border-gray-200">
                                            <span className="text-sm font-semibold text-gray-500">Alcool</span>
                                            <span className="text-2xl font-black text-yellow-500">{birra.gradazione}</span>
                                        </div>
                                    </div>
                                </div>
                            </AnimateOnScroll>
                        ))}
                    </div>
                    <div className="text-center mt-12">
                        <button
                            onClick={() => navigate('/birre')}
                            className="inline-flex items-center bg-red-600 text-white px-8 py-4 rounded-full font-bold hover:bg-red-700 transition"
                        >
                            Scopri tutte le birre
                            <ChevronRight className="ml-2 w-5 h-5" />
                        </button>
                    </div>
                </div>
            </section>

            {/* Le Riduzioni di Birra */}
            <section className="py-24 px-6 bg-amber-50">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-16">
                        <Wheat className="w-20 h-20 mx-auto mb-6 text-red-600" strokeWidth={2.5} />
                        <h2 className="text-5xl md:text-6xl font-black text-red-600 mb-6 tracking-tight">
                            LE RIDUZIONI DI BIRRA
                        </h2>
                        <div className="w-32 h-2 bg-yellow-400 mx-auto mb-8"></div>
                        <p className="text-xl md:text-2xl text-gray-700 font-medium leading-relaxed">
                            Le Riduzioni di Birra Pintarei sono nate da un’idea di <span className="font-bold text-red-600">Fabio Caporaso</span> del Birrificio Pintarei di Campoli Del Monte Taburno (BN).<br /><br />
                            Questi prodotti esaltano la qualità e la delicatezza della Birra Artigianale e delle eccellenze culinarie della tradizione sannita e non solo.<br /><br />
                            Le lavorazioni avvengono nel momento di massima evoluzione e maturazione dei sapori, dei sentori e degli odori della Birra Artigianale.
                        </p>
                    </div>

                    {/* Optional: Card o immagine prodotto */}
                    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        <div className="bg-white rounded-3xl shadow-xl p-6 border-4 border-yellow-400 hover:shadow-2xl transition transform hover:scale-105">
                            <div className="h-48 bg-amber-200 rounded-2xl flex items-center justify-center">
                                {/* Placeholder immagine prodotto */}
                                <Beer className="w-24 h-24 text-red-600" strokeWidth={2.5} />
                            </div>
                            <h3 className="text-2xl font-black text-red-600 mt-4 mb-2">Riduzione di Birra Classica</h3>
                            <p className="text-gray-700 font-medium">
                                Una riduzione intensa e profumata che arricchisce i piatti tradizionali con note di malto e luppolo.
                            </p>
                        </div>
                        <div className="bg-white rounded-3xl shadow-xl p-6 border-4 border-yellow-400 hover:shadow-2xl transition transform hover:scale-105">
                            <div className="h-48 bg-amber-200 rounded-2xl flex items-center justify-center">
                                {/* Placeholder immagine prodotto */}
                                <Beer className="w-24 h-24 text-red-600" strokeWidth={2.5} />
                            </div>
                            <h3 className="text-2xl font-black text-red-600 mt-4 mb-2">Riduzione di Birra Aromatica</h3>
                            <p className="text-gray-700 font-medium">
                                Una versione più aromatica che valorizza carni, formaggi e dolci della tradizione sannita.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Highlight Eventi */}
            <section className="py-24 px-6 bg-gradient-to-br from-red-600 via-red-500 to-red-700 text-white">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <Calendar className="w-20 h-20 mx-auto mb-6 text-yellow-400" strokeWidth={2.5} />
                        <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">PROSSIMI EVENTI</h2>
                        <div className="w-32 h-2 bg-yellow-400 mx-auto mb-8"></div>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {eventiData.slice(0, 3).map((evento) => (
                            <div key={evento.id} className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border-2 border-yellow-400/30 hover:bg-white/20 hover:border-yellow-400 transition">
                                <div className="bg-yellow-400 p-3 rounded-full w-fit mb-4">
                                    <MapPin className="w-8 h-8 text-red-600" strokeWidth={2.5} />
                                </div>
                                <h3 className="text-2xl font-black mb-3">{evento.evento}</h3>
                                <p className="text-yellow-200 text-lg mb-2 font-semibold">{evento.luogo}</p>
                                <p className="text-yellow-300 font-medium">{evento.data}</p>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-12">
                        <button
                            onClick={() => navigate('/eventi')}
                            className="inline-flex items-center bg-yellow-400 text-red-600 px-8 py-4 rounded-full font-bold hover:bg-yellow-300 transition"
                        >
                            Vedi calendario completo
                            <ChevronRight className="ml-2 w-5 h-5" />
                        </button>
                    </div>
                </div>
            </section>

            {/* Partner Preview */}
            <section className="py-24 px-6 bg-white">
                <div className="container mx-auto max-w-5xl">
                    <div className="text-center mb-16">
                        <Users className="w-20 h-20 mx-auto mb-6 text-red-600" strokeWidth={2.5} />
                        <h2 className="text-5xl md:text-6xl font-black text-red-600 mb-6 tracking-tight">I NOSTRI PARTNER</h2>
                        <div className="w-32 h-2 bg-yellow-400 mx-auto mb-8"></div>
                    </div>
                    <div className="grid md:grid-cols-4 gap-6">
                        {partnerData.slice(0, 4).map((p) => (
                            <div key={p.id} className="bg-gradient-to-br from-red-50 to-yellow-50 rounded-2xl p-6 border-4 border-red-200 text-center hover:shadow-xl transition">
                                <Award className="w-12 h-12 mx-auto mb-3 text-red-600" strokeWidth={2.5} />
                                <h3 className="text-lg font-black text-red-600">{p.nome}</h3>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-12">
                        <button
                            onClick={() => navigate('/partner')}
                            className="inline-flex items-center bg-red-600 text-white px-8 py-4 rounded-full font-bold hover:bg-red-700 transition"
                        >
                            Tutti i partner
                            <ChevronRight className="ml-2 w-5 h-5" />
                        </button>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-6 bg-gradient-to-br from-red-600 to-red-700 text-white text-center">
                <div className="container mx-auto max-w-3xl">
                    <h2 className="text-4xl md:text-5xl font-black mb-6">Vuoi collaborare con noi?</h2>
                    <p className="text-xl mb-8 text-yellow-200">Porta le nostre birre artigianali al tuo locale o evento</p>
                    <button
                        onClick={() => navigate('/contatti')}
                        className="bg-yellow-400 text-red-600 px-10 py-5 rounded-full font-black text-lg hover:bg-yellow-300 transition transform hover:scale-110 shadow-2xl"
                    >
                        CONTATTACI ORA
                    </button>
                </div>
            </section>
        </>
    );
}


export default HomePage;