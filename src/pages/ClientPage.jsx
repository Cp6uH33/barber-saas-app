import React, { useState } from 'react';
import { Calendar, Clock, Scissors, Phone, MapPin, User, ChevronRight, CheckCircle2 } from 'lucide-react';
// IMPORT FIREBASE FUNKCIJA
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase'; 

const services = [
  { id: 1, name: "Klasično šišanje", time: "30 min", price: "1500 RSD" },
  { id: 2, name: "Sređivanje brade", time: "20 min", price: "1000 RSD" },
  { id: 3, name: "Full tretman (Šišanje + Brada)", time: "50 min", price: "2200 RSD" },
  { id: 4, name: "Dečije šišanje", time: "30 min", price: "1200 RSD" }
];

const ClientPage = () => {
  // Stanja za formu
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  
  // NOVA STANJA za Ime, Telefon i status slanja
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // LOGIKA ZA SLANJE U BAZU
  const handleBooking = async (e) => {
    e.preventDefault();
    
    if (!selectedService || !selectedDate || !selectedTime || !name || !phone) {
      alert("Molimo vas popunite sva polja i izaberite uslugu!");
      return;
    }

    setIsSubmitting(true);

    try {
      // Pravimo kolekciju "appointments" (termini) u Firestore bazi
      await addDoc(collection(db, "appointments"), {
        clientName: name,
        clientPhone: phone,
        serviceName: selectedService.name,
        servicePrice: selectedService.price,
        date: selectedDate,
        time: selectedTime,
        status: "Novi zahtev", // Status za Admina
        createdAt: serverTimestamp() // Tačno vreme kada je kliknuto dugme
      });

      // Ako uspe, prikazujemo zeleni ekran uspeha
      setIsSuccess(true);
      
    } catch (error) {
      console.error("Greška pri zakazivanju: ", error);
      alert("Došlo je do greške. Pokušajte ponovo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-barber-dark min-h-screen font-sans text-white">
      
      {/* HEADER / HERO SEKCIJA */}
      <header className="relative pt-20 pb-32 px-6 text-center border-b border-barber-light">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <Scissors className="w-16 h-16 mx-auto text-barber-gold mb-6" />
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 uppercase">
            Gentleman's <span className="text-barber-gold">Grooming</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Premium iskustvo šišanja i sređivanja brade. Zakažite svoj termin brzo i lako online.
          </p>
          <div className="flex justify-center gap-6 text-sm text-gray-400">
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-barber-gold" /> Kralja Petra 15, Beograd</span>
            <span className="flex items-center gap-2"><Phone className="w-4 h-4 text-barber-gold" /> 060 123 4567</span>
          </div>
        </div>
      </header>

      {/* GLAVNI SADRŽAJ */}
      <main className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
        
        {/* LEVA KOLONA: CENE I USLUGE */}
        <div>
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="w-8 h-1 bg-barber-gold rounded-full"></span> 
            Naše Usluge
          </h2>
          
          <div className="space-y-4">
            {services.map((service) => (
              <div 
                key={service.id}
                onClick={() => setSelectedService(service)}
                className={`p-5 rounded-xl border cursor-pointer transition-all duration-300 ${
                  selectedService?.id === service.id 
                    ? 'border-barber-gold bg-barber-gold/10 scale-[1.02]' 
                    : 'border-barber-light bg-barber-dark hover:border-gray-500'
                }`}
              >
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xl font-semibold">{service.name}</h3>
                  <span className="text-barber-gold font-bold text-lg">{service.price}</span>
                </div>
                <p className="text-gray-400 flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4" /> Trajanje: {service.time}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* DESNA KOLONA: FORMA ILI USPEH */}
        <div>
          <div className="bg-barber-light p-8 rounded-2xl border border-gray-800 sticky top-10 shadow-2xl">
            
            {/* AKO JE REZERVACIJA USPEŠNA PRIKAZUJEMO OVO */}
            {isSuccess ? (
              <div className="text-center py-10">
                <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
                <h2 className="text-3xl font-bold mb-4">Termin Zatražen!</h2>
                <p className="text-gray-400 mb-8">
                  Hvala <strong>{name}</strong>! Vaš zahtev za <strong>{selectedService.name}</strong> datuma <strong>{selectedDate}</strong> u <strong>{selectedTime}h</strong> je prosleđen.
                  Kontaktiraćemo vas na {phone} za potvrdu.
                </p>
                <button 
                  onClick={() => window.location.reload()}
                  className="px-6 py-3 border border-barber-gold text-barber-gold rounded-lg hover:bg-barber-gold/10 transition"
                >
                  Zakaži novi termin
                </button>
              </div>
            ) : (
              
              /* AKO NIJE USPEŠNA, PRIKAZUJEMO FORMU */
              <>
                <h2 className="text-2xl font-bold mb-6">Zakaži termin</h2>
                
                <form onSubmit={handleBooking} className="space-y-6">
                  
                  {/* Izabrana usluga */}
                  <div className="bg-barber-dark p-4 rounded-lg border border-gray-800">
                    <span className="text-sm text-gray-500 block mb-1">Izabrana usluga:</span>
                    <span className="font-semibold text-barber-gold">
                      {selectedService ? selectedService.name : "Molimo izaberite uslugu levo"}
                    </span>
                  </div>

                  {/* Datum i Vreme */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2 flex items-center gap-2">
                        <Calendar className="w-4 h-4" /> Datum
                      </label>
                      <input 
                        type="date" 
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full bg-barber-dark border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-barber-gold"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2 flex items-center gap-2">
                        <Clock className="w-4 h-4" /> Vreme
                      </label>
                      <select 
                        value={selectedTime}
                        onChange={(e) => setSelectedTime(e.target.value)}
                        className="w-full bg-barber-dark border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-barber-gold appearance-none"
                        required
                      >
                        <option value="">Izaberite</option>
                        <option value="10:00">10:00 h</option>
                        <option value="11:00">11:00 h</option>
                        <option value="12:30">12:30 h</option>
                        <option value="14:00">14:00 h</option>
                        <option value="16:00">16:00 h</option>
                      </select>
                    </div>
                  </div>

                  {/* Lični podaci (Povezani sa state-om) */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2 flex items-center gap-2">
                        <User className="w-4 h-4" /> Vaše Ime i Prezime
                      </label>
                      <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Npr. Petar Petrović"
                        className="w-full bg-barber-dark border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-barber-gold"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2 flex items-center gap-2">
                        <Phone className="w-4 h-4" /> Broj Telefona
                      </label>
                      <input 
                        type="tel" 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Npr. 060 123 456"
                        className="w-full bg-barber-dark border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-barber-gold"
                        required
                      />
                    </div>
                  </div>

                  {/* Submit Dugme */}
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full font-bold text-lg py-4 rounded-lg flex items-center justify-center gap-2 transition-colors mt-4 ${
                      isSubmitting 
                        ? 'bg-gray-600 text-gray-400 cursor-not-allowed' 
                        : 'bg-barber-gold hover:bg-barber-goldHover text-black'
                    }`}
                  >
                    {isSubmitting ? 'Slanje...' : 'Potvrdi Rezervaciju'} 
                    {!isSubmitting && <ChevronRight className="w-5 h-5" />}
                  </button>
                </form>
              </>
            )}

          </div>
        </div>

      </main>
    </div>
  );
};

export default ClientPage;
