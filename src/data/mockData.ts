export interface StatMetric {
  id: string;
  label: string;
  value: string;
  change: string;
  positive: boolean;
  icon: string;
}

export interface Signal {
  id: string;
  pair: string;
  type: "achat" | "vente";
  source: string;
  confidence: number;
  status: "validé" | "en attente" | "rejeté";
  indicator: string;
  time: string;
}

export interface Transaction {
  id: string;
  pair: string;
  type: "achat" | "vente";
  volume: string;
  price: string;
  pnl: string;
  status: "exécuté" | "en cours" | "annulé";
  broker: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "success" | "warning" | "info" | "trade";
  time: string;
  read: boolean;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  status: "actif" | "veille" | "erreur";
  load: number;
  tasks: number;
}

export interface ChartPoint {
  label: string;
  value: number;
  volume: number;
}

export const stats: StatMetric[] = [
  {
    id: "pnl",
    label: "PnL Journalier",
    value: "+2 847 €",
    change: "+12,4%",
    positive: true,
    icon: "chart",
  },
  {
    id: "winrate",
    label: "Taux de Réussite",
    value: "73,8%",
    change: "+3,2%",
    positive: true,
    icon: "target",
  },
  {
    id: "signals",
    label: "Signaux Actifs",
    value: "14",
    change: "6 en attente",
    positive: true,
    icon: "signal",
  },
  {
    id: "trades",
    label: "Transactions",
    value: "38",
    change: "3 en cours",
    positive: true,
    icon: "trade",
  },
];

export const performanceData: ChartPoint[] = [
  { label: "Lun", value: 1240, volume: 42 },
  { label: "Mar", value: 1890, volume: 58 },
  { label: "Mer", value: 1560, volume: 51 },
  { label: "Jeu", value: 2340, volume: 67 },
  { label: "Ven", value: 1980, volume: 55 },
  { label: "Sam", value: 2670, volume: 72 },
  { label: "Dim", value: 2847, volume: 78 },
];

export const signals: Signal[] = [
  {
    id: "SIG-001",
    pair: "EUR/USD",
    type: "achat",
    source: "AlphaSignals Pro",
    confidence: 87,
    status: "validé",
    indicator: "RSI + MACD",
    time: "14:32",
  },
  {
    id: "SIG-002",
    pair: "GBP/JPY",
    type: "vente",
    source: "TradeMaster AI",
    confidence: 72,
    status: "en attente",
    indicator: "Bollinger",
    time: "14:28",
  },
  {
    id: "SIG-003",
    pair: "XAU/USD",
    type: "achat",
    source: "GoldPulse",
    confidence: 91,
    status: "validé",
    indicator: "EMA 50/200",
    time: "14:15",
  },
  {
    id: "SIG-004",
    pair: "USD/CAD",
    type: "vente",
    source: "ForexEdge",
    confidence: 45,
    status: "rejeté",
    indicator: "Stochastique",
    time: "13:58",
  },
  {
    id: "SIG-005",
    pair: "BTC/USD",
    type: "achat",
    source: "CryptoWhale",
    confidence: 68,
    status: "en attente",
    indicator: "Volume Profile",
    time: "13:42",
  },
];

export const transactions: Transaction[] = [
  {
    id: "TX-7821",
    pair: "EUR/USD",
    type: "achat",
    volume: "0,50 lot",
    price: "1,0847",
    pnl: "+124,50 €",
    status: "exécuté",
    broker: "Pepperstone",
  },
  {
    id: "TX-7820",
    pair: "XAU/USD",
    type: "achat",
    volume: "0,20 lot",
    price: "2 341,80",
    pnl: "+89,20 €",
    status: "exécuté",
    broker: "IBKR",
  },
  {
    id: "TX-7819",
    pair: "GBP/JPY",
    type: "vente",
    volume: "0,30 lot",
    price: "189,42",
    pnl: "En cours",
    status: "en cours",
    broker: "Pepperstone",
  },
  {
    id: "TX-7818",
    pair: "USD/JPY",
    type: "vente",
    volume: "0,40 lot",
    price: "149,87",
    pnl: "-32,10 €",
    status: "exécuté",
    broker: "IBKR",
  },
];

export const notifications: Notification[] = [
  {
    id: "N1",
    title: "Ordre exécuté",
    message: "Achat EUR/USD 0,50 lot confirmé via Pepperstone cTrader",
    type: "success",
    time: "Il y a 2 min",
    read: false,
  },
  {
    id: "N2",
    title: "Signal validé",
    message: "Filtre technique RSI+MACD a confirmé le signal XAU/USD",
    type: "trade",
    time: "Il y a 8 min",
    read: false,
  },
  {
    id: "N3",
    title: "Alerte risque",
    message: "Exposition totale proche de la limite configurée (85%)",
    type: "warning",
    time: "Il y a 15 min",
    read: true,
  },
  {
    id: "N4",
    title: "Agent synchronisé",
    message: "Connexion API IBKR rétablie avec succès",
    type: "info",
    time: "Il y a 32 min",
    read: true,
  },
];

export const agents: Agent[] = [
  {
    id: "A1",
    name: "SignalReceiver",
    role: "Réception des signaux",
    status: "actif",
    load: 34,
    tasks: 128,
  },
  {
    id: "A2",
    name: "TechFilter",
    role: "Filtre de confirmation",
    status: "actif",
    load: 67,
    tasks: 89,
  },
  {
    id: "A3",
    name: "OrderExecutor",
    role: "Exécution des ordres",
    status: "actif",
    load: 45,
    tasks: 38,
  },
  {
    id: "A4",
    name: "RiskManager",
    role: "Gestion des risques",
    status: "veille",
    load: 12,
    tasks: 4,
  },
];

export const brokers = [
  { name: "Pepperstone cTrader", status: "connecté", latency: "12ms" },
  { name: "Interactive Brokers", status: "connecté", latency: "28ms" },
];

export const navSections = [
  { id: "overview", label: "Vue d'ensemble" },
  { id: "signals", label: "Signaux" },
  { id: "transactions", label: "Transactions" },
  { id: "agents", label: "Agents" },
  { id: "config", label: "Configuration" },
];
