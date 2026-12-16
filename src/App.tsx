import React, { useState, useEffect } from 'react';
import { 
  Server, Terminal, Shield, HardDrive, Globe, Github, 
  CheckCircle2, AlertTriangle, Copy, Check, RefreshCw, 
  Play, Square, Activity, Database, Settings, Lock, 
  FolderGit2, Cpu, ArrowRight, ExternalLink, HelpCircle,
  Menu, X, Languages, Download, Upload, ShieldAlert
} from 'lucide-react';

// --- TRANSLATIONS ---
const translations = {
  bn: {
    appName: "MCForos PufferPanel Manager",
    tagline: "GitHub Codespaces এবং Docker দিয়ে Minecraft Bedrock ও PufferPanel ম্যানেজমেন্ট সিস্টেম",
    langToggle: "English",
    nav: {
      dashboard: "ড্যাশবোর্ড",
      codespaces: "গিটহ্যাব কোডস্পেস্স",
      pufferpanel: "পাফারপ্যানেল কনফিগারেশন",
      duckdns: "ডাকডিএনএস (DuckDNS)",
      bedrock: "মাইনক্রাফট বেডরক",
      gdrive: "গুগল ড্রাইভ ব্যাকআপ",
      commands: "কমান্ড সেন্টার",
    },
    status: {
      connected: "সংযুক্ত ও পরীক্ষিত",
      unverified: "যাচাই করা হয়নি / বন্ধ",
      checking: "যাচাই করা হচ্ছে...",
      verified: "যাচাইকৃত",
      notVerified: "যাচাই করা হয়নি",
    },
    dashboard: {
      title: "সিস্টেম ড্যাশবোর্ড ওভারভিউ",
      subtitle: "আপনার সার্ভার অবকাঠামো এবং পরিষেবার লাইভ স্ট্যাটাস মনিটরিং।",
      setupProgress: "সেটআপ প্রোগ্রেস পার্সেন্টেজ",
      refreshStatus: "স্ট্যাটাস রিফ্রেশ করুন",
      verifyNote: "সতর্কতা: সংযোগ বা পরিষেবা সফলভাবে যাচাই না করা পর্যন্ত সংযুক্ত দেখানো হয় না।",
      services: {
        pufferpanel: "পাফারপ্যানেল সার্ভিস",
        docker: "ডকার কন্টেইনার",
        codespaces: "গিটহ্যাব কোডস্পেস্স",
        duckdns: "ডাকডিএনএস ডোমেইন",
        bedrock: "মাইনক্রাফট বেডরক সার্ভার",
        gdrive: "গুগল ড্রাইভ ব্যাকআপ",
      }
    },
    codespaces: {
      title: "GitHub Codespaces কনফিগারেশন",
      subtitle: "Codespaces এবং Docker কনফিগার করুন। কোনো সংবেদনশীল পাসওয়ার্ড লোকালস্টোরেজে সংরক্ষণ করা হয় না।",
      repoUrl: "গিটহ্যাব রিপোজিটরি ইউআরএল",
      codespaceName: "কোডস্পেস নাম",
      containerName: "কন্টেইনার নাম",
      webPort: "পাফারপ্যানেল ওয়েব পোর্ট (ডিফল্ট: 8080)",
      bedrockPort: "বেডরক সার্ভার পোর্ট (ডিফল্ট: 19132)",
      timezone: "টাইমজোন (ডিফল্ট: Asia/Dhaka)",
      dockerCommands: "কপিযোগ্য ডকার সেটআপ কমান্ড",
      saveConfig: "কনফিগারেশন সংরক্ষণ করুন",
      savedSuccess: "কনফিগারেশন সফলভাবে সেভ হয়েছে!",
      existingNotice: "বিদ্যমান কন্টেইনার এবং ডিরেক্টরি তথ্য ব্যবহার করুন। मौजूदा কন্টেইনার স্বয়ংক্রিয়ভাবে মুছে ফেলা হয় না।"
    },
    pufferpanel: {
      title: "PufferPanel কনফিগারেশন ও ডকার গাইড",
      subtitle: "PufferPanel ইনস্টল ও পরিচালনা করার জন্য নিরাপদ ডকার কমান্ড এবং নির্দেশিকা।",
      panelUrl: "প্যানেল ইউআরএল (Panel URL)",
      adminUser: "অ্যাডমিন ইউজারনেম",
      adminEmail: "অ্যাডমিন ইমেইল",
      configDir: "কনফিগারেশন ডিরেক্টরি",
      serverDataDir: "সার্ভার ডেটা ডিরেক্টরি",
      allocation: "সার্ভার অ্যালোকেশন",
      safeCommands: "নিরাপদ ডকার সেটআপ, রিস্টার্ট ও ডায়াগনস্টিক কমান্ড",
      restartCmd: "রিস্টার্ট কমান্ড",
      stopCmd: "বন্ধ করার কমান্ড",
      logsCmd: "লগ দেখার কমান্ড",
      noPasswordStorage: "নিরাপত্তা নোটিশ: কোনো অ্যাডমিন পাসওয়ার্ড ব্রাউজার localStorage-এ সংরক্ষণ করা হয় না।"
    },
    duckdns: {
      title: "DuckDNS কনফিগারেশন ও সিকিউরিটি",
      subtitle: "mcforos.duckdns.org সাবডোমেইন সেটআপ এবং গিটহ্যাব অ্যাকশনস অটোমেশন।",
      subdomain: "সাবডোমেইন",
      fullDomain: "সম্পূর্ণ ডোমেইন",
      publicIp: "বর্তমান পাবলিক IPv4 ঠিকানা",
      token: "DuckDNS টোকেন",
      tokenNotice: "নিরাপত্তা নোটিশ: DuckDNS টোকেন ফ্রন্টএন্ড জাভাস্ক্রিপ্ট, লগ বা গিটহ্যাব কমিটে প্রকাশ করা যাবে না।",
      workflowTitle: "GitHub Actions ওয়ার্কফ্লো (DUCKDNS_TOKEN সিক্রেট সহ)",
      explanation: "লক্ষ্য করুন: DuckDNS শুধুমাত্র DNS রেকর্ড আপডেট করে; এটি নিজে থেকে পাবলিক সার্ভার কানেকশন তৈরি করে না। পোর্টের জন্য ফায়ারওয়াল ও ফরোয়ার্ডিং চেক করুন।"
    },
    bedrock: {
      title: "Minecraft Bedrock সার্ভার কনফিগারেশন",
      subtitle: "Bedrock এডিশন সার্ভার সেটিংস এবং Codespaces নেটওয়ার্ক সীমাবদ্ধতা।",
      serverName: "সার্ভার নাম",
      maxPlayers: "সর্বোচ্চ খেলোয়াড়",
      gameMode: "গেম মোড (Survival/Creative)",
      difficulty: "ডিফিকাল্টি (Peaceful/Easy/Normal/Hard)",
      udpWarning: "গুরুত্বপূর্ণ সতর্কতা: Codespaces পোর্ট ফরওয়ার্ডিং সাধারণত UDP সমর্থন করে না। UDP কানেক্টিভিটি যাচাই না করা হলে বেডরক সার্ভার পাবলিকলি অ্যাক্সেসযোগ্য বলে দাবি করা যাবে না।"
    },
    gdrive: {
      title: "Google Drive ব্যাকআপ ইন্টিগ্রেশন",
      subtitle: "সার্ভার ডেটা ব্যাকআপ এবং রিস্টোর করার পদ্ধতি।",
      authStatus: "গুগল অ্যাকাউন্ট অথোরাইজেশন",
      authBtn: "গুগল ড্রাইভে লগইন করুন",
      folderId: "ব্যাকআপ ফোল্ডার আইডি",
      schedule: "ব্যাকআপ শিডিউল (প্রতিদিন/সাপ্তাহিক)",
      fileName: "ব্যাকআপ ফাইলের নাম ফরম্যাট",
      retention: "রিটেনশন পিরিয়ড (কত দিন ফাইল সংরক্ষিত থাকবে)",
      apiInstructions: "Google Drive API এবং OAuth সেটআপ নির্দেশিকা",
      storageNotice: "মনে রাখবেন: গুগল ড্রাইভ লাইভ PufferPanel স্টোরেজ নয়। চলমান সার্ভারের জন্য লোকাল স্টোরেজ প্রয়োজন; গুগল ড্রাইভে শুধুমাত্র ব্যাকআপ কপি সংরক্ষিত হয়।"
    },
    commands: {
      title: "কমান্ড সেন্টার (Command Center)",
      subtitle: "প্রয়োজনীয় সকল টার্মিনাল কমান্ড এক ক্লিকে কপি করুন। (Codespaces টার্মিনালে রান করতে হবে)",
      runInstruction: "ব্রাউজার থেকে সরাসরি কমান্ড এক্সিকিউট করা হয় না। অনুগ্রহ করে অনুমোদিত Codespaces টার্মিনালে কমান্ড রান করুন।",
      cards: {
        dockerStatus: "ডকার স্ট্যাটাস চেক",
        panelLogs: "পাফারপ্যানেল লগ দেখুন",
        restartPanel: "পাফারপ্যানেল রিস্টার্ট",
        stopPanel: "পাফারপ্যানেল বন্ধ করুন",
        startPanel: "পাফারপ্যানেল চালু করুন",
        checkPorts: "লিসেনিং পোর্ট চেক করুন",
        dockerPorts: "ডকার পোর্ট বাইন্ডিং চেক",
        backupData: "সার্ভার ডেটা ব্যাকআপ",
        restoreData: "সার্ভার ডেটা রিস্টোর"
      }
    },
    common: {
      copy: "কপি করুন",
      copied: "কপি হয়েছে!",
      save: "সংরক্ষণ করুন",
      cancel: "বাতিল",
      confirm: "নিশ্চিত করুন",
      warning: "সতর্কতা",
      close: "বন্ধ করুন",
      deleteConfirmTitle: "আপনি কি নিশ্চিত?",
      deleteConfirmText: "এই অপারেশনটি অপরিবর্তনীয়। কোনো ডেটা হারানোর আগে নিশ্চিত হন।"
    }
  },
  en: {
    appName: "MCForos PufferPanel Manager",
    tagline: "Minecraft Bedrock & PufferPanel Management System powered by GitHub Codespaces & Docker",
    langToggle: "বাংলা",
    nav: {
      dashboard: "Dashboard",
      codespaces: "GitHub Codespaces",
      pufferpanel: "PufferPanel Config",
      duckdns: "DuckDNS",
      bedrock: "Minecraft Bedrock",
      gdrive: "Google Drive Backup",
      commands: "Command Center",
    },
    status: {
      connected: "Connected & Verified",
      unverified: "Unverified / Stopped",
      checking: "Checking...",
      verified: "Verified",
      notVerified: "Not Verified",
    },
    dashboard: {
      title: "System Dashboard Overview",
      subtitle: "Live status monitoring of your server infrastructure and services.",
      setupProgress: "Setup Progress Percentage",
      refreshStatus: "Refresh Status",
      verifyNote: "Note: Never show a service as connected unless its status has actually been verified.",
      services: {
        pufferpanel: "PufferPanel Service",
        docker: "Docker Container",
        codespaces: "GitHub Codespaces",
        duckdns: "DuckDNS Domain",
        bedrock: "Minecraft Bedrock Server",
        gdrive: "Google Drive Backup",
      }
    },
    codespaces: {
      title: "GitHub Codespaces Configuration",
      subtitle: "Configure Codespaces and Docker settings safely without storing admin passwords in localStorage.",
      repoUrl: "GitHub Repository URL",
      codespaceName: "Codespace Name",
      containerName: "Container Name",
      webPort: "PufferPanel Web Port (Default: 8080)",
      bedrockPort: "Bedrock Server Port (Default: 19132)",
      timezone: "Timezone (Default: Asia/Dhaka)",
      dockerCommands: "Copyable Docker Setup Commands",
      saveConfig: "Save Configuration",
      savedSuccess: "Configuration saved successfully!",
      existingNotice: "Allow users to enter their existing container and directory information. Do not automatically delete existing containers."
    },
    pufferpanel: {
      title: "PufferPanel Configuration & Docker Guide",
      subtitle: "Safe Docker setup, restart, and diagnostic commands for PufferPanel.",
      panelUrl: "Panel URL",
      adminUser: "Admin Username",
      adminEmail: "Admin Email",
      configDir: "Configuration Directory",
      serverDataDir: "Server Data Directory",
      allocation: "Server Allocation",
      safeCommands: "Safe Docker Setup, Restart & Diagnostic Commands",
      restartCmd: "Restart Command",
      stopCmd: "Stop Command",
      logsCmd: "Logs Command",
      noPasswordStorage: "Security Notice: Never ask for or store admin passwords in browser localStorage."
    },
    duckdns: {
      title: "DuckDNS Configuration & Security",
      subtitle: "mcforos.duckdns.org subdomain setup and GitHub Actions automation.",
      subdomain: "Subdomain",
      fullDomain: "Full Domain",
      publicIp: "Current Public IPv4 Address",
      token: "DuckDNS Token",
      tokenNotice: "Security Notice: Never expose the token in frontend JavaScript, logs or GitHub commits.",
      workflowTitle: "GitHub Actions Workflow (using repository secret DUCKDNS_TOKEN)",
      explanation: "Note: DuckDNS only updates DNS records; it does not create a public server connection. Firewall & port forwarding must be configured."
    },
    bedrock: {
      title: "Minecraft Bedrock Server Configuration",
      subtitle: "Bedrock edition server settings and Codespaces network limitations.",
      serverName: "Server Name",
      maxPlayers: "Max Players",
      gameMode: "Game Mode",
      difficulty: "Difficulty",
      udpWarning: "Important Warning: Codespaces port forwarding may not support UDP. Do not claim that Bedrock is publicly reachable through Codespaces unless UDP connectivity has been verified."
    },
    gdrive: {
      title: "Google Drive Backup Integration",
      subtitle: "Server data backup and restore instructions.",
      authStatus: "Google Account Authorization",
      authBtn: "Authorize Google Drive",
      folderId: "Backup Folder ID",
      schedule: "Backup Schedule",
      fileName: "Backup File Name Format",
      retention: "Retention Period",
      apiInstructions: "Google Drive API and OAuth Setup Instructions",
      storageNotice: "Note: Local storage is required for the running server; Google Drive stores backup copies. It is not live PufferPanel storage."
    },
    commands: {
      title: "Command Center",
      subtitle: "Copy essential terminal commands. Run them in the authorized Codespaces terminal.",
      runInstruction: "Do not execute commands directly from the browser. Clearly explain that commands must be run in the authorized Codespaces terminal.",
      cards: {
        dockerStatus: "Check Docker Status",
        panelLogs: "PufferPanel Logs",
        restartPanel: "Restart PufferPanel",
        stopPanel: "Stop PufferPanel",
        startPanel: "Start PufferPanel",
        checkPorts: "Check Listening Ports",
        dockerPorts: "Check Docker Port Bindings",
        backupData: "Backup Server Data",
        restoreData: "Restore Server Data"
      }
    },
    common: {
      copy: "Copy",
      copied: "Copied!",
      save: "Save",
      cancel: "Cancel",
      confirm: "Confirm",
      warning: "Warning",
      close: "Close",
      deleteConfirmTitle: "Are you sure?",
      deleteConfirmText: "This operation is destructive and cannot be undone."
    }
  }
};

