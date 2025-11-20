import { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { FaBold, FaItalic, FaParagraph, FaSave, FaTimes } from 'react-icons/fa';

function NoteForm({ onSubmit, loading, initialData = {} }) {
    const bodyRef = useRef(null);
    const navigate = useNavigate();
    const { t } = useLanguage();

    useEffect(() => {
        if (initialData.body && bodyRef.current) {
            bodyRef.current.innerHTML = initialData.body.replace(/\n/g, '<br/>');
        }
    }, [initialData.body]);

    function handleSubmit(e) {
        e.preventDefault();

        const title = e.target.title.value;
        const body = bodyRef.current?.innerText || '';

        if (!title.trim() || !body.trim()) {
            alert('Title and body cannot be empty');
            return;
        }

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
        navigate(-1); // Kembali ke halaman sebelumnya
    }

    return (
        <form onSubmit={handleSubmit} className="note-form">
            <div className="form-group">
                <input
                    type="text"
                    name="title"
                    placeholder={t.titlePlaceholder}
                    defaultValue={initialData.title || ''}
                    className="form-input title-input"
                    required
                    disabled={loading}
                />
            </div>

            <div className="form-group">
                <div className="rich-text-toolbar">
                    <button
                        type="button"
                        onClick={handleBold}
                        className="toolbar-btn"
                        title="Bold"
                        disabled={loading}
                    >
                        <FaBold />
                    </button>
                    <button
                        type="button"
                        onClick={handleItalic}
                        className="toolbar-btn"
                        title="Italic"
                        disabled={loading}
                    >
                        <FaItalic />
                    </button>
                    <button
                        type="button"
                        onClick={handleNewLine}
                        className="toolbar-btn"
                        title="New Line"
                        disabled={loading}
                    >
                        <FaParagraph />
                    </button>
                </div>
                <div
                    ref={bodyRef}
                    contentEditable={!loading}
                    className="content-editable"
                    placeholder={t.bodyPlaceholder}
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
                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                >
                    <FaSave className="btn-icon" />
                    {loading ? t.loading : t.save}
                </button>
                <button
                    type="button"
                    onClick={handleCancel}
                    className="btn btn-secondary"
                    disabled={loading}
                >
                    <FaTimes className="btn-icon" />
                    {t.cancel}
                </button>
            </div>
        </form>
    );
}

export default NoteForm;