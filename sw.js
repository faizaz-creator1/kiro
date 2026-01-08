/**
 * Service Worker for AI Tech Landing Page
 * Provides basic caching for improved performance and offline functionality
 * 
 * Features:
 * - Cache static assets (CSS, JS, fonts)
 * - Cache-first strategy for static resources
 * - Network-first strategy for HTML
 * - Automatic cache cleanup
 */

const CACHE_NAME = 'ai-tech-landing-v1';
const STATIC_CACHE_NAME = 'ai-tech-static-v1';

// Assets to cache immediately
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/styles/main.css',
  '/styles/components.css',
  '/styles/responsive.css',
  '/scripts/utils.js',
  '/scripts/navigation.js',
  '/scripts/main.js'
];

// Assets to cache on first request
const RUNTIME_CACHE = [
  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap',
  'https://fonts.gstatic.com'
];

/**
 * Install event - cache static assets
 */
self.addEventListener('install', (event) => {
  console.log('Service Worker installing...');
  
  event.waitUntil(
    caches.open(STATIC_CACHE_NAME)
      .then((cache) => {
        console.log('Caching static assets');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => {
        // Skip waiting to activate immediately
        return self.skipWaiting();
      })
      .catch((error) => {
        console.error('Failed to cache static assets:', error);
      })
  );
});

/**
 * Activate event - clean up old caches
 */
self.addEventListener('activate', (event) => {
  console.log('Service Worker activating...');
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            // Delete old caches
            if (cacheName !== CACHE_NAME && cacheName !== STATIC_CACHE_NAME) {
              console.log('Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        // Take control of all clients immediately
        return self.clients.claim();
      })
  );
});

/**
 * Fetch event - serve cached content when available
 */
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Only handle GET requests
  if (request.method !== 'GET') {
    return;
  }
  
  // Handle different types of requests
  if (url.origin === location.origin) {
    // Same-origin requests
    event.respondWith(handleSameOriginRequest(request));
  } else if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    // Font requests
    event.respondWith(handleFontRequest(request));
  }
});

/**
 * Handle same-origin requests with cache-first strategy for static assets
 * @param {Request} request - The fetch request
 * @returns {Promise<Response>} The response
 */
async function handleSameOriginRequest(request) {
  const url = new URL(request.url);
  
  // For HTML files, use network-first strategy
  if (url.pathname.endsWith('.html') || url.pathname === '/') {
    return handleNetworkFirst(request);
  }
  
  // For static assets (CSS, JS), use cache-first strategy
  if (isStaticAsset(url.pathname)) {
    return handleCacheFirst(request);
  }
  
  // Default to network-first for other requests
  return handleNetworkFirst(request);
}

/**
 * Handle font requests with cache-first strategy
 * @param {Request} request - The fetch request
 * @returns {Promise<Response>} The response
 */
async function handleFontRequest(request) {
  return handleCacheFirst(request, CACHE_NAME);
}

/**
 * Cache-first strategy: serve from cache, fallback to network
 * @param {Request} request - The fetch request
 * @param {string} cacheName - Name of the cache to use
 * @returns {Promise<Response>} The response
 */
async function handleCacheFirst(request, cacheName = STATIC_CACHE_NAME) {
  try {
    const cache = await caches.open(cacheName);
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // Not in cache, fetch from network and cache
    const networkResponse = await fetch(request);
    
    if (networkResponse.ok) {
      // Clone the response before caching
      const responseClone = networkResponse.clone();
      await cache.put(request, responseClone);
    }
    
    return networkResponse;
  } catch (error) {
    console.error('Cache-first strategy failed:', error);
    // Return a fallback response or throw the error
    throw error;
  }
}

/**
 * Network-first strategy: try network, fallback to cache
 * @param {Request} request - The fetch request
 * @returns {Promise<Response>} The response
 */
async function handleNetworkFirst(request) {
  try {
    const networkResponse = await fetch(request);
    
    if (networkResponse.ok) {
      // Cache the response for future use
      const cache = await caches.open(CACHE_NAME);
      const responseClone = networkResponse.clone();
      await cache.put(request, responseClone);
    }
    
    return networkResponse;
  } catch (error) {
    console.log('Network failed, trying cache:', error);
    
    // Network failed, try cache
    const cache = await caches.open(CACHE_NAME);
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // No cached version available
    throw error;
  }
}

/**
 * Check if a path is for a static asset
 * @param {string} pathname - The URL pathname
 * @returns {boolean} True if it's a static asset
 */
function isStaticAsset(pathname) {
  const staticExtensions = ['.css', '.js', '.png', '.jpg', '.jpeg', '.gif', '.svg', '.ico', '.woff', '.woff2'];
  return staticExtensions.some(ext => pathname.endsWith(ext));
}

/**
 * Handle background sync for offline actions
 */
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    console.log('Background sync triggered');
    // Handle background sync tasks here
  }
});

/**
 * Handle push notifications (placeholder for future implementation)
 */
self.addEventListener('push', (event) => {
  console.log('Push notification received');
  // Handle push notifications here
});