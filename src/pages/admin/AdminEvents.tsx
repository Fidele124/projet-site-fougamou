import React, { useState } from 'react';
import { Plus, Pencil, Trash2, CalendarDays, MapPin, Clock } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';
import { useAdminData, EventItem } from '../../contexts/AdminDataContext';
import { useScreenInit } from '../../useScreenInit';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/admin/Modal';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { Field, Input, Select } from '../../components/admin/AdminField';
const CATEGORIES = [
'Festivals',
'Réunions municipales',
'Manifestations culturelles',
'Événements sportifs'];

const empty: Omit<EventItem, 'id'> = {
  title: '',
  category: 'Festivals',
  date: new Date().toISOString().slice(0, 10),
  time: '',
  location: ''
};
export function AdminEvents() {
  useScreenInit();
  const { events, addEvent, updateEvent, deleteEvent } = useAdminData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<EventItem | null>(null);
  const [form, setForm] = useState<Omit<EventItem, 'id'>>(empty);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date));
  const openCreate = () => {
    setEditing(null);
    setForm(empty);
    setModalOpen(true);
  };
  const openEdit = (item: EventItem) => {
    setEditing(item);
    const { id, ...rest } = item;
    setForm(rest);
    setModalOpen(true);
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) updateEvent(editing.id, form);else
    addEvent(form);
    setModalOpen(false);
  };
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-ink">
            Gestion des Événements
          </h1>
          <p className="text-slate-500 mt-1">
            {events.length} événement(s) programmé(s).
          </p>
        </div>
        <Button
          variant="primary"
          icon={<Plus className="w-4 h-4" />}
          onClick={openCreate}>
          
          Nouvel événement
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {sorted.map((ev) =>
        <div
          key={ev.id}
          className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
          
            <div className="bg-primary-950 px-5 py-4 flex items-center justify-between">
              <div className="text-white">
                <div className="text-2xl font-display font-bold leading-none">
                  {format(parseISO(ev.date), 'dd')}
                </div>
                <div className="text-xs text-primary-200 uppercase mt-1">
                  {format(parseISO(ev.date), 'MMM yyyy', {
                  locale: fr
                })}
                </div>
              </div>
              <span className="text-xs font-semibold text-accent bg-accent/10 px-2.5 py-1 rounded-full border border-accent/20">
                {ev.category}
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-display font-bold text-ink mb-3 line-clamp-2">
                {ev.title}
              </h3>
              <div className="space-y-1.5 text-sm text-slate-500 mb-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-slate-400" />
                  {ev.time || '—'}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  {ev.location || '—'}
                </div>
              </div>
              <div className="flex items-center gap-1 pt-3 border-t border-slate-100">
                <button
                onClick={() => openEdit(ev)}
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-primary-50 hover:text-primary transition-colors">
                
                  <Pencil className="w-4 h-4" /> Modifier
                </button>
                <button
                onClick={() => setDeleteId(ev.id)}
                className="p-2 rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                aria-label="Supprimer">
                
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
        {events.length === 0 &&
        <div className="col-span-full p-12 text-center bg-white rounded-2xl border border-slate-200">
            <CalendarDays className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500">Aucun événement programmé.</p>
          </div>
        }
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? "Modifier l'événement" : 'Nouvel événement'}>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <Field label="Titre" required>
            <Input
              value={form.title}
              onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value
              })
              }
              required
              placeholder="Nom de l'événement" />
            
          </Field>
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Catégorie" required>
              <Select
                value={form.category}
                onChange={(e) =>
                setForm({
                  ...form,
                  category: e.target.value
                })
                }>
                
                {CATEGORIES.map((c) =>
                <option key={c} value={c}>
                    {c}
                  </option>
                )}
              </Select>
            </Field>
            <Field label="Date" required>
              <Input
                type="date"
                value={form.date}
                onChange={(e) =>
                setForm({
                  ...form,
                  date: e.target.value
                })
                }
                required />
              
            </Field>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Horaire" required>
              <Input
                value={form.time}
                onChange={(e) =>
                setForm({
                  ...form,
                  time: e.target.value
                })
                }
                required
                placeholder="ex: 09:00 - 14:00" />
              
            </Field>
            <Field label="Lieu" required>
              <Input
                value={form.location}
                onChange={(e) =>
                setForm({
                  ...form,
                  location: e.target.value
                })
                }
                required
                placeholder="ex: Hôtel de Ville" />
              
            </Field>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setModalOpen(false)}>
              
              Annuler
            </Button>
            <Button type="submit" variant="primary">
              {editing ? 'Enregistrer' : 'Ajouter'}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteId && deleteEvent(deleteId)}
        message="Êtes-vous sûr de vouloir supprimer cet événement ?" />
      
    </div>);

}