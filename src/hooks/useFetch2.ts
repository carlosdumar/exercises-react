import { useState, useEffect, useCallback } from "react";

interface UseFetchProps {
  url: string;
}
const useFetch2 = <T = unknown>({ url }: UseFetchProps) => {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
    setIsLoading(true)
    
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const dataResponse = await response.json();

      setData(dataResponse);
    } catch (error) {
        setError(error instanceof Error ? error.message : 'An unknown error occured')
    }
    finally {
        setIsLoading(false)
    }
  }, [url]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const refetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return {
    refetch,
    data,
    error,
    isLoading
  };
};

export default useFetch2