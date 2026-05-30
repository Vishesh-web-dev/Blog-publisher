async function storeData(event) {
    if (!titleInput.value) {
        showError("Title is Required");
        return;
    }
    if (!urlInput.value) {
        showError("URL is Required");
        return;
    }
    if (allBlogsData?.find((blog) => blog.urlSlug === urlInput.value) && !isEditing) {
        showError("URL already Exists");
        return;
    }
    let urlSlug = urlInput.value,
        title = titleInput.value,
        subText = subTextInput.value,
        body = textEditor.children[0].innerHTML,
        attachments = fileInput.value,
        authorName = currUserData.userName,
        modifiedByAuthorName = "",
        showAuthor = showAuthorCheckBox.checked,
        status = "draft",
        publishAt = "",
        messageAt = "",
        createdBy, updatedBy;

    let dateTimeString = dateInput.value + 'T' + timeInput.value + ':00';
    let dateTime = new Date(dateTimeString);
    console.log(fileInput.value);

    if (event.target.innerText === "Publish") {
        if (dateTime < Date.now()) {
            showError("Selected Time and Date Should in Future");
            return;
        }
        status = "scheduled";
        publishAt = dateTime;
        messageAt = new Date(dateTime.getTime() - (60 * 60 * 1000));
        if (messageAt.getTime() < Date.now()) {
            messageAt = new Date(Date.now() + (30 * 1000)); //30 sec
        }
        messageAt = messageAt.toISOString();

        if (isEditing) {
            deletePreviousShedulers(urlSlug);
        }
        fetch("http://localhost:4000/blog/scheduleBlogMail", {
            method: "GET",
            headers: {
                'Content-Type': 'application/json',
                "urlSlug": urlSlug,
                "messageAt": messageAt
            }
        })
        //publish blog
        fetch("http://localhost:4000/blog/publishBlog", {
            method: "GET",
            headers: {
                'Content-Type': 'application/json',
                "urlSlug": urlSlug,
                "publishAt": publishAt
            }
        })
    }

    let apiUrlPath = "save",
        method = "POST";

    if (isEditing) {
        apiUrlPath = "update";
        method = "PATCH"
        modifiedByAuthorName = currUserData.userName;
        updatedBy = currUserData._id;
    } else {
        createdBy = currUserData._id;
    }

    try {
        await fetch(`http://localhost:4000/api/v1/user/dashboard/blog/${apiUrlPath}`, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                urlSlug,
                createdBy,
                title,
                subText,
                body,
                attachments,
                authorName,
                modifiedByAuthorName,
                showAuthor,
                status,
                publishAt,
                messageAt,
                updatedBy
            })
        });
    } catch (error) {
        showError(error);
    }
    //new data
    await getUserData().then(async (userData) => {
        allBlogsData = await getUserBlogs(userData);
    });
    //change window
    modal.style.display = "none";
    homePage();
    showUserData(allBlogsData);
    showCreatedByDropDown();
}


// async function storeData(event) {
//     if (!titleInput.value) {
//         showError("Title is Required");
//         return;
//     }
//     if (!urlInput.value) {
//         showError("URL is Required");
//         return;
//     }
//     if (allBlogsData?.find((blog) => blog.urlSlug === urlInput.value) && !isEditing) {
//         showError("URL already Exists");
//         return;
//     }
//     let urlSlug = urlInput.value,
//         title = titleInput.value,
//         subText = subTextInput.value,
//         body = textEditor.children[0].innerHTML,
//         attachments = fileInput.value,
//         authorName = currUserData.userName,
//         modifiedByAuthorName = "",
//         showAuthor = showAuthorCheckBox.checked,
//         status = "draft",
//         publishAt = "",
//         messageAt = "",
//         createdBy, updatedBy;

//     let dateTimeString = dateInput.value + 'T' + timeInput.value + ':00';
//     let dateTime = new Date(dateTimeString);
//     console.log(fileInput.value);

//     if (event.target.innerText === "Publish") {
//         if (dateTime < Date.now()) {
//             showError("Selected Time and Date Should in Future");
//             return;
//         }
//         status = "scheduled";
//         publishAt = dateTime;
//         messageAt = new Date(dateTime.getTime() - (60 * 60 * 1000));
//         if (messageAt.getTime() < Date.now()) {
//             messageAt = new Date(Date.now() + (30 * 1000)); //30 sec
//         }
//         messageAt = messageAt.toISOString();

//         if (isEditing) {
//             deletePreviousShedulers(urlSlug);
//         }
//         fetch("http://localhost:4000/blog/scheduleBlogMail", {
//             method: "GET",
//             headers: {
//                 'Content-Type': 'application/json',
//                 "urlSlug": urlSlug,
//                 "messageAt": messageAt
//             }
//         })
//         //publish blog
//         fetch("http://localhost:4000/blog/publishBlog", {
//             method: "GET",
//             headers: {
//                 'Content-Type': 'application/json',
//                 "urlSlug": urlSlug,
//                 "publishAt": publishAt
//             }
//         })
//     }

//     let apiUrlPath = "save",
//         method = "POST";

//     if (isEditing) {
//         apiUrlPath = "update";
//         method = "PATCH"
//         modifiedByAuthorName = currUserData.userName;
//         updatedBy = currUserData._id;
//     } else {
//         createdBy = currUserData._id;
//     }

//     try {
//         await fetch(`http://localhost:4000/api/v1/user/dashboard/blog/${apiUrlPath}`, {
//             method: method,
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify({
//                 urlSlug,
//                 createdBy,
//                 title,
//                 subText,
//                 body,
//                 attachments,
//                 authorName,
//                 modifiedByAuthorName,
//                 showAuthor,
//                 status,
//                 publishAt,
//                 messageAt,
//                 updatedBy
//             })
//         });
//     } catch (error) {
//         showError(error);
//     }
//     //new data
//     await getUserData().then(async (userData) => {
//         allBlogsData = await getUserBlogs(userData);
//     });
//     //change window
//     modal.style.display = "none";
//     homePage();
//     showUserData(allBlogsData);
//     showCreatedByDropDown();
// }