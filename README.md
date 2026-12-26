# Growing Landing

Персональный сайт-портфолио, созданный с помощью HTML, CSS и Vanilla JavaScript.
 https://eshenkulovdastan7-dot.github.io/web-lab/
## Технологии

- HTML5
- CSS3
- Vanilla JavaScript
- Fetch API и JSON
- ES Modules
- JSONPlaceholder
- GitHub Pages

## Функциональность

- Профиль разработчика, навыки и услуги
- Динамическая загрузка проектов, услуг и отзывов из локальных JSON-файлов
- Поиск, фильтрация, сортировка и избранное для проектов
- Сохранение фильтров, избранного и черновика формы в localStorage
- Счётчик посещений через sessionStorage
- Переключение темы и FAQ
- Слайдер отзывов
- Валидация контактной формы с имитацией отправки
- Blog: публикации и авторы из JSONPlaceholder, поиск, фильтр автора, показ ещё и комментарии
- Состояния Loading, Error, Empty, Success и повторная загрузка

## Структура проекта

- `index.html` — разметка сайта
- `styles.css` — стили и адаптивная сетка
- `data/` — локальные JSON-файлы
- `js/` — ES-модули приложения
- `img/` — изображения проектов

## Запуск

1. Откройте папку проекта в Visual Studio Code.
2. Запустите `index.html` через расширение Live Server.
3. Не открывайте страницу напрямую через `file://`, так как Fetch API требует HTTP-сервер.

## Проверка HTTP-методов

Учебные запросы GET, POST, PUT, PATCH и DELETE находятся в отдельном модуле и не запускаются автоматически при открытии сайта. Для запуска откройте Console на странице сайта и выполните:

```js
import("./js/http-demo.js").then(({ runHttpDemo }) => runHttpDemo());
```

JSONPlaceholder имитирует изменения: тестовые записи не сохраняются на сервере.

## Публикация

GitHub Pages: https://eshenkulovdastan7-dot.github.io/web-lab/

Репозиторий использует статическую публикацию из ветки `main`, папка `/ (root)`.
