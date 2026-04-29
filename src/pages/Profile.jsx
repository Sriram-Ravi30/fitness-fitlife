import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button, Card, Input } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { useThemeStore, useAuthStore } from '../store/store';
import { useNavigate } from 'react-router-dom';
import { Bell, Lock, LogOut, User, Settings } from 'lucide-react';

export const Profile = () => {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useThemeStore();
  const { logout, user } = useAuthStore();
  const [editMode, setEditMode] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [formData, setFormData] = useState(
    user || {
      name: 'User',
      email: 'user@example.com',
      age: 28,
      height: 180,
      weight: 75,
      goal: 'Build Muscle',
      level: 'Intermediate',
      joinDate: new Date().toISOString().split('T')[0],
    }
  );
  const [notifications, setNotifications] = useState({
    workoutReminders: true,
    nutritionAlerts: true,
    weeklyReport: true,
  });

  const handleSaveProfile = () => {
    setEditMode(false);
    // Save profile data
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold mb-2">Profile</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage your account settings and preferences
        </p>
      </motion.div>

      {/* Profile Card */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
        <Card>
          <div className="flex items-center gap-6 mb-6">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-white text-4xl">
              👤
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold">{formData.name}</h2>
              <p className="text-gray-600 dark:text-gray-400">{formData.email}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Member since {new Date(formData.joinDate).toLocaleDateString()}
              </p>
            </div>
            <Button
              variant="primary"
              onClick={() => setEditMode(!editMode)}
            >
              {editMode ? 'Cancel' : 'Edit'}
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Profile Info */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        <Card>
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <User size={24} />
            Personal Information
          </h3>

          {editMode ? (
            <div className="space-y-4">
              <Input
                label="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              <Input
                label="Age"
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
              />
              <Input
                label="Height (cm)"
                type="number"
                value={formData.height}
                onChange={(e) => setFormData({ ...formData, height: parseInt(e.target.value) })}
              />
              <Input
                label="Weight (kg)"
                type="number"
                step="0.1"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: parseFloat(e.target.value) })}
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Fitness Goal
                </label>
                <select
                  value={formData.goal}
                  onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                  className="input-field"
                >
                  <option>Build Muscle</option>
                  <option>Lose Weight</option>
                  <option>Maintain Fitness</option>
                  <option>Increase Endurance</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Experience Level
                </label>
                <select
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                  className="input-field"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
              <Button
                variant="primary"
                className="w-full"
                onClick={handleSaveProfile}
              >
                Save Changes
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Full Name</p>
                <p className="text-lg font-semibold">{formData.name}</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Email</p>
                <p className="text-lg font-semibold">{formData.email}</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Age</p>
                <p className="text-lg font-semibold">{formData.age}</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Height</p>
                <p className="text-lg font-semibold">{formData.height} cm</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Weight</p>
                <p className="text-lg font-semibold">{formData.weight} kg</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Goal</p>
                <p className="text-lg font-semibold">{formData.goal}</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Level</p>
                <p className="text-lg font-semibold">{formData.level}</p>
              </div>
            </div>
          )}
        </Card>
      </motion.div>

      {/* Settings */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        <Card>
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Settings size={24} />
            Preferences
          </h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-dark-700 rounded-lg">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🌙</span>
                <div>
                  <p className="font-semibold">Dark Mode</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {isDark ? 'Enabled' : 'Disabled'}
                  </p>
                </div>
              </div>
              <Button
                variant={isDark ? 'primary' : 'secondary'}
                onClick={toggleTheme}
              >
                Toggle
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-dark-700 rounded-lg">
              <div className="flex items-center gap-3">
                <Bell size={24} />
                <div>
                  <p className="font-semibold">Notifications</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Manage notification settings
                  </p>
                </div>
              </div>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setSettingsOpen(true)}
              >
                Manage
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-dark-700 rounded-lg">
              <div className="flex items-center gap-3">
                <Lock size={24} />
                <div>
                  <p className="font-semibold">Change Password</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Update your password
                  </p>
                </div>
              </div>
              <Button variant="secondary" size="sm">
                Change
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Logout */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
        <Button
          variant="ghost"
          className="w-full border-2 border-red-500 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20"
          onClick={handleLogout}
        >
          <LogOut size={20} className="inline mr-2" />
          Logout
        </Button>
      </motion.div>

      {/* Notification Settings Modal */}
      <Modal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        title="Notification Settings"
      >
        <div className="space-y-4">
          {Object.entries(notifications).map(([key, value]) => (
            <label key={key} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-dark-700 rounded-lg cursor-pointer">
              <input
                type="checkbox"
                checked={value}
                onChange={(e) =>
                  setNotifications({ ...notifications, [key]: e.target.checked })
                }
                className="w-4 h-4"
              />
              <span className="font-medium">
                {key
                  .replace(/([A-Z])/g, ' $1')
                  .replace(/^./, (str) => str.toUpperCase())}
              </span>
            </label>
          ))}

          <Button
            variant="primary"
            className="w-full"
            onClick={() => setSettingsOpen(false)}
          >
            Save Settings
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default Profile;
