export const INITIAL_PROVIDERS = [
  {
    id: 'julian',
    name: 'Julián Estilista Canino',
    subtitle: 'Técnico en estética animal y auxiliar veterinario',
    category: 'Peluquería',
    zone: 'Norte',
    mode: 'A domicilio',
    service: 'Baño medicado y corte higiénico',
    duration: '1h 30min',
    price: 40000,
    rating: 4.9,
    reviews: 42,
    nextSlot: 'Hoy • 10:00 AM',
    includes:
      'Champú hipoalergénico, secado silencioso, corte de uñas, limpieza de oídos y cepillado dental básico. Sin cobros ocultos.'
  },
  {
    id: 'sanroque',
    name: 'Spa San Roque',
    subtitle: 'Centro especializado en dermatología y peluquería',
    category: 'Peluquería',
    zone: 'Norte',
    mode: 'En local',
    service: 'Peluquería y baño raza mediana',
    duration: '1h 15min',
    price: 35000,
    rating: 4.8,
    reviews: 64,
    nextSlot: 'Hoy • 02:00 PM',
    includes: 'Baño dermatológico, desenredado suave y perfume neutro.'
  },
  {
    id: 'huellas',
    name: 'Clínica Veterinaria Huellas Norte',
    subtitle: 'Médicos veterinarios certificados COMVEZCOL',
    category: 'Veterinaria',
    zone: 'Norte',
    mode: 'En local',
    service: 'Consulta general y esquema vacunal',
    duration: '45min',
    price: 55000,
    rating: 4.9,
    reviews: 89,
    nextSlot: 'Hoy • 11:00 AM',
    includes: 'Examen físico completo, control de peso y carné digital.'
  },
  {
    id: 'virrey',
    name: 'Paseos Seguros Parque Virrey',
    subtitle: 'Paseadores certificados en comportamiento canino',
    category: 'Paseo',
    zone: 'Chapinero',
    mode: 'A domicilio',
    service: 'Paseo individual 60 minutos',
    duration: '1h 00min',
    price: 25000,
    rating: 4.7,
    reviews: 31,
    nextSlot: 'Mañana • 08:30 AM',
    includes: 'Arnés doble seguridad, hidratación y reporte fotográfico de llegada.'
  },
  {
    id: 'guau',
    name: 'Guardería Campestre Guau',
    subtitle: 'Zonas verdes supervisadas por etólogos',
    category: 'Guardería',
    zone: 'Suba',
    mode: 'En local',
    service: 'Jornada de socialización diurna',
    duration: '8 horas',
    price: 45000,
    rating: 4.8,
    reviews: 53,
    nextSlot: 'Mañana • 07:30 AM',
    includes: 'Juegos guiados, descanso monitoreado y evaluación de convivencia.'
  },
  {
    id: 'usaquenpet',
    name: 'VetCare Express Usaquén',
    subtitle: 'Atención veterinaria domiciliaria sin estrés',
    category: 'Veterinaria',
    zone: 'Usaquén',
    mode: 'A domicilio',
    service: 'Valoración preventiva a domicilio',
    duration: '50min',
    price: 60000,
    rating: 4.9,
    reviews: 27,
    nextSlot: 'Hoy • 04:00 PM',
    includes: 'Valoración clínica en casa y recomendación nutricional.'
  }
];

export const CALENDAR_DAYS = [
  { label: 'Lu', day: 12, fullDate: 'Lunes 12 de Octubre de 2026' },
  { label: 'Ma', day: 13, fullDate: 'Martes 13 de Octubre de 2026' },
  { label: 'Mi', day: 14, fullDate: 'Miércoles 14 de Octubre de 2026' },
  { label: 'Ju', day: 15, fullDate: 'Jueves 15 de Octubre de 2026' },
  { label: 'Vi', day: 16, fullDate: 'Viernes 16 de Octubre de 2026' },
  { label: 'Sá', day: 17, fullDate: 'Sábado 17 de Octubre de 2026' },
  { label: 'Do', day: 18, fullDate: 'Domingo 18 de Octubre de 2026' }
];

