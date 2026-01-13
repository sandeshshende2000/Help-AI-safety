
export enum PlanType {
  FREE_TRIAL = 'FREE_TRIAL',
  MONTHLY = 'MONTHLY',
  YEARLY = 'YEARLY',
  NONE = 'NONE'
}

export enum ContactRole {
  PRIMARY = 'PRIMARY',
  SECONDARY = 'SECONDARY',
  OTHER = 'OTHER',
  POLICE = 'POLICE',
  AMBULANCE = 'AMBULANCE'
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  role: ContactRole;
}

export interface User {
  email: string;
  isAuthenticated: boolean;
  permissionsGranted: {
    microphone: boolean;
    location: boolean;
  };
  trialStartedAt?: string;
  planActive: PlanType;
  planExpiresAt?: string;
  selectedLanguage: string;
  homeAddress?: string;
  homeCoordinates?: {
    lat: number;
    lng: number;
  };
}

export interface EmergencyLog {
  id: string;
  timestamp: string;
  type: 'VOICE' | 'BUTTON';
  coordinates: {
    lat: number;
    lng: number;
  };
  address?: string;
  status: 'COMPLETED' | 'CANCELLED';
}
