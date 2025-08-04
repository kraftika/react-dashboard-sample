export type Ticket = {
  id: string;
  subject: string;
  createdAt: string;
  updatedAt: string;
  priority: number;
  isResolved: boolean;
  user: {
    name: string;
    email: string;
    department: string;
    location: {
      city: string;
      timezone: string;
    };
  };
  tags: string[];
  history: Array<{
    action: string;
    performedBy: string;
    timestamp: string;
  }>;
};

export type UseTicketsReturn = {
  tickets: Ticket[];
  loading: boolean;
  error: Error | null;
  refetch: () => void;
};

export type TicketKey = keyof Ticket & "userDepartment";

export type SortableField =
  | "id"
  | "subject"
  | "priority"
  | "createdAt"
  | "isResolved"
  | "userDepartment";
