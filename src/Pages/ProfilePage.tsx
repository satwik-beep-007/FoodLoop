import { useState, useEffect } from "react";
import {
  User, Phone, Mail, MapPin, ChevronRight, ShoppingBag, Heart,
  Bell, HelpCircle, LogOut, Shield, CreditCard as Edit3,
  Check, X, Plus, Home, Briefcase, Loader,
} from "lucide-react";
import Header from "../components/Header";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { usersApi, type ApiAddress, type UpdateProfilePayload } from "../api/users";

type ProfileData = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
};

function Avatar({ name, size = 80 }: { name: string; size?: number }) {
  const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div
      className="rounded-full bg-gradient-to-br from-[#4CAF50] to-[#2d7a2d] flex items-center justify-center text-white font-bold shadow-lg"
      style={{ width: size, height: size, fontSize: size * 0.35 }}
    >
      {initials || <User size={size * 0.4} />}
    </div>
  );
}

function EditableField({ label, value, icon, type = "text", onSave }: {
  label: string; value: string; icon: React.ReactNode; type?: string; onSave: (v: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const save = () => { onSave(draft); setEditing(false); };
  const cancel = () => { setDraft(value); setEditing(false); };

  return (
    <div className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0">
      <div className="w-8 h-8 rounded-full bg-[#f0f9f0] flex items-center justify-center flex-shrink-0">
        <span className="text-[#4CAF50]">{icon}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-400 mb-0.5">{label}</p>
        {editing ? (
          <input autoFocus type={type} value={draft} onChange={(e) => setDraft(e.target.value)}
            className="w-full text-sm font-medium text-gray-800 border-b-2 border-[#4CAF50] outline-none bg-transparent pb-0.5" />
        ) : (
          <p className="text-sm font-medium text-gray-800 truncate">
            {value || <span className="text-gray-300">Not set</span>}
          </p>
        )}
      </div>
      <div className="flex items-center gap-1">
        {editing ? (
          <>
            <button onClick={save} className="w-7 h-7 rounded-full bg-[#e8f5e9] flex items-center justify-center hover:bg-[#c8e6c9]">
              <Check size={13} className="text-[#2d7a2d]" />
            </button>
            <button onClick={cancel} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">
              <X size={13} className="text-gray-500" />
            </button>
          </>
        ) : (
          <button onClick={() => setEditing(true)} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center hover:bg-[#e8f5e9]">
            <Edit3 size={12} className="text-gray-400" />
          </button>
        )}
      </div>
    </div>
  );
}

function AddressCard({ addr, onDefault, onDelete }: { addr: ApiAddress; onDefault: (id: string) => void; onDelete: (id: string) => void }) {
  const LabelIcon = addr.label?.toUpperCase() === "HOME" ? Home : Briefcase;
  return (
    <div className={`rounded-2xl border-2 p-4 transition-all ${addr.isDefault ? "border-[#4CAF50] bg-[#f9fdf9]" : "border-gray-100 bg-white"}`}>
      <div className="flex items-start justify-between mb-2">
        <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-bold ${addr.label?.toUpperCase() === "HOME" ? "bg-[#e8f5e9] text-[#2d7a2d]" : "bg-blue-50 text-blue-600"}`}>
          <LabelIcon size={11} /> {addr.label?.toUpperCase()}
        </div>
        <div className="flex items-center gap-2">
          {addr.isDefault ? (
            <span className="text-xs text-[#4CAF50] font-semibold flex items-center gap-1"><Check size={11} /> Default</span>
          ) : (
            <button onClick={() => onDefault(addr.id)} className="text-xs text-gray-400 hover:text-[#2d7a2d]">Set default</button>
          )}
          <button onClick={() => onDelete(addr.id)} className="text-xs text-red-400 hover:text-red-600">Remove</button>
        </div>
      </div>
      <p className="text-sm font-semibold text-gray-800">{addr.fullName}</p>
      <p className="text-xs text-gray-500 mt-0.5">{addr.addressLine1}</p>
      <p className="text-xs text-gray-500">{addr.city}, {addr.state} - {addr.pincode}</p>
    </div>
  );
}

const MENU_ITEMS = [
  { icon: <ShoppingBag size={18} />, label: "My Orders", sub: "Track, return or buy again", href: "/transactions" },
  { icon: <Heart size={18} />, label: "Wishlist", sub: "Your saved products", href: "/wishlist" },
  { icon: <Bell size={18} />, label: "Notifications", sub: "Manage your alerts", href: "#" },
  { icon: <Shield size={18} />, label: "Privacy & Security", sub: "Control your data", href: "#" },
  { icon: <HelpCircle size={18} />, label: "Help & Support", sub: "24/7 customer support", href: "#" },
];

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<ProfileData>({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    phone: "",
    email: user?.email || "",
  });
  const [addresses, setAddresses] = useState<ApiAddress[]>([]);
  const [activeTab, setActiveTab] = useState<"profile" | "addresses">("profile");
  const [saving, setSaving] = useState(false);
  const [addrLoading, setAddrLoading] = useState(false);

  // Load profile + addresses from API
  useEffect(() => {
    usersApi.me().then((p) => {
      setProfile({
        firstName: p.firstName || "",
        lastName: p.lastName || "",
        phone: p.phoneNumber || "",
        email: p.email,
      });
    }).catch((error) => {
      console.warn("Unable to load profile", error);
    });
    setAddrLoading(true);
    usersApi.listAddresses()
      .then(setAddresses)
      .catch((error) => {
        console.warn("Unable to load addresses", error);
      })
      .finally(() => setAddrLoading(false));
  }, []);

  const updateField = (field: keyof ProfileData) => async (value: string) => {
    setProfile((p) => ({ ...p, [field]: value }));
    setSaving(true);
    const payload: UpdateProfilePayload = {};
    if (field === 'firstName') payload.firstName = value;
    else if (field === 'lastName') payload.lastName = value;
    else if (field === 'phone') payload.phoneNumber = value;
    try {
      await usersApi.updateProfile(payload);
    } catch (error) {
      console.warn("Unable to update profile", error);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAddress = async (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    try { await usersApi.deleteAddress(id); } catch {
      usersApi.listAddresses().then(setAddresses).catch((error) => {
        console.warn("Unable to reload addresses", error);
      });
    }
  };

  const setDefaultAddress = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const fullName = [profile.firstName, profile.lastName].filter(Boolean).join(' ') || user?.email || 'User';

  return (
    <div className="min-h-screen bg-[#f5faf5]">
      <Header />
      <div className="max-w-3xl mx-auto px-4 py-6">
        {/* Profile hero */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 mb-4">
          <div className="flex flex-col min-[420px]:flex-row min-[420px]:items-center gap-4 text-center min-[420px]:text-left">
            <div className="relative">
              <Avatar name={fullName} size={72} />
              {saving && (
                <div className="absolute inset-0 flex items-center justify-center rounded-full bg-white/70">
                  <Loader size={16} className="text-[#2d7a2d] animate-spin" />
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-bold text-gray-800 truncate">{fullName}</h2>
              <p className="text-sm text-gray-500 truncate">{profile.email}</p>
              <div className="flex items-center gap-1 mt-1">
                <div className="w-2 h-2 rounded-full bg-[#4CAF50]" />
                <span className="text-xs text-[#4CAF50] font-medium">Active Account</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-1 mb-4 flex">
          {(["profile", "addresses"] as const).map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all duration-200 capitalize ${activeTab === tab ? "bg-[#2d7a2d] text-white shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
              {tab === "profile" ? "Profile Info" : "Addresses"}
            </button>
          ))}
        </div>

        {activeTab === "profile" && (
          <>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-4 mb-4">
              <EditableField label="First Name" value={profile.firstName} icon={<User size={14} />} onSave={updateField("firstName")} />
              <EditableField label="Last Name"  value={profile.lastName}  icon={<User size={14} />} onSave={updateField("lastName")} />
              <EditableField label="Phone Number" value={profile.phone} icon={<Phone size={14} />} type="tel" onSave={updateField("phone")} />
              <EditableField label="Email Address" value={profile.email} icon={<Mail size={14} />} type="email" onSave={() => {}} />
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-4">
              {MENU_ITEMS.map((item, i) => (
                <a key={i} href={item.href} className="flex items-center gap-3 px-4 py-3 hover:bg-[#f9fdf9] transition-colors border-b border-gray-50 last:border-0">
                  <div className="w-9 h-9 rounded-xl bg-[#f0f9f0] flex items-center justify-center flex-shrink-0">
                    <span className="text-[#2d7a2d]">{item.icon}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-700">{item.label}</p>
                    <p className="text-xs text-gray-400">{item.sub}</p>
                  </div>
                  <ChevronRight size={16} className="text-gray-300" />
                </a>
              ))}
            </div>

            <button onClick={handleLogout} className="w-full bg-white rounded-2xl border border-red-100 shadow-sm py-3.5 flex items-center justify-center gap-2 text-red-500 font-semibold hover:bg-red-50 transition-colors">
              <LogOut size={18} /> Sign Out
            </button>
          </>
        )}

        {activeTab === "addresses" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {addrLoading ? (
              <div className="md:col-span-2 flex justify-center py-8">
                <Loader size={24} className="text-[#4CAF50] animate-spin" />
              </div>
            ) : (
              addresses.map((addr) => (
                <AddressCard key={addr.id} addr={addr} onDefault={setDefaultAddress} onDelete={handleDeleteAddress} />
              ))
            )}

            <button className="w-full py-3.5 rounded-2xl border-2 border-dashed border-[#4CAF50] text-[#2d7a2d] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#f0f9f0] transition-colors md:col-span-2">
              <div className="w-6 h-6 rounded-full bg-[#e8f5e9] flex items-center justify-center">
                <Plus size={14} className="text-[#2d7a2d]" />
              </div>
              Add New Address
            </button>

            <div className="bg-[#e8f5e9] rounded-2xl p-3 flex items-start gap-2 md:col-span-2">
              <MapPin size={16} className="text-[#2d7a2d] flex-shrink-0 mt-0.5" />
              <p className="text-xs text-[#2d7a2d]">Your default address will be automatically selected at checkout.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
