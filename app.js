// Application State Management
class AppState {
  constructor() {
    this.currentPage = 'home';
    this.currentStep = 1;
    this.isAuthenticated = false;
    this.userCredits = 10;
    this.videosCreated = 0;
    this.totalViews = 0;
    this.userVideos = [];
    
    // Creation workflow data
    this.creationData = {
      productName: '',
      productDescription: '',
      productCategory: '',
      selectedScript: null,
      uploadedImages: [],
      selectedAvatar: null,
      selectedVoice: null
    };
    
    // Mock data
    this.availableScripts = [];
    this.availableAvatars = [
      { id: 1, name: 'Sarah', type: 'Professional Female', emoji: '👩‍💼' },
      { id: 2, name: 'Michael', type: 'Friendly Male', emoji: '👨‍💼' },
      { id: 3, name: 'Emma', type: 'Young Female', emoji: '👩‍🎓' },
      { id: 4, name: 'David', type: 'Mature Male', emoji: '👨‍🏫' },
      { id: 5, name: 'Lisa', type: 'Energetic Female', emoji: '👩‍🚀' },
      { id: 6, name: 'James', type: 'Corporate Male', emoji: '👨‍💻' }
    ];
    
    this.availableVoices = [
      { id: 1, name: 'Sarah Johnson', type: 'Professional Female', emoji: '🎤', description: 'Clear, professional tone' },
      { id: 2, name: 'Michael Chen', type: 'Friendly Male', emoji: '🎙️', description: 'Warm, approachable voice' },
      { id: 3, name: 'Emma Rodriguez', type: 'Young Female', emoji: '🎵', description: 'Energetic, modern style' },
      { id: 4, name: 'David Thompson', type: 'Mature Male', emoji: '📻', description: 'Authoritative, trustworthy' },
      { id: 5, name: 'Lisa Park', type: 'Animated Female', emoji: '🎭', description: 'Dynamic, engaging delivery' },
      { id: 6, name: 'James Wilson', type: 'Corporate Male', emoji: '💼', description: 'Business-focused tone' }
    ];
  }
  
  updateCredits(amount) {
    this.userCredits = Math.max(0, this.userCredits + amount);
    this.updateUI();
  }
  
  addVideo(videoData) {
    this.userVideos.unshift(videoData);
    this.videosCreated++;
    this.updateUI();
  }
  
  updateUI() {
    // Update credits display
    const creditsElements = document.querySelectorAll('#userCredits, #dashboardCredits');
    creditsElements.forEach(el => el.textContent = this.userCredits);
    
    // Update dashboard stats
    const videosCreatedEl = document.getElementById('videosCreated');
    const totalViewsEl = document.getElementById('totalViews');
    if (videosCreatedEl) videosCreatedEl.textContent = this.videosCreated;
    if (totalViewsEl) totalViewsEl.textContent = this.totalViews;
  }
}

// Initialize application state
const appState = new AppState();

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

// Initialize Application
function initializeApp() {
  setupEventListeners();
  setupNavigation();
  setupWorkflowSteps();
  setupImageUpload();
  setupModals();
  loadAvatars();
  loadVoices();
  updateDashboard();
  appState.updateUI();
}

