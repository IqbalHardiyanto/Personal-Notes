import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';
import { useLanguage } from '../contexts/LanguageContext';

function SearchBar() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [keyword, setKeyword] = useState(searchParams.get('search') || '');
    const { t } = useLanguage();

    function onKeywordChange(event) {
        const newKeyword = event.target.value;
        setKeyword(newKeyword);

        if (newKeyword) {
            searchParams.set('search', newKeyword);
        } else {
            searchParams.delete('search');
        }
        setSearchParams(searchParams);
    }

    return (
        <div className="search-bar">
            <FaSearch className="search-bar__icon" />
            <input
                type="text"
                placeholder={t.searchPlaceholder}
                value={keyword}
                onChange={onKeywordChange}
                className="search-bar__input"
            />
        </div>
    );
}

export default SearchBar;