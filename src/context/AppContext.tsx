'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import {
  Reservation,
  Asset,
  Ticket,
  mockReservations,
  mockAssets,
  mockTickets,
} from '@/lib/mockData';

// ─── State Shape ──────────────────────────────────────────────────────────────

interface AppState {
  reservations: Reservation[];
  assets: Asset[];
  tickets: Ticket[];
}

const initialState: AppState = {
  reservations: mockReservations,
  assets: mockAssets,
  tickets: mockTickets,
};

// ─── Actions ──────────────────────────────────────────────────────────────────

type Action =
  | { type: 'ADD_RESERVATION'; payload: Reservation }
  | { type: 'APPROVE_RESERVATION'; payload: string }
  | { type: 'REJECT_RESERVATION'; payload: string }
  | { type: 'ADD_ASSET'; payload: Asset }
  | { type: 'UPDATE_ASSET'; payload: Asset }
  | { type: 'ADD_TICKET'; payload: Ticket }
  | { type: 'ASSIGN_TICKET'; payload: { id: string; technician: string } }
  | { type: 'RESOLVE_TICKET'; payload: string };

// ─── Reducer ──────────────────────────────────────────────────────────────────

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'ADD_RESERVATION':
      return { ...state, reservations: [action.payload, ...state.reservations] };
    case 'APPROVE_RESERVATION':
      return {
        ...state,
        reservations: state.reservations.map((r) =>
          r.id === action.payload ? { ...r, conflictStatus: 'Aman' as const, conflictNote: undefined } : r
        ),
      };
    case 'REJECT_RESERVATION':
      return {
        ...state,
        reservations: state.reservations.filter((r) => r.id !== action.payload),
      };
    case 'ADD_ASSET':
      return { ...state, assets: [action.payload, ...state.assets] };
    case 'UPDATE_ASSET':
      return {
        ...state,
        assets: state.assets.map((a) =>
          a.id === action.payload.id ? action.payload : a
        ),
      };
    case 'ADD_TICKET':
      return { ...state, tickets: [action.payload, ...state.tickets] };
    case 'ASSIGN_TICKET':
      return {
        ...state,
        tickets: state.tickets.map((t) =>
          t.id === action.payload.id ? { ...t, status: 'Diproses' as const, technician: action.payload.technician } : t
        ),
      };
    case 'RESOLVE_TICKET':
      return {
        ...state,
        tickets: state.tickets.map((t) =>
          t.id === action.payload ? { ...t, status: 'Selesai' as const } : t
        ),
      };
    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<Action>;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
