# Son Dakika Haber Akışı - Vercel

X (Twitter) API v2 kullanan haber akışı sitesi. Vercel'e hazır.

## 📁 Proje Yapısı

```
vercel-project/
├── api/
│   └── tweets.js       # Serverless API (X API proxy)
├── index.html          # Frontend
├── package.json
├── vercel.json
└── README.md
```

## 🚀 Vercel'e Deploy

### 1. GitHub'a Yükle

Dosyaları bir GitHub reposuna yükleyin.

### 2. Vercel'e Bağla

1. [vercel.com](https://vercel.com)'a gidin
2. "Add New Project" → GitHub reponuzu seçin
3. Import edin

### 3. Environment Variables Ekle

Import ekranında veya **Settings → Environment Variables**:

| Name | Value |
|------|-------|
| `X_BEARER_TOKEN` | Bearer token'ınız |
| `X_USERNAME` | `sondakika` (opsiyonel) |
| `X_TWEET_COUNT` | `25` (opsiyonel) |

### 4. Deploy

"Deploy" butonuna tıklayın. Bitti! 🎉

## ⚙️ Environment Variables

| Değişken | Açıklama | Zorunlu |
|----------|----------|---------|
| `X_BEARER_TOKEN` | X API Bearer Token | ✅ |
| `X_USERNAME` | Takip edilecek hesap | ❌ (varsayılan: sondakika) |
| `X_TWEET_COUNT` | Tweet sayısı | ❌ (varsayılan: 25) |

## 📝 X API Bearer Token Alma

1. [developer.twitter.com](https://developer.twitter.com/en/portal/dashboard) adresine gidin
2. Bir proje oluşturun
3. "Keys and Tokens" → Bearer Token'ı kopyalayın

## 🔒 Güvenlik

- API anahtarları Vercel environment variables'da gizli saklanır
- Frontend'de hiçbir gizli bilgi bulunmaz
- Serverless function tüm API çağrılarını proxy'ler
