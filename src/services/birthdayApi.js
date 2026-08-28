import birthdayConfigDefault from '../config/birthdayConfig';

const API_BASE_URL = '/api';

/**
 * Fetch birthday configuration with automatic fallback
 */
export async function getBirthdayConfig() {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);
    const response = await fetch(`${API_BASE_URL}/birthday`, { signal: controller.signal });
    clearTimeout(timeoutId);
    if (!response.ok) throw new Error('API server returned error');
    const result = await response.json();
    if (result.success && result.data) {
      return result.data;
    }
  } catch (error) {
    console.warn('Backend API unavailable, using local birthdayConfig fallback:', error.message);
  }
  return birthdayConfigDefault;
}

/**
 * Save updated birthday configuration
 */
export async function saveBirthdayConfig(configData) {
  try {
    const response = await fetch(`${API_BASE_URL}/birthday`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(configData),
    });
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Failed to save to backend API:', error);
    return { success: false, message: error.message };
  }
}

/**
 * Upload image asset (photo or gift)
 */
export async function uploadAsset(file, type = 'photo') {
  try {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(`${API_BASE_URL}/upload?type=${type}`, {
      method: 'POST',
      body: formData,
    });
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Failed to upload image:', error);
    return { success: false, message: error.message };
  }
}
