document.querySelector('.btn').addEventListener('click', function () {
    let postsContainer = document.getElementById('posts-container');
    postsContainer.innerHTML = '<div class="loading">Loading posts</div>';
    
    $.ajax({
        url: 'https://jsonplaceholder.typicode.com/posts',
        method: 'GET',
        dataType: 'json',
        success: function (data) {
            postsContainer.innerHTML = '';

            data.forEach(function (post) {
                let postDiv = document.createElement('div');
                postDiv.className = 'post-card';

                postDiv.innerHTML = `
                    <div class="post-id">ID: ${post.id}</div>
                    <div class="post-title">${post.title}</div>
                    <div class="post-body">${post.body}</div>
                `;

                postsContainer.appendChild(postDiv);
            });
        },
        error: function() {
            postsContainer.innerHTML = '<div class="error-message">Failed to load posts. Please try again.</div>';
        }
    });
});

// Find Post function
function findPost() {
    let id = document.querySelector('input[type="number"]').value;
    let postsContainer = document.getElementById('posts-container');

    if (!id || id < 1 || id > 100) {
        postsContainer.innerHTML = '<div class="error-message">⚠️ Please enter a valid ID between 1-100</div>';
        return;
    }
    
    postsContainer.innerHTML = '<div class="loading">Searching for post</div>';
    
    $.ajax({
        url: `https://jsonplaceholder.typicode.com/posts/${id}`,
        method: 'GET',
        dataType: 'json',
        success: function (data) {
            postsContainer.innerHTML = '';

            let postDiv = document.createElement('div');
            postDiv.className = 'post-card';

            postDiv.innerHTML = `
                <div class="post-id">ID: ${data.id}</div>
                <div class="post-title">${data.title}</div>
                <div class="post-body">${data.body}</div>
            `;

            postsContainer.appendChild(postDiv);
        },
        error: function() {
            postsContainer.innerHTML = '<div class="error-message">Post not found. Please try a different ID.</div>';
        }
    });
}

// Click event for Find Post button
document.querySelector('.btn-submit').addEventListener('click', findPost);

// Enter key event for input field
document.querySelector('input[type="number"]').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        findPost();
    }
});


