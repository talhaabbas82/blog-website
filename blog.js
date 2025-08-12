let loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
if(!loggedUser){
    window.location.href = "index.html";
}

document.getElementById("welcome").innerText = "Welcome, " + loggedUser.name;

function loadBlogs(){
    let blogs = JSON.parse(localStorage.getItem("blogs")) || [];
    let blogList = document.getElementById("blogList");
    blogList.innerHTML = "";
    blogs
      .filter(b => b.userEmail === loggedUser.email)
      .forEach(b => {
        blogList.innerHTML += `<div class="blog-post"><h4>${b.title}</h4><p>${b.content}</p></div>`;
    });
}

document.getElementById("saveBlog").onclick = function(){
    let title = document.getElementById("blogTitle").value;
    let content = document.getElementById("blogContent").value;
    if(title && content){
        let blogs = JSON.parse(localStorage.getItem("blogs")) || [];
        blogs.push({title, content, userEmail: loggedUser.email});
        localStorage.setItem("blogs", JSON.stringify(blogs));
        loadBlogs();
        document.getElementById("blogTitle").value = "";
        document.getElementById("blogContent").value = "";
    }
};

document.getElementById("logoutBtn").onclick = function(){
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
};

loadBlogs();
