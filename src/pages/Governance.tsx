import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Users,
  UserCircle,
  Scale,
  ShieldCheck,
  Eye,
  ArrowRight } from
'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { useScreenInit } from '../useScreenInit';
export function Governance() {
  useScreenInit();
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        title="Gouvernance Municipale"
        subtitle="Une administration engagée pour le développement de Fougamou, fondée sur la transparence, la proximité et l'efficacité."
        breadcrumbs={[
        {
          label: 'Gouvernance'
        }]
        }
        imageUrl="https://images.unsplash.com/photo-1541888087525-efb8a4248ce8?q=80&w=2572&auto=format&fit=crop" />
      

      {/* Hub Links */}
      <Section bgClass="bg-white" className="-mt-10 relative z-20 pt-0">
        <div className="grid md:grid-cols-2 gap-6">
          <Link to="/gouvernance/maire" className="group block">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 hover:shadow-xl hover:-translate-y-1 transition-all flex items-start gap-6 h-full">
              <div className="w-16 h-16 rounded-full bg-primary-50 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                <UserCircle className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-display font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">
                  Le Maire
                </h2>
                <p className="text-slate-600 mb-4">
                  Découvrez le profil, la vision et les engagements du premier
                  magistrat de la commune de Fougamou.
                </p>
                <span className="text-primary font-medium flex items-center text-sm">
                  Voir le profil complet{' '}
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </Link>

          <Link to="/gouvernance/conseil" className="group block">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 hover:shadow-xl hover:-translate-y-1 transition-all flex items-start gap-6 h-full">
              <div className="w-16 h-16 rounded-full bg-secondary-50 text-secondary flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-white transition-colors">
                <Users className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-display font-bold text-slate-900 mb-3 group-hover:text-secondary transition-colors">
                  Le Conseil Municipal
                </h2>
                <p className="text-slate-600 mb-4">
                  Faites connaissance avec les élus locaux qui représentent les
                  citoyens et délibèrent sur les affaires de la commune.
                </p>
                <span className="text-secondary font-medium flex items-center text-sm">
                  Découvrir les élus{' '}
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </Section>

      {/* Organization Structure */}
      <Section
        bgClass="bg-slate-50"
        title="Organisation Administrative"
        align="center">
        
        <div className="max-w-4xl mx-auto">
          <p className="text-slate-600 text-center mb-12 text-lg">
            La Mairie de Fougamou est structurée pour répondre efficacement aux
            besoins des citoyens, avec des directions spécialisées travaillant
            en synergie sous l'autorité du Maire et du Secrétaire Général.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
            {
              title: 'Secrétariat Général',
              desc: "Coordination de l'ensemble des services administratifs et techniques."
            },
            {
              title: 'État Civil & Population',
              desc: 'Gestion des actes de naissance, mariage, décès et recensements.'
            },
            {
              title: 'Services Techniques',
              desc: 'Urbanisme, voirie, assainissement et entretien du domaine public.'
            },
            {
              title: 'Affaires Sociales',
              desc: 'Aide aux personnes vulnérables, santé publique et éducation.'
            },
            {
              title: 'Finances & Recouvrement',
              desc: 'Gestion du budget municipal et collecte des taxes locales.'
            },
            {
              title: 'Développement Local',
              desc: 'Promotion économique, tourisme et relations avec les partenaires.'
            }].
            map((dept, i) =>
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                y: 20
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: i * 0.1
              }}
              className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              
                <h3 className="font-bold text-slate-900 mb-2">{dept.title}</h3>
                <p className="text-sm text-slate-600">{dept.desc}</p>
              </motion.div>
            )}
          </div>
        </div>
      </Section>

      {/* Values & Commitments */}
      <Section
        bgClass="bg-primary-950"
        title="Nos Valeurs et Engagements"
        align="center">
        
        {/* Force text colors for dark section */}
        <style>{`
          #valeurs-section h2 { color: white !important; }
        `}</style>
        <div
          id="valeurs-section"
          className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          
          <div className="bg-primary-900/50 p-8 rounded-2xl border border-primary-800 text-center">
            <div className="w-16 h-16 mx-auto bg-primary-800 rounded-full flex items-center justify-center mb-6 text-accent">
              <Eye className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-display font-bold text-white mb-4">
              Transparence
            </h3>
            <p className="text-primary-100/80">
              Nous nous engageons à rendre compte de notre gestion et à
              faciliter l'accès à l'information publique pour tous les citoyens.
            </p>
          </div>
          <div className="bg-primary-900/50 p-8 rounded-2xl border border-primary-800 text-center">
            <div className="w-16 h-16 mx-auto bg-primary-800 rounded-full flex items-center justify-center mb-6 text-accent">
              <Scale className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-display font-bold text-white mb-4">
              Équité
            </h3>
            <p className="text-primary-100/80">
              Nous garantissons un traitement juste et égalitaire à l'ensemble
              des administrés, sans distinction, dans l'accès aux services
              publics.
            </p>
          </div>
          <div className="bg-primary-900/50 p-8 rounded-2xl border border-primary-800 text-center">
            <div className="w-16 h-16 mx-auto bg-primary-800 rounded-full flex items-center justify-center mb-6 text-accent">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-display font-bold text-white mb-4">
              Intégrité
            </h3>
            <p className="text-primary-100/80">
              L'action municipale est guidée par le respect strict de l'éthique,
              de la loi et de l'intérêt général de la commune de Fougamou.
            </p>
          </div>
        </div>
      </Section>
    </div>);

}