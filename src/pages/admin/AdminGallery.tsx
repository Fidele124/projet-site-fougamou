import React, { useState } from 'react';
import { Plus, Trash2, Images } from 'lucide-react';
import { useAdminData, MediaItem } from '../../contexts/AdminDataContext';
import { useScreenInit } from '../../useScreenInit';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/admin/Modal';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { Field, Input, Select } from '../../components/admin/AdminField';
const CATEGORIES = ['Nature', 'Événements', 'Infrastructures', 'Culture'];
const empty: Omit<MediaItem, 'id'> = {
  title: '',
  category: 'Nature',
  url: ''
};
export function AdminGallery() {
  useScreenInit();
  const { media, addMedia, deleteMedia } = useAdminData();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<Omit<MediaItem, 'id'>>(empty);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addMedia(form);
    setModalOpen(false);
    setForm(empty);
  };
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-ink">
            Gestion de la Galerie
          </h1>
          <p className="text-slate-500 mt-1">
            {media.length} média(s) dans la galerie.
          </p>
        </div>
        <Button
          variant="primary"
          icon={<Plus className="w-4 h-4" />}
          onClick={() => {
            setForm(empty);
            setModalOpen(true);
          }}>
          
          Ajouter un média
        </Button>
      </div>

      {media.length > 0 ?
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {media.map((m) =>
        <div
          key={m.id}
          className="group relative rounded-2xl overflow-hidden border border-slate-200 bg-white">
          
              <div className="aspect-square overflow-hidden">
                <img
              src={m.url}
              alt={m.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <button
            onClick={() => setDeleteId(m.id)}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-red-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 hover:text-white"
            aria-label="Supprimer">
            
                <Trash2 className="w-4 h-4" />
              </button>
              <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="text-white font-medium text-sm truncate">
                  {m.title}
                </div>
                <div className="text-white/70 text-xs">{m.category}</div>
              </div>
            </div>
        )}
        </div> :

      <div className="p-12 text-center bg-white rounded-2xl border border-slate-200">
          <Images className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500">Aucun média dans la galerie.</p>
        </div>
      }

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Ajouter un média">
        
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
              placeholder="ex: Vue aérienne de la ville" />
            
          </Field>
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
          <Field label="URL de l'image" required>
            <Input
              value={form.url}
              onChange={(e) =>
              setForm({
                ...form,
                url: e.target.value
              })
              }
              required
              placeholder="https://..." />
            
          </Field>
          {form.url &&
          <div className="rounded-xl overflow-hidden border border-slate-200 aspect-video">
              <img
              src={form.url}
              alt="Aperçu"
              className="w-full h-full object-cover" />
            
            </div>
          }
          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setModalOpen(false)}>
              
              Annuler
            </Button>
            <Button type="submit" variant="primary">
              Ajouter
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteId && deleteMedia(deleteId)}
        message="Êtes-vous sûr de vouloir supprimer ce média de la galerie ?" />
      
    </div>);

}