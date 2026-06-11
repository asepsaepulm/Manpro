'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Send } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Ticket, TicketPriority } from '@/lib/mockData';
import DropZone from '@/components/ui/DropZone';

const LOCATIONS = [
  'Lab Komputer A1',
  'Lab Komputer B2',
  'Ruang Kuliah 201',
  'Ruang Kuliah 202',
  'Ruang Kuliah 204',
  'Gedung A Lobby',
  'Gedung B Lt.2',
  'Ruang Server',
  'Kantin Utama Lt.1',
  'Parkir Utama',
  'Taman Kampus',
];

const PRIORITIES: { value: TicketPriority; color: string }[] = [
  { value: 'Rendah', color: '#10b981' },
  { value: 'Sedang', color: '#f59e0b' },
  { value: 'Tinggi', color: '#ef4444' },
];

export default function BuatTiketPage() {
  const { state, dispatch } = useAppContext();
  const router = useRouter();

  const [form, setForm] = useState({
    reporter: 'Admin',
    department: 'Fakultas Teknik',
    location: '',
    problemTitle: '',
    problemDesc: '',
    priority: 'Sedang' as TicketPriority,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const update = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.reporter.trim()) e.reporter = 'Nama pelapor wajib diisi.';
    if (!form.location) e.location = 'Lokasi wajib dipilih.';
    if (!form.problemTitle.trim()) e.problemTitle = 'Judul masalah wajib diisi.';
    if (!form.problemDesc.trim()) e.problemDesc = 'Deskripsi masalah wajib diisi.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const nextId = state.tickets.length + 93;
    const newTicket: Ticket = {
      id: Date.now().toString(),
      ticketId: `#TK-${nextId}`,
      reporter: `${form.reporter} (${form.department})`,
      department: form.department,
      location: form.location,
      problem: form.problemTitle,
      description: form.problemDesc,
      status: 'Terbuka',
      priority: form.priority,
    };

    dispatch({ type: 'ADD_TICKET', payload: newTicket });
    router.push('/helpdesk');
  };

  const inputStyle = (field: string) => ({
    width: '100%',
    padding: '10px 14px',
    borderRadius: 10,
    border: `1.5px solid ${errors[field] ? '#fca5a5' : '#e2e8f0'}`,
    fontSize: 13.5,
    color: '#1a1d2e',
    outline: 'none',
    background: errors[field] ? '#fff5f5' : '#fff',
  });

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <div>
        <Link
          href="/helpdesk"
          className="flex items-center gap-1.5 text-sm font-medium mb-3"
          style={{ color: '#64748b', textDecoration: 'none' }}
        >
          <ArrowLeft size={15} /> Kembali ke Tiket
        </Link>
        <h1 className="font-bold" style={{ fontSize: 24, color: '#1a1d2e' }}>
          Buat Tiket Baru
        </h1>
        <p style={{ fontSize: 13.5, color: '#94a3b8', marginTop: 2 }}>
          Kirim permintaan pemeliharaan atau dukungan teknis.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-0 rounded-2xl overflow-hidden"
        style={{ background: '#fff', border: '1px solid #e8ecf4', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
      >
        {/* Reporter Details Section */}
        <div className="px-7 py-6" style={{ borderBottom: '1px solid #f1f5f9' }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, color: '#1a1d2e', marginBottom: 16 }}>
            Detail Pelapor
          </h2>
          <div className="flex gap-4">
            <div className="flex flex-col gap-1.5 flex-1">
              <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>
                Nama Pelapor <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input
                type="text"
                value={form.reporter}
                onChange={(e) => update('reporter', e.target.value)}
                style={inputStyle('reporter')}
              />
              <p style={{ fontSize: 11.5, color: '#94a3b8' }}>Terisi otomatis berdasarkan akun Anda.</p>
              {errors.reporter && <p style={{ fontSize: 12, color: '#ef4444' }}>{errors.reporter}</p>}
            </div>
            <div className="flex flex-col gap-1.5 flex-1">
              <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>Departemen/Unit</label>
              <input
                type="text"
                value={form.department}
                onChange={(e) => update('department', e.target.value)}
                style={inputStyle('department')}
              />
            </div>
          </div>
        </div>

        {/* Issue Details Section */}
        <div className="px-7 py-6 flex flex-col gap-5">
          <h2 style={{ fontSize: 15, fontWeight: 700, color: '#1a1d2e' }}>Detail Kendala</h2>

          {/* Location */}
          <div className="flex flex-col gap-1.5">
            <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>
              Lokasi <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <select
              value={form.location}
              onChange={(e) => update('location', e.target.value)}
              style={{ ...inputStyle('location'), appearance: 'none' }}
            >
              <option value="">Pilih lokasi spesifik</option>
              {LOCATIONS.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
            {errors.location && <p style={{ fontSize: 12, color: '#ef4444' }}>{errors.location}</p>}
          </div>

          {/* Problem Title */}
          <div className="flex flex-col gap-1.5">
            <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>
              Judul Masalah <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              type="text"
              placeholder="Ringkasan singkat masalah"
              value={form.problemTitle}
              onChange={(e) => update('problemTitle', e.target.value)}
              style={inputStyle('problemTitle')}
            />
            {errors.problemTitle && <p style={{ fontSize: 12, color: '#ef4444' }}>{errors.problemTitle}</p>}
          </div>

          {/* Problem Description */}
          <div className="flex flex-col gap-1.5">
            <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>
              Deskripsi Masalah <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <textarea
              placeholder="Berikan informasi detail mengenai masalah ini..."
              value={form.problemDesc}
              onChange={(e) => update('problemDesc', e.target.value)}
              rows={4}
              style={{ ...inputStyle('problemDesc'), resize: 'vertical' }}
            />
            {errors.problemDesc && <p style={{ fontSize: 12, color: '#ef4444' }}>{errors.problemDesc}</p>}
          </div>

          {/* Priority Level */}
          <div className="flex flex-col gap-2">
            <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>
              Tingkat Prioritas <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <div className="flex gap-3">
              {PRIORITIES.map(({ value, color }) => (
                <label
                  key={value}
                  className="flex items-center gap-2 cursor-pointer flex-1 rounded-xl px-4 py-3"
                  style={{
                    border: `1.5px solid ${form.priority === value ? '#6366f1' : '#e2e8f0'}`,
                    background: form.priority === value ? '#eef2ff' : '#fff',
                  }}
                >
                  <input
                    type="radio"
                    name="priority"
                    value={value}
                    checked={form.priority === value}
                    onChange={() => setForm((prev) => ({ ...prev, priority: value }))}
                    style={{ accentColor: '#6366f1' }}
                  />
                  <span
                    className="font-semibold rounded-full"
                    style={{
                      width: 8,
                      height: 8,
                      background: color,
                      display: 'inline-block',
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: 13.5, fontWeight: 500, color: '#374151' }}>{value}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Attachments */}
          <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: 20 }}>
            <DropZone label="Lampiran (Opsional)" />
          </div>
        </div>

        {/* Form Actions */}
        <div
          className="flex items-center justify-end gap-3 px-7 py-4"
          style={{ borderTop: '1px solid #f1f5f9', background: '#fafbfc' }}
        >
          <Link
            href="/helpdesk"
            className="rounded-xl px-6 py-2.5 font-semibold"
            style={{ border: '1.5px solid #e2e8f0', color: '#64748b', textDecoration: 'none', fontSize: 13.5 }}
          >
            Batal
          </Link>
          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl px-6 py-2.5 font-semibold text-white"
            style={{
              background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
              fontSize: 13.5,
              boxShadow: '0 2px 8px rgba(79,70,229,0.3)',
            }}
          >
            <Send size={14} />
            Kirim Tiket
          </button>
        </div>
      </form>
    </div>
  );
}
