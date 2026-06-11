'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Reservation } from '@/lib/mockData';

const ROOMS = [
  'Auditorium Utama',
  'Lab Komputer A1',
  'Lab Komputer B2',
  'Ruang Kuliah 201',
  'Ruang Kuliah 202',
  'Ruang Kuliah 204',
  'Ruang Rapat Dekanat',
  'Ruang Dosen Lt.2',
];

export default function TambahReservasiPage() {
  const { state, dispatch } = useAppContext();
  const router = useRouter();

  const [form, setForm] = useState({
    requester: '',
    room: '',
    date: '',
    startTime: '',
    endTime: '',
    purpose: '',
  });

  const [conflictResult, setConflictResult] = useState<{ ok: boolean; msg: string } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const update = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
    setConflictResult(null);
  };

  const handleCheckConflict = () => {
    if (!form.room || !form.date) {
      setConflictResult({ ok: false, msg: 'Pilih ruangan dan tanggal terlebih dahulu.' });
      return;
    }
    const hasConflict = state.reservations.some(
      (r) => r.room === form.room && r.conflictStatus === 'Bentrok'
    );
    if (hasConflict) {
      setConflictResult({ ok: false, msg: `Terdapat konflik jadwal di ${form.room} pada tanggal ini.` });
    } else {
      setConflictResult({ ok: true, msg: `Tidak ada konflik. ${form.room} tersedia.` });
    }
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.requester.trim()) e.requester = 'Nama pemohon wajib diisi.';
    if (!form.room) e.room = 'Pilih ruangan.';
    if (!form.date) e.date = 'Tanggal wajib diisi.';
    if (!form.startTime) e.startTime = 'Waktu mulai wajib diisi.';
    if (!form.endTime) e.endTime = 'Waktu selesai wajib diisi.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newRes: Reservation = {
      id: Date.now().toString(),
      room: form.room,
      requester: form.requester,
      schedule: `${form.date} ${form.startTime} - ${form.endTime}`,
      conflictStatus: conflictResult?.ok === false ? 'Bentrok' : 'Aman',
      conflictNote: conflictResult?.ok === false ? 'Perlu dicek ulang' : undefined,
      purpose: form.purpose,
    };

    dispatch({ type: 'ADD_RESERVATION', payload: newRes });
    router.push('/reservasi');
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
      {/* Back */}
      <div>
        <Link
          href="/reservasi"
          className="flex items-center gap-1.5 text-sm font-medium mb-3"
          style={{ color: '#64748b', textDecoration: 'none' }}
        >
          <ArrowLeft size={15} /> Kembali ke Reservasi
        </Link>
        <h1 className="font-bold" style={{ fontSize: 24, color: '#1a1d2e' }}>
          Buat Pengajuan Reservasi Baru
        </h1>
        <p style={{ fontSize: 13.5, color: '#94a3b8', marginTop: 2 }}>
          Isi formulir berikut untuk mengajukan reservasi ruang.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 rounded-2xl p-7"
        style={{ background: '#fff', border: '1px solid #e8ecf4', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
      >
        {/* Requester Name */}
        <div className="flex flex-col gap-1.5">
          <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>
            Nama Pemohon <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <input
            type="text"
            placeholder="Nama pemohon"
            value={form.requester}
            onChange={(e) => update('requester', e.target.value)}
            style={inputStyle('requester')}
          />
          {errors.requester && <p style={{ fontSize: 12, color: '#ef4444' }}>{errors.requester}</p>}
        </div>

        {/* Room Selection */}
        <div className="flex flex-col gap-1.5">
          <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>
            Pilihan Ruangan <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <select
            value={form.room}
            onChange={(e) => update('room', e.target.value)}
            style={{ ...inputStyle('room'), appearance: 'none' }}
          >
            <option value="">Pilih ruangan</option>
            {ROOMS.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
          {errors.room && <p style={{ fontSize: 12, color: '#ef4444' }}>{errors.room}</p>}
        </div>

        {/* Date */}
        <div className="flex flex-col gap-1.5">
          <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>
            Tanggal <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => update('date', e.target.value)}
            style={inputStyle('date')}
          />
          {errors.date && <p style={{ fontSize: 12, color: '#ef4444' }}>{errors.date}</p>}
        </div>

        {/* Time Range */}
        <div className="flex gap-4">
          <div className="flex flex-col gap-1.5 flex-1">
            <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>
              Waktu Mulai <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              type="time"
              value={form.startTime}
              onChange={(e) => update('startTime', e.target.value)}
              style={inputStyle('startTime')}
            />
            {errors.startTime && <p style={{ fontSize: 12, color: '#ef4444' }}>{errors.startTime}</p>}
          </div>
          <div className="flex flex-col gap-1.5 flex-1">
            <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>
              Waktu Selesai <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              type="time"
              value={form.endTime}
              onChange={(e) => update('endTime', e.target.value)}
              style={inputStyle('endTime')}
            />
            {errors.endTime && <p style={{ fontSize: 12, color: '#ef4444' }}>{errors.endTime}</p>}
          </div>
        </div>

        {/* Check Conflict Button */}
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={handleCheckConflict}
            className="w-full rounded-xl py-2.5 font-semibold"
            style={{ border: '1.5px solid #6366f1', color: '#6366f1', background: '#f5f3ff', fontSize: 13.5 }}
          >
            Cek Konflik Jadwal
          </button>
          {conflictResult && (
            <div
              className="flex items-center gap-2 rounded-lg px-3 py-2"
              style={{
                background: conflictResult.ok ? '#dcfce7' : '#fee2e2',
                color: conflictResult.ok ? '#16a34a' : '#dc2626',
                fontSize: 13,
              }}
            >
              {conflictResult.ok ? <CheckCircle2 size={15} /> : <AlertCircle size={15} />}
              {conflictResult.msg}
            </div>
          )}
        </div>

        {/* Purpose & Notes */}
        <div className="flex flex-col gap-1.5">
          <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>Tujuan &amp; Catatan</label>
          <textarea
            placeholder="Tujuan penggunaan ruang..."
            value={form.purpose}
            onChange={(e) => update('purpose', e.target.value)}
            rows={3}
            style={{ ...inputStyle('purpose'), resize: 'vertical' }}
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-2">
          <Link
            href="/reservasi"
            className="flex-1 text-center rounded-xl py-2.5 font-semibold"
            style={{ border: '1.5px solid #e2e8f0', color: '#64748b', textDecoration: 'none', fontSize: 13.5 }}
          >
            Batal
          </Link>
          <button
            type="submit"
            className="flex-1 rounded-xl py-2.5 font-semibold text-white"
            style={{
              background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
              fontSize: 13.5,
              boxShadow: '0 2px 8px rgba(79,70,229,0.3)',
            }}
          >
            Kirim Pengajuan
          </button>
        </div>
      </form>
    </div>
  );
}
