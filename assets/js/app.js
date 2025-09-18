/**
 * Itenerator App - The Present Traveler
 * Main application JavaScript
 * 
 * @author veroFields
 * @version 1.0.0
 */

'use strict';

// ===== APPLICATION STATE =====
const AppState = {
  currentScreen: 'landing',
  selectedChoice: null,
  timeLeft: 12,
  isTimerRunning: false,
  userPreferences: {
    travelStyle: 70,
    interests: ['Tech Art', 'Local Ecology']
  }
};

// ===== DOM ELEMENTS =====
const elements = {
  screens: document.querySelectorAll('.screen'),
  navItems: document.querySelectorAll('.nav-item'),
  confirmButton: document.getElementById('confirmChoice'),
  timer: document.querySelector('.timer'),
  loadingOverlay: document.getElementById('loading'),
  travelStyleSlider: document.getElementById('travel-style')
};

// ===== UTILITY FUNCTIONS =====

/**
 * Debounce function to limit the rate of function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @param {boolean} immediate - Whether to execute immediately
 * @returns {Function} Debounced function
 */
function debounce(func, wait, immediate) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      timeout = null;
      if (!immediate) func.apply(this, args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func.apply(this, args);
  };
}

/**
 * Show loading overlay
 */
function showLoading() {
  if (elements.loadingOverlay) {
    elements.loadingOverlay.style.display = 'flex';
    elements.loadingOverlay.setAttribute('aria-hidden', 'false');
  }
}

/**
 * Hide loading overlay
 */
function hideLoading() {
  if (elements.loadingOverlay) {
    elements.loadingOverlay.style.display = 'none';
    elements.loadingOverlay.setAttribute('aria-hidden', 'true');
  }
}

/**
 * Log events for analytics (placeholder)
 * @param {string} event - Event name
 * @param {Object} data - Event data
 */
function logEvent(event, data = {}) {
  console.log(`Event: ${event}`, data);
  // In a real app, this would send to analytics service
}

/**
 * Show notification to user
 * @param {string} message - Message to show
 * @param {string} type - Type of notification (success, error, info)
 */
function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.setAttribute('role', 'alert');
  notification.setAttribute('aria-live', 'polite');
  notification.textContent = message;
  
  // Add to DOM
  document.body.appendChild(notification);
  
  // Remove after 3 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.parentNode.removeChild(notification);
    }
  }, 3000);
}

// ===== SCREEN MANAGEMENT =====

/**
 * Show a specific screen
 * @param {string} screenId - ID of screen to show
 */
function showScreen(screenId) {
  try {
    showLoading();
    
    // Hide all screens
    elements.screens.forEach(screen => {
      screen.classList.remove('active');
      screen.setAttribute('aria-hidden', 'true');
    });
    
    // Show target screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
      targetScreen.classList.add('active');
      targetScreen.setAttribute('aria-hidden', 'false');
      
      // Update app state
      AppState.currentScreen = screenId;
      
      // Update navigation
      updateNavigation(screenId);
      
      // Handle screen-specific logic
      handleScreenChange(screenId);
      
      // Log screen view
      logEvent('screen_view', { screen: screenId });
      
      // Announce screen change to screen readers
      announceScreenChange(screenId);
    } else {
      console.error(`Screen with ID '${screenId}' not found`);
      showNotification('Screen not found', 'error');
    }
    
    hideLoading();
  } catch (error) {
    console.error('Error showing screen:', error);
    hideLoading();
    showNotification('Error loading screen', 'error');
  }
}

/**
 * Update navigation state
 * @param {string} activeScreenId - ID of active screen
 */
function updateNavigation(activeScreenId) {
  const navMap = {
    'onboarding': 0,
    'route': 1,
    'discovery': 2,
    'rebalance': 2 // Discovery and rebalance share same nav item
  };
  
  elements.navItems.forEach((item, index) => {
    const isActive = navMap[activeScreenId] === index;
    item.classList.toggle('active', isActive);
    item.setAttribute('aria-selected', isActive.toString());
  });
}

