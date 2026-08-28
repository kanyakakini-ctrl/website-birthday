import React, { useState, useEffect } from 'react';
import { getBirthdayConfig, saveBirthdayConfig, uploadAsset } from '../services/birthdayApi';
import defaultBirthdayConfig from '../config/birthdayConfig';

export default function Admin() {
  const [config, setConfig] = useState(defaultBirthdayConfig);
  const [activeTab, setActiveTab] = useState('general'); // 'general' | 'messages' | 'photos' | 'gifts'
  const [saveStatus, setSaveStatus] = useState({ state: 'idle', message: '' });
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    async function loadData() {
      const data = await getBirthdayConfig();
      if (data) {
        setConfig(data);
      }
    }
    loadData();
  }, []);

  const handleSave = async () => {
    setSaveStatus({ state: 'saving', message: 'Saving configuration...' });
    const result = await saveBirthdayConfig(config);
    if (result && result.success) {
      setSaveStatus({ state: 'success', message: 'Saved successfully! Changes are live ✨' });
    } else {
      setSaveStatus({ state: 'error', message: 'Failed to save to backend. ' + (result?.message || '') });
    }
    setTimeout(() => {
      setSaveStatus({ state: 'idle', message: '' });
    }, 4000);
  };

  const handlePhotoUpload = async (e, photoIndex) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const result = await uploadAsset(file, 'photo');
    if (result && result.success) {
      const updatedPhotos = [...(config.photos || [])];
      updatedPhotos[photoIndex] = {
        ...updatedPhotos[photoIndex],
        url: result.fileUrl,
      };
      setConfig({ ...config, photos: updatedPhotos });
    } else {
      alert('Upload failed: ' + (result?.message || 'Server error'));
    }
    setUploading(false);
  };

  const handleGiftUpload = async (e, giftIndex) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const result = await uploadAsset(file, 'gift');
    if (result && result.success) {
      const updatedGifts = [...(config.gifts || [])];
      updatedGifts[giftIndex] = {
        ...updatedGifts[giftIndex],
        image: result.fileUrl,
      };
      setConfig({ ...config, gifts: updatedGifts });
    } else {
      alert('Upload failed: ' + (result?.message || 'Server error'));
    }
    setUploading(false);
  };

  return (
    <div className="min-h-screen bg-[#F4F0FB] text-purple-950 p-4 sm:p-8 font-body">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-purple-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-700 via-pink-600 to-rose-500 text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">⚙️</span>
              <h1 className="text-2xl sm:text-3xl font-playful font-bold">Birthday Admin Dashboard</h1>
            </div>
            <p className="text-purple-100 text-sm mt-1">
              Easily customize names, PIN, messages, photos, and gifts
            </p>
          </div>
          <div className="flex gap-2.5">
            <a
              href="/"
              className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-xl font-semibold text-sm transition-all flex items-center gap-1.5"
            >
              <span>👁️</span> View Website
            </a>
            <button
              onClick={handleSave}
              disabled={saveStatus.state === 'saving'}
              className="px-5 py-2 bg-emerald-400 hover:bg-emerald-300 text-purple-950 font-bold rounded-xl text-sm transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
            >
              <span>💾</span> {saveStatus.state === 'saving' ? 'Saving...' : 'Save All Changes'}
            </button>
          </div>
        </div>

        {/* Status Toast */}
        {saveStatus.state !== 'idle' && (
          <div
            className={`p-3 text-center text-sm font-semibold ${
              saveStatus.state === 'success'
                ? 'bg-emerald-100 text-emerald-800'
                : saveStatus.state === 'error'
                ? 'bg-rose-100 text-rose-800'
                : 'bg-purple-100 text-purple-800'
            }`}
          >
            {saveStatus.message}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex border-b border-purple-100 overflow-x-auto bg-purple-50/50">
          {[
            { id: 'general', label: '🎈 General & PIN' },
            { id: 'messages', label: '💌 Screen Texts' },
            { id: 'photos', label: '📸 Photos & Memories' },
            { id: 'gifts', label: '🎁 Gift Boxes' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3.5 font-playful font-bold text-sm sm:text-base whitespace-nowrap cursor-pointer transition-all border-b-2 ${
                activeTab === tab.id
                  ? 'border-pink-500 text-pink-600 bg-white'
                  : 'border-transparent text-purple-700/70 hover:text-purple-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* TAB 1: General & PIN */}
          {activeTab === 'general' && (
            <div className="space-y-5 max-w-xl">
              <div>
                <label className="block text-xs font-bold text-purple-800 uppercase tracking-wider mb-1.5">
                  Recipient Name
                </label>
                <input
                  type="text"
                  value={config.recipientName || ''}
                  onChange={(e) => setConfig({ ...config, recipientName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-pink-400 text-base"
                  placeholder="e.g. Sarah, Bestie, My Love"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-purple-800 uppercase tracking-wider mb-1.5">
                  4-Digit Secret Unlock PIN
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={config.pin || ''}
                  onChange={(e) => setConfig({ ...config, pin: e.target.value })}
                  className="w-full max-w-xs px-4 py-2.5 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-pink-400 font-mono text-lg font-bold"
                  placeholder="1234"
                />
                <p className="text-xs text-purple-600 mt-1">Default is 1234. Used to unlock Screen 1.</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-purple-800 uppercase tracking-wider mb-1.5">
                  Background Music URL
                </label>
                <input
                  type="text"
                  value={config.music?.audioSrc || ''}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      music: { ...config.music, audioSrc: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-pink-400 text-sm"
                  placeholder="/assets/music/birthday.mp3"
                />
                <p className="text-xs text-purple-600 mt-1">
                  Place your song in <code className="bg-purple-100 px-1 py-0.5 rounded">public/assets/music/birthday.mp3</code>
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: Screen Texts */}
          {activeTab === 'messages' && (
            <div className="space-y-6 max-w-2xl">
              <div className="p-4 bg-purple-50/50 rounded-2xl border border-purple-100 space-y-3">
                <h3 className="font-playful font-bold text-purple-900 text-lg">Screen 1: Unlock Screen</h3>
                <div>
                  <label className="text-xs font-bold text-purple-700">Unlock Title</label>
                  <input
                    type="text"
                    value={config.messages?.unlockTitle || ''}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        messages: { ...config.messages, unlockTitle: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-purple-200 text-sm mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-purple-700">Subtitle / Hint</label>
                  <input
                    type="text"
                    value={config.messages?.unlockSubtitle || ''}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        messages: { ...config.messages, unlockSubtitle: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-purple-200 text-sm mt-1"
                  />
                </div>
              </div>

              <div className="p-4 bg-pink-50/50 rounded-2xl border border-pink-100 space-y-3">
                <h3 className="font-playful font-bold text-pink-950 text-lg">Screen 2: Surprise Question</h3>
                <div>
                  <label className="text-xs font-bold text-pink-800">Question Text</label>
                  <textarea
                    rows={2}
                    value={config.messages?.surpriseMessage || ''}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        messages: { ...config.messages, surpriseMessage: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-pink-200 text-sm mt-1"
                  />
                </div>
              </div>

              <div className="p-4 bg-purple-50/50 rounded-2xl border border-purple-100 space-y-3">
                <h3 className="font-playful font-bold text-purple-900 text-lg">Screen 3: Birthday Celebration</h3>
                <div>
                  <label className="text-xs font-bold text-purple-700">Main Title</label>
                  <input
                    type="text"
                    value={config.messages?.birthdayTitle || ''}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        messages: { ...config.messages, birthdayTitle: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-purple-200 text-sm mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-purple-700">Celebration Subtitle</label>
                  <input
                    type="text"
                    value={config.messages?.birthdaySubtitle || ''}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        messages: { ...config.messages, birthdaySubtitle: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-purple-200 text-sm mt-1"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Photos */}
          {activeTab === 'photos' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <p className="text-sm text-purple-700">
                  Manage the photos displayed in the Memory Gallery. You can upload new images directly or specify image paths.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(config.photos || []).map((photo, idx) => (
                  <div
                    key={photo.id || idx}
                    className="p-4 bg-purple-50/60 rounded-2xl border border-purple-100 flex flex-col gap-3"
                  >
                    <div className="flex gap-3 items-center">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-purple-100 flex-shrink-0 border border-purple-200">
                        <img
                          src={photo.url}
                          alt="Thumbnail"
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = '/assets/photos/photo1.svg';
                          }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-sm text-purple-900 truncate">Photo #{idx + 1}</h4>
                        <label className="inline-block mt-1 px-3 py-1 bg-white border border-purple-200 hover:bg-purple-100 rounded-lg text-xs font-bold text-purple-700 cursor-pointer">
                          <span>📤 Upload Photo</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handlePhotoUpload(e, idx)}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-purple-700">Image Path / URL</label>
                      <input
                        type="text"
                        value={photo.url || ''}
                        onChange={(e) => {
                          const updated = [...config.photos];
                          updated[idx] = { ...updated[idx], url: e.target.value };
                          setConfig({ ...config, photos: updated });
                        }}
                        className="w-full px-3 py-1.5 rounded-lg border border-purple-200 text-xs mt-1"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-xs font-bold text-purple-700">Caption</label>
                        <input
                          type="text"
                          value={photo.caption || ''}
                          onChange={(e) => {
                            const updated = [...config.photos];
                            updated[idx] = { ...updated[idx], caption: e.target.value };
                            setConfig({ ...config, photos: updated });
                          }}
                          className="w-full px-3 py-1.5 rounded-lg border border-purple-200 text-xs mt-1"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-purple-700">Date / Tag</label>
                        <input
                          type="text"
                          value={photo.date || ''}
                          onChange={(e) => {
                            const updated = [...config.photos];
                            updated[idx] = { ...updated[idx], date: e.target.value };
                            setConfig({ ...config, photos: updated });
                          }}
                          className="w-full px-3 py-1.5 rounded-lg border border-purple-200 text-xs mt-1"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-purple-700">Note / Memory Quote</label>
                      <input
                        type="text"
                        value={photo.note || ''}
                        onChange={(e) => {
                          const updated = [...config.photos];
                          updated[idx] = { ...updated[idx], note: e.target.value };
                          setConfig({ ...config, photos: updated });
                        }}
                        className="w-full px-3 py-1.5 rounded-lg border border-purple-200 text-xs mt-1"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Gifts */}
          {activeTab === 'gifts' && (
            <div className="space-y-6">
              <p className="text-sm text-purple-700">
                Configure gift titles, reveal messages, badges, and upload custom gift box icons.
              </p>

              <div className="space-y-4">
                {(config.gifts || []).map((gift, idx) => (
                  <div
                    key={gift.id || idx}
                    className="p-5 bg-pink-50/50 rounded-2xl border border-pink-100 flex flex-col sm:flex-row gap-4 items-start"
                  >
                    <div className="w-20 h-20 bg-white rounded-2xl border border-pink-200 flex-shrink-0 flex items-center justify-center p-2">
                      <img
                        src={gift.image || `/assets/gifts/gift${(idx % 3) + 1}.svg`}
                        alt="Gift"
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="flex-1 w-full space-y-3">
                      <div className="flex flex-col sm:flex-row gap-3">
                        <div className="flex-1">
                          <label className="text-xs font-bold text-pink-800">Gift Title</label>
                          <input
                            type="text"
                            value={gift.title || ''}
                            onChange={(e) => {
                              const updated = [...config.gifts];
                              updated[idx] = { ...updated[idx], title: e.target.value };
                              setConfig({ ...config, gifts: updated });
                            }}
                            className="w-full px-3 py-1.5 rounded-lg border border-pink-200 text-sm mt-1"
                          />
                        </div>
                        <div className="w-full sm:w-44">
                          <label className="text-xs font-bold text-pink-800">Surprise Badge</label>
                          <input
                            type="text"
                            value={gift.surpriseTag || ''}
                            onChange={(e) => {
                              const updated = [...config.gifts];
                              updated[idx] = { ...updated[idx], surpriseTag: e.target.value };
                              setConfig({ ...config, gifts: updated });
                            }}
                            className="w-full px-3 py-1.5 rounded-lg border border-pink-200 text-sm mt-1"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-pink-800">Personalized Message Revealed</label>
                        <textarea
                          rows={2}
                          value={gift.message || ''}
                          onChange={(e) => {
                            const updated = [...config.gifts];
                            updated[idx] = { ...updated[idx], message: e.target.value };
                            setConfig({ ...config, gifts: updated });
                          }}
                          className="w-full px-3 py-1.5 rounded-lg border border-pink-200 text-sm mt-1"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
