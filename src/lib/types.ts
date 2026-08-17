export type Role = "tutor" | "parent" | "student";

export type BookingStatus =
  | "confirmed"
  | "payment_scheduled"
  | "awaiting_payment"
  | "completed"
  | "cancelled";

export interface Booking {
  id: string;
  date: string; // ISO date
  time: string; // "13:00"
  studentName: string;
  studentInitials: string;
  subject: string;
  level: string;
  type: "Weekly lesson" | "One-off lesson";
  status: BookingStatus;
  ratePerHour: number;
  color: string; // tailwind-safe hex for avatar chip
}

export interface MessageThread {
  id: string;
  contactName: string;
  relation: string; // "Parent of Etta" | "Student"
  initials: string;
  color: string;
  preview: string;
  timestamp: string;
  unread: number;
}

export interface MatchRequest {
  id: string;
  parentName: string;
  studentName: string;
  subject: string;
  level: string;
  preferredTimes: string[];
  note?: string;
}

export interface Recording {
  id: string;
  bookingId: string;
  studentName: string;
  subject: string;
  level: string;
  date: string;
  durationMin: number;
  watched: boolean;
}

export interface Resource {
  id: string;
  title: string;
  subject: string;
  type: "Worksheet" | "Mark scheme" | "Slide deck" | "Question bank";
  updatedAt: string;
}

export interface TutorProfile {
  name: string;
  tutorId: string;
  available: boolean;
  responseRate: number;
  subjects: string[];
  hourlyRate: number;
  totalStudents: number;
  hoursTaughtThisMonth: number;
  incomeThisMonth: number;
  rating: number;
  reviewCount: number;
}
