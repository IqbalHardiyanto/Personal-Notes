import { FaTrash } from 'react-icons/fa';
import { useLanguage } from '../contexts/LanguageContext';

function DeleteButton({ id, onDelete }) {
    const { t } = useLanguage();

    function handleClick() {
        // Hanya satu konfirmasi di sini
        if (window.confirm(t.deleteConfirmation)) {
            onDelete(id);
        }
    }

    return (
        <button
            className="btn btn-danger btn-icon"
            onClick={handleClick}
            title={t.delete}
        >
            <FaTrash />
        </button>
    );
}

export default DeleteButton;