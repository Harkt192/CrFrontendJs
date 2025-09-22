import { useState } from "react";
import { useNavigate } from "react-router-dom";


function SearchWindow() {
    const [searchQuery, setSearchQuery] = useState("");
    const navigate = useNavigate();

    const handleSearch = () => {
        if (searchQuery.trim()) {
            navigate(`/players/${searchQuery.trim()}`);
        }
    };

    const handleKeyPress = (
        event) => {
        if (event.key === "Enter") {
            handleSearch();
        }
    };

    return <>
        <input
            type="text"
            value={searchQuery}
            onChange={
            (
                event
            )=> setSearchQuery(event.target.value)
        }
            onKeyPress={handleKeyPress}
            placeholder={"Введите тег..."}
            className={"search-input"}
        />
        <button
            onClick={handleSearch}
            disabled={!searchQuery.trim()}
            className={"search-button"}
        >
            Поиск
        </button>
    </>;
}


export default SearchWindow;
