import React from 'react';
import { FaTrash } from 'react-icons/fa';

function DeleteButton({ id, onDelete }) {
    function handleClick() {
        if (window.confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
            onDelete(id);
        }
    }

    return (
        <button
            className="btn btn-danger btn-icon"
            onClick={handleClick}
            title="Hapus catatan"
        >
            <FaTrash />
        </button>
    );
}

export default DeleteButton;