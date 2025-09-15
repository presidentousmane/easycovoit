// Configuration de déploiement pour EasyCovoit
module.exports = {
    // Configuration du build
    build: {
        outputDir: 'build',
        assetsDir: 'static',
        sourceMap: false,
        minify: true,
        compress: true
    },

    // Configuration du serveur de production
    server: {
        port: process.env.PORT || 3000,
        host: '0.0.0.0',
        enableCompression: true,
        enableCaching: true
    },

    // Configuration de la base de données
    database: {
        url: process.env.DATABASE_URL || 'mongodb://localhost:27017/easycovoit',
        poolSize: 10,
        retryWrites: true
    },

    // Configuration de Firebase
    firebase: {
        projectId: 'easycovoit-24b1f',
        region: 'us-central1',
        functions: {
            runtime: 'nodejs18',
            memory: '256MB',
            timeout: '60s'
        }
    },

    // Configuration des variables d'environnement
    environment: {
        NODE_ENV: 'production',
        REACT_APP_ENV: 'production',
        PORT: 3000
    },

    // Configuration des domaines
    domains: {
        production: 'easycovoit.com',
        staging: 'staging.easycovoit.com',
        development: 'dev.easycovoit.com'
    },

    // Configuration des CDN
    cdn: {
        enabled: true,
        provider: 'cloudflare',
        domain: 'cdn.easycovoit.com'
    },

    // Configuration des certificats SSL
    ssl: {
        enabled: true,
        provider: 'letsencrypt',
        autoRenew: true
    },

    // Configuration du monitoring
    monitoring: {
        enabled: true,
        provider: 'sentry',
        performance: true,
        errors: true
    },

    // Configuration des sauvegardes
    backup: {
        enabled: true,
        frequency: 'daily',
        retention: '30days',
        storage: 'aws-s3'
    },

    // Configuration de la sécurité
    security: {
        rateLimit: {
            enabled: true,
            windowMs: 15 * 60 * 1000, // 15 minutes
            max: 100 // limite par IP
        },
        helmet: {
            enabled: true,
            contentSecurityPolicy: true,
            hsts: true
        }
    }
};