// Setup Event Listeners
function setupEventListeners() {
  // Navigation
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', handleNavigation);
  });
  
  // Hero actions
  const startCreatingBtn = document.getElementById('startCreatingBtn');
  const viewDemoBtn = document.getElementById('viewDemoBtn');
  
  if (startCreatingBtn) {
    startCreatingBtn.addEventListener('click', () => navigateToPage('create'));
  }
  
  if (viewDemoBtn) {
    viewDemoBtn.addEventListener('click', () => {
      alert('Demo video would play here in a real application');
    });
  }
  
  // Dashboard actions
  const createFirstVideoBtn = document.getElementById('createFirstVideoBtn');
  if (createFirstVideoBtn) {
    createFirstVideoBtn.addEventListener('click', () => navigateToPage('create'));
  }
  
  // Auth and payment
  const authBtn = document.getElementById('authBtn');
  const buyCreditsBtn = document.getElementById('buyCreditsBtn');
  
  if (authBtn) {
    authBtn.addEventListener('click', () => openModal('authModal'));
  }
  
  if (buyCreditsBtn) {
    buyCreditsBtn.addEventListener('click', () => openModal('paymentModal'));
  }
  
  // Workflow buttons
  const generateScriptBtn = document.getElementById('generateScriptBtn');
  const selectScriptBtn = document.getElementById('selectScriptBtn');
  const continueImagesBtn = document.getElementById('continueImagesBtn');
  const selectAvatarBtn = document.getElementById('selectAvatarBtn');
  const selectVoiceBtn = document.getElementById('selectVoiceBtn');
  const generateVideoBtn = document.getElementById('generateVideoBtn');
  
  if (generateScriptBtn) {
    generateScriptBtn.addEventListener('click', generateScripts);
  }
  
  if (selectScriptBtn) {
    selectScriptBtn.addEventListener('click', () => nextStep());
  }
  
  if (continueImagesBtn) {
    continueImagesBtn.addEventListener('click', () => nextStep());
  }
  
  if (selectAvatarBtn) {
    selectAvatarBtn.addEventListener('click', () => nextStep());
  }
  
  if (selectVoiceBtn) {
    selectVoiceBtn.addEventListener('click', () => nextStep());
  }
  
  if (generateVideoBtn) {
    generateVideoBtn.addEventListener('click', generateVideo);
  }
}

// Navigation Functions
function setupNavigation() {
  // Show home page by default
  navigateToPage('home');
}

function handleNavigation(event) {
  const page = event.target.getAttribute('data-page');
  navigateToPage(page);
}

function navigateToPage(page) {
  // Update navigation state
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });
  
  document.querySelector(`[data-page="${page}"]`).classList.add('active');
  
  // Show/hide pages
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
  });
  
  document.getElementById(`${page}Page`).classList.add('active');
  appState.currentPage = page;
  
  // Reset workflow if navigating to create page
  if (page === 'create') {
    resetWorkflow();
  }
}

// Workflow Step Management
function setupWorkflowSteps() {
  updateStepIndicator();
  updateStepContent();
}

function nextStep() {
  if (appState.currentStep < 6) {
    appState.currentStep++;
    updateStepIndicator();
    updateStepContent();
    updateSummary();
  }
}

function previousStep() {
  if (appState.currentStep > 1) {
    appState.currentStep--;
    updateStepIndicator();
    updateStepContent();
  }
}

function updateStepIndicator() {
  document.querySelectorAll('.step').forEach((step, index) => {
    const stepNumber = index + 1;
    if (stepNumber <= appState.currentStep) {
      step.classList.add('active');
    } else {
      step.classList.remove('active');
    }
  });
}

function updateStepContent() {
  document.querySelectorAll('.step-content').forEach((content, index) => {
    const stepNumber = index + 1;
    if (stepNumber === appState.currentStep) {
      content.classList.add('active');
    } else {
      content.classList.remove('active');
    }
  });
}

function resetWorkflow() {
  appState.currentStep = 1;
  appState.creationData = {
    productName: '',
    productDescription: '',
    productCategory: '',
    selectedScript: null,
    uploadedImages: [],
    selectedAvatar: null,
    selectedVoice: null
  };
  
  // Reset form
  const form = document.querySelector('.creation-workflow');
  if (form) {
    form.querySelectorAll('input, textarea, select').forEach(input => {
      input.value = '';
    });
  }
  
  // Reset scripts
  const scriptsContainer = document.getElementById('scriptsContainer');
  if (scriptsContainer) {
    scriptsContainer.innerHTML = '<div class="loading-message">Generate scripts from the previous step to continue...</div>';
  }
  
  // Reset uploaded images
  const uploadedImages = document.getElementById('uploadedImages');
  if (uploadedImages) {
    uploadedImages.innerHTML = '';
  }
  
  // Reset button states
  document.getElementById('selectScriptBtn').disabled = true;
  document.getElementById('selectAvatarBtn').disabled = true;
  document.getElementById('selectVoiceBtn').disabled = true;
  
  updateStepIndicator();
  updateStepContent();
}

