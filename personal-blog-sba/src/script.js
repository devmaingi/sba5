// import './style.css'




// Utility functions
// Generate a unique ID for each post
function generateId() {
  return '_' + Math.random().toString(36).substr(2, 9);
}
// Load and save posts to localStorage
function loadPosts() {
  return JSON.parse(localStorage.getItem('posts')) || [];
}
// Save posts to localStorage
function savePosts(posts) {
  localStorage.setItem('posts', JSON.stringify(posts));
}

// Application state
let posts = loadPosts();
let editingPostId = null;

// our form DOM references
const postForm = document.getElementById('post-form');
const titleInput = document.getElementById('title-input');
const contentInput = document.getElementById('content-input');
const titleError = document.getElementById('title-error');
const contentError = document.getElementById('content-error');
const postsList = document.getElementById('posts-list');

// Rendering posts to the DOM
function renderPosts() {
  postsList.innerHTML = '';
  posts.forEach(post => {
    const postDiv = document.createElement('div');
    postDiv.className = 'post';
    postDiv.innerHTML = `
      <div class="post-title">${post.title}</div>
      <div class="post-content">${post.content}</div>
      <div class="post-actions">
        <button data-id="${post.id}" class="edit-btn">Edit</button>
        <button data-id="${post.id}" class="delete-btn">Delete</button>
      </div>
      <div class="post-timestamp">${new Date(post.timestamp).toLocaleString()}</div>
    `;
    postsList.appendChild(postDiv);
  });
}

// Validation function
function validateForm(title, content) {
  let valid = true;
  if (!title.trim()) {
    titleError.textContent = 'Title is required.';
    valid = false;
  } else {
    titleError.textContent = '';
  }
  if (!content.trim()) {
    contentError.textContent = 'Content is required.';
    valid = false;
  } else {
    contentError.textContent = '';
  }
  return valid;
}

// Adding or updating a post on form submit
postForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const title = titleInput.value;
  const content = contentInput.value;
  if (!validateForm(title, content)) return;
  if (editingPostId) {
    const idx = posts.findIndex(post => post.id === editingPostId);
    posts[idx].title = title;
    posts[idx].content = content;
    posts[idx].timestamp = Date.now();
    editingPostId = null;
    postForm.querySelector('button[type="submit"]').textContent = 'Add Post';
  } else {
    const newPost = {
      id: generateId(),
      title,
      content,
      timestamp: Date.now()
    };
    posts.unshift(newPost);
  }
  savePosts(posts);
  renderPosts();
  postForm.reset();
  titleError.textContent = '';
  contentError.textContent = '';
});

// Edit and Delete buttons
postsList.addEventListener('click', function(e) {
  if (e.target.classList.contains('edit-btn')) {
    const postId = e.target.dataset.id;
    const post = posts.find(p => p.id === postId);
    titleInput.value = post.title;
    contentInput.value = post.content;
    editingPostId = postId;
    postForm.querySelector('button[type="submit"]').textContent = 'Update Post';
  } else if (e.target.classList.contains('delete-btn')) {
    posts = posts.filter(post => post.id !== e.target.dataset.id);
    savePosts(posts);
    renderPosts();
  }
});

// Initial render 
renderPosts();
