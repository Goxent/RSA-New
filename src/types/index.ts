// Lean domain model for the RSA practice management system.
// Kept from the old system: roles, clients, engagements with a 3-step review chain,
// audit phases, A-E audit folders, timesheets, leave and calendar.

export type Role = 'MASTER_ADMIN' | 'ADMIN' | 'MANAGER' | 'STAFF';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: Role;
  department?: string;
  position?: string;
  phone?: string;
  status: 'Active' | 'Inactive';
  dateOfJoining?: string; // YYYY-MM-DD
}

export type ClientCategory = 'A' | 'B' | 'C';

export interface Client {
  id: string;
  name: string;
  code: string;
  pan?: string;
  industry?: string;
  category: ClientCategory;
  status: 'Active' | 'Inactive';
  contactName?: string;
  contactPhone?: string;
  email?: string;
  address?: string;
  signingPartnerId?: string;
  vatReturn?: boolean;
  itrReturn?: boolean;
  fiscalYearEnd?: string;
  notes?: string;
}

export type EngagementType =
  | 'STATUTORY_AUDIT'
  | 'INTERNAL_AUDIT'
  | 'COMPLIANCE_AUDIT'
  | 'TAX_FILING'
  | 'ADVISORY'
  | 'OTHER';

export type EngagementStatus =
  | 'NOT_STARTED'
  | 'IN_PROGRESS'
  | 'UNDER_REVIEW'
  | 'HALTED'
  | 'COMPLETED';

export type AuditPhase = 'ONBOARDING' | 'PLANNING_AND_EXECUTION' | 'REVIEW_AND_CONCLUSION';

export interface Engagement {
  id: string;
  clientId: string;
  clientName: string;
  title: string;
  type: EngagementType;
  status: EngagementStatus;
  phase: AuditPhase;
  fiscalYear: string; // Nepali fiscal year, e.g. "2082-83"
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  dueDate: string; // YYYY-MM-DD
  assignedTo: string[]; // user uids
  // Review chain: team leader -> engagement reviewer -> signing partner
  teamLeaderId?: string;
  engagementReviewerId?: string;
  signingPartnerId?: string;
  approvals: {
    teamLeaderAt?: string;
    engagementReviewerAt?: string;
    signingPartnerAt?: string;
  };
  archived?: boolean;
  createdAt: string;
  updatedAt?: string;
}

// Stored as a subcollection: engagements/{id}/checklist/{itemId}
export interface ChecklistItem {
  id: string;
  title: string;
  phase: AuditPhase;
  done: boolean;
  assignedTo?: string;
  reference?: string; // NSA / NFRS / law reference
  evidenceRequired?: boolean;
  evidenceNote?: string; // e.g. voucher number
  query?: {
    status: 'OPEN' | 'RESOLVED' | 'CLEARED';
    comment: string; // reviewer note
    reply?: string; // staff response
    raisedBy: string;
    raisedAt: string;
  };
}

// One row per client per day: replaces the old attendance + work log split.
export interface TimeEntry {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  clientId?: string;
  engagementId?: string;
  hours: number;
  description: string;
  billable: boolean;
  location?: 'Office' | 'Client Premises';
}

export interface AttendanceDay {
  id: string; // `${userId}_${date}`
  userId: string;
  userName: string;
  date: string; // YYYY-MM-DD
  clockIn?: string; // ISO timestamp
  clockOut?: string; // ISO timestamp
  status: 'PRESENT' | 'LATE' | 'HALF_DAY' | 'ABSENT' | 'ON_LEAVE';
  note?: string;
}

export interface LeaveRequest {
  id: string;
  userId: string;
  userName: string;
  type: 'Sick' | 'Casual' | 'Annual' | 'Unpaid' | 'Exam' | 'Home' | 'Other';
  startDate: string;
  endDate: string;
  reason: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  rejectionReason?: string;
  createdAt: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time?: string;
  type: 'MEETING' | 'DEADLINE' | 'HOLIDAY' | 'GENERAL';
  visibility: 'PRIVATE' | 'PUBLIC';
  createdBy: string;
  description?: string;
}

// Audit documentation folders (same A-E structure as the Audit Practice Manual).
export type AuditFolderKey = 'A' | 'B' | 'C' | 'D' | 'E';

export const AUDIT_FOLDERS: Record<AuditFolderKey, { label: string; lineItems?: string[] }> = {
  A: { label: 'A. Initial Documents' },
  B: {
    label: 'B. Docs Related to V&V of FS',
    lineItems: [
      'B.1. Opening Checking',
      'B.2. PPE',
      'B.3. Investments',
      'B.4. Trade and Other Receivables',
      'B.5. Advance and Deposits',
      'B.6. Cash & Cash Equivalents',
      'B.7. Inventories',
      'B.8. Share Capital',
      'B.9. Long Term Loan',
      'B.10. Accounts and Other Payables',
      'B.11. Provision for Taxation',
      'B.12. Revenue',
      'B.13. Other Income',
      'B.14. Administrative Expense',
      'B.15. Finance Cost',
    ],
  },
  C: { label: 'C. Compliance Checking' },
  D: { label: 'D. Others' },
  E: { label: 'E. Documents Related with Reporting' },
};
