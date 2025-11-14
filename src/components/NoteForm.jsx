import React from 'react';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function NoteForm({ onSubmit, initialData = {} }) {
    const [title, setTitle] = useState(initialData.title || '');
    const bodyRef = useRef(null);
    const navigate = useNavigate();

    useEffect(function () {
        if (initialData.body && bodyRef.current) {
            bodyRef.current.innerHTML = initialData.body.replace(/\n/g, '<br/>');
        }
    }, [initialData.body]);

    function handleSubmit(e) {
        e.preventDefault();

        const body = bodyRef.current?.innerText || '';

        onSubmit({
            title: title.trim(),
            body: body.trim(),
        });
    }

    function handleBold() {
        document.execCommand('bold', false, null);
        bodyRef.current?.focus();
    }

    function handleItalic() {
        document.execCommand('italic', false, null);
        bodyRef.current?.focus();
    }

    function handleNewLine() {
        document.execCommand('insertHTML', false, '<br><br>');
        bodyRef.current?.focus();
    }

    function handleCancel() {
        navigate('/');
    }

    return (
        <form onSubmit={handleSubmit} className="note-form">
            <div className="form-group">
                <input
                    type="text"
                    placeholder="Judul catatan..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="form-input title-input"
                    required
                />
            </div>

            <div className="form-group">
                <div className="rich-text-toolbar">
                    <button type="button" onClick={handleBold} className="toolbar-btn">
                        <strong>B</strong>
                    </button>
                    <button type="button" onClick={handleItalic} className="toolbar-btn">
                        <em>I</em>
                    </button>
                    <button type="button" onClick={handleNewLine} className="toolbar-btn">
                        ↵
                    </button>
                </div>
                <div
                    ref={bodyRef}
                    contentEditable
                    className="content-editable"
                    placeholder="Tulis isi catatan di sini..."
                    style={{
                        minHeight: '200px',
                        border: '1px solid #ddd',
                        padding: '12px',
                        borderRadius: '4px',
                        outline: 'none'
                    }}
                />
            </div>

            <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                    Simpan
                </button>
                <button
                    type="button"
                    onClick={handleCancel}
                    className="btn btn-secondary"
                >
                    Batal
                </button>
            </div>
        </form>
    );
}

export default NoteForm;