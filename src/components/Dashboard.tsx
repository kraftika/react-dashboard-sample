import React from "react";
import useSort from "../hooks/useSort";
import useTickets from "../hooks/useTickets";
import type { SortableField, Ticket, TicketKey } from "../types";

const tableHeader: Record<SortableField, string> = {
  id: "ID",
  subject: "Subject",
  priority: "Priority",
  createdAt: "Created At",
  isResolved: "Resolved",
  userDepartment: "User department",
};

const getValue = (ticket: Ticket, field: SortableField) => {
  if (field === "userDepartment") return ticket.user.department;
  return ticket[field as keyof Ticket];
};

const Dashboard = () => {
  const { tickets, loading, error } = useTickets("tickets.json");
  const { sortField, sortDirection, toggleSort } = useSort("id");

  const sortedTickets = React.useMemo(() => {
    const sorted = [...tickets].sort((a, b) => {
      const aValue = getValue(a, sortField);
      const bValue = getValue(b, sortField);

      if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
      if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

    return sorted;
  }, [tickets, sortDirection, sortField]);

  return (
    <div>
      <h1>Dashboard</h1>
      <table>
        <thead>
          <tr>
            {Object.entries(tableHeader).map(([key, value]) => (
              <th
                key={key}
                onClick={() => {
                  toggleSort(key as TicketKey);
                }}
              >
                {value}
                {sortField === key && (sortDirection === "asc" ? " 🔼" : " 🔽")}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading && (
            <tr>
              <td colSpan={6}>Loading...</td>
            </tr>
          )}
          {error && (
            <tr>
              <td colSpan={6}>Error: {error}</td>
            </tr>
          )}
          {!loading &&
            !error &&
            sortedTickets.map((ticket) => (
              <tr key={ticket.id}>
                <td>{ticket.id}</td>
                <td>{ticket.subject}</td>
                <td>{ticket.priority}</td>
                <td>{ticket.createdAt}</td>
                <td>{ticket.isResolved ? "Yes" : "No"}</td>
                <td>{ticket.user.department}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;
