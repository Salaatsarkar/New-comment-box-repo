document.getElementById('btn-comment-website').addEventListener('click',function(){
    const commentWebsite = document.getElementById('comment-About-Website');
    const newComment = commentWebsite.value;

    //find parent
    const parentElement = document.getElementById('parent');
    console.log(parentElement);

    //create child element

    const createChildElement = document.createElement('p');
    createChildElement.classList.add('about-website');
    createChildElement.innerText = newComment;

    //add child
    const parent = parentElement.appendChild(createChildElement);

    //clean text box after submit
    commentWebsite.value = '';  
})