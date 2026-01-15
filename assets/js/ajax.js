// AJAX utilities for Attendance System

// Global AJAX configuration
const AJAX_CONFIG = {
    timeout: 30000,
    retries: 3,
    retryDelay: 1000
};

// AJAX wrapper with error handling and loading states
async function makeRequest(url, options = {}) {
    const defaultOptions = {
        method: 'GET',
        headers: {
            'X-Requested-With': 'XMLHttpRequest'
        }
    };
    
    const config = { ...defaultOptions, ...options };
    
    // Show loader if not disabled
    if (!config.hideLoader) {
        showLoader();
    }
    
    try {
        const response = await fetchWithRetry(url, config);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const contentType = response.headers.get('content-type');
        let data;
        
        if (contentType && contentType.includes('application/json')) {
            data = await response.json();
        } else {
            data = await response.text();
        }
        
        return { success: true, data, response };
        
    } catch (error) {
        console.error('AJAX Error:', error);
        return { 
            success: false, 
            error: error.message,
            data: null 
        };
    } finally {
        if (!config.hideLoader) {
            hideLoader();
        }
    }
}

// Fetch with retry logic
async function fetchWithRetry(url, options, retries = AJAX_CONFIG.retries) {
    try {
        // Add timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), AJAX_CONFIG.timeout);
        
        const response = await fetch(url, {
            ...options,
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        return response;
        
    } catch (error) {
        if (retries > 0 && !error.name === 'AbortError') {
            await delay(AJAX_CONFIG.retryDelay);
            return fetchWithRetry(url, options, retries - 1);
        }
        throw error;
    }
}

// Delay utility for retries
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Form submission with AJAX
async function submitForm(form, successMessage = 'Operation completed successfully', onSuccess = null) {
    // Validate form first
    if (!validateForm(form)) {
        showToast('Validation Error', 'Please check the form for errors', 'error');
        return false;
    }
    
    const formData = new FormData(form);
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.innerHTML : '';
    
    // Disable submit button and show loading
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    }
    
    try {
        const result = await makeRequest(form.action || window.location.href, {
            method: 'POST',
            body: formData
        });
        
        if (result.success) {
            if (result.data && result.data.success) {
                showToast('Success', result.data.message || successMessage, 'success');
                if (onSuccess && typeof onSuccess === 'function') {
                    onSuccess.call(form, result.data);
                }
                return true;
            } else {
                const errorMessage = result.data ? result.data.message : 'An error occurred';
                showToast('Error', errorMessage, 'error');
                return false;
            }
        } else {
            showToast('Network Error', 'Unable to process request. Please try again.', 'error');
            return false;
        }
        
    } catch (error) {
        console.error('Form submission error:', error);
        showToast('Error', 'An unexpected error occurred', 'error');
        return false;
        
    } finally {
        // Re-enable submit button
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    }
}

// GET request helper
async function getData(url, params = {}) {
    const urlParams = new URLSearchParams(params);
    const fullUrl = urlParams.toString() ? `${url}?${urlParams}` : url;
    
    return await makeRequest(fullUrl, { method: 'GET' });
}

// POST request helper
async function postData(url, data = {}) {
    const formData = new FormData();
    
    // Convert object to FormData
    Object.keys(data).forEach(key => {
        if (data[key] !== null && data[key] !== undefined) {
            formData.append(key, data[key]);
        }
    });
    
    return await makeRequest(url, {
        method: 'POST',
        body: formData
    });
}

// PUT request helper
async function putData(url, data = {}) {
    return await makeRequest(url, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'X-Requested-With': 'XMLHttpRequest'
        },
        body: JSON.stringify(data)
    });
}

// DELETE request helper
async function deleteData(url, data = {}) {
    const formData = new FormData();
    Object.keys(data).forEach(key => {
        formData.append(key, data[key]);
    });
    
    return await makeRequest(url, {
        method: 'POST',
        body: formData
    });
}

// File upload with progress
async function uploadFile(url, file, onProgress = null) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        const formData = new FormData();
        
        formData.append('file', file);
        
        // Progress tracking
        if (onProgress && xhr.upload) {
            xhr.upload.addEventListener('progress', (e) => {
                if (e.lengthComputable) {
                    const percentComplete = (e.loaded / e.total) * 100;
                    onProgress(percentComplete);
                }
            });
        }
        
        xhr.addEventListener('load', () => {
            if (xhr.status >= 200 && xhr.status < 300) {
                try {
                    const response = JSON.parse(xhr.responseText);
                    resolve({ success: true, data: response });
                } catch (e) {
                    resolve({ success: true, data: xhr.responseText });
                }
            } else {
                reject(new Error(`Upload failed with status: ${xhr.status}`));
            }
        });
        
        xhr.addEventListener('error', () => {
            reject(new Error('Upload failed due to network error'));
        });
        
        xhr.addEventListener('timeout', () => {
            reject(new Error('Upload timed out'));
        });
        
        xhr.timeout = AJAX_CONFIG.timeout;
        xhr.open('POST', url);
        xhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
        xhr.send(formData);
    });
}

