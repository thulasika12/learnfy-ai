import { useState } from "react";
import toast from "react-hot-toast";
import { FiUser, FiBell, FiShield, FiLogOut } from "react-icons/fi";

import { useAuth } from "../../hooks/useAuth";
import { updateProfile } from "../../services/api";
import Card from "../../components/Card";
import Button from "../../components/Button";

export default function Settings() {
  const { user, updateUserCache, logout } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [saving, setSaving] = useState(false);
  const [notifications, setNotifications] = useState({ email: true, aiTips: true, groupActivity: false });

  const handleSaveName = async () => {
    setSaving(true);
    try {
      const res = await updateProfile({ name });
      updateUserCache(res.data);
      toast.success("Name updated");
    } catch (err) {
      toast.error(err.response?.data?.detail || "Could not save changes");
    } finally {
      setSaving(false);
    }
  };

  const toggle = (key) => setNotifications((n) => ({ ...n, [key]: !n[key] }));

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="page-title">Settings</h1>

      <Card>
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <FiUser /> Account Details
        </h3>
        <label className="text-sm font-medium text-slate-600 mb-1 block">Full Name</label>
        <input className="input-field mb-3" value={name} onChange={(e) => setName(e.target.value)} />
        <label className="text-sm font-medium text-slate-600 mb-1 block">Email</label>
        <input className="input-field mb-4 bg-slate-100" value={user?.email} disabled />
        <Button onClick={handleSaveName} loading={saving}>
          Save Changes
        </Button>
      </Card>

      <Card>
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <FiBell /> Notification Preferences
        </h3>
        <div className="space-y-3">
          {[
            { key: "email", label: "Email notifications" },
            { key: "aiTips", label: "AI study tips & reminders" },
            { key: "groupActivity", label: "Study group activity alerts" },
          ].map((item) => (
            <label key={item.key} className="flex items-center justify-between text-sm text-slate-600">
              {item.label}
              <input
                type="checkbox"
                checked={notifications[item.key]}
                onChange={() => toggle(item.key)}
                className="w-4 h-4 accent-primary-600"
              />
            </label>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <FiShield /> Privacy & Security
        </h3>
        <p className="text-sm text-slate-500 mb-4">
          Change your password via the "Forgot password" flow from the login page.
        </p>
        <Button variant="secondary" className="text-red-600 border-red-200 hover:bg-red-50" onClick={logout}>
          <FiLogOut /> Log out of this device
        </Button>
      </Card>
    </div>
  );
}
