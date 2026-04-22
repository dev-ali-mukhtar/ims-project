import { useEffect, useState } from "react";

export default function usePaginatedTable(fetcher, initialFilters) {
  const [rows, setRows] = useState([]);
  const [meta, setMeta] = useState({
    page: 1,
    page_size: 10,
    total: 0,
    total_pages: 1,
  });
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(initialFilters);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const loadData = async () => {
      setLoading(true);
      try {
        const response = await fetcher({
          page: meta.page,
          page_size: meta.page_size,
          search,
          ...filters,
        });
        if (!cancelled) {
          setRows(response.items);
          setMeta(response.meta);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      cancelled = true;
    };
  }, [fetcher, filters, meta.page, meta.page_size, search]);

  const updateFilter = (key, value) => {
    setMeta((current) => ({ ...current, page: 1 }));
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const updateSearch = (value) => {
    setMeta((current) => ({ ...current, page: 1 }));
    setSearch(value);
  };

  const setPage = (page) => {
    setMeta((current) => ({ ...current, page }));
  };

  const setPageSize = (pageSize) => {
    setMeta((current) => ({ ...current, page: 1, page_size: pageSize }));
  };

  const refresh = async () => {
    setLoading(true);
    try {
      const response = await fetcher({
        page: meta.page,
        page_size: meta.page_size,
        search,
        ...filters,
      });
      setRows(response.items);
      setMeta(response.meta);
    } finally {
      setLoading(false);
    }
  };

  return {
    rows,
    meta,
    search,
    filters,
    loading,
    updateFilter,
    updateSearch,
    setPage,
    setPageSize,
    refresh,
  };
}
