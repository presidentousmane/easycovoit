// Configuration de production pour EasyCovoit
export const productionConfig = {
    // Firebase Configuration
    firebase: {
        apiKey: "AIzaSyCAcLjXTBPcU174r5akEqSvS-TolmM2CDg",
        authDomain: "easycovoit-24b1f.firebaseapp.com",
        projectId: "easycovoit-24b1f",
        storageBucket: "easycovoit-24b1f.appspot.com",
        messagingSenderId: "718874268714",
        appId: "1:718874268714:web:1df72fe2fd26257ec31f53",
        measurementId: "G-EXG7YSD324"
    },

    // Configuration de l'application
    app: {
        name: "EasyCovoit",
        version: "1.0.0",
        environment: "production",
        apiUrl: "https://api.easycovoit.com"
    },

    // Configuration des services externes
    services: {
        googleMaps: {
            apiKey: "your_google_maps_api_key_here"
        },
        stripe: {
            publicKey: "your_stripe_public_key_here"
        }
    },

    // Configuration des analytics
    analytics: {
        googleAnalyticsId: "G-EXG7YSD324",
        facebookPixelId: "your_facebook_pixel_id_here"
    },

    // Configuration de la sécurité
    security: {
        enableHttps: true,
        enableCSP: true,
        enableHSTS: true
    },

    // Configuration des performances
    performance: {
        enableServiceWorker: true,
        enablePWA: true,
        cacheStrategy: "network-first"
    },

    // Configuration des notifications
    notifications: {
        enablePush: true,
        vapidPublicKey: "your_vapid_public_key_here"
    }
};

export default productionConfig;
