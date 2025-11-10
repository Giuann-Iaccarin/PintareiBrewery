import { Beer } from "lucide-react";
import AnimateOnScroll from './AnimateOnScroll';

const Footer = ({ navigate }) => (
    <AnimateOnScroll animation="fade-up">
        <footer className="bg-red-900 text-white py-10 px-6">
            <div className="container mx-auto">
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <div className="flex items-center space-x-3 mb-4">
                            <Beer className="w-8 h-8 text-yellow-400" strokeWidth={2.5} />
                            <span className="text-2xl font-black">PINTAREI BREWERY</span>
                        </div>
                        <p className="text-red-200">Birra Artigianale del Sannio Beneventano</p>
                    </div>
                    <div>
                        <h4 className="font-black text-lg mb-4">Link Rapidi</h4>
                        <div className="space-y-2">
                            <button onClick={() => navigate('/')} className="block text-red-200 hover:text-yellow-300 transition micro-press">Home</button>
                            <button onClick={() => navigate('/birre')} className="block text-red-200 hover:text-yellow-300 transition micro-press">Le Birre</button>
                            <button onClick={() => navigate('/eventi')} className="block text-red-200 hover:text-yellow-300 transition micro-press">Eventi</button>
                            <button onClick={() => navigate('/partner')} className="block text-red-200 hover:text-yellow-300 transition micro-press">Partner</button>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-black text-lg mb-4">Contatti</h4>
                        <div className="space-y-2 text-red-200">
                            <a
                                href="mailto:info@pintareibrewery.it"
                                className="block hover:text-yellow-300 transition font-normal"
                            >
                                📧 info@pintareibrewery.it
                            </a>
                            <a
                                href="tel:+393343098293"
                                className="block hover:text-yellow-300 transition font-normal"
                            >
                                📱 +39 334 309 8293
                            </a>
                            <a
                                href="https://www.google.com/maps/search/?api=1&query=Via+Nino+Bixio,+11,+Benevento,+Campania"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block hover:text-yellow-300 transition font-normal"
                            >
                                📍 Via Nino Bixio, 11 — Benevento, Campania
                            </a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-red-700 pt-6 text-center">
                    <p className="text-red-200">© 2025 Pintarei Brewery - Tutti i diritti riservati</p>
                    <p className="text-yellow-300 font-semibold mt-2">🍺 Bevi Responsabilmente</p>
                </div>
            </div>
        </footer>
    </AnimateOnScroll>
);

export default Footer;