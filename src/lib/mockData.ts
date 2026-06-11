// lib/mockData.ts

export type ReservationStatus = 'Aman' | 'Bentrok';
export type AssetCondition = 'Baik' | 'Rusak' | 'Perlu Perawatan';
export type TicketStatus = 'Terbuka' | 'Diproses' | 'Selesai';
export type TicketPriority = 'Rendah' | 'Sedang' | 'Tinggi';
export type TenantStatus = 'Aktif' | 'Tidak Aktif';

export interface Reservation {
  id: string;
  room: string;
  requester: string;
  schedule: string;
  conflictStatus: ReservationStatus;
  conflictNote?: string;
  purpose?: string;
}

export interface Asset {
  id: string;
  code: string;
  name: string;
  location: string;
  condition: AssetCondition;
  category?: string;
  purchaseDate?: string;
}

export interface Ticket {
  id: string;
  ticketId: string;
  reporter: string;
  department?: string;
  location?: string;
  problem: string;
  description?: string;
  status: TicketStatus;
  technician?: string;
  priority: TicketPriority;
}

export interface RFIDLog {
  id: string;
  name: string;
  action: string;
  location: string;
  time: string;
  type: 'success' | 'denied';
}

export interface ParkingZone {
  id: string;
  name: string;
  percentage: number;
  color: string;
}

export interface Tenant {
  id: string;
  name: string;
  location: string;
  leaseEnd: string;
  cleanScore: number;
  status: TenantStatus;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

export const mockReservations: Reservation[] = [
  {
    id: '1',
    room: 'Auditorium Utama',
    requester: 'BEM Fakultas',
    schedule: '15 Jun 08:00 - 12:00',
    conflictStatus: 'Aman',
  },
  {
    id: '2',
    room: 'Lab Komputer B2',
    requester: 'Dosen TI',
    schedule: '16 Jun 10:00 - 13:00',
    conflictStatus: 'Bentrok',
    conflictNote: 'Bentrok dengan Kelas TI-02',
  },
];

export const mockAssets: Asset[] = [
  {
    id: '1',
    code: 'AST-IT-001',
    name: 'PC Desktop Dell i7',
    location: 'Lab Komputer A1',
    condition: 'Baik',
    category: 'IT',
    purchaseDate: '2022-01-15',
  },
  {
    id: '2',
    code: 'AST-IT-002',
    name: 'Proyektor Epson',
    location: 'Ruang Kuliah 204',
    condition: 'Rusak',
    category: 'IT',
    purchaseDate: '2021-08-20',
  },
  {
    id: '3',
    code: 'AST-FR-015',
    name: 'Kursi Ergonomis',
    location: 'Ruang Dosen Lt.2',
    condition: 'Baik',
    category: 'Furniture',
    purchaseDate: '2023-03-10',
  },
];

export const mockTickets: Ticket[] = [
  {
    id: '1',
    ticketId: '#TK-092',
    reporter: 'Budi (Dosen)',
    department: 'Fakultas Teknik',
    location: 'Lab Komputer A1',
    problem: 'AC Lab Bocor air',
    description: 'AC di Lab Komputer A1 bocor dan mengakibatkan lantai basah.',
    status: 'Terbuka',
    priority: 'Tinggi',
  },
  {
    id: '2',
    ticketId: '#TK-091',
    reporter: 'Ani (Mhs)',
    department: 'Teknik Informatika',
    location: 'Gedung B Lt.2',
    problem: 'Proyektor mati',
    description: 'Proyektor di Gedung B Lt.2 tidak bisa dinyalakan.',
    status: 'Diproses',
    technician: 'Pak Joko',
    priority: 'Sedang',
  },
];

export const mockRFIDLogs: RFIDLog[] = [
  {
    id: '1',
    name: 'Syamsul Rakha',
    action: 'masuk',
    location: 'Lab Hardware',
    time: 'Baru saja',
    type: 'success',
  },
  {
    id: '2',
    name: 'Budi Santoso',
    action: 'keluar',
    location: 'Ruang Server',
    time: '10 menit yang lalu',
    type: 'success',
  },
  {
    id: '3',
    name: 'Dina Marlina',
    action: 'meminjam Kunci',
    location: 'R. Rapat',
    time: '45 menit yang lalu',
    type: 'success',
  },
  {
    id: '4',
    name: 'Kartu Tidak Dikenal',
    action: 'akses ditolak',
    location: 'Server Room',
    time: '1 jam yang lalu',
    type: 'denied',
  },
];

export const mockParkingZones: ParkingZone[] = [
  { id: '1', name: 'Zona A — Mobil Dosen', percentage: 95, color: '#ef4444' },
  { id: '2', name: 'Zona B — Motor Mahasiswa', percentage: 60, color: '#6366f1' },
  { id: '3', name: 'Zona C — Tamu', percentage: 40, color: '#10b981' },
];

export const mockTenants: Tenant[] = [
  {
    id: '1',
    name: 'Warung Bu Sari',
    location: 'Kantin Utama Lt.1',
    leaseEnd: '31 Des 2025',
    cleanScore: 92,
    status: 'Aktif',
  },
  {
    id: '2',
    name: 'Fotokopi Central',
    location: 'Gedung A Lobby',
    leaseEnd: '30 Jun 2025',
    cleanScore: 78,
    status: 'Aktif',
  },
  {
    id: '3',
    name: 'Kafe Corner',
    location: 'Taman Kampus',
    leaseEnd: '15 Sep 2025',
    cleanScore: 85,
    status: 'Aktif',
  },
  {
    id: '4',
    name: 'ATM Center BNI',
    location: 'Gedung Rektorat',
    leaseEnd: '01 Jan 2027',
    cleanScore: 95,
    status: 'Aktif',
  },
];