// Script Generation
function generateScripts() {
  const productName = document.getElementById('productName').value;
  const productDescription = document.getElementById('productDescription').value;
  const productCategory = document.getElementById('productCategory').value;
  
  if (!productName || !productDescription) {
    alert('Please fill in the product name and description');
    return;
  }
  
  // Store form data
  appState.creationData.productName = productName;
  appState.creationData.productDescription = productDescription;
  appState.creationData.productCategory = productCategory;
  
  // Show loading state
  const scriptsContainer = document.getElementById('scriptsContainer');
  scriptsContainer.innerHTML = '<div class="loading-message">Generating AI scripts for your product...</div>';
  
  // Simulate API call
  setTimeout(() => {
    const scripts = generateMockScripts(productName, productDescription, productCategory);
    displayScripts(scripts);
    nextStep();
  }, 2000);
}

function generateMockScripts(productName, description, category) {
  const scripts = [
    {
      id: 1,
      title: 'Compelling Hook Script',
      content: `Are you tired of struggling with ${productName.toLowerCase()}? Discover how ${productName} transforms your ${category || 'daily routine'} with innovative features that deliver real results. ${description.substring(0, 100)}... Don't wait - experience the difference today!`
    },
    {
      id: 2,
      title: 'Problem-Solution Script',
      content: `Every day, millions of people face challenges with ${category || 'their needs'}. That's where ${productName} comes in. ${description.substring(0, 120)}... Join thousands of satisfied customers who've already made the smart choice.`
    },
    {
      id: 3,
      title: 'Benefit-Focused Script',
      content: `Introducing ${productName} - the game-changer you've been waiting for! ${description.substring(0, 100)}... Experience unmatched quality, reliability, and results that speak for themselves. Your ${category || 'success'} starts here.`
    }
  ];
  
  appState.availableScripts = scripts;
  return scripts;
}

function displayScripts(scripts) {
  const scriptsContainer = document.getElementById('scriptsContainer');
  scriptsContainer.innerHTML = '';
  
  scripts.forEach(script => {
    const scriptElement = document.createElement('div');
    scriptElement.className = 'script-option';
    scriptElement.innerHTML = `
      <div class="script-title">${script.title}</div>
      <div class="script-content">${script.content}</div>
    `;
    
    scriptElement.addEventListener('click', () => selectScript(script, scriptElement));
    scriptsContainer.appendChild(scriptElement);
  });
}

function selectScript(script, element) {
  // Remove previous selection
  document.querySelectorAll('.script-option').forEach(el => {
    el.classList.remove('selected');
  });
  
  // Select new script
  element.classList.add('selected');
  appState.creationData.selectedScript = script;
  
  // Enable continue button
  document.getElementById('selectScriptBtn').disabled = false;
}

// Image Upload
function setupImageUpload() {
  const uploadArea = document.getElementById('imageUploadArea');
  const fileInput = document.getElementById('imageInput');
  const uploadedImages = document.getElementById('uploadedImages');
  
  if (!uploadArea || !fileInput) return;
  
  // Click to upload
  uploadArea.addEventListener('click', () => {
    fileInput.click();
  });
  
  // Drag and drop
  uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = 'var(--color-accent)';
  });
  
  uploadArea.addEventListener('dragleave', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = 'var(--color-border)';
  });
  
  uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = 'var(--color-border)';
    handleFileUpload(Array.from(e.dataTransfer.files));
  });
  
  // File input change
  fileInput.addEventListener('change', (e) => {
    handleFileUpload(Array.from(e.target.files));
  });
}