/**
 * Handle screen-specific logic
 * @param {string} screenId - ID of screen being shown
 */
function handleScreenChange(screenId) {
  switch (screenId) {
    case 'discovery':
      startTimer();
      break;
    case 'rebalance':
      resetChoiceSelection();
      break;
    case 'landing':
      stopTimer();
      break;
    default:
      break;
  }
}

/**
 * Announce screen change to screen readers
 * @param {string} screenId - ID of screen being shown
 */
function announceScreenChange(screenId) {
  const announcements = {
    'landing': 'Landing page loaded',
    'onboarding': 'Trip planning screen loaded',
    'route': 'Route overview screen loaded',
    'discovery': 'Discovery alert screen loaded',
    'rebalance': 'Rebalancing options screen loaded'
  };
  
  const message = announcements[screenId] || `${screenId} screen loaded`;
  
  // Create announcement element
  const announcement = document.createElement('div');
  announcement.setAttribute('aria-live', 'polite');
  announcement.setAttribute('aria-atomic', 'true');
  announcement.className = 'sr-only';
  announcement.textContent = message;
  
  document.body.appendChild(announcement);
  
  // Remove after announcement
  setTimeout(() => {
    if (announcement.parentNode) {
      announcement.parentNode.removeChild(announcement);
    }
  }, 1000);
}

// ===== CHOICE SELECTION =====

/**
 * Handle choice selection
 * @param {HTMLElement} element - Selected choice element
 */
function selectChoice(element) {
  try {
    // Remove selection from all choices
    document.querySelectorAll('.choice-card').forEach(card => {
      card.classList.remove('selected');
      card.setAttribute('aria-selected', 'false');
    });
    
    // Select clicked choice
    element.classList.add('selected');
    element.setAttribute('aria-selected', 'true');
    
    // Update app state
    AppState.selectedChoice = element;
    
    // Enable confirm button
    if (elements.confirmButton) {
      elements.confirmButton.disabled = false;
      elements.confirmButton.setAttribute('aria-describedby', '');
    }
    
    // Log choice selection
    const choiceText = element.querySelector('.choice-title')?.textContent || 'Unknown choice';
    logEvent('choice_selected', { choice: choiceText });
    
    // Provide feedback
    showNotification('Choice selected', 'success');
    
  } catch (error) {
    console.error('Error selecting choice:', error);
    showNotification('Error selecting choice', 'error');
  }
}

/**
 * Reset choice selection
 */
function resetChoiceSelection() {
  document.querySelectorAll('.choice-card').forEach(card => {
    card.classList.remove('selected');
    card.setAttribute('aria-selected', 'false');
  });
  
  if (elements.confirmButton) {
    elements.confirmButton.disabled = true;
    elements.confirmButton.setAttribute('aria-describedby', 'confirm-help');
  }
  
  AppState.selectedChoice = null;
}

/**
 * Handle confirm choice action
 */
function confirmChoice() {
  if (AppState.selectedChoice) {
    const choiceText = AppState.selectedChoice.querySelector('.choice-title')?.textContent || 'Unknown choice';
    logEvent('choice_confirmed', { choice: choiceText });
    showNotification('Choice confirmed! Route updated.', 'success');
    
    // In a real app, this would update the route and show results
    setTimeout(() => {
      showScreen('route');
    }, 1500);
  }
}

// ===== TIMER FUNCTIONALITY =====

/**
 * Start the countdown timer
 */
function startTimer() {
  if (AppState.isTimerRunning) return;
  
  AppState.isTimerRunning = true;
  AppState.timeLeft = 12;
  
  updateTimerDisplay();
  
  const timerInterval = setInterval(() => {
    AppState.timeLeft--;
    updateTimerDisplay();
    
    if (AppState.timeLeft <= 0) {
      clearInterval(timerInterval);
      AppState.isTimerRunning = false;
      handleTimerExpired();
    }
  }, 60000); // Update every minute
  
  logEvent('timer_started', { initialTime: AppState.timeLeft });
}

