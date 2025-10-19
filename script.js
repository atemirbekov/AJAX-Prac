const log = console.log;
const error = console.error;

log("Task 1");
log("AJAX (Async-s JS & XML) is a way optimize apps and sites");
log("by using async code to reload parts of the apps without having");
log("to refresh the whole page. Examples of apps and sites using it:");
log("Google Search, FB, X, Gmail, Google Maps, carts, forms, chats & SPAs.");

const xhr = new XMLHttpRequest();
xhr.open("GET", "https://jsonplaceholder.typicode.com/posts", true);
xhr.onload = function () {
  const posts = JSON.parse(xhr.responseText);
  log("\nTask 2");
  posts.forEach((post) => {
    log(post.title);
  });
};
xhr.send();

const xhr1 = new XMLHttpRequest();
xhr1.open("GET", "https://jsonplaceholder.typicode.com/posts", true);
xhr1.onload = function () {
  const posts = JSON.parse(xhr1.responseText);
  const postList = document.getElementById("postList");
  posts.forEach((post) => {
    const listItem = document.createElement("li");
    listItem.textContent = post.title;
    postList.appendChild(listItem);
  });
};
xhr1.send();

const xhr2 = new XMLHttpRequest();
xhr2.open("GET", "https://jsonplaceholder.typicode.com/posts", true);
xhr2.onload = function () {
  const posts = JSON.parse(xhr2.responseText);
  const postList = document.getElementById("postList1");
  posts.forEach((post) => {
    const listItem = document.createElement("li");
    listItem.innerHTML = `Title: ${post.title}<br/>Body: ${post.body}<br/>User ID: ${post.userId}<br/><br/>`;
    postList.appendChild(listItem);
  });
};
xhr2.send();

const xhr3 = new XMLHttpRequest();
xhr3.open("GET", "https://api.example.com/data", true);
xhr3.onload = function () {
  log("\nTask 5");
  if (xhr3.status === 200) {
    log(JSON.parse(xhr3.responseText));
  } else {
    error("Loading Error: ", xhr3.status);
  }
};
xhr3.onerror = function () {
  log("\nTask 5");
  error("Connection Error");
};
xhr3.send();

const xhr4 = new XMLHttpRequest();
let ind = "Loading data...\n";
log(ind);
xhr4.open("GET", "https://jsonplaceholder.typicode.com/posts/1", true);
xhr4.onload = function () {
  log("\nTask 6");
  if (xhr4.status === 200) {
    log(JSON.parse(xhr4.responseText));
  } else {
    error("Loading Error: ", xhr4.status);
  }
  ind = null;
};
xhr4.onerror = function () {
  log("\nTask 6");
  error("Connection Error");
  ind = null;
};
xhr4.send();