function handleFileUpload(files) {
  const uploadedImages = document.getElementById('uploadedImages');
  
  files.forEach(file => {
    if (file.type.startsWith('image/') && file.size <= 5 * 1024 * 1024) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = {
          id: Date.now() + Math.random(),
          name: file.name,
          url: e.target.result
        };
        
        appState.creationData.uploadedImages.push(imageData);
        displayUploadedImage(imageData);
      };
      reader.readAsDataURL(file);
    } else {
      alert('Please upload valid image files under 5MB');
    }
  });
}

function displayUploadedImage(imageData) {
  const uploadedImages = document.getElementById('uploadedImages');
  const imageElement = document.createElement('div');
  imageElement.className = 'image-preview';
  imageElement.innerHTML = `
    <img src="${imageData.url}" alt="${imageData.name}">
    <button class="image-remove" onclick="removeImage('${imageData.id}')">&times;</button>
  `;
  
  uploadedImages.appendChild(imageElement);
}

function removeImage(imageId) {
  appState.creationData.uploadedImages = appState.creationData.uploadedImages.filter(
    img => img.id !== imageId
  );
  
  // Re-render images
  const uploadedImages = document.getElementById('uploadedImages');
  uploadedImages.innerHTML = '';
  appState.creationData.uploadedImages.forEach(displayUploadedImage);
}

// Avatar Management
function loadAvatars() {
  const avatarsGrid = document.getElementById('avatarsGrid');
  if (!avatarsGrid) return;
  
  appState.availableAvatars.forEach(avatar => {
    const avatarElement = document.createElement('div');
    avatarElement.className = 'avatar-option';
    avatarElement.innerHTML = `
      <div class="avatar-image">${avatar.emoji}</div>
      <div class="avatar-name">${avatar.name}</div>
      <div class="avatar-description">${avatar.type}</div>
    `;
    
    avatarElement.addEventListener('click', () => selectAvatar(avatar, avatarElement));
    avatarsGrid.appendChild(avatarElement);
  });
}

function selectAvatar(avatar, element) {
  // Remove previous selection
  document.querySelectorAll('.avatar-option').forEach(el => {
    el.classList.remove('selected');
  });
  
  // Select new avatar
  element.classList.add('selected');
  appState.creationData.selectedAvatar = avatar;
  
  // Enable continue button
  document.getElementById('selectAvatarBtn').disabled = false;
}

// Voice Management
function loadVoices() {
  const voicesList = document.getElementById('voicesList');
  if (!voicesList) return;
  
  appState.availableVoices.forEach(voice => {
    const voiceElement = document.createElement('div');
    voiceElement.className = 'voice-option';
    voiceElement.innerHTML = `
      <div class="voice-info">
        <div class="voice-avatar">${voice.emoji}</div>
        <div class="voice-details">
          <h4>${voice.name}</h4>
          <p>${voice.type} - ${voice.description}</p>
        </div>
      </div>
      <button class="voice-play" onclick="playVoicePreview('${voice.id}')">▶ Preview</button>
    `;
    
    voiceElement.addEventListener('click', () => selectVoice(voice, voiceElement));
    voicesList.appendChild(voiceElement);
  });
}

function selectVoice(voice, element) {
  // Remove previous selection
  document.querySelectorAll('.voice-option').forEach(el => {
    el.classList.remove('selected');
  });
  
  // Select new voice
  element.classList.add('selected');
  appState.creationData.selectedVoice = voice;
  
  // Enable continue button
  document.getElementById('selectVoiceBtn').disabled = false;
}

function playVoicePreview(voiceId) {
  // In a real application, this would play a voice sample
  alert('Voice preview would play here in a real application');
}

