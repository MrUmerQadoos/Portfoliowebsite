import React, { useState } from 'react';
import { useAdminStore, Project } from '../useAdminStore';

const empty = {
    number: '',
    category: '',
    name: '',
    tech: '',
    col1Image1: '',
    col1Image2: '',
    col2Image: '',
};

const Input: React.FC<{
    label: string;
    value: string;
    onChange: (v: string) => void;
    placeholder?: string;
}> = ({ label, value, onChange, placeholder }) => (
    <div className="flex flex-col gap-1.5">
        <label
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: 'rgba(215,226,234,0.5)' }}
        >
            {label}
        </label>
        <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder || label}
            className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-white/20"
            style={{ color: '#D7E2EA' }}
        />
    </div>
);

const ImagePreview: React.FC<{ url: string; label: string }> = ({ url, label }) => (
    <div className="flex flex-col gap-1.5">
        <span
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: 'rgba(215,226,234,0.5)' }}
        >
            {label} Preview
        </span>
        <div className="w-full h-28 rounded-xl border border-white/10 overflow-hidden bg-white/[0.02]">
            {url ? (
                <img
                    src={url}
                    alt="preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                    }}
                />
            ) : (
                <div
                    className="w-full h-full flex items-center justify-center text-xs"
                    style={{ color: 'rgba(215,226,234,0.2)' }}
                >
                    No image
                </div>
            )}
        </div>
    </div>
);

const ProjectForm: React.FC<{
    initial: Omit<Project, 'id'>;
    onSave: (data: Omit<Project, 'id'>) => void;
    onCancel: () => void;
    isEdit?: boolean;
}> = ({ initial, onSave, onCancel, isEdit }) => {
    const [form, setForm] = useState(initial);
    const set = (key: keyof typeof form) => (v: string) =>
        setForm((f) => ({ ...f, [key]: v }));

    return (
        <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Number" value={form.number} onChange={set('number')} placeholder="01" />
                <Input label="Category" value={form.category} onChange={set('category')} placeholder="AI Automation" />
                <Input label="Project Name" value={form.name} onChange={set('name')} placeholder="WhatsApp AI Bot" />
                <Input label="Tech Stack" value={form.tech} onChange={set('tech')} placeholder="n8n · OpenAI · PostgreSQL" />
            </div>

            <div className="grid grid-cols-1 gap-4">
                <Input
                    label="Image 1 URL (Left top)"
                    value={form.col1Image1}
                    onChange={set('col1Image1')}
                    placeholder="https://cloudinary.com/..."
                />
                <ImagePreview url={form.col1Image1} label="Image 1" />

                <Input
                    label="Image 2 URL (Left bottom)"
                    value={form.col1Image2}
                    onChange={set('col1Image2')}
                    placeholder="https://cloudinary.com/..."
                />
                <ImagePreview url={form.col1Image2} label="Image 2" />

                <Input
                    label="Image 3 URL (Right large)"
                    value={form.col2Image}
                    onChange={set('col2Image')}
                    placeholder="https://cloudinary.com/..."
                />
                <ImagePreview url={form.col2Image} label="Image 3" />
            </div>

            <div className="flex gap-3 pt-2">
                <button
                    onClick={() => onSave(form)}
                    className="flex-1 rounded-full py-3 font-semibold uppercase tracking-widest text-xs transition-all duration-200 hover:opacity-90"
                    style={{
                        background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                        color: '#fff',
                        border: 'none',
                        outline: '2px solid white',
                        outlineOffset: '-3px',
                    }}
                >
                    {isEdit ? 'Save Changes' : 'Add Project'}
                </button>
                <button
                    onClick={onCancel}
                    className="rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-widest border border-white/10 transition-all duration-200 hover:bg-white/5"
                    style={{ color: 'rgba(215,226,234,0.6)' }}
                >
                    Cancel
                </button>
            </div>
        </div>
    );
};