export const INITIAL_SLOTS = [
  { time: '09:00 AM', status: 'free' },
  { time: '10:00 AM', status: 'free' },
  { time: '10:30 AM', status: 'free' },
  { time: '11:30 AM', status: 'busy' },
  { time: '02:00 PM', status: 'free' },
  { time: '04:00 PM', status: 'free' }
];

export const INITIAL_BOOKINGS = [
  {
    id: 'PC-2026-8489',
    providerId: 'julian',
    providerName: 'Julián Estilista Canino',
    day: 15,
    time: '08:30 AM',
    client: 'Camila Torres',
    phone: '3124567890',
    email: 'camila.torres@email.com',
    pet: 'Lucas (Golden Retriever)',
    service: 'Baño completo',
    price: 45000,
    status: 'Completada'
  },
  {
    id: 'PC-2026-8492',
    providerId: 'julian',
    providerName: 'Julián Estilista Canino',
    day: 15,
    time: '10:00 AM',
    client: 'Valentina Gómez',
    phone: '3101234567',
    email: 'valentina.gomez@email.com',
    pet: 'Milo (Poodle)',
    service: 'Baño medicado y corte higiénico',
    price: 40000,
    status: 'Pendiente'
  },
  {
    id: 'PC-2026-8495',
    providerId: 'julian',
    providerName: 'Julián Estilista Canino',
    day: 15,
    time: '11:30 AM',
    client: 'Carlos Méndez',
    phone: '3009876543',
    email: 'carlos.mendez@email.com',
    pet: 'Toby (Beagle)',
    service: 'Corte higiénico',
    price: 35000,
    status: 'Confirmada'
  },
  {
    id: 'PC-2026-8498',
    providerId: 'julian',
    providerName: 'Julián Estilista Canino',
    day: 15,
    time: '02:30 PM',
    client: 'Sofía Rojas',
    phone: '3182221100',
    email: 'sofia.rojas@email.com',
    pet: 'Luna (Schnauzer)',
    service: 'Baño medicado',
    price: 40000,
    status: 'Confirmada'
  }
];

export const INITIAL_PROVIDER_SERVICES = [
  {
    id: 'srv-1',
    name: 'Baño medicado y corte higiénico',
    duration: '90 min',
    price: 40000,
    mode: 'A domicilio'
  },
  {
    id: 'srv-2',
    name: 'Corte completo raza pequeña',
    duration: '60 min',
    price: 35000,
    mode: 'A domicilio'
  },
  {
    id: 'srv-3',
    name: 'Deslanado y cuidado de uñas',
    duration: '45 min',
    price: 30000,
    mode: 'En local'
  }
];

export const USABILITY_METRICS_DATA = [
  {
    task: 'T1: Buscar peluquería en Zona Norte y validar tarifa transparente',
    sprint1: '92% (11/12)',
    sprint2: '100% (12/12)',
    avgTime: '22 seg',
    status: 'Validada'
  },
  {
    task: 'T2: Completar reserva en 1 paso sin crear contraseña (HU-02)',
    sprint1: '75% (9/12)',
    sprint2: '100% (12/12)',
    avgTime: '48 seg',
    status: 'Validada'
  },
  {
    task: 'T3: Identificar y resolver franja ocupada por colisión concurrente (RF-05)',
    sprint1: '83% (10/12)',
    sprint2: '100% (12/12)',
    avgTime: '14 seg',
    status: 'Validada'
  },
  {
    task: 'T4: Confirmar turno en 1 clic desde Mi Agenda (HU-03)',
    sprint1: '83% (10/12)',
    sprint2: '100% (12/12)',
    avgTime: '9 seg',
    status: 'Validada'
  }
];
