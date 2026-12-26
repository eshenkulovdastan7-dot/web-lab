import { requestJSON } from "./api.js";

const base = "https://jsonplaceholder.typicode.com";
const list = document.querySelector("#blog-list");
const status = document.querySelector("#blog-status");
const retryButton = document.querySelector("#blog-retry");
const moreButton = document.querySelector("#blog-more");
const searchInput = document.querySelector("#blog-search");
const authorSelect = document.querySelector("#blog-author");

let posts = [];
let users = [];
let limit = 6;
let loading = false;
let initialized = false;
const commentsCache = new Map();
const commentsRequests = new Map();

function showBlogState(state, message = "") {
  status.hidden = !message;
  status.textContent = message;
  status.dataset.state = state;
  retryButton.hidden = state !== "error";
  list.hidden = state === "error" || state === "loading";
  moreButton.hidden = state === "error" || state === "loading" || posts.length === 0;
}

function filterPosts(items, query, authorId) {
  const searchText = query.trim().toLowerCase();
  return items.filter((post) =>
    post.title.toLowerCase().includes(searchText) &&
    (authorId === "all" || post.userId === Number(authorId))
  );
}

function createBlogCard(post, author) {
  const card = document.createElement("article");
  card.classList.add("blog-card");

  const title = document.createElement("h3");
  title.textContent = post.title;

  const body = document.createElement("p");
  body.textContent = post.body;

  const name = document.createElement("p");
  name.classList.add("blog-author");
  name.textContent = author?.name ?? "Неизвестный автор";

  const detailsButton = document.createElement("button");
  detailsButton.type = "button";
  detailsButton.classList.add("button", "button-outline");
  detailsButton.textContent = "Читать подробнее";

  const commentsArea = document.createElement("div");
  commentsArea.classList.add("blog-comments");
  commentsArea.hidden = true;

  async function showComments() {
    commentsArea.hidden = false;
    detailsButton.textContent = "Скрыть комментарии";

    if (commentsCache.has(post.id)) {
      renderComments(commentsArea, commentsCache.get(post.id));
      return;
    }

    commentsArea.textContent = "Загрузка комментариев...";
    try {
      let request = commentsRequests.get(post.id);
      if (!request) {
        request = requestJSON(base + "/posts/" + post.id + "/comments");
        commentsRequests.set(post.id, request);
      }
      const comments = await request;
      commentsCache.set(post.id, comments);
      commentsRequests.delete(post.id);
      renderComments(commentsArea, comments);
    } catch (error) {
      commentsRequests.delete(post.id);
      commentsArea.replaceChildren();
      const errorText = document.createElement("p");
      errorText.textContent = "Не удалось загрузить комментарии: " + error.message;
      const retry = document.createElement("button");
      retry.type = "button";
      retry.textContent = "Повторить";
      retry.addEventListener("click", showComments);
      commentsArea.append(errorText, retry);
    }
  }

  detailsButton.addEventListener("click", () => {
    if (commentsArea.hidden) {
      showComments();
    } else {
      commentsArea.hidden = true;
      detailsButton.textContent = "Читать подробнее";
    }
  });

  card.append(title, body, name, detailsButton, commentsArea);
  return card;
}

function renderComments(container, comments) {
  container.replaceChildren();
  if (comments.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "Комментариев пока нет.";
    container.appendChild(empty);
    return;
  }

  comments.forEach((comment) => {
    const item = document.createElement("article");
    item.classList.add("blog-comment");
    const commentName = document.createElement("h4");
    commentName.textContent = comment.name;
    const commentBody = document.createElement("p");
    commentBody.textContent = comment.body;
    item.append(commentName, commentBody);
    container.appendChild(item);
  });
}

function renderBlog() {
  const filtered = filterPosts(posts, searchInput.value, authorSelect.value);
  list.replaceChildren();

  filtered.slice(0, limit).forEach((post) => {
    const author = users.find((user) => user.id === post.userId);
    list.appendChild(createBlogCard(post, author));
  });

  if (filtered.length === 0) {
    showBlogState("empty", "Публикации не найдены.");
  } else {
    showBlogState("success");
  }
  moreButton.hidden = limit >= filtered.length;
}

function fillAuthors() {
  authorSelect.replaceChildren();
  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "Все авторы";
  authorSelect.appendChild(allOption);

  users.forEach((user) => {
    const option = document.createElement("option");
    option.value = String(user.id);
    option.textContent = user.name;
    authorSelect.appendChild(option);
  });
}

export async function loadBlog() {
  if (loading) return;
  loading = true;
  retryButton.disabled = true;
  showBlogState("loading", "Загрузка публикаций...");
  try {
    const [loadedPosts, loadedUsers] = await Promise.all([
      requestJSON(base + "/posts"),
      requestJSON(base + "/users"),
    ]);
    posts = loadedPosts;
    users = loadedUsers;
    limit = 6;
    fillAuthors();
    renderBlog();
  } catch (error) {
    posts = [];
    users = [];
    list.replaceChildren();
    showBlogState("error", "Не удалось загрузить Blog: " + error.message);
  } finally {
    loading = false;
    retryButton.disabled = false;
  }
}

function initBlogControls() {
  if (initialized) return;
  initialized = true;

  searchInput.addEventListener("input", () => {
    limit = 6;
    renderBlog();
  });

  authorSelect.addEventListener("change", () => {
    limit = 6;
    renderBlog();
  });

  moreButton.addEventListener("click", () => {
    limit += 6;
    renderBlog();
  });

  retryButton.addEventListener("click", loadBlog);
}

initBlogControls();
