// Showing the list of posts.

function createElement(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function createButton(text, className, onClick) {
  const button = createElement("button", text);
  button.type = "button";
  button.className = className;
  button.addEventListener("click", onClick);
  return button;
}

/////////////  //////////////////  ///////////////////
function getRatings() {
  return JSON.parse(localStorage.getItem("ratings")) || {};
}

function saveRating(postId, stars) {
  const ratings = getRatings();
  ratings[postId] = stars;
  localStorage.setItem("ratings", JSON.stringify(ratings));
}

/////////////  //////////////////  ///////////////////
function createStars(post) {
  const box = document.createElement("div");
  box.className = "stars";

  const current = getRatings()[post.id] || 0;

  for (let i = 1; i <= 5; i++) {
   
    const star = createElement("span", i <= current ? "★" : "☆");
    star.className = "star";

    star.addEventListener("click", () => {
      saveRating(post.id, i === current ? 0 : i);     //saveRating(post.id, i);
      showPosts();
    });

    box.append(star);
  }

  return box;
}
/////////////////////////////////////////////////////////

function createPost(post) {
  const item = document.createElement("li");
  const date = new Date(post.createdAt).toLocaleString();
  const info = createElement("small", post.author + " · " + date);
  
if (post.updatedAt !== post.createdAt){
  const editedSpan = createElement("span", " . edited");
  editedSpan.classList.add('edited');
  info.append(editedSpan);
}

item.append(
  createElement("h3", post.title),
  createElement("p", post.text),
  info,
  createStars(post) 
);
////////////    ///////////     /////////////
  if (getKeys()[post.id]) {
    const actions = document.createElement("div");
    actions.className = "actions";
    actions.append(
      createButton("Edit", "secondary", () => startEdit(post)),
      createButton("Rename", "secondary", () => renamePost(post)),
      createButton("Delete", "danger", () => deletePost(post.id)),
    );
    item.append(actions);
  }
  return item;
}
///////////////////////////////////////////////////////////////////////

function renderPosts(posts) {
  list.innerHTML = "";
  statusBox.className = "";
  statusBox.textContent = "";

  if (allPosts.length === 0) {
    statusBox.textContent = "No news yet. Write the first one!";
  } else if (posts.length === 0) {
    statusBox.textContent = "No posts match your filters.";
  }
countBox.textCount = allPosts.length? `Showing ${posts.length} of ${allPosts.length}` : '';

  // TODO Step 3: set countBox.textContent to "Showing 3 of 12 posts".
  // 3 is posts.length, 12 is allPosts.length. If allPosts is empty, use "".

  posts.forEach((post) => list.append(createPost(post)));
}

//////////////////////////////////////////////////////////////////////
function getVisiblePosts() {
  let posts = [...allPosts];
  posts = posts.filter(post=>{
    const trimmedTitle = post.title.trim().toLowerCase();
    const trimmedValue = searchInput.value.trim().toLowerCase();
    console.log({trimmedTitle,trimmedValue})
    return trimmedTitle.includes(trimmedValue)
  });

if (sortSelect.value ==='newest')
  {
  posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

}else if (sortSelect.value ==='oldest')
  {
  posts.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
}
else if (sortSelect.value === "rating") {
  // المنشور اللي له نجوم أكثر يطلع أول (إذا ما له تقييم نعتبره 0)
  posts.sort((a, b) => (getRatings()[b.id] || 0) - (getRatings()[a.id] || 0)); // تنازلي من الاكبر 
}
//////////////     //////////////     /////////////

if (mineInput.checked)  // just mine 
{
  posts = posts.filter( (p) => getKeys()[p.id])
} 
return posts;
}

///////////////////////////////////////////////
function showPosts() {
  renderPosts(getVisiblePosts());
}
///////////////////////////////////////////////

function showLoading() {
  list.innerHTML = "";
  statusBox.className = "";
  statusBox.textContent = "Loading...";
  countBox.textContent = "";
}
////////////////////////////////////////////////////

function showError(message) {
  statusBox.className = "error";
  statusBox.textContent = "Error: " + message + " ";
  statusBox.append(createButton("Retry", "secondary", loadPosts));
}
/////////////////////////////////////////////////////////

async function loadPosts() {
  showLoading();

  try {
    allPosts = await request("/posts");
    showPosts();
  } catch (error) {
    showError(error.message);
  }
}
//////////////////////////////////////////////////////////////