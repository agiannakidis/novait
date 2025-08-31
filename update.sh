#!/bin/bash
set -e

PROJECT_DIR="/root/novait"
CONTAINER_NAME="novait_web"

echo "🚀 Обновление проекта NovaIT..."

cd "$PROJECT_DIR"

if [ -d .git ]; then
  echo "📥 Обновляем код из Git..."
  git pull origin main || echo "⚠️ Git pull не выполнен"
fi

echo "🐳 Перезапускаем Docker..."
docker compose down
docker compose up -d --build

echo "🔎 Проверяем статус..."
docker ps | grep $CONTAINER_NAME || echo "⚠️ Контейнер $CONTAINER_NAME не найден"

echo "📜 Логи Caddy:"
docker logs --tail 20 $CONTAINER_NAME

echo "✅ Обновление завершено!"
