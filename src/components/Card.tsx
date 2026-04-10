import { useState } from "react";
import type { CatImage } from "../hooks/useApi";
import loader from "/loader.gif";

interface CardProps {
    cat: CatImage;
    isFavorite: boolean;
    onLike: (id: string) => void;
}

export function Card({ cat, isFavorite, onLike }: CardProps) {
    const [loaded, setLoaded] = useState(false);

    return (
        <div className="imgWrapper">
            {!loaded && <img src={loader} alt="Загружается..." />}
            <img
                src={cat.url}
                alt="Фотография кота"
                loading="lazy"
                onLoad={() => setLoaded(true)}
            />

            {loaded && (
                <button
                    className="heartButton"
                    onClick={() => onLike(cat.id)}
                    aria-label={
                        isFavorite ? "Убрать из любимых" : "Добавить в любимые"
                    }
                >
                    <HeartIcon filled={isFavorite} />
                </button>
            )}
        </div>
    );
}

export function HeartIcon({ filled }: { filled: boolean }) {
    return filled ? (
        <svg
            width={40}
            height={40}
            viewBox="0 0 40 37"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M20 36.7L17.1 34.06C6.8 24.72 0 18.56 0 11C0 4.84 4.84 0 11 0C14.48 0 17.82 1.62 20 4.18C22.18 1.62 25.52 0 29 0C35.16 0 40 4.84 40 11C40 18.56 33.2 24.72 22.9 34.08L20 36.7Z"
                fill="#F24E1E"
            />
        </svg>
    ) : (
        <svg
            width={40}
            height={40}
            viewBox="0 0 48 48"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M33 6C29.52 6 26.18 7.62 24 10.18C21.82 7.62 18.48 6 15 6C8.84 6 4 10.84 4 17C4 24.56 10.8 30.72 21.1 40.08L24 42.7L26.9 40.06C37.2 30.72 44 24.56 44 17C44 10.84 39.16 6 33 6ZM24.2 37.1L24 37.3L23.8 37.1C14.28 28.48 8 22.78 8 17C8 13 11 10 15 10C18.08 10 21.08 11.98 22.14 14.72H25.88C26.92 11.98 29.92 10 33 10C37 10 40 13 40 17C40 22.78 33.72 28.48 24.2 37.1Z"
                fill="#F24E1E"
            />
        </svg>
    );
}
