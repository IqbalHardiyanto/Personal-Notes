import React from 'react';
import { FaArchive, FaBoxOpen } from 'react-icons/fa';

function ArchiveButton({ id, onArchive, onUnarchive, isArchived }) {
    function handleClick() {
        if (isArchived) {
            onUnarchive(id);
        } else {
            onArchive(id);
        }
    }

    return (
        <button
            className={`btn ${isArchived ? 'btn-warning' : 'btn-secondary'} btn-icon`}
            onClick={handleClick}
            title={isArchived ? 'Batalkan arsip' : 'Arsipkan'}
        >
            {isArchived ? <FaBoxOpen /> : <FaArchive />}
        </button>
    );
}

export default ArchiveButton;