# ============================================
# ORFAN.UZ - VPS Serverga O'rnatish Qo'llanmasi
# Termius orqali
# ============================================

## 📋 Talab qilinadigan:
- Ubuntu 20.04+ VPS server
- Domain (orfan.uz) server IP'ga yo'naltirilgan
- SSH kirish huquqi

---

## 🚀 1-QADAM: Serverga ulanish

Termius'da yangi host qo'shing:
- Address: sizning_server_ip
- Username: root (yoki sizning username)
- Password yoki SSH key

---

## 🔧 2-QADAM: Tizimni tayyorlash

```bash
# Tizimni yangilash
sudo apt update && sudo apt upgrade -y

# Node.js 20.x o'rnatish
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# PM2 o'rnatish
sudo npm install -g pm2

# Nginx o'rnatish
sudo apt install -y nginx

# Git o'rnatish
sudo apt install -y git
```

---

## 📥 3-QADAM: Loyihani yuklash

```bash
# Papka yaratish
sudo mkdir -p /var/www/orfan.uz
sudo chown -R $USER:$USER /var/www/orfan.uz

# GitHub'dan clone
cd /var/www/orfan.uz
git clone https://github.com/Bekmuhammad-Devoloper/orfan.uz.git .

# NPM paketlar
npm install --production
```

---

## 📝 4-QADAM: .env fayl yaratish

```bash
nano /var/www/orfan.uz/.env
```

Quyidagilarni kiriting:
```
PORT=2000
MONGODB_URI=mongodb+srv://orfanuz:ezcBrzSh86vgVsSm@cluster0.ig1xucf.mongodb.net/orfanuz
SESSION_SECRET=orfan_uz_super_secret_key_2024_production
API_SECRET_KEY=7439559204:AAEJvQHjTlWc5Zxgo1uCbS-r2NpxESGRPU8
SMS_API_URL=https://notify.eskiz.uz/api
SMS_EMAIL=zaxiriddin@gmail.com
SMS_PASSWORD=tscVuWkAgOjPoivVpbmR2OFAEsRiNiGMFAXtPtMe
SMS_TEMPLATE=Orfan.uz platformasiga kirish uchun bir martalik kod : {otp}.
SEND_REAL_SMS=true
NODE_ENV=production
```

Saqlash: `Ctrl+X` → `Y` → `Enter`

---

## ⚙️ 5-QADAM: Nginx sozlash

```bash
# Konfiguratsiya yaratish
sudo nano /etc/nginx/sites-available/orfan.uz
```

Quyidagini kiriting:
```nginx
server {
    listen 80;
    server_name orfan.uz www.orfan.uz;

    location / {
        proxy_pass http://localhost:2000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Saytni yoqish
sudo ln -s /etc/nginx/sites-available/orfan.uz /etc/nginx/sites-enabled/

# Nginx tekshirish
sudo nginx -t

# Nginx qayta yuklash
sudo systemctl reload nginx
```

---

## 🚀 6-QADAM: PM2 bilan ishga tushirish

```bash
cd /var/www/orfan.uz

# Ilovani ishga tushirish
pm2 start app.js --name "orfan.uz"

# Avtomatik ishga tushishni sozlash
pm2 startup
pm2 save

# Status tekshirish
pm2 status
```

---

## 🔒 7-QADAM: SSL sertifikat (HTTPS)

```bash
# Certbot o'rnatish
sudo apt install -y certbot python3-certbot-nginx

# SSL olish
sudo certbot --nginx -d orfan.uz -d www.orfan.uz

# Avtomatik yangilash tekshirish
sudo certbot renew --dry-run
```

---

## ✅ 8-QADAM: Tekshirish

Brauzerda oching:
- http://orfan.uz
- https://orfan.uz

---

## 🔄 Yangilash (keyinchalik)

```bash
cd /var/www/orfan.uz
git pull
npm install --production
pm2 restart orfan.uz
```

---

## 📊 PM2 buyruqlari

```bash
pm2 status          # Status ko'rish
pm2 logs orfan.uz   # Loglarni ko'rish
pm2 restart orfan.uz # Qayta ishga tushirish
pm2 stop orfan.uz   # To'xtatish
pm2 delete orfan.uz # O'chirish
```

---

## ❓ Muammolar

### MongoDB ulanmayapti
- MongoDB Atlas → Network Access → 0.0.0.0/0 qo'shing

### Port band
```bash
sudo lsof -i :2000
sudo kill -9 <PID>
```

### Nginx xatosi
```bash
sudo nginx -t
sudo tail -f /var/log/nginx/error.log
```
