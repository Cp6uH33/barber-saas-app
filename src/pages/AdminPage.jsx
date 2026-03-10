import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Scissors, Check, X, Clock, Calendar as CalendarIcon, User, Phone, Trash2 } from 'lucide-react';

const AdminPage = () => {
  // STANJA ZA PODATKE I LOGIN
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // STANJA ZA ZAŠTITU (LOGIN)
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');

  // POVLAČENJE PODATAKA IZ BAZE (U REALNOM VREMENU)
  useEffect(() => {
    // Ako korisnik nije ulogovan, ne vučemo podatke da štedimo bazu
    if (!isAuthenticated) return;

    const q = query(collection(db, "appointments"), orderBy("createdAt", "desc"));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const appts = [];
      querySnapshot.forEach((doc) => {
        appts.push({ id: doc.id, ...doc.data() });
      });
      setAppointments(appts);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [isAuthenticated]); // Pokreće se ponovo kad se korisnik uloguje

  // FUNKCIJE ZA UPRAVLJANJE TERMINIMA
  const handleApprove = async (id) => {
    try {
      const apptRef = doc(db, "appointments", id);
      await updateDoc(apptRef, { status: "Odobreno" });
    } catch (error) {
      console.error("Greška pri odobravanju: ", error);
    }
  };

  const handleCancel = async (id) => {
    try {
      const apptRef = doc(db, "appointments", id);
      await updateDoc(apptRef, { status: "Otkazano" });
    } catch (error) {
      console.error("Greška pri otkazivanju: ", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Da li ste sigurni da želite trajno da obrišete ovaj termin?")) {
      try {
        await deleteDoc(doc(db, "appointments", id));
      } catch (error) {
        console.error("Greška pri brisanju: ", error);
      }
    }
  };

  const getStatusColor = (status) => {
    if (status === "Odobreno") return "bg-green-500/20 text-green-400 border-green-500/50";
    if (status === "Otkazano") return "bg-red-500/20 text-red-400 border-red-500/50";
    return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50";
  };


  // ==========================================
  // RENDER: EKRAN ZA LOGIN (AKO NIJE ULOGOVAN)
  // ==========================================
  if (!isAuthenticated) {
    return (
      <div className="bg-barber-dark min-h-screen flex items-center justify-center font-sans text-white p-6">
        <div className="bg-barber-light p-8 rounded-2xl border border-gray-800 w-full max-w-md shadow-2xl text-center">
          <div className="w-16 h-16 bg-barber-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Scissors className="w-8 h-8 text-barber-gold" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Pristup za zaposlene</h2>
          <p className="text-gray-400 mb-8">Unesite šifru za pristup Admin panelu</p>
          
          <form onSubmit={(e) => {
            e.preventDefault();
            if(password === "admin123") setIsAuthenticated(true);
            else alert("Netačna šifra!");
          }}>
            <input 
              type="password" 
              placeholder="Unesite šifru"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-barber-dark border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-barber-gold mb-4 text-center"
            />
            <button type="submit" className="w-full bg-barber-gold hover:bg-barber-goldHover text-black font-bold py-3 rounded-lg transition-colors">
              Pristupi Panelu
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ==========================================
  // RENDER: GLAVNI ADMIN PANEL (AKO JE ULOGOVAN)
  // ==========================================
  return (
    <div className="bg-barber-dark min-h-screen font-sans text-white p-6">
      
      {/* HEADER */}
      <header className="max-w-6xl mx-auto flex items-center justify-between mb-10 pb-6 border-b border-gray-800 pt-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-barber-gold rounded-full flex items-center justify-center text-black">
            <Scissors className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold uppercase tracking-widest text-barber-gold">Admin Panel</h1>
            <p className="text-sm text-gray-400">Upravljanje rezervacijama</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="bg-barber-light px-4 py-2 rounded-lg border border-gray-800 text-sm font-mono text-gray-400 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            Sistem je uživo
          </div>
          {/* Dugme za Logout */}
          <button 
            onClick={() => {
              setIsAuthenticated(false);
              setPassword('');
            }}
            className="text-gray-400 hover:text-white underline text-sm"
          >
            Odjavi se
          </button>
        </div>
      </header>

      {/* GLAVNI DEO SA TABELOM */}
      <main className="max-w-6xl mx-auto">
        {loading ? (
          <div className="text-center py-20 text-gray-400">
            <div className="w-10 h-10 border-4 border-barber-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            Učitavanje termina...
          </div>
        ) : appointments.length === 0 ? (
          <div className="text-center py-20 bg-barber-light rounded-xl border border-gray-800">
            <h2 className="text-xl text-gray-400">Trenutno nemate nijedan zakazan termin.</h2>
          </div>
        ) : (
          <div className="grid gap-4">
            {appointments.map((appt) => (
              <div 
                key={appt.id} 
                className="bg-barber-light border border-gray-800 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:border-gray-600 transition-colors"
              >
                
                {/* 1. Klijent Info */}
                <div className="flex-1">
                  <h3 className="text-lg font-bold flex items-center gap-2 mb-2">
                    <User className="w-4 h-4 text-barber-gold" /> {appt.clientName}
                  </h3>
                  <p className="text-gray-400 text-sm flex items-center gap-2">
                    <Phone className="w-4 h-4 text-barber-gold" /> {appt.clientPhone}
                  </p>
                </div>

                {/* 2. Usluga Info */}
                <div className="flex-1">
                  <p className="font-medium text-white mb-1">{appt.serviceName}</p>
                  <p className="text-barber-gold text-sm font-bold">{appt.servicePrice}</p>
                </div>

                {/* 3. Datum i Vreme */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-white font-mono bg-barber-dark px-3 py-1.5 rounded-md border border-gray-800 w-fit mb-2">
                    <CalendarIcon className="w-4 h-4 text-barber-gold" /> {appt.date}
                  </div>
                  <div className="flex items-center gap-2 text-white font-mono bg-barber-dark px-3 py-1.5 rounded-md border border-gray-800 w-fit">
                    <Clock className="w-4 h-4 text-barber-gold" /> {appt.time} h
                  </div>
                </div>

                {/* 4. Status i Akcije */}
                <div className="flex-1 flex flex-col lg:items-end gap-3">
                  <span className={`px-3 py-1 text-xs font-bold uppercase rounded-full border ${getStatusColor(appt.status)}`}>
                    {appt.status}
                  </span>
                  
                  <div className="flex gap-2">
                    {appt.status !== "Odobreno" && (
                      <button 
                        onClick={() => handleApprove(appt.id)}
                        className="p-2 bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white rounded border border-green-500/30 transition"
                        title="Odobri"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    )}
                    
                    {appt.status !== "Otkazano" && (
                      <button 
                        onClick={() => handleCancel(appt.id)}
                        className="p-2 bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500 hover:text-white rounded border border-yellow-500/30 transition"
                        title="Otkaži"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}

                    <button 
                      onClick={() => handleDelete(appt.id)}
                      className="p-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded border border-red-500/30 transition ml-2"
                      title="Obriši skroz"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </main>

    </div>
  );
};

export default AdminPage;
