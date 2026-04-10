import { useState, useEffect } from "react";

const STORAGE_KEY = "favorites";

export function useFavorites() {
    const [favorites, setFavorites] = useState<string[]>(() => {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    }, [favorites]);

    const toggleFavorite = (id: string) => {
        setFavorites((prev) =>
            prev.includes(id)
                ? prev.filter((favorite) => favorite !== id)
                : [...prev, id],
        );
    };

    return { favorites, toggleFavorite };
}
