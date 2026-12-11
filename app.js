const API_URL = "https://jsonplaceholder.typicode.com/posts";

const postForm = document.querySelector("#post-form");
const titleInput = document.querySelector("#title");
const bodyInput = document.querySelector("#body");
const userIdInput = document.querySelector("#userId");
const submitButton = document.querySelector("#submit-button");
const formMessage = document.querySelector("#form-message");
const listStatus = document.querySelector("#list-status");
const postList = document.querySelector("#post-list");
const searchInput = document.querySelector("#search");

let posts = [];

function showMessage(element, message, type = "") {
  element.textContent = message;
  element.className = type ? `message ${type}` : "message";
}

function createPostElement(post) {

  const item = document.createElement("li");

  item.className = "post-card";

  const heading = document.createElement("h3");

  heading.textContent = post.title;

  const paragraph = document.createElement("p");

  paragraph.textContent = post.body;

  const meta = document.createElement("span");

  meta.className = "post-meta";

  meta.textContent = `Postare #${post.id} · Utilizator ${post.userId}`;

  const deleteButton = document.createElement("button");

  deleteButton.type = "button";

  deleteButton.className = "delete-button";

  deleteButton.dataset.id = post.id;

  deleteButton.textContent = "Șterge";

  item.append(heading, paragraph, meta, deleteButton);

  return item;

}

function renderPosts(items) {
  postList.replaceChildren();

  if (items.length === 0) {
    showMessage(listStatus, "Nu există postări care să corespundă căutării.");
    return;
  }

  showMessage(listStatus, `${items.length} postări afișate.`);
  const fragment = document.createDocumentFragment();

  items.forEach((post) => {
    fragment.append(createPostElement(post));
  });

  postList.append(fragment);
}

async function loadPosts() {
  showMessage(listStatus, "Se încarcă postările…");

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Cererea a eșuat cu statusul ${response.status}.`);
    }

    posts = await response.json();
    renderPosts(posts);
  } catch (error) {
    console.error("Eroare la încărcarea postărilor:", error);
    postList.replaceChildren();
    showMessage(listStatus, "Nu am putut încărca postările. Verifică conexiunea și încearcă din nou.", "error");
  }
}

async function createPost(event) {
  event.preventDefault();
  showMessage(formMessage, "");
  submitButton.disabled = true;

  const formData = new FormData(postForm);
  const newPost = {
    title: formData.get("title").trim(),
    body: formData.get("body").trim(),
    userId: Number(formData.get("userId"))
  };

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newPost)
    });

    const responseData = await response.json().catch(() => ({}));

    if (!response.ok) {
      const serverMessage = responseData.message || responseData.error ||
        `Serverul a răspuns cu statusul ${response.status}.`;
      showMessage(formMessage, serverMessage, "error");
      return;
    }

    if (response.status === 201) {
      posts.unshift(responseData);
      postForm.reset();
      userIdInput.value = "1";
      searchInput.value = "";
      renderPosts(posts);
      showMessage(formMessage, "Postarea a fost creată cu succes!", "success");
    } else {
      showMessage(formMessage, `Răspuns neașteptat de la server: ${response.status}.`, "error");
    }
  } catch (error) {
    console.error("Eroare la crearea postării:", error);
    showMessage(formMessage, "Eroare de rețea. Nu am putut trimite postarea. Încearcă din nou.", "error");
  } finally {
    submitButton.disabled = false;
  }
}

function handleListClick(event) {

  const button = event.target.closest(".delete-button");

  if (!button || !postList.contains(button)) return;

  const postId = Number(button.dataset.id);

  posts = posts.filter(post => post.id !== postId);

  renderPosts(posts);

}

function filterPosts() {

  const query = searchInput.value.trim().toLowerCase();

  const filteredPosts = posts.filter((post) =>

    post.title.toLowerCase().includes(query)

  );

  renderPosts(filteredPosts);

}

postForm.addEventListener("submit", createPost);

postList.addEventListener("click", handleListClick);

document.addEventListener("input", (event) => {

  if (event.target.matches("#search")) {

    filterPosts();

  }

});

loadPosts();