// Summary Update
function updateSummary() {
  const data = appState.creationData;
  
  // Update summary fields
  const summaryProduct = document.getElementById('summaryProduct');
  const summaryScript = document.getElementById('summaryScript');
  const summaryImages = document.getElementById('summaryImages');
  const summaryAvatar = document.getElementById('summaryAvatar');
  const summaryVoice = document.getElementById('summaryVoice');
  
  if (summaryProduct) {
    summaryProduct.textContent = data.productName || '-';
  }
  
  if (summaryScript) {
    summaryScript.textContent = data.selectedScript ? data.selectedScript.title : '-';
  }
  
  if (summaryImages) {
    summaryImages.textContent = data.uploadedImages.length ? `${data.uploadedImages.length} images` : '-';
  }
  
  if (summaryAvatar) {
    summaryAvatar.textContent = data.selectedAvatar ? data.selectedAvatar.name : '-';
  }
  
  if (summaryVoice) {
    summaryVoice.textContent = data.selectedVoice ? data.selectedVoice.name : '-';
  }
}

// Video Generation
function generateVideo() {
  if (appState.userCredits < 3) {
    alert('Insufficient credits. Please purchase more credits to continue.');
    openModal('paymentModal');
    return;
  }
  
  // Show progress
  const progressElement = document.getElementById('generationProgress');
  const generateBtn = document.getElementById('generateVideoBtn');
  
  if (progressElement && generateBtn) {
    progressElement.classList.remove('hidden');
    generateBtn.disabled = true;
    generateBtn.textContent = 'Generating...';
  }
  
  // Simulate video generation
  setTimeout(() => {
    // Deduct credits
    appState.updateCredits(-3);
    
    // Create video data
    const videoData = {
      id: Date.now(),
      title: appState.creationData.productName,
      thumbnail: '🎬',
      status: 'completed',
      createdAt: new Date().toLocaleDateString(),
      views: 0
    };
    
    // Add to user videos
    appState.addVideo(videoData);
    
    // Hide progress
    if (progressElement && generateBtn) {
      progressElement.classList.add('hidden');
      generateBtn.disabled = false;
      generateBtn.textContent = 'Generate Video Ad';
    }
    
    // Show success message and redirect
    alert('Video generated successfully! Redirecting to dashboard...');
    navigateToPage('dashboard');
    updateDashboard();
    
  }, 4000);
}

