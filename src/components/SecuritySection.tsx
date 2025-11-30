import React from 'react';
import { motion } from 'framer-motion';

const SecuritySection: React.FC = () => {
  const securityFeatures = [
    {
      title: 'Chiffrement des données',
      description: 'Chiffrement au repos et en transit pour une protection maximale',
      icon: '🔐',
    },
    {
      title: 'Authentification multi-facteurs',
      description: 'Accès sécurisé avec vérification en plusieurs étapes',
      icon: '🔑',
    },
    {
      title: 'Conformité RGPD',
      description: 'Respect total des droits des utilisateurs et de la réglementation',
      icon: '📋',
    },
    {
      title: 'Journalisation des accès',
      description: 'Traçabilité complète de toutes les activités sur votre compte',
      icon: '📊',
    },
  ];

  return (
    <section
      id="securite"
      className="py-20 bg-gradient-to-br from-[#002D62] via-[#003d7a] to-[#002D62] relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1920&q=80')] bg-cover bg-center opacity-5"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
              Sécurité de niveau
              <br />
              <span className="bg-gradient-to-r from-[#00AEEF] to-[#4CAF50] bg-clip-text text-transparent">
                entreprise
              </span>
            </h2>
            <p className="text-lg text-gray-200 mb-8 leading-relaxed">
              Notre plateforme utilise les dernières technologies de sécurité
              pour protéger vos informations sensibles. Chaque donnée est
              chiffrée et chaque accès est surveillé.
            </p>
            <div className="space-y-4">
              {securityFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="flex items-start space-x-4 bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20"
                >
                  <span className="text-3xl">{feature.icon}</span>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-gray-300 text-sm">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
              <div className="space-y-6">
                <motion.div
                  className="bg-gradient-to-r from-[#00AEEF] to-[#4CAF50] rounded-lg p-6"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-white font-semibold">Niveau de sécurité</span>
                    <span className="text-white text-2xl font-bold">99.9%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-3">
                    <motion.div
                      className="bg-white h-3 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: '99.9%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 2, delay: 0.5 }}
                    />
                  </div>
                </motion.div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Données chiffrées', value: '100%' },
                    { label: 'Uptime', value: '99.99%' },
                    { label: 'Conformité', value: 'RGPD' },
                    { label: 'Support', value: '24/7' },
                  ].map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      className="bg-white/5 rounded-lg p-4 text-center border border-white/10"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="text-2xl font-bold text-white mb-1">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-300">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  className="mt-6 p-4 bg-[#00AEEF]/20 rounded-lg border border-[#00AEEF]/30"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-[#4CAF50] rounded-full animate-pulse"></div>
                    <span className="text-white text-sm">
                      Système de surveillance actif
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;
