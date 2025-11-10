import React, { useState, useEffect } from 'react';
import { MapPin, Mail, Phone, Facebook, Instagram, MessageCircle, Music, ArrowRight, Clock, Sparkles, Send } from 'lucide-react';

const ContattiPage = ({ navigate }) => {
    const [formData, setFormData] = useState({
        nome: '',
        email: '',
        telefono: '',
        messaggio: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [hoveredField, setHoveredField] = useState(null);

    // Simula caricamento iniziale
    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => {
            setFormData({ nome: '', email: '', telefono: '', messaggio: '' });
            setSubmitted(false);
        }, 3000);
    };

    const socialLinks = [
        { icon: MessageCircle, label: 'WhatsApp', url: 'https://wa.me/393343098293', color: 'from-green-500 to-green-600', hoverColor: 'hover:from-green-400 hover:to-green-500' },
        { icon: Facebook, label: 'Facebook', url: 'https://www.facebook.com/pintarei/', color: 'from-blue-600 to-blue-700', hoverColor: 'hover:from-blue-500 hover:to-blue-600' },
        { icon: Instagram, label: 'Instagram', url: 'https://www.instagram.com/birrificio_pintarei_/', color: 'from-pink-500 to-red-500', hoverColor: 'hover:from-pink-400 hover:to-red-400' },
        { icon: Music, label: 'TikTok', url: 'https://www.tiktok.com/@pintareibrewery', color: 'from-gray-800 to-black', hoverColor: 'hover:from-gray-700 hover:gray-800' }
    ];

    if (isLoading) {
        return (
            <section className="min-h-screen overflow-hidden pt-24 pb-20 px-4 sm:px-6 relative flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #fef5e7 0%, #fdf2e9 50%, #fff9f0 100%)' }}
            >
                <div className="text-center">
                    <div className="relative">
                        <MessageCircle className="w-20 h-20 text-red-600 animate-bounce mx-auto mb-4" />
                        <Sparkles className="w-8 h-8 text-yellow-500 absolute -top-2 -right-2 animate-pulse" />
                    </div>
                    <p className="text-xl font-semibold text-red-600 animate-pulse">
                        Caricamento contatti...
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section className="min-h-screen overflow-hidden pt-24 pb-20 px-4 sm:px-6 relative" style={{ background: 'linear-gradient(135deg, #fef5e7 0%, #fdf2e9 50%, #fff9f0 100%)' }}>
            {/* Decorative elements animati */}
            <div className="fixed top-0 right-0 w-96 h-96 bg-gradient-to-br from-yellow-200/30 to-red-200/30 rounded-full blur-3xl z-0 animate-float-slow"></div>
            <div className="fixed bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-red-200/30 to-yellow-200/30 rounded-full blur-3xl z-0 animate-float-reverse" style={{ animationDelay: '2s' }}></div>

            {/* Particelle decorative */}
            <div className="absolute inset-0 z-0">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-yellow-400/30 rounded-full animate-float"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${4 + Math.random() * 4}s`
                        }}
                    />
                ))}
            </div>

            <div className="container mx-auto max-w-7xl relative z-10">
                {/* Hero Section con animazioni */}
                <div className="mb-24 animate-fade-in-up">
                    <div className="flex items-center justify-center gap-3 mb-8 animate-slide-in">
                        <div className="h-px w-12 bg-gradient-to-r from-transparent to-red-600 animate-expand-width"></div>
                        <span className="text-red-600 font-black text-sm tracking-widest uppercase animate-pop-in">
                            Pintarei Brewery
                        </span>
                        <div className="h-px w-12 bg-gradient-to-l from-transparent to-red-600 animate-expand-width-reverse"></div>
                    </div>

                    <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-center mb-6 leading-tight animate-stagger-fade-in">
                        <span className="block text-red-600 mb-2 animate-slide-down">Raccontaci</span>
                        <span className="inline-block bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 text-transparent bg-clip-text animate-gradient-shift">
                            la tua storia
                        </span>
                    </h1>

                    <p className="text-center text-lg sm:text-xl text-gray-700 mb-2 max-w-3xl mx-auto font-bold animate-fade-in delay-300">
                        Siamo qui per trasformare i tuoi eventi in momenti indimenticabili con le nostre birre artigianali
                    </p>
                    <p className="text-center text-red-600 font-black text-lg animate-fade-in delay-500">
                        Dal cuore di Benevento al mondo
                    </p>
                </div>

                {/* Main Content Grid */}
                <div className="grid lg:grid-cols-2 gap-12 mb-20">
                    {/* Contact Info & Form */}
                    <div className="space-y-4">
                        {[
                            {
                                icon: MapPin,
                                title: 'SEDE',
                                content: 'Via Nino Bixio, 11<br/><span class="text-red-500">Benevento, Campania</span>',
                                color: 'red',
                                gradient: 'from-red-500/20 to-yellow-500/20',
                                border: 'border-red-300/50',
                                hoverBorder: 'group-hover:border-red-500/80'
                            },
                            {
                                icon: Phone,
                                title: 'TELEFONO',
                                content: '<a href="tel:+393343098293" class="text-gray-800 font-bold hover:text-green-600 transition">+39 334 309 8293</a>',
                                color: 'green',
                                gradient: 'from-green-500/20 to-emerald-500/20',
                                border: 'border-green-300/50',
                                hoverBorder: 'group-hover:border-green-500/80'
                            },
                            {
                                icon: Mail,
                                title: 'EMAIL',
                                content: '<a href="mailto:info@pintareibrewery.it" class="text-gray-800 font-bold hover:text-blue-600 transition">info@pintareibrewery.it</a>',
                                color: 'blue',
                                gradient: 'from-blue-500/20 to-cyan-500/20',
                                border: 'border-blue-300/50',
                                hoverBorder: 'group-hover:border-blue-500/80'
                            },
                            {
                                icon: Clock,
                                title: 'ORARI',
                                content: `
                                    <p class="text-gray-700 font-bold text-sm">Lun-Ven: 09:00 - 18:00</p>
                                    <p class="text-gray-700 font-bold text-sm">Sabato: 09:00 - 13:00</p>
                                    <p class="text-gray-600 font-semibold text-xs mt-2">Domenica e festivi: Chiuso</p>
                                `,
                                color: 'yellow',
                                gradient: 'from-yellow-500/20 to-amber-500/20',
                                border: 'border-yellow-300/50',
                                hoverBorder: 'group-hover:border-yellow-500/80'
                            }
                        ].map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={index}
                                    className="group relative animate-fade-in-up"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500`}></div>
                                    <div className={`relative bg-white/60 backdrop-blur-md border-2 ${item.border} ${item.hoverBorder} rounded-2xl p-6 transition-all duration-500 shadow-lg hover:shadow-2xl transform hover:scale-[1.02]`}>
                                        <div className="flex items-start gap-4">
                                            <div className={`mt-1 p-3 bg-gradient-to-br from-${item.color}-500 to-${item.color}-600 rounded-xl shadow-lg transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-12`}>
                                                <Icon className="w-5 h-5 text-white" strokeWidth={2.5} />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className={`font-black text-${item.color}-600 mb-1 text-lg transition-colors duration-300 group-hover:text-${item.color}-700`}>
                                                    {item.title}
                                                </h3>
                                                <div
                                                    className="text-gray-800 font-bold leading-relaxed transition-colors duration-300 group-hover:text-gray-900"
                                                    dangerouslySetInnerHTML={{ __html: item.content }}
                                                />
                                            </div>
                                            <ArrowRight className={`w-5 h-5 text-${item.color}-500 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1`} />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Contact Form */}
                    <div className="group relative animate-fade-in-up delay-500">
                        <div className="absolute inset-0 bg-gradient-to-br from-red-400/30 to-yellow-400/30 rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                        <div className="relative bg-white/70 backdrop-blur-md border-2 border-red-300/50 group-hover:border-red-500/80 rounded-3xl p-8 sm:p-10 transition-all duration-500 shadow-2xl transform hover:scale-[1.01]">
                            <div className="flex items-center gap-3 mb-2">
                                <Send className="w-6 h-6 text-red-600 animate-pulse" />
                                <h2 className="text-3xl sm:text-4xl font-black text-red-600">Inviaci un messaggio</h2>
                            </div>
                            <p className="text-gray-700 font-bold mb-8">Ti risponderemo nel minor tempo possibile</p>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                {[
                                    { key: 'nome', label: 'Nome completo', placeholder: 'Il tuo nome', type: 'text', required: true },
                                    { key: 'email', label: 'Email', placeholder: 'tua@email.it', type: 'email', required: true },
                                    { key: 'telefono', label: 'Telefono', placeholder: '+39 334 309 8293', type: 'tel', required: false },
                                    { key: 'messaggio', label: 'Messaggio', placeholder: 'Raccontaci cosa hai bisogno...', type: 'textarea', required: true }
                                ].map((field, index) => (
                                    <div
                                        key={field.key}
                                        className="animate-fade-in-up"
                                        style={{ animationDelay: `${600 + index * 100}ms` }}
                                        onMouseEnter={() => setHoveredField(field.key)}
                                        onMouseLeave={() => setHoveredField(null)}
                                    >
                                        <label className="block text-red-600 font-black text-sm mb-2 transition-colors duration-300">
                                            {field.label}
                                        </label>
                                        {field.type === 'textarea' ? (
                                            <textarea
                                                required={field.required}
                                                value={formData[field.key]}
                                                onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                                                rows="5"
                                                className={`w-full px-4 py-3 bg-white/50 border-2 rounded-xl focus:outline-none transition-all duration-300 resize-none text-gray-800 font-bold placeholder-gray-500 shadow-md transform ${hoveredField === field.key ? 'scale-[1.02] border-red-400' : 'border-red-200 hover:border-red-300'
                                                    } focus:border-red-500 focus:scale-[1.02]`}
                                                placeholder={field.placeholder}
                                            />
                                        ) : (
                                            <input
                                                type={field.type}
                                                required={field.required}
                                                value={formData[field.key]}
                                                onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                                                className={`w-full px-4 py-3 bg-white/50 border-2 rounded-xl focus:outline-none transition-all duration-300 text-gray-800 font-bold placeholder-gray-500 shadow-md transform ${hoveredField === field.key ? 'scale-[1.02] border-red-400' : 'border-red-200 hover:border-red-300'
                                                    } focus:border-red-500 focus:scale-[1.02]`}
                                                placeholder={field.placeholder}
                                            />
                                        )}
                                    </div>
                                ))}

                                <button
                                    type="submit"
                                    disabled={submitted}
                                    className={`w-full py-3 px-6 rounded-xl font-black text-lg transition-all transform duration-300 shadow-lg relative overflow-hidden group animate-fade-in-up delay-1000 ${submitted
                                            ? 'bg-green-500 text-white scale-100'
                                            : 'bg-gradient-to-r from-red-600 to-red-700 text-white hover:shadow-2xl hover:shadow-red-400/50 hover:-translate-y-1 active:scale-95'
                                        }`}
                                >
                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        {submitted ? (
                                            <>
                                                <Send className="w-5 h-5" />
                                                ✓ MESSAGGIO INVIATO
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
                                                INVIA MESSAGGIO
                                            </>
                                        )}
                                    </span>
                                    {!submitted && (
                                        <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Social Media Section */}
                <div className="mb-16 animate-fade-in-up delay-700">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl sm:text-5xl font-black text-red-600 mb-3 animate-pop-in">Seguici</h2>
                        <p className="text-gray-700 font-bold animate-fade-in delay-300">Storie, foto, live e tante sorprese dal nostro mondo</p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {socialLinks.map((social, idx) => {
                            const Icon = social.icon;
                            return (
                                <a
                                    key={idx}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group relative animate-fade-in-up"
                                    style={{ animationDelay: `${800 + idx * 100}ms` }}
                                >
                                    <div className={`absolute inset-0 bg-gradient-to-r ${social.color} rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500 shadow-lg`}></div>
                                    <div className={`relative bg-gradient-to-r ${social.color} ${social.hoverColor} p-8 rounded-2xl flex flex-col items-center justify-center gap-3 transition-all duration-300 transform group-hover:scale-110 group-hover:-translate-y-1 shadow-lg group-hover:shadow-2xl`}>
                                        <Icon className="w-8 h-8 text-white transform transition-transform duration-300 group-hover:scale-125" strokeWidth={2.5} />
                                        <span className="font-black text-sm text-white transition-transform duration-300 group-hover:scale-110">
                                            {social.label}
                                        </span>
                                    </div>
                                </a>
                            );
                        })}
                    </div>
                </div>

                {/* Footer CTA */}
                <div className="group relative animate-fade-in-up delay-1000">
                    <div className="absolute inset-0 bg-gradient-to-r from-red-400/40 to-yellow-400/40 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                    <div className="relative bg-white/60 backdrop-blur-md border-2 border-red-300/50 group-hover:border-red-500/80 rounded-2xl p-8 text-center transition-all duration-500 shadow-lg hover:shadow-2xl transform hover:scale-[1.02]">
                        <p className="text-gray-700 font-bold mb-2 transition-colors duration-300 group-hover:text-gray-800">
                            Pronto a scoprire le nostre birre?
                        </p>
                        <h3 className="text-2xl font-black text-red-600 transition-colors duration-300 group-hover:text-red-700">
                            Contattaci oggi stesso
                        </h3>
                        <p className="text-red-500 font-black mt-2 transition-colors duration-300 group-hover:text-red-600">
                            Risponderemo in poche ore
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContattiPage;