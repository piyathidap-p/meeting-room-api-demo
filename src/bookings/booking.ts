export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";

export interface Booking {
  id: string;
  organizationId: string;
  roomId: string;
  userId: string;
  title: string;
  start: Date;
  end: Date;
  attendees: number;
  status: BookingStatus;
  /** @deprecated use `status` */
  isCancelled: boolean;
}
