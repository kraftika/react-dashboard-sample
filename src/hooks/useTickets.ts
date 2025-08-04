import React, { useCallback, useEffect, useRef } from "react";
import type { Ticket } from "../types";

function useTickets(url: string) {
  const [tickets, setTickets] = React.useState<Ticket[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const controller = useRef<AbortController | null>(null);

  const fetchTickets = useCallback(() => {
    setLoading(true);
    setError(null);

    if (controller.current) {
      controller.current.abort();
    }
    controller.current = new AbortController();
    const signal = controller.current.signal;

    fetch(url, { signal })
      .then((response) => response.json())
      .then((data) => {
        setTickets(data);
      })
      .catch((error) => {
        console.log("Fetch error:", error);

        if (error.name === "AbortError") {
          console.log("Fetch aborted");
          return;
        }
        setError(error);
        console.error("Error fetching tickets:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [url]);

  useEffect(() => {
    fetchTickets();

    return () => {
      controller.current?.abort();
    };
  }, [fetchTickets]);

  return {
    tickets,
    loading,
    error,
    refetch: () => fetchTickets(),
  };
}

export default useTickets;
