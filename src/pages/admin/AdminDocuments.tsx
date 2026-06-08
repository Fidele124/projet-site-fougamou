import React, { useState } from 'react';
import { Plus, Trash2, FileText, File, Download, Search } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';
import { useAdminData, DocItem } from '../../contexts/AdminDataContext';
import { useScreenInit } from '../../useScreenInit';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/admin/Modal';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { Field, Input, Select } from '../../components/admin/AdminField';
const CATEGORIES = [
'Arrêtés municipaux',
'Comptes-rendus',
'Budgets',
'Formulaires'];

const empty: Omit<DocItem, 'id'> = {
  title: '',
  category: 'Arrêtés municipaux',
  date: new Date().toISOString().slice(0, 10),
  size: '',
  type: 'pdf'
};
export function AdminDocuments() {
  useScreenInit();
  const { documents, addDocument, deleteDocument } = useAdminData();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<Omit<DocItem, 'id'>>(empty);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const filtered = documents.filter((d) =>
  d.title.toLowerCase().includes(search.toLowerCase())
  );
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addDocument(form);
    setModalOpen(false);
    setForm(empty);
  };
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-ink">
            Gestion des Documents
          </h1>
          <p className="text-slate-500 mt-1">
            {documents.length} document(s) disponible(s).
          </p>
        </div>
        <Button
          variant="primary"
          icon={<Plus className="w-4 h-4" />}
          onClick={() => {
            setForm(empty);
            setModalOpen(true);
          }}>
          
          Ajouter un document
        </Button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un document..."
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
            
          </div>
        </div>
        <div className="divide-y divide-slate-100">
          {filtered.map((d) =>
          <div
            key={d.id}
            className="px-6 py-4 flex items-center gap-4 hover:bg-slate-50 transition-colors">
            
              <div className="w-11 h-11 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                {d.type === 'pdf' ?
              <FileText className="w-6 h-6 text-red-500" /> :

              <File className="w-6 h-6 text-blue-500" />
              }
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-medium text-ink truncate">{d.title}</div>
                <div className="text-xs text-slate-500 mt-1 flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-accent uppercase">
                    {d.category}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  <span>
                    {format(parseISO(d.date), 'dd MMM yyyy', {
                    locale: fr
                  })}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  <span className="uppercase">
                    {d.type} • {d.size || '—'}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                className="p-2 rounded-lg text-slate-500 hover:bg-primary-50 hover:text-primary transition-colors"
                aria-label="Télécharger">
                
                  <Download className="w-4 h-4" />
                </button>
                <button
                onClick={() => setDeleteId(d.id)}
                className="p-2 rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                aria-label="Supprimer">
                
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
          {filtered.length === 0 &&
          <div className="p-12 text-center">
              <FileText className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500">Aucun document trouvé.</p>
            </div>
          }
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Ajouter un document">
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <Field label="Titre du document" required>
            <Input
              value={form.title}
              onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value
              })
              }
              required
              placeholder="ex: Arrêté municipal n°2026-01" />
            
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
            <Field label="Type de fichier" required>
              <Select
                value={form.type}
                onChange={(e) =>
                setForm({
                  ...form,
                  type: e.target.value as 'pdf' | 'doc'
                })
                }>
                
                <option value="pdf">PDF</option>
                <option value="doc">DOC</option>
              </Select>
            </Field>
            <Field label="Taille" required>
              <Input
                value={form.size}
                onChange={(e) =>
                setForm({
                  ...form,
                  size: e.target.value
                })
                }
                required
                placeholder="ex: 2.4 MB" />
              
            </Field>
          </div>
          <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center text-sm text-slate-500">
            Glissez-déposez le fichier ici ou cliquez pour parcourir (simulé)
          </div>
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
        onConfirm={() => deleteId && deleteDocument(deleteId)}
        message="Êtes-vous sûr de vouloir supprimer ce document ?" />
      
    </div>);

}