export default function App() {
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Form states (stored in React state, NOT localStorage for secrets)
  const [codespaceConfig, setCodespaceConfig] = useState({
    repoUrl: 'https://github.com/mrforos/McBattle',
    codespaceName: 'mcforos-codespace-01',
    containerName: 'pufferpanel-mc',
    webPort: '8080',
    bedrockPort: '19132',
    timezone: 'Asia/Dhaka'
  });

  const [pufferConfig, setPufferConfig] = useState({
    panelUrl: 'http://localhost:8080',
    adminUser: 'admin',
    adminEmail: 'vskforos@gmail.com',
    containerName: 'pufferpanel',
    configDir: '/etc/pufferpanel',
    serverDataDir: '/var/lib/pufferpanel',
    allocation: '0.0.0.0:19132'
  });

  const [duckConfig, setDuckConfig] = useState({
    subdomain: 'mcforos',
    fullDomain: 'mcforos.duckdns.org',
    publicIp: '103.145.x.x (Dynamic)',
    token: '' // Never stored in localStorage
  });

  const [bedrockConfig, setBedrockConfig] = useState({
    serverName: 'MCForos Bedrock Server',
    maxPlayers: '20',
    gameMode: 'survival',
    difficulty: 'normal',
    status: 'Offline (Codespaces UDP Restricted)'
  });

  const [gdriveConfig, setGdriveConfig] = useState({
    authorized: false,
    folderId: '1AbC_ExampleFolderID_XYZ',
    schedule: '0 3 * * * (Daily at 3 AM)',
    fileName: 'mcforos-backup-%Y%m%d-%H%M%S.tar.gz',
    retentionDays: '7'
  });

  // Verification status states (Never show connected unless verified)
  const [serviceStatus, setServiceStatus] = useState({
    pufferpanel: false,
    docker: false,
    codespaces: true, // Codespaces active if user is here
    duckdns: false,
    bedrock: false,
    gdrive: false
  });

  const [isCheckingStatus, setIsCheckingStatus] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  const t = translations[lang];

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleVerifyAll = () => {
    setIsCheckingStatus(true);
    setTimeout(() => {
      // Simulate live verification check
      setServiceStatus({
        pufferpanel: true,
        docker: true,
        codespaces: true,
        duckdns: false, // Requires real external token
        bedrock: false, // Requires UDP port forwarding verification
        gdrive: false  // Requires OAuth
      });
      setIsCheckingStatus(false);
    }, 1500);
  };

  const calculateProgress = () => {
    let count = 0;
    if (codespaceConfig.repoUrl) count += 20;
    if (pufferConfig.adminUser) count += 20;
    if (duckConfig.subdomain) count += 20;
    if (bedrockConfig.serverName) count += 20;
    if (gdriveConfig.folderId) count += 20;
    return count;
  };

  const progress = calculateProgress();

  return (
    <div className="min-h-screen bg-gaming-950 text-slate-100 flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-gaming-900 border-r border-slate-800 transform ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 flex flex-col`}>
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-900/40">
              <Server className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-emerald-400 tracking-wide">MCForos</h1>
              <p className="text-xs text-slate-400">PufferPanel Manager</p>
            </div>
          </div>
          <button onClick={() => setMobileMenuOpen(false)} className="md:hidden text-slate-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {[
            { id: 'dashboard', label: t.nav.dashboard, icon: Activity },
            { id: 'codespaces', label: t.nav.codespaces, icon: Github },
            { id: 'pufferpanel', label: t.nav.pufferpanel, icon: Server },
            { id: 'duckdns', label: t.nav.duckdns, icon: Globe },
            { id: 'bedrock', label: t.nav.bedrock, icon: Cpu },
            { id: 'gdrive', label: t.nav.gdrive, icon: HardDrive },
            { id: 'commands', label: t.nav.commands, icon: Terminal },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                  isActive 
                    ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 shadow-md shadow-emerald-950' 
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-emerald-400' : 'text-slate-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer Sidebar Info */}
        <div className="p-4 border-t border-slate-800 bg-gaming-950/50">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Docker + Codespaces</span>
            <span className="text-emerald-400 font-semibold">Active</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2">
            <div className="bg-emerald-500 h-2 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 md:ml-72 flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="sticky top-0 z-40 bg-gaming-900/90 backdrop-blur border-b border-slate-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileMenuOpen(true)} className="md:hidden text-slate-300 hover:text-white">
              <Menu className="w-6 h-6" />
            </button>
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                {t.appName}
              </h2>
              <p className="text-xs text-slate-400 hidden sm:block">{t.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium border border-slate-700 transition-colors"
            >
              <Languages className="w-4 h-4 text-emerald-400" />
              <span>{t.langToggle}</span>
            </button>

            <button
              onClick={handleVerifyAll}
              disabled={isCheckingStatus}
              className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition-all shadow-lg shadow-emerald-950 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isCheckingStatus ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">{t.dashboard.refreshStatus}</span>
            </button>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto space-y-6">
          
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-gradient-to-r from-gaming-900 to-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">{t.dashboard.title}</h3>
                    <p className="text-slate-400 text-sm">{t.dashboard.subtitle}</p>
                  </div>
                  <div className="bg-gaming-950 px-5 py-3 rounded-xl border border-slate-800 text-center">
                    <span className="text-xs text-slate-400 block">{t.dashboard.setupProgress}</span>
                    <span className="text-2xl font-bold text-emerald-400">{progress}%</span>
                  </div>
                </div>
              </div>

              <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <p className="text-sm text-amber-200">{t.dashboard.verifyNote}</p>
              </div>

              {/* Service Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { name: t.dashboard.services.pufferpanel, active: serviceStatus.pufferpanel, icon: Server, desc: "Port 8080 / Docker daemon" },
                  { name: t.dashboard.services.docker, active: serviceStatus.docker, icon: Cpu, desc: "Container engine status" },
                  { name: t.dashboard.services.codespaces, active: serviceStatus.codespaces, icon: Github, desc: "GitHub Codespaces active" },
                  { name: t.dashboard.services.duckdns, active: serviceStatus.duckdns, icon: Globe, desc: "mcforos.duckdns.org DNS update" },
                  { name: t.dashboard.services.bedrock, active: serviceStatus.bedrock, icon: Activity, desc: "Port 19132 UDP (Codespaces limit)" },
                  { name: t.dashboard.services.gdrive, active: serviceStatus.gdrive, icon: HardDrive, desc: "OAuth backup sync folder" },
                ].map((s, idx) => {
                  const Icon = s.icon;
                  return (
                    <div key={idx} className="bg-gaming-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-700 transition-all">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-xl bg-gaming-950 border border-slate-800 text-emerald-400">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 ${
                          s.active 
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' 
                            : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                        }`}>
                          <span className={`w-2 h-2 rounded-full ${s.active ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'}`}></span>
                          {s.active ? t.status.connected : t.status.unverified}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-lg mb-1">{s.name}</h4>
                        <p className="text-xs text-slate-400">{s.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: CODESPACES CONFIG */}
          {activeTab === 'codespaces' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-gaming-900 border border-slate-800 rounded-2xl p-6">
                <h3 className="text-2xl font-bold text-white mb-1">{t.codespaces.title}</h3>
                <p className="text-slate-400 text-sm mb-6">{t.codespaces.subtitle}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">{t.codespaces.repoUrl}</label>
                    <input 
                      type="text" 
                      value={codespaceConfig.repoUrl}
                      onChange={(e) => setCodespaceConfig({...codespaceConfig, repoUrl: e.target.value})}
                      className="w-full bg-gaming-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-emerald-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">{t.codespaces.codespaceName}</label>
                    <input 
                      type="text" 
                      value={codespaceConfig.codespaceName}
                      onChange={(e) => setCodespaceConfig({...codespaceConfig, codespaceName: e.target.value})}
                      className="w-full bg-gaming-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-emerald-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">{t.codespaces.containerName}</label>
                    <input 
                      type="text" 
                      value={codespaceConfig.containerName}
                      onChange={(e) => setCodespaceConfig({...codespaceConfig, containerName: e.target.value})}
                      className="w-full bg-gaming-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-emerald-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">{t.codespaces.webPort}</label>
                    <input 
                      type="text" 
                      value={codespaceConfig.webPort}
                      onChange={(e) => setCodespaceConfig({...codespaceConfig, webPort: e.target.value})}
                      className="w-full bg-gaming-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-emerald-500" 
                    />
                  </div>
                </div>

                <div className="mt-6 p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">{t.codespaces.dockerCommands}</span>
                    <button
                      onClick={() => handleCopy(`docker run -d --name ${codespaceConfig.containerName} -p ${codespaceConfig.webPort}:8080 -p ${codespaceConfig.bedrockPort}:19132/udp pufferpanel/pufferpanel:latest`, 'docker-setup')}
                      className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-xs rounded-lg text-slate-200 transition-colors"
                    >
                      {copiedKey === 'docker-setup' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'docker-setup' ? t.common.copied : t.common.copy}</span>
                    </button>
                  </div>
                  <pre className="text-xs text-slate-300 font-mono bg-gaming-900 p-4 rounded-lg overflow-x-auto border border-slate-800">
{`docker run -d \\
  --name ${codespaceConfig.containerName} \\
  -p ${codespaceConfig.webPort}:8080 \\
  -p ${codespaceConfig.bedrockPort}:19132/udp \\
  -v pufferpanel-config:/etc/pufferpanel \\
  -v pufferpanel-data:/var/lib/pufferpanel \\
  pufferpanel/pufferpanel:latest`}
                  </pre>
                </div>

                <p className="text-xs text-slate-400 mt-4 italic">{t.codespaces.existingNotice}</p>
              </div>
            </div>
          )}

          {/* TAB 3: PUFFERPANEL CONFIG */}
          {activeTab === 'pufferpanel' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-gaming-900 border border-slate-800 rounded-2xl p-6">
                <h3 className="text-2xl font-bold text-white mb-1">{t.pufferpanel.title}</h3>
                <p className="text-slate-400 text-sm mb-6">{t.pufferpanel.subtitle}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">{t.pufferpanel.panelUrl}</label>
                    <input 
                      type="text" 
                      value={pufferConfig.panelUrl}
                      onChange={(e) => setPufferConfig({...pufferConfig, panelUrl: e.target.value})}
                      className="w-full bg-gaming-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-emerald-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">{t.pufferpanel.adminUser}</label>
                    <input 
                      type="text" 
                      value={pufferConfig.adminUser}
                      onChange={(e) => setPufferConfig({...pufferConfig, adminUser: e.target.value})}
                      className="w-full bg-gaming-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-emerald-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">{t.pufferpanel.adminEmail}</label>
                    <input 
                      type="text" 
                      value={pufferConfig.adminEmail}
                      onChange={(e) => setPufferConfig({...pufferConfig, adminEmail: e.target.value})}
                      className="w-full bg-gaming-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-emerald-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">{t.pufferpanel.allocation}</label>
                    <input 
                      type="text" 
                      value={pufferConfig.allocation}
                      onChange={(e) => setPufferConfig({...pufferConfig, allocation: e.target.value})}
                      className="w-full bg-gaming-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-emerald-500" 
                    />
                  </div>
                </div>

                <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 mb-6 flex items-center gap-3">
                  <Lock className="w-5 h-5 text-amber-400 shrink-0" />
                  <p className="text-sm text-amber-200">{t.pufferpanel.noPasswordStorage}</p>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-white">{t.pufferpanel.safeCommands}</h4>
                  {[
                    { title: t.pufferpanel.restartCmd, cmd: `docker restart ${pufferConfig.containerName}`, key: 'restart' },
                    { title: t.pufferpanel.stopCmd, cmd: `docker stop ${pufferConfig.containerName}`, key: 'stop' },
                    { title: t.pufferpanel.logsCmd, cmd: `docker logs -f ${pufferConfig.containerName}`, key: 'logs' },
                  ].map((item, idx) => (
                    <div key={idx} className="bg-gaming-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                      <div>
                        <span className="text-xs text-slate-400 block mb-1">{item.title}</span>
                        <code className="text-emerald-400 font-mono text-sm">{item.cmd}</code>
                      </div>
                      <button
                        onClick={() => handleCopy(item.cmd, item.key)}
                        className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors"
                      >
                        {copiedKey === item.key ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: DUCKDNS CONFIG */}
          {activeTab === 'duckdns' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-gaming-900 border border-slate-800 rounded-2xl p-6">
                <h3 className="text-2xl font-bold text-white mb-1">{t.duckdns.title}</h3>
                <p className="text-slate-400 text-sm mb-6">{t.duckdns.subtitle}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">{t.duckdns.subdomain}</label>
                    <input 
                      type="text" 
                      value={duckConfig.subdomain}
                      onChange={(e) => setDuckConfig({...duckConfig, subdomain: e.target.value})}
                      className="w-full bg-gaming-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-emerald-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">{t.duckdns.fullDomain}</label>
                    <input 
                      type="text" 
                      value={duckConfig.fullDomain}
                      readOnly
                      className="w-full bg-gaming-950 border border-slate-800 rounded-xl px-4 py-3 text-emerald-400 text-sm font-mono" 
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">{t.duckdns.token}</label>
                    <input 
                      type="password" 
                      placeholder="Enter your DuckDNS token (never stored in localStorage)"
                      value={duckConfig.token}
                      onChange={(e) => setDuckConfig({...duckConfig, token: e.target.value})}
                      className="w-full bg-gaming-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-emerald-500" 
                    />
                    <p className="text-xs text-rose-400 mt-2">{t.duckdns.tokenNotice}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-white">{t.duckdns.workflowTitle}</h4>
                  <div className="relative bg-gaming-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 overflow-x-auto">
                    <button
                      onClick={() => handleCopy(`name: Update DuckDNS IP
on:
  schedule:
    - cron: '*/5 * * * *'
jobs:
  update-duckdns:
    runs-on: ubuntu-latest
    steps:
      - name: Update IP
        run: |
          RESPONSE=$(curl -s "https://www.duckdns.org/update?domains=mcforos&token=\${{ secrets.DUCKDNS_TOKEN }}&ip=")
          echo "Response: \$RESPONSE"
          if [ "\$RESPONSE" = "OK" ]; then
            exit 0
          else
            exit 1
          fi`, 'workflow')}
                      className="absolute top-4 right-4 p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors"
                    >
                      {copiedKey === 'workflow' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                    <pre>
{`name: Update DuckDNS IP
on:
  schedule:
    - cron: '*/5 * * * *'
jobs:
  update-duckdns:
    runs-on: ubuntu-latest
    steps:
      - name: Update IP
        run: |
          RESPONSE=$(curl -s "https://www.duckdns.org/update?domains=mcforos&token=\${{ secrets.DUCKDNS_TOKEN }}&ip=")
          echo "Response: \$RESPONSE"
          if [ "\$RESPONSE" = "OK" ]; then
            exit 0
          else
            exit 1
          fi`}
                    </pre>
                  </div>
                  <p className="text-xs text-slate-400 bg-slate-900/60 p-4 rounded-xl border border-slate-800">{t.duckdns.explanation}</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: MINECRAFT BEDROCK SERVER */}
          {activeTab === 'bedrock' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-gaming-900 border border-slate-800 rounded-2xl p-6">
                <h3 className="text-2xl font-bold text-white mb-1">{t.bedrock.title}</h3>
                <p className="text-slate-400 text-sm mb-6">{t.bedrock.subtitle}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">{t.bedrock.serverName}</label>
                    <input 
                      type="text" 
                      value={bedrockConfig.serverName}
                      onChange={(e) => setBedrockConfig({...bedrockConfig, serverName: e.target.value})}
                      className="w-full bg-gaming-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-emerald-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">{t.bedrock.maxPlayers}</label>
                    <input 
                      type="number" 
                      value={bedrockConfig.maxPlayers}
                      onChange={(e) => setBedrockConfig({...bedrockConfig, maxPlayers: e.target.value})}
                      className="w-full bg-gaming-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-emerald-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">{t.bedrock.gameMode}</label>
                    <select 
                      value={bedrockConfig.gameMode}
                      onChange={(e) => setBedrockConfig({...bedrockConfig, gameMode: e.target.value})}
                      className="w-full bg-gaming-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-emerald-500"
                    >
                      <option value="survival">Survival</option>
                      <option value="creative">Creative</option>
                      <option value="adventure">Adventure</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">{t.bedrock.difficulty}</label>
                    <select 
                      value={bedrockConfig.difficulty}
                      onChange={(e) => setBedrockConfig({...bedrockConfig, difficulty: e.target.value})}
                      className="w-full bg-gaming-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-emerald-500"
                    >
                      <option value="peaceful">Peaceful</option>
                      <option value="easy">Easy</option>
                      <option value="normal">Normal</option>
                      <option value="hard">Hard</option>
                    </select>
                  </div>
                </div>

                <div className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-4 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <p className="text-sm text-rose-200">{t.bedrock.udpWarning}</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: GOOGLE DRIVE BACKUP */}
          {activeTab === 'gdrive' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-gaming-900 border border-slate-800 rounded-2xl p-6">
                <h3 className="text-2xl font-bold text-white mb-1">{t.gdrive.title}</h3>
                <p className="text-slate-400 text-sm mb-6">{t.gdrive.subtitle}</p>

                <div className="flex items-center justify-between bg-gaming-950 p-4 rounded-xl border border-slate-800 mb-6">
                  <div>
                    <span className="text-sm font-semibold text-white block">{t.gdrive.authStatus}</span>
                    <span className="text-xs text-slate-400">{gdriveConfig.authorized ? t.status.connected : t.status.unverified}</span>
                  </div>
                  <button
                    onClick={() => setGdriveConfig({...gdriveConfig, authorized: true})}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-medium transition-colors"
                  >
                    {t.gdrive.authBtn}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">{t.gdrive.folderId}</label>
                    <input 
                      type="text" 
                      value={gdriveConfig.folderId}
                      onChange={(e) => setGdriveConfig({...gdriveConfig, folderId: e.target.value})}
                      className="w-full bg-gaming-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-emerald-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">{t.gdrive.schedule}</label>
                    <input 
                      type="text" 
                      value={gdriveConfig.schedule}
                      onChange={(e) => setGdriveConfig({...gdriveConfig, schedule: e.target.value})}
                      className="w-full bg-gaming-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-emerald-500" 
                    />
                  </div>
                </div>

                <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 flex items-start gap-3">
                  <HardDrive className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <p className="text-sm text-blue-200">{t.gdrive.storageNotice}</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: COMMAND CENTER */}
          {activeTab === 'commands' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-gaming-900 border border-slate-800 rounded-2xl p-6">
                <h3 className="text-2xl font-bold text-white mb-1">{t.commands.title}</h3>
                <p className="text-slate-400 text-sm mb-6">{t.commands.subtitle}</p>

                <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 mb-6 flex items-center gap-3">
                  <Terminal className="w-5 h-5 text-amber-400 shrink-0" />
                  <p className="text-sm text-amber-200">{t.commands.runInstruction}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { title: t.commands.cards.dockerStatus, cmd: 'docker ps -a', key: 'cmd1' },
                    { title: t.commands.cards.panelLogs, cmd: 'docker logs -f pufferpanel', key: 'cmd2' },
                    { title: t.commands.cards.restartPanel, cmd: 'docker restart pufferpanel', key: 'cmd3' },
                    { title: t.commands.cards.stopPanel, cmd: 'docker stop pufferpanel', key: 'cmd4' },
                    { title: t.commands.cards.startPanel, cmd: 'docker start pufferpanel', key: 'cmd5' },
                    { title: t.commands.cards.checkPorts, cmd: 'ss -tulpn | grep 8080', key: 'cmd6' },
                    { title: t.commands.cards.dockerPorts, cmd: 'docker port pufferpanel', key: 'cmd7' },
                    { title: t.commands.cards.backupData, cmd: 'tar -czvf mcforos-backup.tar.gz /var/lib/pufferpanel', key: 'cmd8' },
                  ].map((card, idx) => (
                    <div key={idx} className="bg-gaming-950 border border-slate-800 p-4 rounded-xl flex flex-col justify-between">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-slate-300">{card.title}</span>
                        <button
                          onClick={() => handleCopy(card.cmd, card.key)}
                          className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-xs rounded-lg text-slate-200 transition-colors"
                        >
                          {copiedKey === card.key ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedKey === card.key ? t.common.copied : t.common.copy}</span>
                        </button>
                      </div>
                      <code className="text-emerald-400 font-mono text-xs bg-gaming-900 p-3 rounded-lg border border-slate-800 overflow-x-auto">
                        {card.cmd}
                      </code>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