// Batch requests
async function batchRequests(requests) {
    const results = [];
    
    try {
        const promises = requests.map(request => 
            makeRequest(request.url, request.options || {})
        );
        
        const responses = await Promise.allSettled(promises);
        
        responses.forEach((response, index) => {
            results.push({
                index,
                success: response.status === 'fulfilled' && response.value.success,
                data: response.status === 'fulfilled' ? response.value.data : null,
                error: response.status === 'rejected' ? response.reason : 
                       (response.value && !response.value.success ? response.value.error : null)
            });
        });
        
    } catch (error) {
        console.error('Batch requests error:', error);
    }
    
    return results;
}

// Auto-save functionality
class AutoSave {
    constructor(form, url, interval = 30000) {
        this.form = form;
        this.url = url;
        this.interval = interval;
        this.timeoutId = null;
        this.lastData = '';
        this.isEnabled = true;
        
        this.init();
    }
    
    init() {
        // Listen for form changes
        this.form.addEventListener('input', this.handleInput.bind(this));
        this.form.addEventListener('change', this.handleInput.bind(this));
        
        // Set initial data
        this.lastData = this.getFormData();
    }
    
    handleInput() {
        if (!this.isEnabled) return;
        
        // Clear previous timeout
        if (this.timeoutId) {
            clearTimeout(this.timeoutId);
        }
        
        // Set new timeout
        this.timeoutId = setTimeout(() => {
            this.save();
        }, 2000); // Save 2 seconds after user stops typing
    }
    
    getFormData() {
        const formData = new FormData(this.form);
        return JSON.stringify(Object.fromEntries(formData));
    }
    
    async save() {
        const currentData = this.getFormData();
        
        // Don't save if data hasn't changed
        if (currentData === this.lastData) {
            return;
        }
        
        const formData = new FormData(this.form);
        formData.append('action', 'autosave');
        
        try {
            const result = await makeRequest(this.url, {
                method: 'POST',
                body: formData,
                hideLoader: true
            });
            
            if (result.success) {
                this.lastData = currentData;
                this.showSaveStatus('saved');
            } else {
                this.showSaveStatus('error');
            }
            
        } catch (error) {
            this.showSaveStatus('error');
            console.error('Auto-save error:', error);
        }
    }
    
    showSaveStatus(status) {
        // Remove existing status
        const existingStatus = document.querySelector('.auto-save-status');
        if (existingStatus) {
            existingStatus.remove();
        }
        
        // Create status element
        const statusEl = document.createElement('div');
        statusEl.className = 'auto-save-status';
        statusEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 8px 16px;
            border-radius: 4px;
            font-size: 12px;
            z-index: 9999;
            transition: all 0.3s ease;
        `;
        
        if (status === 'saved') {
            statusEl.innerHTML = '<i class="fas fa-check"></i> Auto-saved';
            statusEl.style.background = '#10b981';
            statusEl.style.color = 'white';
        } else {
            statusEl.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Save failed';
            statusEl.style.background = '#ef4444';
            statusEl.style.color = 'white';
        }
        
        document.body.appendChild(statusEl);
        
        // Auto-remove after 3 seconds
        setTimeout(() => {
            if (statusEl.parentNode) {
                statusEl.style.opacity = '0';
                setTimeout(() => {
                    statusEl.remove();
                }, 300);
            }
        }, 3000);
    }
    
    enable() {
        this.isEnabled = true;
    }
    
    disable() {
        this.isEnabled = false;
        if (this.timeoutId) {
            clearTimeout(this.timeoutId);
        }
    }
    
    destroy() {
        this.disable();
        this.form.removeEventListener('input', this.handleInput);
        this.form.removeEventListener('change', this.handleInput);
    }
}

// Real-time data sync
class DataSync {
    constructor(url, interval = 60000) {
        this.url = url;
        this.interval = interval;
        this.intervalId = null;
        this.callbacks = [];
        this.isActive = false;
    }
    
    start() {
        if (this.isActive) return;
        
        this.isActive = true;
        this.sync(); // Initial sync
        
        this.intervalId = setInterval(() => {
            this.sync();
        }, this.interval);
    }
    
    stop() {
        this.isActive = false;
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }
    
    async sync() {
        try {
            const result = await makeRequest(this.url, {
                method: 'GET',
                hideLoader: true
            });
            
            if (result.success && result.data) {
                this.notifyCallbacks(result.data);
            }
            
        } catch (error) {
            console.error('Data sync error:', error);
        }
    }
    
    onUpdate(callback) {
        this.callbacks.push(callback);
    }
    
    offUpdate(callback) {
        const index = this.callbacks.indexOf(callback);
        if (index > -1) {
            this.callbacks.splice(index, 1);
        }
    }
    
    notifyCallbacks(data) {
        this.callbacks.forEach(callback => {
            try {
                callback(data);
            } catch (error) {
                console.error('Data sync callback error:', error);
            }
        });
    }
}

// Export AJAX utilities
window.AjaxUtils = {
    makeRequest,
    submitForm,
    getData,
    postData,
    putData,
    deleteData,
    uploadFile,
    batchRequests,
    AutoSave,
    DataSync
};

// Make functions globally available
window.submitForm = submitForm;
window.getData = getData;
window.postData = postData;