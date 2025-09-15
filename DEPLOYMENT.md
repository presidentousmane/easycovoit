# 🚀 Guide de Déploiement - EasyCovoit

Ce guide vous accompagne dans le déploiement de votre application EasyCovoit en production.

## 📋 Prérequis

- Node.js 18+ installé
- Compte Firebase configuré
- Compte GitHub/GitLab pour le déploiement
- Accès à un serveur de production (VPS, Cloud, etc.)

## 🏗️ Configuration de l'Environnement

### 1. Variables d'Environnement

Créez un fichier `.env.production` à la racine du projet :

```bash
# Firebase Configuration
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
REACT_APP_FIREBASE_MEASUREMENT_ID=your_measurement_id

# Configuration de l'application
REACT_APP_NAME=EasyCovoit
REACT_APP_VERSION=1.0.0
REACT_APP_ENVIRONMENT=production
```

### 2. Configuration Firebase

1. Allez sur [Firebase Console](https://console.firebase.google.com/)
2. Sélectionnez votre projet
3. Activez les services nécessaires :
   - Authentication
   - Firestore Database
   - Storage
   - Hosting

## 🚀 Déploiement

### Option 1: Déploiement Firebase Hosting (Recommandé)

```bash
# Installation de Firebase CLI
npm install -g firebase-tools

# Connexion à Firebase
firebase login

# Initialisation du projet
firebase init hosting

# Build de l'application
npm run build

# Déploiement
firebase deploy
```

### Option 2: Déploiement Vercel

```bash
# Installation de Vercel CLI
npm install -g vercel

# Déploiement
vercel --prod
```

### Option 3: Déploiement Netlify

```bash
# Installation de Netlify CLI
npm install -g netlify-cli

# Build et déploiement
npm run build
netlify deploy --prod --dir=build
```

### Option 3: Déploiement Manuel (VPS/Cloud)

```bash
# Build de l'application
npm run build

# Transfert des fichiers
scp -r build/* user@your-server:/var/www/easycovoit/

# Configuration du serveur web (Nginx/Apache)
# Voir la section "Configuration Serveur" ci-dessous
```

## 🌐 Configuration Serveur

### Configuration Nginx

```nginx
server {
    listen 80;
    server_name easycovoit.com www.easycovoit.com;
    
    # Redirection HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name easycovoit.com www.easycovoit.com;
    
    # Certificats SSL
    ssl_certificate /etc/letsencrypt/live/easycovoit.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/easycovoit.com/privkey.pem;
    
    # Configuration SSL
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512;
    ssl_prefer_server_ciphers off;
    
    # Document root
    root /var/www/easycovoit;
    index index.html;
    
    # Gestion des routes React
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Cache des assets statiques
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Compression gzip
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
    
    # Sécurité
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;
}
```

### Configuration Apache

```apache
<VirtualHost *:80>
    ServerName easycovoit.com
    ServerAlias www.easycovoit.com
    
    DocumentRoot /var/www/easycovoit
    
    <Directory /var/www/easycovoit>
        Options -Indexes +FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>
    
    # Gestion des routes React
    RewriteEngine On
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule . /index.html [L]
    
    # Cache et compression
    <IfModule mod_expires.c>
        ExpiresActive on
        ExpiresByType text/css "access plus 1 year"
        ExpiresByType application/javascript "access plus 1 year"
        ExpiresByType image/png "access plus 1 year"
        ExpiresByType image/jpg "access plus 1 year"
        ExpiresByType image/jpeg "access plus 1 year"
    </IfModule>
    
    <IfModule mod_deflate.c>
        AddOutputFilterByType DEFLATE text/plain
        AddOutputFilterByType DEFLATE text/html
        AddOutputFilterByType DEFLATE text/xml
        AddOutputFilterByType DEFLATE text/css
        AddOutputFilterByType DEFLATE application/xml
        AddOutputFilterByType DEFLATE application/xhtml+xml
        AddOutputFilterByType DEFLATE application/rss+xml
        AddOutputFilterByType DEFLATE application/javascript
        AddOutputFilterByType DEFLATE application/x-javascript
    </IfModule>
</VirtualHost>
```

## 🔒 Sécurité

### 1. Certificats SSL

```bash
# Installation de Certbot
sudo apt install certbot python3-certbot-nginx

# Obtention du certificat
sudo certbot --nginx -d easycovoit.com -d www.easycovoit.com

# Renouvellement automatique
sudo crontab -e
# Ajouter : 0 12 * * * /usr/bin/certbot renew --quiet
```

### 2. Configuration des Pare-feu

```bash
# UFW (Ubuntu)
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable

# iptables (CentOS/RHEL)
sudo iptables -A INPUT -p tcp --dport 22 -j ACCEPT
sudo iptables -A INPUT -p tcp --dport 80 -j ACCEPT
sudo iptables -A INPUT -p tcp --dport 443 -j ACCEPT
```

## 📊 Monitoring et Analytics

### 1. Google Analytics

Ajoutez votre ID de suivi dans `public/index.html` :

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### 2. Sentry pour le Monitoring des Erreurs

```bash
npm install @sentry/react @sentry/tracing
```

Configuration dans `src/index.tsx` :

```typescript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production",
  integrations: [new Sentry.BrowserTracing()],
  tracesSampleRate: 1.0,
});
```

## 🚀 Optimisations de Performance

### 1. Service Worker

```bash
npm install workbox-webpack-plugin
```

### 2. Compression des Assets

```bash
npm install compression-webpack-plugin
```

### 3. Optimisation des Images

```bash
npm install imagemin-webpack-plugin
```

## 📱 PWA (Progressive Web App)

### 1. Manifest

Créez `public/manifest.json` :

```json
{
  "short_name": "EasyCovoit",
  "name": "EasyCovoit - Covoiturage Simple et Sécurisé",
  "icons": [
    {
      "src": "favicon.ico",
      "sizes": "64x64 32x32 24x24 16x16",
      "type": "image/x-icon"
    },
    {
      "src": "logo192.png",
      "type": "image/png",
      "sizes": "192x192"
    },
    {
      "src": "logo512.png",
      "type": "image/png",
      "sizes": "512x512"
    }
  ],
  "start_url": ".",
  "display": "standalone",
  "theme_color": "#2563eb",
  "background_color": "#ffffff"
}
```

### 2. Service Worker

Créez `public/sw.js` :

```javascript
const CACHE_NAME = 'easycovoit-v1';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
```

## 🔄 Déploiement Continu (CI/CD)

### GitHub Actions

Créez `.github/workflows/deploy.yml` :

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run tests
      run: npm test
    
    - name: Build application
      run: npm run build
      env:
        REACT_APP_FIREBASE_API_KEY: ${{ secrets.FIREBASE_API_KEY }}
        REACT_APP_FIREBASE_AUTH_DOMAIN: ${{ secrets.FIREBASE_AUTH_DOMAIN }}
        REACT_APP_FIREBASE_PROJECT_ID: ${{ secrets.FIREBASE_PROJECT_ID }}
    
    - name: Deploy to Firebase
      uses: FirebaseExtended/action-hosting-deploy@v0
      with:
        repoToken: '${{ secrets.GITHUB_TOKEN }}'
        firebaseServiceAccount: '${{ secrets.FIREBASE_SERVICE_ACCOUNT }}'
        channelId: live
        projectId: easycovoit-24b1f
```

## 📋 Checklist de Déploiement

- [ ] Variables d'environnement configurées
- [ ] Firebase configuré et testé
- [ ] Build de production réussi
- [ ] Tests passés
- [ ] SSL configuré
- [ ] Domaines configurés
- [ ] Monitoring configuré
- [ ] Sauvegardes configurées
- [ ] Documentation mise à jour
- [ ] Équipe notifiée

## 🆘 Dépannage

### Problèmes Courants

1. **Erreur 404 sur les routes React**
   - Vérifiez la configuration du serveur web
   - Assurez-vous que toutes les routes redirigent vers `index.html`

2. **Problèmes de CORS**
   - Vérifiez la configuration Firebase
   - Ajoutez les domaines autorisés dans Firebase Console

3. **Erreurs de build**
   - Vérifiez les variables d'environnement
   - Nettoyez le cache : `npm run build -- --reset-cache`

## 📞 Support

Pour toute question concernant le déploiement :

- 📧 Email : support@easycovoit.com
- 📱 Slack : #deployment-support
- 📚 Documentation : https://docs.easycovoit.com

---

**Bonne chance pour votre déploiement ! 🚀**
