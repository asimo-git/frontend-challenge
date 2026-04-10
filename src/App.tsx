import "./App.css";
import { useEffect, useCallback } from "react";
import { Header } from "./components/Header";
import { useFavorites } from "./hooks/useFavorites";
import { useInfiniteScroll } from "./hooks/useInfiniteScroll";
import { useState } from "react";
import { useApi } from "./hooks/useApi";
import { Card } from "./components/Card";

export type TabType = "all" | "favorites";

export default function App() {
    const [activeTab, setActiveTab] = useState<TabType>("all");
    const { cats, loading, error, hasMore, loadMore } = useApi();
    const { favorites, toggleFavorite } = useFavorites();

    useEffect(() => {
        loadMore();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleLoadMore = useCallback(() => {
        loadMore();
    }, [loadMore]);

    const infiniteEnabled = activeTab === "all" && !loading && hasMore;
    const sentinelRef = useInfiniteScroll(handleLoadMore, infiniteEnabled);

    const displayedCats =
        activeTab === "all"
            ? cats
            : cats.filter((c) => favorites.includes(c.id));

    const isEmpty = displayedCats.length === 0 && !loading;

    return (
        <div>
            <Header activeTab={activeTab} onTabChange={setActiveTab} />

            <main>
                {error && (
                    <div className="textContainer">
                        <span>⚠️</span>
                        <span>Ошибка загрузки: {error}</span>
                        <button onClick={loadMore}>Повторить</button>
                    </div>
                )}
                {isEmpty && !error && (
                    <div className="textContainer">
                        {activeTab === "favorites" ? (
                            <>
                                <p>Ещё нет любимых котиков</p>
                                <p>
                                    Нажми на сердечко на карточке, чтобы
                                    добавить
                                </p>
                            </>
                        ) : (
                            <p>Странно, котики не найдены...</p>
                        )}
                    </div>
                )}

                <div className="cardContainer">
                    {" "}
                    {displayedCats.map((cat) => (
                        <Card
                            key={cat.id}
                            cat={cat}
                            isFavorite={favorites.includes(cat.id)}
                            onLike={toggleFavorite}
                        />
                    ))}
                </div>

                {activeTab === "all" && <div ref={sentinelRef} />}
                {loading && (
                    <p className="textContainer">
                        ... загружаем еще котиков ...
                    </p>
                )}

                {!hasMore && activeTab === "all" && cats.length > 0 && (
                    <p className="textContainer">Вы посмотрели всех котиков!</p>
                )}
            </main>
        </div>
    );
}
