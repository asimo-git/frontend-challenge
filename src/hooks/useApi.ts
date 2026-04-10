import { useState, useCallback } from "react";

export interface CatImage {
    id: string;
    url: string;
    width: number;
    height: number;
}

const API_KEY = import.meta.env.API_KEY ?? "";
const API_URL = "https://api.thecatapi.com/v1/images/search";
const PAGE_SIZE = 15;

export function useApi() {
    const [cats, setCats] = useState<CatImage[]>([]);
    const [page, setPage] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [hasMore, setHasMore] = useState(true);

    const loadMore = useCallback(async () => {
        if (loading || !hasMore) return;

        setLoading(true);
        setError(null);

        try {
            const params = new URLSearchParams({
                limit: String(PAGE_SIZE),
                page: String(page),
                order: "RAND",
            });

            const res = await fetch(`${API_URL}?${params}`, {
                headers: API_KEY ? { "x-api-key": API_KEY } : {},
            });

            if (!res.ok) throw new Error(`HTTP ${res.status}`);

            const data = (await res.json()) as CatImage[];

            if (data.length === 0) {
                setHasMore(false);
                return;
            }

            setCats((prev) => {
                const existingIds = new Set(prev.map((c) => c.id));
                const fresh = data.filter((c) => !existingIds.has(c.id));
                return [...prev, ...fresh];
            });

            setPage((p) => p + 1);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Что-то пошло не так",
            );
        } finally {
            setLoading(false);
        }
    }, [loading, hasMore, page]);

    return { cats, loading, error, hasMore, loadMore };
}
