import React from "react";
import type { SortableField, TicketKey } from "../types";

const useSort = (
  field: SortableField,
  initialDirection: "asc" | "desc" = "asc"
) => {
  const [sortField, setSortField] = React.useState<SortableField>(field);
  const [sortDirection, setSortDirection] = React.useState<"asc" | "desc">(
    initialDirection
  );

  const toggleSort = (newField: TicketKey) => {
    if (sortField === newField) {
      setSortDirection((prevDirection) =>
        prevDirection === "asc" ? "desc" : "asc"
      );
    } else {
      setSortField(newField);
      setSortDirection("asc");
    }
  };

  return {
    sortField,
    sortDirection,
    toggleSort,
  };
};

export default useSort;