/**
 * Stop the timer
 */
function stopTimer() {
  AppState.isTimerRunning = false;
  AppState.timeLeft = 12;
}

/**
 * Update timer display
 */
function updateTimerDisplay() {
  if (elements.timer && AppState.timeLeft > 0) {
    elements.timer.textContent = `${AppState.timeLeft} min until window closes`;
    elements.timer.setAttribute('aria-live', 'polite');
  }
}

/**
 * Handle timer expiration
 */
function handleTimerExpired() {
  logEvent('timer_expired');
  showNotification('Time window has closed', 'info');
  
  if (elements.timer) {
    elements.timer.textContent = 'Window closed';
    elements.timer.style.background = '#fee2e2';
    elements.timer.style.color = '#dc2626';
  }
}

// ===== USER INTERACTIONS =====

/**
 * Handle time choice selection
 * @param {string} choice - Time choice (quick, short, full)
 */
function handleTimeChoice(choice) {
  const choices = {
    'quick': '15 minute quick look',
    'short': '45 minute short visit',
    'full': '2+ hour full experience'
  };
  
  logEvent('time_choice_selected', { choice: choice });
  showNotification(`Selected: ${choices[choice]}`, 'info');
  
  if (choice === 'full') {
    setTimeout(() => {
      showScreen('rebalance');
    }, 1000);
  } else {
    showNotification('Route updated with your choice!', 'success');
    setTimeout(() => {
      showScreen('route');
    }, 1500);
  }
}

/**
 * Handle "Stay Present" action
 */
function stayPresent() {
  logEvent('stay_present_selected');
  showNotification('Staying present in the moment...', 'success');
  
  // Simulate staying present - could show mindfulness content
  setTimeout(() => {
    showScreen('route');
  }, 2000);
}

/**
 * Handle travel style slider change
 * @param {Event} event - Slider change event
 */
function handleTravelStyleChange(event) {
  const value = parseInt(event.target.value);
  AppState.userPreferences.travelStyle = value;
  
  // Update slider value display
  event.target.setAttribute('aria-valuenow', value);
  
  // Log preference change
  logEvent('travel_style_changed', { value: value });
}

// ===== KEYBOARD NAVIGATION =====

/**
 * Handle keyboard navigation
 * @param {KeyboardEvent} event - Keyboard event
 */
function handleKeyboardNavigation(event) {
  // Handle Escape key to close modals/overlays
  if (event.key === 'Escape') {
    if (elements.loadingOverlay.style.display === 'flex') {
      hideLoading();
    }
  }
  
  // Handle Enter/Space on choice cards
  if ((event.key === 'Enter' || event.key === ' ') && 
      event.target.classList.contains('choice-card')) {
    event.preventDefault();
    selectChoice(event.target);
  }
  
  // Handle Enter/Space on option cards
  if ((event.key === 'Enter' || event.key === ' ') && 
      event.target.classList.contains('option-card')) {
    event.preventDefault();
    event.target.click();
  }
}

// ===== FORM HANDLING =====

/**
 * Handle form submission
 * @param {Event} event - Form submit event
 */
function handleFormSubmit(event) {
  event.preventDefault();
  
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData.entries());
  
  logEvent('form_submitted', data);
  showNotification('Form submitted successfully', 'success');
  
  // Process form data here
  console.log('Form data:', data);
}

// ===== ERROR HANDLING =====

/**
 * Global error handler
 * @param {ErrorEvent} event - Error event
 */
function handleGlobalError(event) {
  console.error('Global error:', event.error);
  logEvent('javascript_error', {
    message: event.message,
    filename: event.filename,
    lineno: event.lineno,
    colno: event.colno
  });
  
  showNotification('An error occurred. Please try again.', 'error');
}

/**
 * Handle unhandled promise rejections
 * @param {PromiseRejectionEvent} event - Promise rejection event
 */
