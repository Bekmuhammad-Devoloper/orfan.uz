#!/bin/bash

# ============================================
# ORFAN.UZ - Server O'rnatish Skripti
# Termius orqali VPS'ga o'rnatish uchun
# ============================================

echo "🚀 ORFAN.UZ Server O'rnatish boshlandi..."

# 1. Tizimni yangilash
echo "📦 Tizim yangilanmoqda..."
sudo apt update && sudo apt upgrade -y

# 2. Node.js o'rnatish (v20.x)
echo "📦 Node.js o'rnatilmoqda..."
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# 3. PM2 o'rnatish (process manager)
echo "📦 PM2 o'rnatilmoqda..."
sudo npm install -g pm2

# 4. Nginx o'rnatish
echo "📦 Nginx o'rnatilmoqda..."
sudo apt install -y nginx

# 5. Git o'rnatish
echo "📦 Git o'rnatilmoqda..."
sudo apt install -y git

# 6. Loyiha papkasini yaratish
echo "📁 Loyiha papkasi yaratilmoqda..."
sudo mkdir -p /var/www/orfan.uz
sudo chown -R $USER:$USER /var/www/orfan.uz

# 7. GitHub'dan clone qilish
echo "📥 Loyiha yuklanmoqda..."
cd /var/www/orfan.uz
git clone https://github.com/Bekmuhammad-Devoloper/orfan.uz.git .

# 8. NPM paketlarni o'rnatish
echo "📦 NPM paketlar o'rnatilmoqda..."
npm install --production

echo "✅ Asosiy o'rnatish tugadi!"
echo ""
echo "⚠️  Endi quyidagilarni qo'lda bajaring:"
echo "1. .env faylni yarating"
echo "2. Nginx sozlang"
echo "3. PM2 bilan ishga tushiring"
echo ""
echo "Batafsil ko'rsatmalar uchun README faylni o'qing."