// Dashboard Management
function updateDashboard() {
  const videosList = document.getElementById('videosList');
  if (!videosList) return;
  
  if (appState.userVideos.length === 0) {
    videosList.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">🎬</span>
        <p>No videos created yet</p>
        <button class="btn btn--outline" id="createFirstVideoBtn">Create Your First Video</button>
      </div>
    `;
    
    // Re-attach event listener
    const createFirstVideoBtn = document.getElementById('createFirstVideoBtn');
    if (createFirstVideoBtn) {
      createFirstVideoBtn.addEventListener('click', () => navigateToPage('create'));
    }
  } else {
    videosList.innerHTML = '';
    appState.userVideos.forEach(video => {
      const videoElement = document.createElement('div');
      videoElement.className = 'video-item';
      videoElement.innerHTML = `
        <div class="video-thumbnail">${video.thumbnail}</div>
        <div class="video-info">
          <div class="video-title">${video.title}</div>
          <div class="video-meta">Created on ${video.createdAt} • ${video.views} views</div>
        </div>
        <div class="video-actions">
          <button class="btn btn--sm btn--outline" onclick="downloadVideo('${video.id}')">Download</button>
          <button class="btn btn--sm btn--outline" onclick="shareVideo('${video.id}')">Share</button>
        </div>
      `;
      
      videosList.appendChild(videoElement);
    });
  }
}

function downloadVideo(videoId) {
  alert('Video download would start here in a real application');
}

function shareVideo(videoId) {
  alert('Video sharing options would appear here in a real application');
}

// Modal Management
function setupModals() {
  // Close modal when clicking overlay or close button
  document.querySelectorAll('.modal-overlay, .modal-close').forEach(element => {
    element.addEventListener('click', closeAllModals);
  });
  
  // Prevent modal from closing when clicking content
  document.querySelectorAll('.modal-content').forEach(content => {
    content.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  });
  
  // Auth buttons
  document.querySelectorAll('.auth-buttons .btn').forEach(btn => {
    btn.addEventListener('click', handleAuth);
  });
  
  // Pricing buttons
  document.querySelectorAll('.pricing-card .btn').forEach(btn => {
    btn.addEventListener('click', handlePayment);
  });
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeAllModals() {
  document.querySelectorAll('.modal').forEach(modal => {
    modal.classList.add('hidden');
  });
  document.body.style.overflow = 'auto';
}

function handleAuth() {
  // Simulate authentication
  appState.isAuthenticated = true;
  
  // Update auth button
  const authBtn = document.getElementById('authBtn');
  if (authBtn) {
    authBtn.textContent = 'Account';
    authBtn.onclick = () => navigateToPage('dashboard');
  }
  
  closeAllModals();
  alert('Successfully signed in! Welcome to AI Video Ads Generator.');
}

function handlePayment(event) {
  const pricingCard = event.target.closest('.pricing-card');
  const credits = pricingCard.querySelector('.credits').textContent;
  const price = pricingCard.querySelector('.price').textContent;
  
  // Simulate payment processing
  setTimeout(() => {
    const creditAmount = parseInt(credits.match(/\d+/)[0]);
    appState.updateCredits(creditAmount);
    
    closeAllModals();
    alert(`Payment successful! ${creditAmount} credits have been added to your account.`);
  }, 1500);
  
  alert(`Processing payment of ${price} for ${credits}...`);
}

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
  // Escape key closes modals
  if (e.key === 'Escape') {
    closeAllModals();
  }
  
  // Arrow keys for workflow navigation (when on create page)
  if (appState.currentPage === 'create') {
    if (e.key === 'ArrowLeft' && e.ctrlKey) {
      previousStep();
    } else if (e.key === 'ArrowRight' && e.ctrlKey) {
      if (canProceedToNextStep()) {
        nextStep();
      }
    }
  }
});

function canProceedToNextStep() {
  switch (appState.currentStep) {
    case 1:
      return appState.creationData.productName && appState.creationData.productDescription;
    case 2:
      return appState.creationData.selectedScript;
    case 3:
      return true; // Images are optional
    case 4:
      return appState.creationData.selectedAvatar;
    case 5:
      return appState.creationData.selectedVoice;
    default:
      return false;
  }
}

// Smooth scrolling for better UX
function smoothScrollTo(element) {
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}

// Auto-save form data
function autoSaveFormData() {
  const productName = document.getElementById('productName');
  const productDescription = document.getElementById('productDescription');
  const productCategory = document.getElementById('productCategory');
  
  if (productName) {
    productName.addEventListener('input', (e) => {
      appState.creationData.productName = e.target.value;
    });
  }
  
  if (productDescription) {
    productDescription.addEventListener('input', (e) => {
      appState.creationData.productDescription = e.target.value;
    });
  }
  
  if (productCategory) {
    productCategory.addEventListener('change', (e) => {
      appState.creationData.productCategory = e.target.value;
    });
  }
}

// Initialize auto-save after DOM is loaded
setTimeout(autoSaveFormData, 100);

// Performance optimization: Debounce function for frequent events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Optimized resize handler
window.addEventListener('resize', debounce(() => {
  // Handle responsive adjustments if needed
  console.log('Window resized');
}, 250));

// Loading states for better UX
function showLoading(element, text = 'Loading...') {
  if (element) {
    element.innerHTML = `<div class="loading-message">${text}</div>`;
  }
}

// Error handling
window.addEventListener('error', (e) => {
  console.error('Application error:', e.error);
  // In a real application, you might want to send this to an error tracking service
});

// Utility functions
function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

function formatNumber(num) {
  return new Intl.NumberFormat().format(num);
}

// Export for potential external use
window.AIVideoAdsApp = {
  appState,
  navigateToPage,
  openModal,
  closeAllModals
};

console.log('AI Video Ads Generator App initialized successfully!');