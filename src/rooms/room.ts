export interface Room {
  id: string;
  organizationId: string;
  name: string;
  floor: number;
  capacity: number;
  hourlyRate: number;
  equipment: string[];
  active: boolean;
}
