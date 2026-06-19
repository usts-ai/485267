import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StatCard from "../components/StatCard";
import PerformanceChart from "../components/PerformanceChart";
import SignalsTable from "../components/SignalsTable";
import TransactionsList from "../components/TransactionsList";
import NotificationsPanel from "../components/NotificationsPanel";
import AgentsPanel from "../components/AgentsPanel";
import WorkflowPipeline from "../components/WorkflowPipeline";
import BrokerIntegrations from "../components/BrokerIntegrations";
import {
  stats,
  performanceData,
  signals,
  transactions,
  notifications,
  agents,
  brokers,
  navSections,
} from "../data/mockData";

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("overview");
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );

    navSections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a1628] text-white overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#00AEEF]/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#2E7D32]/8 rounded-full blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <Header activeSection={activeSection} onNavigate={setActiveSection} />

      <main className="relative pt-16 sm:pt-20">
        <section id="overview" className="relative min-h-[70vh] flex items-center">
          <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1920&q=80"
              alt=""
              className="w-full h-full object-cover opacity-15"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#0a1628]/80 to-[#0a1628]" />
          </motion.div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00AEEF]/10 border border-[#00AEEF]/20 text-[#00AEEF] text-xs font-medium mb-6">
                    <span className="w-1.5 h-1.5 bg-[#00AEEF] rounded-full animate-pulse" />
                    Système multi-agents en ligne
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight"
                >
                  <span className="text-white">Robot de </span>
                  <span className="bg-gradient-to-r from-[#00AEEF] to-[#2E7D32] bg-clip-text text-transparent">
                    Copy Trading
                  </span>
                  <br />
                  <span className="text-white">Semi-Autonome</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-6 text-base sm:text-lg text-gray-400 max-w-lg leading-relaxed"
                >
                  Réception intelligente des signaux, filtrage technique avancé et exécution sécurisée
                  via API courtiers. Propulsé par Python, FastAPI et asyncio.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="mt-8 flex flex-wrap gap-3"
                >
                  {["Python", "FastAPI", "asyncio", "Docker"].map((tech, i) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-gray-300"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9, x: 50 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative hidden lg:block"
              >
                <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-[#00AEEF]/10">
                  <img
                    src="https://images.unsplash.com/photo-1642790106117-e829e14a08fe?w=800&q=80"
                    alt=""
                    className="w-full h-72 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#002D62] to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/10">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-gray-400">PnL en temps réel</p>
                        <p className="text-2xl font-bold text-[#2E7D32]">+2 847 €</p>
                      </div>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                        className="w-12 h-12 rounded-full border-2 border-[#00AEEF]/30 border-t-[#00AEEF]"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12 sm:mt-16">
              {stats.map((stat, i) => (
                <StatCard key={stat.id} {...stat} index={i} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Flux de Travail</h2>
              <p className="mt-2 text-gray-400">Pipeline automatisé de bout en bout</p>
            </motion.div>
            <WorkflowPipeline />
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 sm:p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10"
            >
              <PerformanceChart data={performanceData} />
            </motion.div>
          </div>
        </section>

        <section id="signals" className="py-12 sm:py-16 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
            >
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Signaux de Trading</h2>
                <p className="mt-1 text-gray-400">Réception et validation en temps réel</p>
              </div>
              <div className="flex gap-2">
                {["Tous", "Validés", "En attente"].map((filter, i) => (
                  <button
                    key={filter}
                    className={`px-4 py-2 text-sm rounded-xl transition-all ${
                      i === 0
                        ? "bg-[#00AEEF] text-white"
                        : "bg-white/5 text-gray-400 hover:bg-white/10"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-4 sm:p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10"
            >
              <SignalsTable signals={signals} />
            </motion.div>
          </div>
        </section>

        <section id="transactions" className="py-12 sm:py-16 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-2"
              >
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Transactions</h2>
                <p className="text-gray-400 mb-6">Ordres exécutés et en cours</p>
                <TransactionsList transactions={transactions} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10"
              >
                <NotificationsPanel notifications={notifications} />
              </motion.div>
            </div>
          </div>
        </section>

        <section id="agents" className="py-12 sm:py-16 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Agents Multi-Thread</h2>
              <p className="mt-1 text-gray-400">Architecture asyncio distribuée</p>
            </motion.div>
            <AgentsPanel agents={agents} />
          </div>
        </section>

        <section id="config" className="py-12 sm:py-16 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Configuration</h2>
              <p className="mt-1 text-gray-400">Paramètres de trading et intégrations API</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 sm:p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10"
            >
              <BrokerIntegrations brokers={brokers} />
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />

      <motion.div
        className="fixed bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00AEEF] via-[#2E7D32] to-[#00AEEF] origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
}
