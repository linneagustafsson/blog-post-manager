import "./style.css";

//typdefinitioner
export type BlogPost = {
  title: string;
  body: string;
  author: string;
  timestamp: number;
};
// 1. Hämta DOM-element
const searchInput = document.getElementById("searchInput") as HTMLInputElement;

searchInput.addEventListener("input", () => {
  renderPosts();
});

const form = document.getElementById("postForm") as HTMLFormElement;
const titleInput = document.getElementById("title") as HTMLInputElement;
const bodyInput = document.getElementById("body") as HTMLTextAreaElement;
const authorInput = document.getElementById("author") as HTMLInputElement;
const sortSelect = document.getElementById("sortSelect") as HTMLSelectElement;
const postsContainer = document.getElementById(
  "postsContainer"
) as HTMLDivElement;

// Data
let posts: BlogPost[] = [];

//Ladda från local storage
const savedPosts = localStorage.getItem("posts");
if (savedPosts) {
  posts = JSON.parse(savedPosts);
  renderPosts();
}

// 3. Eventlistener för formuläret
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (
    !titleInput.value.trim() ||
    !bodyInput.value.trim() ||
    !authorInput.value.trim()
  ) {
    alert("Alla fält måste fyllas i!");
    return;
  }

  const newPost: BlogPost = {
    title: titleInput.value,
    body: bodyInput.value,
    author: authorInput.value,
    timestamp: Date.now(),
  };

  posts.push(newPost);
  sortPosts(); // sortera direkt
  localStorage.setItem("posts", JSON.stringify(posts));
  renderPosts();
  form.reset();
});

// Funktion: Sortera inlägg
function sortPosts() {
  if (sortSelect.value === "author") {
    posts.sort((a, b) => a.author.localeCompare(b.author));
  } else {
    posts.sort((a, b) => b.timestamp - a.timestamp);
  }
}

// Funktion :visa inlägg
function renderPosts() {
  sortPosts();
  postsContainer.innerHTML = "";

  const searchTerm = searchInput.value.toLowerCase();

  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchTerm) ||
      post.author.toLowerCase().includes(searchTerm)
  );

  for (const post of filteredPosts) {
    const postElement = document.createElement("div");
    postElement.classList.add("post");

    postElement.innerHTML = `
      <h2>${post.title}</h2>
      <p>${post.body}</p>
      <p><strong>Författare:</strong> ${post.author}</p>
      <p><em>${new Date(post.timestamp).toLocaleDateString("sv-SE", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })}</em></p>
    `;
    //radera-knappen
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️ Radera";
    deleteBtn.addEventListener("click", () => {
      posts = posts.filter((p) => p !== post);
      localStorage.setItem("posts", JSON.stringify(posts));
      renderPosts();
    });

    //redigera-knappen
    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️ Redigera";
    editBtn.addEventListener("click", () => {
      titleInput.value = post.title;
      bodyInput.value = post.body;
      authorInput.value = post.author;

      posts = posts.filter((p) => p !== post);
      localStorage.setItem("posts", JSON.stringify(posts));
      renderPosts();
    });

    postElement.appendChild(deleteBtn);
    postElement.appendChild(editBtn);
    postsContainer.appendChild(postElement);
  }
}
