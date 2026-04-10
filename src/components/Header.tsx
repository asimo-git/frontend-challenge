import type { TabType } from "../App";

interface HeaderProps {
    activeTab: TabType;
    onTabChange: (tab: TabType) => void;
}

export function Header({ activeTab, onTabChange }: HeaderProps) {
    return (
        <header>
            <button
                className={`nav ${activeTab === "all" ? "active" : ""}`}
                onClick={() => onTabChange("all")}
            >
                Все котики
            </button>
            <button
                className={`nav ${activeTab === "favorites" ? "active" : ""}`}
                onClick={() => onTabChange("favorites")}
            >
                Любимые котики
            </button>
        </header>
    );
}