const ProjectManager: React.FC = () => {
    const { projects, addProject, updateProject, deleteProject } = useAdminStore();
    const [showAdd, setShowAdd] = useState(false);
    const [editId, setEditId] = useState<string | null>(null);
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2
                    className="font-black uppercase"
                    style={{ color: '#D7E2EA', fontSize: 'clamp(1.4rem, 3vw, 2rem)', letterSpacing: '0.05em' }}
                >
                    Projects
                </h2>
                {!showAdd && (
                    <button
                        onClick={() => setShowAdd(true)}
                        className="flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-widest transition-all duration-200 hover:bg-white/10 border border-white/10"
                        style={{ color: '#D7E2EA' }}
                    >
                        + Add Project
                    </button>
                )}
            </div>

            {/* Add form */}
            {showAdd && (
                <div
                    className="rounded-[20px] border border-white/10 p-6"
                    style={{ background: 'rgba(255,255,255,0.03)' }}
                >
                    <h3
                        className="font-semibold uppercase mb-5 text-sm tracking-widest"
                        style={{ color: 'rgba(215,226,234,0.6)' }}
                    >
                        New Project
                    </h3>
                    <ProjectForm
                        initial={empty}
                        onSave={(data) => {
                            addProject(data);
                            setShowAdd(false);
                        }}
                        onCancel={() => setShowAdd(false)}
                    />
                </div>
            )}

            {/* Project list */}
            <div className="flex flex-col gap-4">
                {projects.map((project) => (
                    <div
                        key={project.id}
                        className="rounded-[20px] border border-white/10 overflow-hidden"
                        style={{ background: 'rgba(255,255,255,0.02)' }}
                    >
                        {editId === project.id ? (
                            <div className="p-6">
                                <h3
                                    className="font-semibold uppercase mb-5 text-sm tracking-widest"
                                    style={{ color: 'rgba(215,226,234,0.6)' }}
                                >
                                    Editing — {project.name}
                                </h3>
                                <ProjectForm
                                    initial={project}
                                    isEdit
                                    onSave={(data) => {
                                        updateProject(project.id, data);
                                        setEditId(null);
                                    }}
                                    onCancel={() => setEditId(null)}
                                />
                            </div>
                        ) : (
                            <div className="flex items-center gap-4 p-4 sm:p-5">
                                {/* Preview images */}
                                <div className="hidden sm:flex gap-2 flex-shrink-0">
                                    {[project.col1Image1, project.col1Image2, project.col2Image].map((url, i) => (
                                        <div
                                            key={i}
                                            className="w-14 h-14 rounded-xl overflow-hidden border border-white/10 bg-white/[0.02]"
                                        >
                                            {url ? (
                                                <img src={url} alt="" className="w-full h-full object-cover" />
                                            ) : (
                                                <div
                                                    className="w-full h-full flex items-center justify-center text-[10px]"
                                                    style={{ color: 'rgba(215,226,234,0.2)' }}
                                                >
                                                    —
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-3 flex-wrap">
                                        <span
                                            className="font-black"
                                            style={{ color: 'rgba(215,226,234,0.3)', fontSize: '1.4rem' }}
                                        >
                                            {project.number}
                                        </span>
                                        <div>
                                            <p
                                                className="font-semibold uppercase text-sm"
                                                style={{ color: '#D7E2EA', letterSpacing: '0.06em' }}
                                            >
                                                {project.name}
                                            </p>
                                            <p
                                                className="text-xs font-light"
                                                style={{ color: 'rgba(215,226,234,0.4)' }}
                                            >
                                                {project.category} · {project.tech}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-2 flex-shrink-0">
                                    <button
                                        onClick={() => setEditId(project.id)}
                                        className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider border border-white/10 transition-all duration-200 hover:bg-white/10"
                                        style={{ color: 'rgba(215,226,234,0.7)' }}
                                    >
                                        Edit
                                    </button>
                                    {deleteConfirm === project.id ? (
                                        <div className="flex items-center gap-2">
                                            <span
                                                className="text-xs"
                                                style={{ color: 'rgba(215,226,234,0.5)' }}
                                            >
                                                Sure?
                                            </span>
                                            <button
                                                onClick={() => {
                                                    deleteProject(project.id);
                                                    setDeleteConfirm(null);
                                                }}
                                                className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider border border-red-400/30 bg-red-400/10 transition-all duration-200 hover:bg-red-400/20"
                                                style={{ color: '#f87171' }}
                                            >
                                                Delete
                                            </button>
                                            <button
                                                onClick={() => setDeleteConfirm(null)}
                                                className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider border border-white/10 transition-all duration-200 hover:bg-white/5"
                                                style={{ color: 'rgba(215,226,234,0.5)' }}
                                            >
                                                No
                                            </button>
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => setDeleteConfirm(project.id)}
                                            className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider border border-red-400/20 transition-all duration-200 hover:bg-red-400/10"
                                            style={{ color: '#f87171' }}
                                        >
                                            Delete
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                ))}

                {projects.length === 0 && (
                    <div
                        className="rounded-[20px] border border-white/10 py-16 text-center"
                        style={{ color: 'rgba(215,226,234,0.3)', fontSize: '0.9rem' }}
                    >
                        No projects yet. Add your first one above.
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProjectManager;