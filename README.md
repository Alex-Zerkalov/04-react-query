# Пошук фільмів із пагінацією

Пошук фільмів через TMDB API. Запитами, кешем і сторінками результатів керує TanStack Query.

**Виконав:** Зеркалов Олексій Олегович

## Запуск

```bash
npm install
cp .env.example .env   # вписати токен
npm run dev
```

Застосунок відкриється на http://localhost:5173.

## Змінна оточення

| Змінна | Опис |
|---|---|
| `VITE_TMDB_TOKEN` | API Read Access Token з https://www.themoviedb.org/settings/api |

Файл із токеном не потрапляє в репозиторій. На Vercel змінну треба додати в Settings → Environment Variables.

## Технології

React, TypeScript, Vite, TanStack Query, React Paginate, axios, react-hot-toast, CSS Modules.
