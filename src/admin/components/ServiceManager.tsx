import React, { useState } from 'react';
import { useAdminStore, Service } from '../useAdminStore';

const emptyService = { number: '', name: '', description: '' };

const ServiceManager: React.FC = () => {
    const { services, addService, updateService, deleteService } = useAdminStore();
    const [showAdd, setShowAdd] = useState(false);
    const [editId, setEditId] = useState<string | null>(null);
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
    const [form, setForm] = useState(emptyService);
    const [editForm, setEditForm] = useState<Partial<Service>>({});

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <h2
                    className="font-black uppercase"
                    style={{ color: '#D7E2EA', fontSize: 'clamp(1.4rem, 3vw, 2rem)', letterSpacing: '0.05em' }}
                >
                    Services
                </h2>
                {!showAdd && (
                    <button
                        onClick={() => setShowAdd(true)}
                        className="flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-widest transition-all duration-200 hover:bg-white/10 border border-white/10"
                        style={{ color: '#D7E2EA' }}
                    >
                        + Add Service
                    </button>
                )}
            </div>

            {/* Add form */}
            {showAdd && (
                <div
                    className="rounded-[20px] border border-white/10 p-6 flex flex-col gap-4"
                    style={{ background: 'rgba(255,255,255,0.03)' }}
                >
                    <h3
                        className="font-semibold uppercase text-sm tracking-widest"
                        style={{ color: 'rgba(215,226,234,0.6)' }}
                    >
                        New Service
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(215,226,234,0.5)' }}>Number</label>
                            <input
                                type="text"
                                value={form.number}
                                onChange={(e) => setForm((f) => ({ ...f, number: e.target.value }))}
                                placeholder="06"
                                className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none focus:border-white/20"
                                style={{ color: '#D7E2EA' }}
                            />
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(215,226,234,0.5)' }}>Name</label>
                            <input
                                type="text"
                                value={form.name}
                                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                                placeholder="Service name"
                                className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none focus:border-white/20"
                                style={{ color: '#D7E2EA' }}
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(215,226,234,0.5)' }}>Description</label>
                        <textarea
                            value={form.description}
                            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                            placeholder="Short description of this service..."
                            rows={3}
                            className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none focus:border-white/20 resize-none"
                            style={{ color: '#D7E2EA' }}
                        />
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={() => {
                                addService(form);
                                setForm(emptyService);
                                setShowAdd(false);
                            }}
                            className="flex-1 rounded-full py-3 font-semibold uppercase tracking-widest text-xs transition-all duration-200 hover:opacity-90"
                            style={{
                                background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                                color: '#fff',
                                border: 'none',
                                outline: '2px solid white',
                                outlineOffset: '-3px',
                            }}
                        >
                            Add Service
                        </button>
                        <button
                            onClick={() => { setShowAdd(false); setForm(emptyService); }}
                            className="rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-widest border border-white/10 hover:bg-white/5"
                            style={{ color: 'rgba(215,226,234,0.6)' }}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            {/* Service list */}
            <div className="flex flex-col gap-3">
                {services.map((svc) => (
                    <div
                        key={svc.id}
                        className="rounded-[20px] border border-white/10 overflow-hidden"
                        style={{ background: 'rgba(255,255,255,0.02)' }}
                    >
                        {editId === svc.id ? (
                            <div className="p-6 flex flex-col gap-4">
                                <h3
                                    className="font-semibold uppercase text-sm tracking-widest"
                                    style={{ color: 'rgba(215,226,234,0.6)' }}
                                >
                                    Editing — {svc.name}
                                </h3>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(215,226,234,0.5)' }}>Number</label>
                                        <input
                                            type="text"
                                            value={editForm.number ?? svc.number}
                                            onChange={(e) => setEditForm((f) => ({ ...f, number: e.target.value }))}
                                            className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none focus:border-white/20"
                                            style={{ color: '#D7E2EA' }}
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(215,226,234,0.5)' }}>Name</label>
                                        <input
                                            type="text"
                                            value={editForm.name ?? svc.name}
                                            onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
                                            className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none focus:border-white/20"
                                            style={{ color: '#D7E2EA' }}
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(215,226,234,0.5)' }}>Description</label>
                                    <textarea
                                        value={editForm.description ?? svc.description}
                                        onChange={(e) => setEditForm((f) => ({ ...f, description: e.target.value }))}
                                        rows={3}
                                        className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none focus:border-white/20 resize-none"
                                        style={{ color: '#D7E2EA' }}
                                    />
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => {
                                            updateService(svc.id, {
                                                number: editForm.number ?? svc.number,
                                                name: editForm.name ?? svc.name,
                                                description: editForm.description ?? svc.description,
                                            });
                                            setEditId(null);
                                            setEditForm({});
                                        }}
                                        className="flex-1 rounded-full py-3 font-semibold uppercase tracking-widest text-xs hover:opacity-90"
                                        style={{
                                            background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                                            color: '#fff',
                                            border: 'none',
                                            outline: '2px solid white',
                                            outlineOffset: '-3px',
                                        }}
                                    >
                                        Save Changes
                                    </button>
                                    <button
                                        onClick={() => { setEditId(null); setEditForm({}); }}
                                        className="rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-widest border border-white/10 hover:bg-white/5"
                                        style={{ color: 'rgba(215,226,234,0.6)' }}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-start gap-4 p-4 sm:p-5">
                                <span
                                    className="font-black flex-shrink-0"
                                    style={{ color: 'rgba(215,226,234,0.2)', fontSize: '2rem', lineHeight: 1 }}
                                >
                                    {svc.number}
                                </span>
                                <div className="flex-1 min-w-0">
                                    <p
                                        className="font-semibold uppercase text-sm"
                                        style={{ color: '#D7E2EA', letterSpacing: '0.06em' }}
                                    >
                                        {svc.name}
                                    </p>
                                    <p
                                        className="text-xs font-light mt-1 leading-relaxed"
                                        style={{ color: 'rgba(215,226,234,0.45)' }}
                                    >
                                        {svc.description}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2 flex-shrink-0">
                                    <button
                                        onClick={() => {
                                            setEditId(svc.id);
                                            setEditForm({});
                                        }}
                                        className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider border border-white/10 hover:bg-white/10"
                                        style={{ color: 'rgba(215,226,234,0.7)' }}
                                    >
                                        Edit
                                    </button>
                                    {deleteConfirm === svc.id ? (
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs" style={{ color: 'rgba(215,226,234,0.5)' }}>Sure?</span>
                                            <button
                                                onClick={() => { deleteService(svc.id); setDeleteConfirm(null); }}
                                                className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider border border-red-400/30 bg-red-400/10 hover:bg-red-400/20"
                                                style={{ color: '#f87171' }}
                                            >
                                                Delete
                                            </button>
                                            <button
                                                onClick={() => setDeleteConfirm(null)}
                                                className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider border border-white/10 hover:bg-white/5"
                                                style={{ color: 'rgba(215,226,234,0.5)' }}
                                            >
                                                No
                                            </button>
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => setDeleteConfirm(svc.id)}
                                            className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider border border-red-400/20 hover:bg-red-400/10"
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
            </div>
        </div>
    );
};

export default ServiceManager;