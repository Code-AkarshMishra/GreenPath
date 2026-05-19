'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Bell, Lock, User, Palette, Database, Shield, LogOut, Save } from 'lucide-react'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('account')
  const [settings, setSettings] = useState({
    healthPriority: 70,
    preferredRoute: 'balanced',
    notifications: {
      aqiAlerts: true,
      trafficAlerts: true,
      constructionAlerts: true,
      healthTips: true,
    },
    privacy: {
      shareData: false,
      publicProfile: false,
    },
  })

  const tabs = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy & Security', icon: Lock },
    { id: 'preferences', label: 'Preferences', icon: Palette },
    { id: 'data', label: 'Data & Storage', icon: Database },
  ]

  const handleToggle = (
    section: 'notifications' | 'privacy',
    key: keyof typeof settings.notifications | keyof typeof settings.privacy
  ) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: !prev[section][key as never],
      },
    }))
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-foreground-secondary">Manage your account and preferences</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="glass rounded-xl p-4 space-y-1 h-fit">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    activeTab === tab.id
                      ? 'bg-primary-glow/10 text-primary-light'
                      : 'text-foreground-secondary hover:text-foreground'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <motion.div
            className="glass rounded-xl p-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            key={activeTab}
          >
            {/* Account Settings */}
            {activeTab === 'account' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-6">Account Settings</h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name</label>
                      <input
                        type="text"
                        defaultValue="Alex Johnson"
                        className="w-full px-4 py-2 rounded-lg bg-background-secondary border border-foreground-tertiary/10 focus:border-primary-glow transition"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Email Address</label>
                      <input
                        type="email"
                        defaultValue="alex@example.com"
                        className="w-full px-4 py-2 rounded-lg bg-background-secondary border border-foreground-tertiary/10 focus:border-primary-glow transition"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Phone Number</label>
                      <input
                        type="tel"
                        defaultValue="+91 98765 43210"
                        className="w-full px-4 py-2 rounded-lg bg-background-secondary border border-foreground-tertiary/10 focus:border-primary-glow transition"
                      />
                    </div>

                    <div className="pt-4 space-y-3">
                      <button className="w-full px-6 py-2 rounded-lg bg-gradient-to-r from-primary-glow to-cyan-light text-background font-semibold hover:shadow-glow-blue transition flex items-center justify-center gap-2">
                        <Save className="w-4 h-4" />
                        Save Changes
                      </button>
                      <button className="w-full px-6 py-2 rounded-lg border border-danger/30 text-danger hover:bg-danger/5 transition flex items-center justify-center gap-2">
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Notifications Settings */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold">Notification Preferences</h2>

                <div className="space-y-4">
                  {Object.entries(settings.notifications).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between p-4 rounded-lg border border-foreground-tertiary/10 hover:border-primary-glow/30 transition">
                      <div>
                        <div className="font-semibold capitalize">
                          {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                        </div>
                        <div className="text-sm text-foreground-secondary">
                          Get notified about {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                        </div>
                      </div>
                      <button
                        onClick={() => handleToggle('notifications', key as keyof typeof settings.notifications)}
                        className={`w-12 h-7 rounded-full transition ${value ? 'bg-success' : 'bg-background-secondary border border-foreground-tertiary/10'}`}
                      >
                        <div className={`w-5 h-5 rounded-full bg-white transition ${value ? 'ml-6' : 'ml-1'}`} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Privacy & Security */}
            {activeTab === 'privacy' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold">Privacy & Security</h2>

                <div className="space-y-4">
                  {Object.entries(settings.privacy).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between p-4 rounded-lg border border-foreground-tertiary/10">
                      <div>
                        <div className="font-semibold capitalize">
                          {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                        </div>
                        <div className="text-sm text-foreground-secondary">
                          {key === 'shareData' && 'Allow anonymous data sharing for research'}
                          {key === 'publicProfile' && 'Make your profile public'}
                        </div>
                      </div>
                      <button
                        onClick={() => handleToggle('privacy', key as keyof typeof settings.privacy)}
                        className={`w-12 h-7 rounded-full transition ${value ? 'bg-success' : 'bg-background-secondary border border-foreground-tertiary/10'}`}
                      >
                        <div className={`w-5 h-5 rounded-full bg-white transition ${value ? 'ml-6' : 'ml-1'}`} />
                      </button>
                    </div>
                  ))}

                  <div className="mt-6 p-4 rounded-lg bg-warning/10 border border-warning/20">
                    <div className="flex items-start gap-3">
                      <Shield className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-sm">Change Password</div>
                        <div className="text-sm text-foreground-secondary mt-1">
                          For security, we recommend changing your password every 3 months
                        </div>
                        <button className="mt-2 text-sm text-primary-light hover:text-primary-glow">
                          Change Password →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Preferences */}
            {activeTab === 'preferences' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold">Route Preferences</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-4">
                      Health Priority: {settings.healthPriority}%
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={settings.healthPriority}
                      onChange={(e) =>
                        setSettings((prev) => ({
                          ...prev,
                          healthPriority: parseInt(e.target.value),
                        }))
                      }
                      className="w-full"
                    />
                    <div className="text-xs text-foreground-secondary mt-2">
                      0 = Prioritize speed, 100 = Prioritize health
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-3">Preferred Route Type</label>
                    <div className="space-y-2">
                      {['fastest', 'healthiest', 'balanced'].map((type) => (
                        <label key={type} className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="radio"
                            name="route"
                            value={type}
                            checked={settings.preferredRoute === type}
                            onChange={(e) =>
                              setSettings((prev) => ({
                                ...prev,
                                preferredRoute: e.target.value,
                              }))
                            }
                            className="w-4 h-4"
                          />
                          <span className="capitalize">{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Data & Storage */}
            {activeTab === 'data' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold">Data & Storage</h2>

                <div className="space-y-4">
                  <div className="p-4 rounded-lg border border-foreground-tertiary/10">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-semibold">Storage Used</div>
                      <div>142 MB / 5 GB</div>
                    </div>
                    <div className="h-2 bg-background-secondary rounded-full overflow-hidden">
                      <div className="h-full w-[28%] bg-gradient-to-r from-primary-glow to-cyan-light" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <button className="w-full px-4 py-2 rounded-lg border border-foreground-tertiary/10 hover:border-primary-glow/50 transition text-left">
                      Download My Data
                    </button>
                    <button className="w-full px-4 py-2 rounded-lg border border-danger/30 hover:bg-danger/5 transition text-left text-danger">
                      Delete Account
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
