import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, AlertCircle } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { InteractiveMap } from '../components/map/InteractiveMap';
import { useScreenInit } from '../useScreenInit';
export function Contact() {
  useScreenInit();
  const [formStatus, setFormStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'>(
    'idle');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        title="Nous Contacter"
        subtitle="La Mairie de Fougamou est à votre écoute. N'hésitez pas à nous joindre pour toute question ou démarche."
        breadcrumbs={[
        {
          label: 'Contact'
        }]
        }
        imageUrl="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=2572&auto=format&fit=crop" />
      

      <Section bgClass="bg-slate-50">
        <div className="grid lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          {/* Contact Info Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="text-3xl font-display font-bold text-primary mb-6">
                Coordonnées
              </h2>
              <p className="text-slate-600 mb-8">
                Nos services vous accueillent à l'Hôtel de Ville pour toutes vos
                démarches administratives.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-primary-50 text-primary flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Adresse</h3>
                  <p className="text-slate-600 text-sm">
                    Hôtel de Ville de Fougamou
                    <br />
                    BP 123, Fougamou
                    <br />
                    Province de la Ngounié, Gabon
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-primary-50 text-primary flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Téléphone</h3>
                  <p className="text-slate-600 text-sm">
                    +241 11 00 00 00
                    <br />
                    +241 77 00 00 00
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-primary-50 text-primary flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Email</h3>
                  <p className="text-slate-600 text-sm">
                    contact@mairie-fougamou.ga
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-primary-50 text-primary flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">
                    Horaires d'ouverture
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Lundi - Vendredi : 07h30 - 15h30
                    <br />
                    Samedi - Dimanche : Fermé
                  </p>
                </div>
              </div>
            </div>

            {/* Emergency Contacts */}
            <div className="bg-red-50 p-6 rounded-xl border border-red-100 mt-8">
              <h3 className="font-bold text-red-900 mb-4 flex items-center">
                <AlertCircle className="w-5 h-5 mr-2" />
                Numéros d'urgence
              </h3>
              <ul className="space-y-2 text-sm text-red-800">
                <li className="flex justify-between">
                  <span>Gendarmerie</span>{' '}
                  <span className="font-bold">114</span>
                </li>
                <li className="flex justify-between">
                  <span>Sapeurs-Pompiers</span>{' '}
                  <span className="font-bold">118</span>
                </li>
                <li className="flex justify-between">
                  <span>SAMU</span> <span className="font-bold">1300</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-slate-100">
              <h2 className="text-2xl font-display font-bold text-slate-900 mb-6">
                Envoyer un message
              </h2>

              {formStatus === 'success' ?
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.9
                }}
                animate={{
                  opacity: 1,
                  scale: 1
                }}
                className="bg-green-50 text-green-800 p-6 rounded-xl border border-green-200 text-center">
                
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Message envoyé !</h3>
                  <p>
                    Nous avons bien reçu votre message. Nos services vous
                    répondront dans les plus brefs délais.
                  </p>
                  <Button
                  variant="outline"
                  className="mt-6"
                  onClick={() => setFormStatus('idle')}>
                  
                    Envoyer un autre message
                  </Button>
                </motion.div> :

              <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                      htmlFor="name"
                      className="block text-sm font-medium text-slate-700">
                      
                        Nom complet <span className="text-red-500">*</span>
                      </label>
                      <input
                      type="text"
                      id="name"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                      placeholder="Jean Dupont" />
                    
                    </div>
                    <div className="space-y-2">
                      <label
                      htmlFor="email"
                      className="block text-sm font-medium text-slate-700">
                      
                        Adresse email <span className="text-red-500">*</span>
                      </label>
                      <input
                      type="email"
                      id="email"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                      placeholder="jean.dupont@exemple.com" />
                    
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-slate-700">
                    
                      Sujet <span className="text-red-500">*</span>
                    </label>
                    <select
                    id="subject"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-white">
                    
                      <option value="">Sélectionnez un sujet</option>
                      <option value="etat-civil">État Civil</option>
                      <option value="urbanisme">Urbanisme</option>
                      <option value="social">Affaires Sociales</option>
                      <option value="maire">Cabinet du Maire</option>
                      <option value="autre">Autre demande</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label
                    htmlFor="message"
                    className="block text-sm font-medium text-slate-700">
                    
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                    id="message"
                    rows={5}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none"
                    placeholder="Comment pouvons-nous vous aider ?">
                  </textarea>
                  </div>

                  <Button
                  type="submit"
                  variant="primary"
                  className="w-full"
                  disabled={formStatus === 'submitting'}
                  icon={
                  formStatus === 'submitting' ? undefined :
                  <Send className="w-4 h-4" />

                  }
                  iconPosition="right">
                  
                    {formStatus === 'submitting' ?
                  'Envoi en cours...' :
                  'Envoyer le message'}
                  </Button>
                </form>
              }
            </div>
          </div>
        </div>
      </Section>

      {/* Map */}
      <Section bgClass="bg-white" title="Plan d'accès" align="center">
        <div className="max-w-5xl mx-auto">
          <InteractiveMap />
        </div>
      </Section>
    </div>);

}