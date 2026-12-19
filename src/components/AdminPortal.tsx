import React, { useState, useRef, useEffect } from 'react';
import { Watch, StoreSettings } from '../types/watch';
import { formatPKR, compressImage } from '../services/storeService';
import {
  Lock,
  Unlock,
  Plus,
  Trash2,
  DollarSign,
  CheckCircle,
  XCircle,
  Upload,
  ArrowLeft,
  RefreshCw,
  Edit3,
  Phone,
  Save,
  Check,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';

interface AdminPortalProps {
  watches: Watch[];
  settings: StoreSettings;
  onAddWatch: (newWatch: Watch) => void;
  onUpdateWatch: (updatedWatch: Watch) => void;
  onDeleteWatch: (id: string) => void;
  onUpdatePrice: (id: string, newPrice: number) => void;
  onToggleSold: (id: string) => void;
  onUpdateSettings: (newSettings: StoreSettings) => void;
  onResetDefaults: () => void;
  onExitAdmin: () => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (auth: boolean) => void;
}

// Available luxury preset watch photos generated for the store
const PRESET_WATCH_IMAGES = [
  {
    name: 'Rolex Day-Date 18k Gold',
    path: '/src/assets/images/watch_rolex_daydate_1797569873802.jpg',
  },
  {
    name: 'Audemars Piguet Rose Gold Blue',
    path: '/src/assets/images/watch_patek_nautilus_1797569873542.jpg',
  },
  {
    name: 'Audemars Piguet Yellow Gold',
    path: '/src/assets/images/watch_ap_royaloak_1797569874385.jpg',
  },
  {
    name: 'Cartier Santos Two-Tone',
    path: '/src/assets/images/watch_cartier_santos_1797569875771.jpg',
  },
  {
    name: 'Omega Seamaster Sedna & Blue',
    path: '/src/assets/images/watch_omega_seamaster_1797569876152.jpg',
  },
  {
    name: 'Vacheron Constantin Midnight Blue',
    path: '/src/assets/images/watch_vacheron_patrimony_1797569876305.jpg',
  },
];

export const AdminPortal: React.FC<AdminPortalProps> = ({
  watches,
  settings,
  onAddWatch,
  onUpdateWatch,
  onDeleteWatch,
  onUpdatePrice,
  onToggleSold,
  onUpdateSettings,
  onResetDefaults,
  onExitAdmin,
  isAuthenticated,
  setIsAuthenticated,
}) => {
  // Password screen state
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  // Active view tab in admin
  const [activeTab, setActiveTab] = useState<'inventory' | 'settings'>('inventory');

  // Add / Edit Watch Modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingWatch, setEditingWatch] = useState<Watch | null>(null);

  // Quick price change modal state
  const [quickPriceWatch, setQuickPriceWatch] = useState<Watch | null>(null);
  const [newPriceInput, setNewPriceInput] = useState('');

  // Delete confirmation modal state
  const [deletingWatchId, setDeletingWatchId] = useState<string | null>(null);

  // Form states for Add/Edit
  const [formData, setFormData] = useState({
    name: '',
    brand: 'Rolex',
    price: '',
    referenceNumber: '',
    caseMaterial: '18k Yellow Gold',
    dialColor: 'Champagne Sunburst',
    movement: 'Automatic Calibre',
    condition: 'Brand New / Unworn' as Watch['condition'],
    isSold: false,
    isFeatured: false,
    caseDiameter: '40 mm',
    boxAndPapers: true,
    year: '2025',
    description: '',
    image: PRESET_WATCH_IMAGES[0].path,
  });

  const [customBrand, setCustomBrand] = useState('');
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [isCompressingImage, setIsCompressingImage] = useState(false);
  const [successBanner, setSuccessBanner] = useState<string | null>(null);

  // Settings form
  const [settingsForm, setSettingsForm] = useState({
    whatsappNumber: settings.whatsappNumber,
    whatsappDisplay: settings.whatsappDisplay,
    address: settings.address,
    openingHours: settings.openingHours,
  });
  const [settingsSuccess, setSettingsSuccess] = useState(false);

  // Keep settings form synced when settings change
  useEffect(() => {
    setSettingsForm({
      whatsappNumber: settings.whatsappNumber,
      whatsappDisplay: settings.whatsappDisplay,
      address: settings.address,
      openingHours: settings.openingHours,
    });
  }, [settings]);

  // File input ref for image upload
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Authenticate using password "1234"
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput.trim() === '1234') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Incorrect password. Please enter "1234".');
    }
  };

  // Open Add Modal
  const handleOpenAddModal = () => {
    setEditingWatch(null);
    setCustomBrand('');
    setCustomImageUrl('');
    setFormData({
      name: '',
      brand: 'Rolex',
      price: '',
      referenceNumber: '',
      caseMaterial: '18k Yellow Gold',
      dialColor: 'Champagne Sunburst',
      movement: 'Automatic Movement',
      condition: 'Brand New / Unworn',
      isSold: false,
      isFeatured: false,
      caseDiameter: '40 mm',
      boxAndPapers: true,
      year: '2025',
      description: 'Hand-inspected luxury timepiece ready for viewing in our Burhani Center, M.A. Jinnah Road, Karachi showroom.',
      image: PRESET_WATCH_IMAGES[0].path,
    });
    setShowAddModal(true);
  };

  // Open Edit Modal
  const handleOpenEditModal = (w: Watch) => {
    setEditingWatch(w);
    const isPredefinedBrand = [
      'Rolex', 'Audemars Piguet', 'Patek Philippe', 'Cartier',
      'Omega', 'Vacheron Constantin', 'Richard Mille', 'Hublot',
      'Breitling', 'IWC Schaffhausen'
    ].includes(w.brand);

    if (!isPredefinedBrand) {
      setCustomBrand(w.brand);
    } else {
      setCustomBrand('');
    }

    setFormData({
      name: w.name,
      brand: isPredefinedBrand ? w.brand : 'Other',
      price: w.price.toString(),
      referenceNumber: w.referenceNumber,
      caseMaterial: w.caseMaterial,
      dialColor: w.dialColor,
      movement: w.movement,
      condition: w.condition,
      isSold: w.isSold,
      isFeatured: !!w.isFeatured,
      caseDiameter: w.caseDiameter || '',
      boxAndPapers: w.boxAndPapers ?? true,
      year: w.year || '',
      description: w.description,
      image: w.image,
    });
    setShowAddModal(true);
  };

  // Handle Save Watch
  const handleSaveWatch = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = parseInt(formData.price.replace(/[^0-9]/g, ''), 10);
    if (!parsedPrice || parsedPrice <= 0) {
      alert('Please enter a valid price in PKR.');
      return;
    }
    if (!formData.name.trim()) {
      alert('Please enter a watch name.');
      return;
    }

    const finalBrand =
      formData.brand === 'Other' && customBrand.trim()
        ? customBrand.trim()
        : formData.brand;

    if (editingWatch) {
      const updated: Watch = {
        ...editingWatch,
        name: formData.name.trim(),
        brand: finalBrand,
        price: parsedPrice,
        referenceNumber: formData.referenceNumber.trim() || 'N/A',
        caseMaterial: formData.caseMaterial,
        dialColor: formData.dialColor,
        movement: formData.movement,
        condition: formData.condition,
        isSold: formData.isSold,
        isFeatured: formData.isFeatured,
        caseDiameter: formData.caseDiameter,
        boxAndPapers: formData.boxAndPapers,
        year: formData.year,
        description: formData.description,
        image: formData.image,
      };
      onUpdateWatch(updated);
      setSuccessBanner(`Updated "${updated.name}" successfully! Saved to store catalog.`);
    } else {
      const newWatch: Watch = {
        id: `rk-watch-${Date.now()}`,
        name: formData.name.trim(),
        brand: finalBrand,
        price: parsedPrice,
        referenceNumber: formData.referenceNumber.trim() || 'N/A',
        caseMaterial: formData.caseMaterial,
        dialColor: formData.dialColor,
        movement: formData.movement,
        condition: formData.condition,
        isSold: formData.isSold,
        isFeatured: formData.isFeatured,
        caseDiameter: formData.caseDiameter,
        boxAndPapers: formData.boxAndPapers,
        year: formData.year,
        description: formData.description || 'Authentic luxury timepiece available at Shop No. 61, Burhani Center, M.A. Jinnah Road, Karachi.',
        image: formData.image,
        createdAt: new Date().toISOString(),
      };
      onAddWatch(newWatch);
      setSuccessBanner(`Successfully published "${newWatch.name}"! Customers can now view it live on the main storefront.`);
    }
    setShowAddModal(false);
    setTimeout(() => {
      setSuccessBanner(null);
    }, 10000);
  };

  // Handle Image Upload from mobile phone camera or gallery with automatic canvas compression
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsCompressingImage(true);
      try {
        const compressed = await compressImage(file, 800, 0.8);
        setFormData((prev) => ({ ...prev, image: compressed }));
      } catch (err) {
        console.error('Failed to compress image:', err);
        // Fallback to FileReader
        const reader = new FileReader();
        reader.onloadend = () => {
          if (typeof reader.result === 'string') {
            setFormData((prev) => ({ ...prev, image: reader.result as string }));
          }
        };
        reader.readAsDataURL(file);
      } finally {
        setIsCompressingImage(false);
      }
    }
  };

  // Handle Quick Price Update
  const handleQuickPriceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickPriceWatch) return;
    const priceNum = parseInt(newPriceInput.replace(/[^0-9]/g, ''), 10);
    if (!priceNum || priceNum <= 0) {
      alert('Please enter a valid price in PKR');
      return;
    }
    onUpdatePrice(quickPriceWatch.id, priceNum);
    setQuickPriceWatch(null);
  };

  // Handle Settings Save
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings({
      ...settings,
      whatsappNumber: settingsForm.whatsappNumber,
      whatsappDisplay: settingsForm.whatsappDisplay,
      address: settingsForm.address,
      openingHours: settingsForm.openingHours,
    });
    setSettingsSuccess(true);
    setTimeout(() => setSettingsSuccess(false), 3000);
  };

  // Total inventory stats
  const totalWatches = watches.length;
  const soldWatches = watches.filter((w) => w.isSold).length;
  const availableWatches = totalWatches - soldWatches;
  const totalInventoryPKR = watches
    .filter((w) => !w.isSold)
    .reduce((acc, curr) => acc + curr.price, 0);

  // If not authenticated, render Password Gate Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-[#0b142c] rounded-3xl border border-[#d4af37]/35 p-6 sm:p-8 shadow-2xl shadow-black relative overflow-hidden">
          {/* Gold highlight line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />

          <div className="text-center mb-6">
            <div className="w-14 h-14 rounded-2xl bg-[#070d1e] border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] mx-auto mb-3 shadow-inner">
              <Lock className="w-7 h-7" />
            </div>
            <h2 className="font-['Cinzel'] text-xl sm:text-2xl font-bold text-slate-100">
              Shop Owner Portal
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Rehan Khatri Watches · Karachi Mobile Admin
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Admin Password (Default: 1234)
              </label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter password"
                autoFocus
                className="w-full h-12 px-4 rounded-xl bg-[#070d1e] border border-slate-700 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-slate-100 text-center tracking-widest text-lg outline-none font-mono"
              />
            </div>

            {authError && (
              <div className="p-3 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#b89122] hover:from-[#e8c766] hover:to-[#c59b27] text-[#070d1e] font-bold text-sm tracking-wide shadow-lg shadow-[#d4af37]/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <Unlock className="w-4 h-4" />
              <span>Unlock Admin Panel</span>
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-slate-800 text-center">
            <button
              onClick={onExitAdmin}
              className="text-xs text-slate-400 hover:text-[#d4af37] transition-colors flex items-center justify-center gap-1.5 mx-auto"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Public Watch Store</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated Admin Dashboard
  return (
    <div className="min-h-screen pb-24 bg-[#070d1e] text-slate-100">
      {/* Top Mobile-Friendly Admin Bar */}
      <div className="sticky top-0 z-30 bg-[#0b142c]/95 backdrop-blur-md border-b border-[#d4af37]/20 px-4 sm:px-6 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={onExitAdmin}
              className="p-1.5 rounded-lg bg-[#070d1e] text-slate-300 hover:text-white border border-slate-800"
              title="Return to Storefront"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <span className="font-['Cinzel'] text-sm sm:text-base font-bold text-[#faebb5]">
                Rehan Khatri Admin
              </span>
              <span className="text-[10px] text-slate-400 block">
                Karachi Mobile Manager
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onExitAdmin}
              className="px-3 py-1.5 rounded-lg bg-[#070d1e] border border-[#d4af37]/30 text-xs font-medium text-[#faebb5] hover:bg-[#101c3d] flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">View Storefront</span>
              <span className="sm:hidden">Store</span>
            </button>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="p-1.5 rounded-lg bg-rose-950/40 text-rose-300 border border-rose-800/40 text-xs hover:bg-rose-900/50"
              title="Lock Admin"
            >
              <Lock className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-5 space-y-6">
        {/* Mobile Navigation Tabs (Inventory vs Store Settings) */}
        <div className="flex items-center gap-2 p-1 bg-[#0b142c] rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('inventory')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 ${
              activeTab === 'inventory'
                ? 'bg-gradient-to-r from-[#d4af37] to-[#b89122] text-[#070d1e] shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>Watch Catalog ({watches.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 ${
              activeTab === 'settings'
                ? 'bg-gradient-to-r from-[#d4af37] to-[#b89122] text-[#070d1e] shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Shop & WhatsApp Info</span>
          </button>
        </div>

        {/* INVENTORY TAB */}
        {activeTab === 'inventory' && (
          <div className="space-y-6">
            {/* Live Success Banner */}
            {successBanner && (
              <div className="p-4 rounded-xl bg-emerald-950/90 border border-emerald-500/50 text-emerald-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg">
                <div className="flex items-center gap-2.5">
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span className="text-xs sm:text-sm font-medium">{successBanner}</span>
                </div>
                <button
                  onClick={onExitAdmin}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs whitespace-nowrap shadow-sm active:scale-95 transition-transform"
                >
                  View on Storefront →
                </button>
              </div>
            )}

            {/* KPI Stat Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 bg-[#0b142c] rounded-xl border border-slate-800/80">
                <span className="text-[10px] text-slate-400 block uppercase">Total Stock</span>
                <span className="text-xl font-bold font-mono text-slate-100">{totalWatches}</span>
              </div>
              <div className="p-3.5 bg-[#0b142c] rounded-xl border border-emerald-900/40">
                <span className="text-[10px] text-emerald-400 block uppercase">Available</span>
                <span className="text-xl font-bold font-mono text-emerald-400">{availableWatches}</span>
              </div>
              <div className="p-3.5 bg-[#0b142c] rounded-xl border border-rose-900/40">
                <span className="text-[10px] text-rose-400 block uppercase">Sold / Reserved</span>
                <span className="text-xl font-bold font-mono text-rose-300">{soldWatches}</span>
              </div>
              <div className="p-3.5 bg-[#0b142c] rounded-xl border border-[#d4af37]/30">
                <span className="text-[10px] text-[#e8c766] block uppercase">Live Value (PKR)</span>
                <span className="text-sm sm:text-base font-bold font-mono text-[#faebb5] truncate block">
                  PKR {formatPKR(totalInventoryPKR)}
                </span>
              </div>
            </div>

            {/* Quick Action Button: Add New Watch */}
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <button
                onClick={handleOpenAddModal}
                className="w-full sm:w-auto h-12 px-6 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#b89122] hover:from-[#e8c766] hover:to-[#c59b27] text-[#070d1e] font-bold text-sm tracking-wide shadow-md shadow-[#d4af37]/20 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
              >
                <Plus className="w-5 h-5" />
                <span>Add New Watch to Store</span>
              </button>

              <button
                onClick={() => {
                  if (confirm('Reset catalog back to the 6 initial sample watches?')) {
                    onResetDefaults();
                  }
                }}
                className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1.5 p-2"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset to 6 Sample Watches</span>
              </button>
            </div>

            {/* Watch Inventory List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                <span>Manage watches directly from mobile</span>
                <span>{watches.length} watches</span>
              </div>

              {watches.map((w) => (
                <div
                  key={w.id}
                  className={`p-3.5 sm:p-4 rounded-xl border transition-all ${
                    w.isSold
                      ? 'bg-[#0b142c]/60 border-slate-800'
                      : 'bg-[#0b142c] border-[#d4af37]/25'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Watch Thumbnail */}
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-[#070d1e] shrink-0 border border-slate-800">
                      <img
                        src={w.image}
                        alt={w.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#d4af37] font-['Cinzel']">
                          {w.brand}
                        </span>
                        {w.isSold ? (
                          <span className="px-2 py-0.5 rounded text-[10px] bg-rose-950 text-rose-300 font-semibold border border-rose-800">
                            SOLD
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-950 text-emerald-300 font-semibold border border-emerald-800">
                            AVAILABLE
                          </span>
                        )}
                      </div>

                      <h4 className="text-sm font-semibold text-slate-100 truncate mt-0.5">
                        {w.name}
                      </h4>
                      <p className="text-xs text-slate-400 font-mono">{w.referenceNumber}</p>

                      {/* Current Price in PKR */}
                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="text-base font-bold font-mono text-[#faebb5]">
                          PKR {formatPKR(w.price)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Mobile Action Buttons Bar */}
                  <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2 flex-wrap">
                    {/* Change Price Button */}
                    <button
                      onClick={() => {
                        setQuickPriceWatch(w);
                        setNewPriceInput(w.price.toString());
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#070d1e] border border-[#d4af37]/40 text-xs font-medium text-[#faebb5] hover:bg-[#101c3d] flex items-center gap-1.5 active:scale-95"
                    >
                      <DollarSign className="w-3.5 h-3.5 text-[#d4af37]" />
                      <span>Change Price</span>
                    </button>

                    {/* Toggle Sold Status Button */}
                    <button
                      onClick={() => onToggleSold(w.id)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 active:scale-95 ${
                        w.isSold
                          ? 'bg-emerald-950/60 border-emerald-700/60 text-emerald-300 hover:bg-emerald-900/60'
                          : 'bg-amber-950/40 border-amber-700/50 text-amber-300 hover:bg-amber-900/50'
                      }`}
                    >
                      {w.isSold ? (
                        <>
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>Mark Available</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Mark as Sold</span>
                        </>
                      )}
                    </button>

                    {/* Edit Details */}
                    <button
                      onClick={() => handleOpenEditModal(w)}
                      className="px-2.5 py-1.5 rounded-lg bg-[#070d1e] border border-slate-800 text-xs text-slate-300 hover:text-white"
                      title="Edit watch specs"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>

                    {/* Delete Watch (e.g. Sold watch) */}
                    <button
                      onClick={() => setDeletingWatchId(w.id)}
                      className="px-2.5 py-1.5 rounded-lg bg-rose-950/40 border border-rose-900/50 text-xs text-rose-300 hover:bg-rose-900/50"
                      title="Delete watch"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && (
          <div className="bg-[#0b142c] rounded-2xl border border-[#d4af37]/25 p-5 sm:p-6 space-y-5">
            <div>
              <h3 className="font-['Cinzel'] text-base font-bold text-slate-100">
                Karachi Boutique & WhatsApp Settings
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Configure your phone number so "Order on WhatsApp" buttons go directly to your mobile phone.
              </p>
            </div>

            <form onSubmit={handleSaveSettings} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  WhatsApp Number for Orders (Without + or spaces)
                </label>
                <input
                  type="text"
                  value={settingsForm.whatsappNumber}
                  onChange={(e) =>
                    setSettingsForm((prev) => ({ ...prev, whatsappNumber: e.target.value }))
                  }
                  placeholder="e.g. 92323296015X"
                  className="w-full h-11 px-3 rounded-xl bg-[#070d1e] border border-slate-700 focus:border-[#d4af37] text-slate-100 text-sm font-mono"
                />
                <span className="text-[11px] text-slate-400 mt-0.5 block">
                  Connected to all "Order on WhatsApp" buttons across your store.
                </span>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Display Phone Text
                </label>
                <input
                  type="text"
                  value={settingsForm.whatsappDisplay}
                  onChange={(e) =>
                    setSettingsForm((prev) => ({ ...prev, whatsappDisplay: e.target.value }))
                  }
                  placeholder="e.g. +92 323 296015X"
                  className="w-full h-11 px-3 rounded-xl bg-[#070d1e] border border-slate-700 focus:border-[#d4af37] text-slate-100 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Karachi Showroom Address
                </label>
                <input
                  type="text"
                  value={settingsForm.address}
                  onChange={(e) =>
                    setSettingsForm((prev) => ({ ...prev, address: e.target.value }))
                  }
                  placeholder="Shop No. 61, Street 02, Burhani Center, M.A. Jinnah Road, Karachi"
                  className="w-full h-11 px-3 rounded-xl bg-[#070d1e] border border-slate-700 focus:border-[#d4af37] text-slate-100 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Business Hours
                </label>
                <input
                  type="text"
                  value={settingsForm.openingHours}
                  onChange={(e) =>
                    setSettingsForm((prev) => ({ ...prev, openingHours: e.target.value }))
                  }
                  placeholder="Hours of operation"
                  className="w-full h-11 px-3 rounded-xl bg-[#070d1e] border border-slate-700 focus:border-[#d4af37] text-slate-100 text-sm"
                />
              </div>

              {settingsSuccess && (
                <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Settings saved successfully! WhatsApp links updated.</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#b89122] text-[#070d1e] font-bold text-sm flex items-center justify-center gap-2 shadow-md active:scale-95"
              >
                <Save className="w-4 h-4" />
                <span>Save Store Settings</span>
              </button>
            </form>
          </div>
        )}
      </div>

      {/* QUICK PRICE CHANGE MODAL */}
      {quickPriceWatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-sm bg-[#0b142c] rounded-2xl border border-[#d4af37]/40 p-5 shadow-2xl">
            <h3 className="font-['Cinzel'] text-base font-bold text-slate-100 mb-1">
              Change Watch Price
            </h3>
            <p className="text-xs text-slate-400 mb-4 truncate">
              {quickPriceWatch.name}
            </p>

            <form onSubmit={handleQuickPriceSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  New Price in Pakistani Rupee (PKR)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-mono text-[#d4af37]">
                    PKR
                  </span>
                  <input
                    type="number"
                    value={newPriceInput}
                    onChange={(e) => setNewPriceInput(e.target.value)}
                    placeholder="e.g. 14000000"
                    autoFocus
                    className="w-full h-12 pl-14 pr-3 rounded-xl bg-[#070d1e] border border-slate-700 focus:border-[#d4af37] text-slate-100 font-mono text-lg outline-none"
                  />
                </div>
                {newPriceInput && (
                  <span className="text-xs text-[#faebb5] mt-1 block font-mono">
                    Preview: PKR {formatPKR(parseInt(newPriceInput || '0', 10))}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setQuickPriceWatch(null)}
                  className="flex-1 h-11 rounded-xl bg-[#070d1e] text-slate-300 text-xs font-medium hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 h-11 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#b89122] text-[#070d1e] font-bold text-xs"
                >
                  Update Price
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deletingWatchId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-sm bg-[#0b142c] rounded-2xl border border-rose-600/40 p-5 shadow-2xl text-center">
            <div className="w-12 h-12 rounded-full bg-rose-950 border border-rose-600 flex items-center justify-center text-rose-400 mx-auto mb-3">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="font-['Cinzel'] text-base font-bold text-slate-100 mb-1">
              Delete This Watch?
            </h3>
            <p className="text-xs text-slate-400 mb-5">
              This watch will be removed from your public store catalog.
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setDeletingWatchId(null)}
                className="flex-1 h-11 rounded-xl bg-[#070d1e] text-slate-300 text-xs font-medium hover:bg-slate-800"
              >
                Keep Watch
              </button>
              <button
                onClick={() => {
                  onDeleteWatch(deletingWatchId);
                  setDeletingWatchId(null);
                }}
                className="flex-1 h-11 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs"
              >
                Delete Watch
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD / EDIT WATCH FULL MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-xl bg-[#0b142c] rounded-2xl sm:rounded-3xl border border-[#d4af37]/35 shadow-2xl p-5 sm:p-6 my-auto max-h-[92vh] overflow-y-auto">
            <h3 className="font-['Cinzel'] text-lg font-bold text-slate-100 mb-1">
              {editingWatch ? 'Edit Luxury Watch' : 'Add New Watch to Store'}
            </h3>
            <p className="text-xs text-slate-400 mb-5">
              Will immediately appear in the Karachi online storefront with a working WhatsApp order link.
            </p>

            <form onSubmit={handleSaveWatch} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Watch Model Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g. Rolex Submariner Date 18k Yellow Gold"
                  className="w-full h-11 px-3 rounded-xl bg-[#070d1e] border border-slate-700 focus:border-[#d4af37] text-slate-100 text-sm outline-none"
                />
              </div>

              {/* Brand & Reference */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Brand *
                  </label>
                  <select
                    value={formData.brand}
                    onChange={(e) => setFormData((prev) => ({ ...prev, brand: e.target.value }))}
                    className="w-full h-11 px-3 rounded-xl bg-[#070d1e] border border-slate-700 focus:border-[#d4af37] text-slate-100 text-sm outline-none"
                  >
                    <option value="Rolex">Rolex</option>
                    <option value="Audemars Piguet">Audemars Piguet</option>
                    <option value="Patek Philippe">Patek Philippe</option>
                    <option value="Cartier">Cartier</option>
                    <option value="Omega">Omega</option>
                    <option value="Vacheron Constantin">Vacheron Constantin</option>
                    <option value="Richard Mille">Richard Mille</option>
                    <option value="Hublot">Hublot</option>
                    <option value="Breitling">Breitling</option>
                    <option value="IWC Schaffhausen">IWC Schaffhausen</option>
                    <option value="Other">Other (Custom Brand)</option>
                  </select>
                  {formData.brand === 'Other' && (
                    <input
                      type="text"
                      required
                      value={customBrand}
                      onChange={(e) => setCustomBrand(e.target.value)}
                      placeholder="Enter brand name"
                      className="mt-2 w-full h-10 px-3 rounded-xl bg-[#070d1e] border border-[#d4af37]/50 text-slate-100 text-xs outline-none"
                    />
                  )}
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Reference Number
                  </label>
                  <input
                    type="text"
                    value={formData.referenceNumber}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, referenceNumber: e.target.value }))
                    }
                    placeholder="e.g. Ref. 126618LN"
                    className="w-full h-11 px-3 rounded-xl bg-[#070d1e] border border-slate-700 focus:border-[#d4af37] text-slate-100 text-sm font-mono outline-none"
                  />
                </div>
              </div>

              {/* Price in PKR */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Price in Pakistani Rupee (PKR) *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-mono text-[#d4af37]">
                    PKR
                  </span>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData((prev) => ({ ...prev, price: e.target.value }))}
                    placeholder="e.g. 8500000"
                    className="w-full h-11 pl-14 pr-3 rounded-xl bg-[#070d1e] border border-slate-700 focus:border-[#d4af37] text-slate-100 text-sm font-mono outline-none"
                  />
                </div>
                {formData.price && (
                  <span className="text-xs text-[#faebb5] mt-1 block font-mono">
                    Formatted: PKR {formatPKR(parseInt(formData.price || '0', 10))}
                  </span>
                )}
              </div>

              {/* Case Material & Dial */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Case Material
                  </label>
                  <input
                    type="text"
                    value={formData.caseMaterial}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, caseMaterial: e.target.value }))
                    }
                    placeholder="e.g. 18k Yellow Gold"
                    className="w-full h-11 px-3 rounded-xl bg-[#070d1e] border border-slate-700 text-slate-100 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Dial Color
                  </label>
                  <input
                    type="text"
                    value={formData.dialColor}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, dialColor: e.target.value }))
                    }
                    placeholder="e.g. Deep Blue Sunburst"
                    className="w-full h-11 px-3 rounded-xl bg-[#070d1e] border border-slate-700 text-slate-100 text-xs"
                  />
                </div>
              </div>

              {/* Movement & Condition */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Movement
                  </label>
                  <input
                    type="text"
                    value={formData.movement}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, movement: e.target.value }))
                    }
                    placeholder="e.g. Automatic Calibre 3235"
                    className="w-full h-11 px-3 rounded-xl bg-[#070d1e] border border-slate-700 text-slate-100 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Condition
                  </label>
                  <select
                    value={formData.condition}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        condition: e.target.value as Watch['condition'],
                      }))
                    }
                    className="w-full h-11 px-3 rounded-xl bg-[#070d1e] border border-slate-700 text-slate-100 text-xs"
                  >
                    <option value="Brand New / Unworn">Brand New / Unworn</option>
                    <option value="Pre-Owned Mint">Pre-Owned Mint</option>
                    <option value="Collector Grade">Collector Grade</option>
                  </select>
                </div>
              </div>

              {/* Image Selection (Upload or Presets) */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Watch Photograph
                </label>

                {/* Current Image Preview */}
                <div className="flex items-center gap-3 mb-2 p-2 bg-[#070d1e] rounded-xl border border-slate-800">
                  <div className="w-14 h-14 rounded-lg overflow-hidden bg-black shrink-0 border border-slate-700">
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="w-full h-full object-cover"
                      onError={(e) => ((e.target as HTMLElement).style.display = 'none')}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] text-slate-300 truncate block">
                      Active Image Source
                    </span>
                    <button
                      type="button"
                      disabled={isCompressingImage}
                      onClick={() => fileInputRef.current?.click()}
                      className="mt-1 text-xs text-[#d4af37] hover:underline flex items-center gap-1 font-medium disabled:opacity-50"
                    >
                      <Upload className="w-3 h-3" />
                      <span>{isCompressingImage ? 'Optimizing photo...' : 'Upload Photo from Phone'}</span>
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Optional Custom Image URL input */}
                <div className="mb-3">
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={customImageUrl}
                      onChange={(e) => setCustomImageUrl(e.target.value)}
                      placeholder="Or paste an image web link (https://...)"
                      className="flex-1 h-9 px-3 rounded-lg bg-[#070d1e] border border-slate-700 text-xs text-slate-200 outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (customImageUrl.trim()) {
                          setFormData((prev) => ({ ...prev, image: customImageUrl.trim() }));
                          setCustomImageUrl('');
                        }
                      }}
                      className="px-3 h-9 rounded-lg bg-[#070d1e] border border-[#d4af37]/40 text-xs text-[#faebb5] hover:bg-[#101c3d]"
                    >
                      Apply Link
                    </button>
                  </div>
                </div>

                {/* Preset image picker buttons */}
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 block">Or pick a studio photo:</span>
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                    {PRESET_WATCH_IMAGES.map((preset, idx) => (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => setFormData((prev) => ({ ...prev, image: preset.path }))}
                        className={`w-12 h-12 rounded-lg overflow-hidden border shrink-0 transition-transform ${
                          formData.image === preset.path
                            ? 'border-[#d4af37] scale-105 shadow-md shadow-[#d4af37]/30'
                            : 'border-slate-800 opacity-60 hover:opacity-100'
                        }`}
                        title={preset.name}
                      >
                        <img src={preset.path} alt={preset.name} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Status Toggles */}
              <div className="flex items-center gap-6 pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={formData.isSold}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, isSold: e.target.checked }))
                    }
                    className="w-4 h-4 rounded text-[#d4af37] focus:ring-[#d4af37] bg-[#070d1e] border-slate-700"
                  />
                  <span>Mark as Sold / Reserved</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={formData.isFeatured}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, isFeatured: e.target.checked }))
                    }
                    className="w-4 h-4 rounded text-[#d4af37] focus:ring-[#d4af37] bg-[#070d1e] border-slate-700"
                  />
                  <span>Featured Collection</span>
                </label>
              </div>

              {/* Modal Buttons */}
              <div className="flex items-center gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 h-11 rounded-xl bg-[#070d1e] text-slate-300 text-xs font-medium hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 h-11 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#b89122] text-[#070d1e] font-bold text-xs shadow-md"
                >
                  {editingWatch ? 'Save Changes' : 'Publish Watch to Store'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
