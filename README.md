# Wedding Invite Site

Одностраничный сайт с вертикальной прокруткой дизайнерских пригласительных.

## 1) Подготовьте изображения

Положите файлы пригласительных в папку `public/images` в таком порядке:

- `1.png`
- `2.png`
- `3.png`
- `4.png`
- `5.png`
- `6.png`

Если исходники лежат в корневой папке `images`, просто скопируйте их:

```bash
cp images/* public/images/
```

## 2) Версия Node.js

Требуется Node.js `>=20.9.0`.

Если используете `nvm`, в корне проекта выполните:

```bash
nvm install
nvm use
```

Проверка версии:

```bash
node -v
```

## 3) Установка и запуск

```bash
npm install
npm run dev
```

Откройте `http://localhost:3000`.

## 4) Продакшн-сборка

```bash
npm run build
npm start
```