function handleUnhandledRejection(event) {
  console.error('Unhandled promise rejection:', event.reason);
  logEvent('unhandled_promise_rejection', { reason: event.reason });
  
  showNotification('An error occurred. Please try again.', 'error');
}

// ===== INITIALIZATION =====

/**
 * Initialize the application
 */
function initializeApp() {
  try {
    console.log('Initializing Itenerator App...');
    
    // Set up event listeners
    setupEventListeners();
    
    // Initialize components
    initializeComponents();
    
    // Set initial state
    showScreen('landing');
    
    // Log app initialization
    logEvent('app_initialized', {
      userAgent: navigator.userAgent,
      timestamp: new Date().toISOString()
    });
    
    console.log('Itenerator App initialized successfully');
    
  } catch (error) {
    console.error('Error initializing app:', error);
    showNotification('Error initializing application', 'error');
  }
}

/**
 * Set up event listeners
 */
function setupEventListeners() {
  // Global error handling
  window.addEventListener('error', handleGlobalError);
  window.addEventListener('unhandledrejection', handleUnhandledRejection);
  
  // Keyboard navigation
  document.addEventListener('keydown', handleKeyboardNavigation);
  
  // Form handling
  document.addEventListener('submit', handleFormSubmit);
  
  // Travel style slider
  if (elements.travelStyleSlider) {
    elements.travelStyleSlider.addEventListener('input', 
      debounce(handleTravelStyleChange, 300));
  }
  
  // Confirm choice button
  if (elements.confirmButton) {
    elements.confirmButton.addEventListener('click', confirmChoice);
  }
  
  // Focus management for accessibility
  document.addEventListener('focusin', (event) => {
    // Add focus ring for keyboard users
    if (event.target.matches('button, a, input, textarea, select')) {
      event.target.setAttribute('data-focus-visible', 'true');
    }
  });
  
  document.addEventListener('focusout', (event) => {
    event.target.removeAttribute('data-focus-visible');
  });
}

/**
 * Initialize components
 */
function initializeComponents() {
  // Initialize any third-party components here
  // Set up intersection observers for animations
  // Initialize service worker if needed
  
  // Hide loading overlay initially
  hideLoading();
  
  // Set up navigation buttons
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const onclick = btn.getAttribute('onclick');
      if (onclick) {
        // Extract screen ID from onclick attribute
        const match = onclick.match(/showScreen\('(\w+)'\)/);
        if (match) {
          e.preventDefault();
          showScreen(match[1]);
        }
      }
    });
  });
}

// ===== PERFORMANCE MONITORING =====

/**
 * Monitor performance metrics
 */
function monitorPerformance() {
  if ('performance' in window) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        const perfData = performance.getEntriesByType('navigation')[0];
        logEvent('performance_metrics', {
          loadTime: perfData.loadEventEnd - perfData.loadEventStart,
          domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
          firstPaint: performance.getEntriesByType('paint').find(entry => entry.name === 'first-paint')?.startTime
        });
      }, 0);
    });
  }
}

// ===== SERVICE WORKER =====

/**
 * Register service worker for offline functionality
 */
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('Service Worker registered:', registration);
        logEvent('service_worker_registered');
      })
      .catch(error => {
        console.log('Service Worker registration failed:', error);
        logEvent('service_worker_registration_failed', { error: error.message });
      });
  }
}

// ===== APP STARTUP =====

// Initialize app when DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}

// Monitor performance
monitorPerformance();

// Register service worker
registerServiceWorker();

// ===== GLOBAL FUNCTIONS FOR HTML ONCLICK HANDLERS =====
// These functions are called from HTML onclick attributes

window.showScreen = showScreen;
window.selectChoice = selectChoice;
window.handleTimeChoice = handleTimeChoice;
window.stayPresent = stayPresent;
window.confirmChoice = confirmChoice;

// ===== EXPORT FOR TESTING =====
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    AppState,
    showScreen,
    selectChoice,
    handleTimeChoice,
    stayPresent
  };
}

