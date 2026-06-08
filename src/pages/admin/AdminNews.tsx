import React, { useState } from 'react';
import { Plus, Search, Pencil, Trash2, Newspaper } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';
import { useAdminData, NewsItem } from '../../contexts/AdminDataContext';
import { useScreenInit } from '../../useScreenInit';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/admin/Modal';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import {
  Field,
  Input,
  Textarea,
  Select } from
'../../components/admin/AdminField';
const CATEGORIES = [
'Communiqués',
'Développement',
'Travaux publics',
'Culture',
'Événements'];

const empty: Omit<NewsItem, 'id'> = {
  title: '',
  excerpt: '',
  category: 'Communiqués',
  date: new Date().toISOString().slice(0, 10),
  imageUrl: '',
  status: 'draft'
};
export function AdminNews() {
  useScreenInit();
  const { news, addNews, updateNews, deleteNews } = useAdminData();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<NewsItem | null>(null);
  const [form, setForm] = useState<Omit<NewsItem, 'id'>>(empty);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const filtered = news.filter((n) =>
  n.title.toLowerCase().includes(search.toLowerCase())
  );
  const openCreate = () => {
    setEditing(null);
    setForm(empty);
    setModalOpen(true);
  };
  const openEdit = (item: NewsItem) => {
    setEditing(item);
    const { id, ...rest } = item;
    setForm(rest);
    setModalOpen(true);
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) updateNews(editing.id, form);else
    addNews(form);
    setModalOpen(false);
  };
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-ink">
            Gestion des Actualités
          </h1>
          <p className="text-slate-500 mt-1">
            {news.length} article(s) au total.
          </p>
        </div>
        <Button
          variant="primary"
          icon={<Plus className="w-4 h-4" />}
          onClick={openCreate}>
          
          Nouvelle actualité
        </Button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un article..."
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
            
          </div>
        </div>

        {filtered.length > 0 ?
        <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-slate-500 bg-slate-50">
                  <th className="px-6 py-3 font-semibold">Article</th>
                  <th className="px-6 py-3 font-semibold hidden md:table-cell">
                    Catégorie
                  </th>
                  <th className="px-6 py-3 font-semibold hidden sm:table-cell">
                    Date
                  </th>
                  <th className="px-6 py-3 font-semibold">Statut</th>
                  <th className="px-6 py-3 font-semibold text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((n) =>
              <tr
                key={n.id}
                className="hover:bg-slate-50 transition-colors">
                
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                      src={n.imageUrl}
                      alt=""
                      className="w-12 h-12 rounded-lg object-cover shrink-0 hidden sm:block" />
                    
                        <span className="font-medium text-ink line-clamp-2 max-w-xs">
                          {n.title}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 hidden md:table-cell">
                      {n.category}
                    </td>
                    <td className="px-6 py-4 text-slate-600 hidden sm:table-cell whitespace-nowrap">
                      {format(parseISO(n.date), 'dd MMM yyyy', {
                    locale: fr
                  })}
                    </td>
                    <td className="px-6 py-4">
                      <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${n.status === 'published' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>
                    
                        {n.status === 'published' ? 'Publié' : 'Brouillon'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                      onClick={() => openEdit(n)}
                      className="p-2 rounded-lg text-slate-500 hover:bg-primary-50 hover:text-primary transition-colors"
                      aria-label="Modifier">
                      
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                      onClick={() => setDeleteId(n.id)}
                      className="p-2 rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                      aria-label="Supprimer">
                      
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
              )}
              </tbody>
            </table>
          </div> :

        <div className="p-12 text-center">
            <Newspaper className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500">Aucun article trouvé.</p>
          </div>
        }
      </div>

      {/* Create/Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? "Modifier l'actualité" : 'Nouvelle actualité'}>
        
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
              placeholder="Titre de l'article" />
            
          </Field>
          <Field label="Extrait" required>
            <Textarea
              rows={3}
              value={form.excerpt}
              onChange={(e) =>
              setForm({
                ...form,
                excerpt: e.target.value
              })
              }
              required
              placeholder="Court résumé de l'article" />
            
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
          <Field label="URL de l'image" required>
            <Input
              value={form.imageUrl}
              onChange={(e) =>
              setForm({
                ...form,
                imageUrl: e.target.value
              })
              }
              required
              placeholder="https://..." />
            
          </Field>
          <Field label="Statut">
            <Select
              value={form.status}
              onChange={(e) =>
              setForm({
                ...form,
                status: e.target.value as 'published' | 'draft'
              })
              }>
              
              <option value="draft">Brouillon</option>
              <option value="published">Publié</option>
            </Select>
          </Field>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setModalOpen(false)}>
              
              Annuler
            </Button>
            <Button type="submit" variant="primary">
              {editing ? 'Enregistrer' : 'Publier'}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteId && deleteNews(deleteId)}
        message="Êtes-vous sûr de vouloir supprimer cette actualité ? Cette action est irréversible." />
      
    </div>);

}