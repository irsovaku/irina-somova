# Irina Somova — портфолио

Статический сайт для GitHub Pages. Не требует Node.js, npm, сборки, платного хостинга или внешних CDN.

## Публикация через GitHub Desktop (рекомендуемый способ)

1. Распакуйте архив. В корне распакованной папки должны быть `index.html`, `styles.css`, `script.js`, `assets/`, `.nojekyll` и этот README.
2. Установите [GitHub Desktop](https://desktop.github.com/) и войдите в свой аккаунт GitHub.
3. В GitHub Desktop выберите **File → New Repository**. В Name укажите `irina-somova`, в Local Path — папку, где хотите создать репозиторий. Нажмите Create Repository.
4. Откройте новую локальную папку (**Repository → Show in Finder** на Mac). Скопируйте в неё содержимое распакованного архива, включая всю папку `assets` и скрытый файл `.nojekyll`. Чтобы показать скрытые файлы в Finder, нажмите Command + Shift + точка. Не копируйте сам ZIP. Убедитесь, что `index.html` находится в корне репозитория.
5. Вернитесь в GitHub Desktop. Внизу слева в поле Summary напишите `Publish portfolio`, нажмите Commit to main. Если ветка называется иначе, можно использовать её имя.
6. Нажмите Publish repository. Для бесплатного GitHub Pages снимите галочку Keep this code private; сайт будет общедоступным. Публикуйте только с разрешения Ирины (включая резюме и личные фотографии).
7. Откройте репозиторий на github.com через Repository → View on GitHub.
8. В репозитории выберите Settings → Pages → Build and deployment. В Source выберите Deploy from a branch, Branch — main (или фактическую ветку), папку — /(root). Нажмите Save.
9. Дождитесь окончания сборки (обычно несколько минут). В Settings → Pages появится опубликованный адрес, обычно `https://ИМЯ_ПОЛЬЗОВАТЕЛЯ.github.io/irina-somova/`. Нажмите Visit site.

Официальные инструкции:
- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Выбор ветки и папки публикации](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub Desktop](https://docs.github.com/en/desktop/adding-and-cloning-repositories/adding-an-existing-project-to-github-using-github-desktop)

## Локальная проверка

Можно открыть index.html напрямую. Для проверки в условиях, похожих на хостинг, запустите в терминале из папки сайта:

```bash
python3 -m http.server 8000
```

Перейдите по адресу http://localhost:8000. Остановить сервер — Ctrl+C.

Проверьте заставку и «пропустить», прокрутку пространственной галереи, изображения и видео в кейсах, переход к следующему проекту, кнопку назад браузера, раздел «обо мне», перетаскивание и карусели карточек, контакты, сову и скачивание CV. На телефоне проверьте меню и размер карточек.

## Обновление сайта

Замените нужные файлы в локальном репозитории, сохраняя структуру и относительные пути. В GitHub Desktop создайте коммит и нажмите Push origin. GitHub Pages автоматически публикует обновление с выбранной ветки.

## Структура

- index.html — разметка
- styles.css — оформление и анимации
- script.js — логика интерфейса и данные проектов
- assets/images — изображения, включая полноразмерные рендеры и иллюстрации
- assets/previews — лёгкие превью
- assets/video — видео
- assets/fonts — локальный шрифт и лицензия
- assets/documents — CV
- .nojekyll — отключает обработку статических файлов Jekyll

На первой странице загружаются скрипт, стили, шрифт, заставка и ближайшие обложки. Полные изображения в кейсах загружаются по мере просмотра, а материалы «обо мне» — при открытии раздела. Аудио создаётся программно. Все пути относительные, поэтому сайт работает в подкаталоге GitHub Pages.
