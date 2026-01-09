# Eurodib Strapi

CMS для Eurodib на базе Strapi + PostgreSQL.

## Структура репозиториев

```
edib/
├── eurodib-frontend/     # Next.js фронтенд
├── eurodib-strapi/       # Strapi CMS (этот репозиторий)
└── sap-sync/             # SAP → Strapi синхронизация (будущее)
```

## Текущий статус

- ✅ Docker Compose с PostgreSQL настроен и запущен
- ✅ Strapi установлен и подключен к PostgreSQL
- ✅ Админка доступна на http://localhost:1337/admin

## Быстрый старт

### 1. Настройка окружения

```bash
# Создать .env из шаблона
cp .env.example .env

# Отредактировать .env (измените пароли!)
nano .env
```

### 2. Запуск PostgreSQL

```bash
# Запустить PostgreSQL
docker-compose up -d

# Проверить статус
docker-compose ps
```

### 3. Запуск Strapi

```bash
# Strapi уже установлен и настроен
# Запустить в режиме разработки:
npm run develop

# Админка будет доступна на:
# http://localhost:1337/admin
```

**Настройки базы данных** (уже в `.env`):
- `DATABASE_CLIENT=postgres`
- `DATABASE_HOST=localhost`
- `DATABASE_PORT=5433`  # Внешний порт (внутри контейнера 5432)
- `DATABASE_NAME=eurodib_strapi`
- `DATABASE_USERNAME=strapi`
- `DATABASE_PASSWORD=strapi_password`

## Переменные окружения

См. `.env.example` для всех доступных переменных.

## Документация

- [Docker Setup](../eurodib-frontend/docs/DOCKER_SETUP.md) — детальная инструкция по Docker Compose
- [Strapi Decisions](../eurodib-frontend/docs/STRAPI_DECISIONS.md) — архитектурные решения

## Разработка

### Подключение к базе данных

```bash
# Через psql
docker-compose exec postgres psql -U strapi -d eurodib_strapi

# Или через внешний клиент
# Host: localhost
# Port: 5433  # Внешний порт (внутри контейнера 5432)
# User: strapi
# Password: из .env
# Database: eurodib_strapi
```

### Остановка

```bash
# Остановить контейнеры
docker-compose down

# Остановить и удалить volumes (⚠️ удалит данные!)
docker-compose down -v
```

## Следующие шаги

1. ✅ Strapi установлен
2. ⏳ Настроить модели данных (см. `../eurodib-frontend/docs/STRAPI_DECISIONS.md`)
3. ⏳ Подключить к Next.js фронтенду
4. ⏳ Создать первого администратора (при первом входе в админку)
