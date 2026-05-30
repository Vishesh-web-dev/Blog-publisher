const logOutBtn = document.getElementById("logOut"),
    nameIconText = document.getElementById("nameIconText"),
    dashboardIcon = document.getElementById("dashboardIcon"),
    libraryIcon = document.getElementById("libraryIcon"),
    error = document.getElementById("error"),
    errorMessage = document.getElementById("errorMessage"),


    //pages
    noBlogPage = document.getElementById("noBlogPage"),
    allBlogsPage = document.getElementById("allBlogsPage"),
    createEditBlogPage = document.getElementById("createEditBlog"),
    addBtns = document.getElementsByClassName("addBtns"),

    //all blogs page
    table = document.getElementsByTagName("table")[0],
    searchInput = document.getElementById("search"),
    recordsCount = document.getElementById("count"),

    statusDropDown = document.getElementById("statusDropDown"),
    draftBtn = document.getElementById("draftBtn"),
    scheduledBtn = document.getElementById("scheduledBtn"),
    publishedBtn = document.getElementById("publishedBtn"),
    allBtn = document.getElementById("allBtn"),
    statusDropDownValue = document.getElementById("statusDropDownValue"),
    filterByStatusBtns = document.getElementById("filterByStatusBtns"),

    createdByDropDown = document.getElementById("createdByDropDown"),
    createdByDropDownValue = document.getElementById("createdByDropDownValue"),

    //edit delete blog page
    modal = document.getElementById('dateTimeModal'),
    backIcon = document.getElementById("backIcon"),
    backToHomePage = document.getElementById("backToHomePage"),
    cancelBtn = document.getElementById("cancelBtn"),
    editCreateBlogPageStatus = document.getElementById("editCreateBlogPageStatus"),
    previewBtn = document.getElementById("previewBtn"),
    deleteBtn = document.getElementById("deleteBtn"),
    saveBtn = document.getElementById("saveBtn"),
    publishBtn = document.getElementById("publishBtn"),
    publishBtnMain = document.getElementById("publishBtnMain"),
    titleInput = document.getElementById("title"),
    subTextInput = document.getElementById("sub-text"),
    textEditor = document.getElementById("editor"),
    fileInput = document.getElementById("file"),
    urlInput = document.getElementById("url"),
    authorInput = document.getElementById("author"),
    showAuthorCheckBox = document.getElementById("showAuthorCheckBox"),
    dateInput = document.getElementById("datepicker"),
    timeInput = document.getElementById("timepicker");


let currUserData, userBlogsData, allBlogsData, timer, lastStatus = "All", lastUserId = "All", isEditing = false;


//side Bar Functionality
function removeError() {
    if (timer)
        clearInterval(timer);

    timer = setInterval(() => {
        error.hidden = true;
    }, 6000);
}
function showError(message) {
    error.hidden = false;
    errorMessage.innerText = message;
    removeError();
}
function showPageLoader() {
    const loaderContainer = document.getElementById("loaderContainer");
    loaderContainer.classList.remove("hide");
    loaderContainer.style.opacity = "1"; // Show the loader
}
function hidePageLoader() {
    const loaderContainer = document.getElementById("loaderContainer");
    loaderContainer.classList.add("hide");
    loaderContainer.style.opacity = "0"; // Hide the loader
}
function getCookieIndex(cookies) {
    const idx = cookies.findIndex((cookie) => {
        if (cookie.includes("access_token")) {
            return true;
        }
    })
    return idx;
}
function logOut() {
    const cookies = document.cookie.split(";");
    const idx = getCookieIndex(cookies);
    document.cookie = cookies[idx] + ";max-age=0";
    window.location.href = "./login.html";
}
function isLoggedIn() {
    if (!document.cookie.includes("access_token")) {
        window.location.href = "./login.html";
    }
}
function getRandomColor() {
    const red = Math.floor(Math.random() * 156) + 100;
    const green = Math.floor(Math.random() * 156) + 100;
    const blue = Math.floor(Math.random() * 156) + 100;

    const color = `rgb(${red}, ${green}, ${blue})`;

    return color;
}

// show create Edit Blog
function showCreateEditBlogPage(e) {
    dashboardIcon.classList.remove("bg-highlight");
    libraryIcon.classList.add("bg-highlight-lib");
    createEditBlogPage.classList.remove("hide");
    allBlogsPage.classList.add("hide");
    noBlogPage.classList.add("hide");
}
function showAllBlogsPage() {
    dashboardIcon.classList.add("bg-highlight");
    libraryIcon.classList.remove("bg-highlight-lib");
    createEditBlogPage.classList.add("hide");
    allBlogsPage.classList.remove("hide");
    noBlogPage.classList.add("hide");
}
function showNoBlogsPage() {
    dashboardIcon.classList.add("bg-highlight");
    libraryIcon.classList.remove("bg-highlight-lib");
    createEditBlogPage.classList.add("hide");
    allBlogsPage.classList.add("hide");
    noBlogPage.classList.remove("hide");
}
function createNew() {
    const prevAttachment = document.getElementById("prevAttachment");
    prevAttachment.innerText = ""
    prevAttachment.nextSibling.nextSibling.innerText = "Choose a file";

    isEditing = false;
    const userData = currUserData;
    authorInput.value = userData.userName;
    urlInput.readOnly = false;
    showCreateEditBlogPage();
}

//show All Blogs
function formatTimeForDB(timeString) {
    var givenDate = new Date(timeString);

    // Format the date
    var formattedDate = givenDate.getFullYear() + '-' +
        ('0' + (givenDate.getMonth() + 1)).slice(-2) + '-' +
        ('0' + givenDate.getDate()).slice(-2) + ' ' +
        ('0' + givenDate.getHours()).slice(-2) + ':' +
        ('0' + givenDate.getMinutes()).slice(-2) + ':' +
        ('0' + givenDate.getSeconds()).slice(-2);

    return formattedDate;
}

function formatTime(timeString) {
    const date = new Date(timeString);

    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();

    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'pm' : 'am';
    const formattedHours = hours % 12 || 12;
    const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
    const formattedTime = `${formattedHours}:${formattedMinutes} ${ampm}`;

    const formattedDateString = `${day}/${month}/${year}, ${formattedTime}`;

    return formattedDateString;
}
function showUserData(blogData) {
    if (!blogData) {
        showNoBlogsPage();
        return;
    }

    table.children[1].remove();
    recordsCount.innerText = blogData.length;

    const tbody = document.createElement("tbody");

    blogData.forEach((blog) => {
        const tr = document.createElement("tr");
        let { title, urlSlug, authorName, modifiedByAuthorName, createdAt, updatedAt, status, publishAt } = blog;
        //title
        const titleCell = document.createElement("td");
        titleCell.classList.add("title");
        titleCell.id = `titleCell-${urlSlug}`;

        //link
        const titleLink = document.createElement("a");
        if (status === "published") {
            titleLink.classList.add("titleLink");
            titleLink.href = ` http://localhost:5000/blogs/${urlSlug}`;
            titleLink.target = "_blank";
        } else {
            titleLink.classList = "non-clickable titleLink";
        }

        titleLink.innerText = title;
        //dropdown
        const dropdown = document.createElement("div"),
            dropbtn = document.createElement("div"),
            dropbtnIcon = document.createElement("span"),
            dropdownContent = document.createElement("div"),
            editBtn = document.createElement("a"),
            deleteBtn = document.createElement("a");

        dropdown.classList = "dropdown notVisible";
        dropbtn.classList = "editDeleteHover dropbtn";
        dropdownContent.classList.add("dropdown-content");
        editBtn.classList = "edit icon";
        deleteBtn.classList = "delete icon";

        dropdown.id = `dropDown-${urlSlug}`;
        editBtn.innerText = "Edit";
        editBtn.id = `edit-${urlSlug}`;
        deleteBtn.innerText = "Delete";
        deleteBtn.id = `delete-${urlSlug}`;

        dropbtnIcon.innerText = "...";
        dropbtn.append(dropbtnIcon);
        dropdownContent.append(editBtn, deleteBtn);
        dropdown.append(dropbtn, dropdownContent);

        titleCell.append(titleLink, dropdown);

        //url
        const urlSlugCell = document.createElement("td");
        urlSlugCell.innerText = urlSlug;
        urlSlugCell.classList.add("urlSlug");
        urlSlugCell.id = `urlSlugCell-${urlSlug}`;

        //authorname
        const authorNameCell = document.createElement("td");
        authorNameCell.innerText = authorName;
        authorNameCell.classList.add("authorName");
        authorNameCell.id = `authorNameCell-${urlSlug}`;

        //modified author name
        const modifiedByAuthorNameCell = document.createElement("td");
        if (modifiedByAuthorName) {
            modifiedByAuthorNameCell.innerText = modifiedByAuthorName;
        }
        modifiedByAuthorNameCell.classList.add("modifiedAuthorName");
        modifiedByAuthorNameCell.id = `modifiedByAuthorNameCell-${urlSlug}`;

        //created at 
        const createdAtCell = document.createElement("td");
        createdAt = formatTime(createdAt);
        createdAtCell.innerText = createdAt;
        createdAtCell.classList.add("createdAtCell");
        createdAtCell.id = `createdAtCell-${urlSlug}`;

        //updated at
        const updatedAtCell = document.createElement("td");
        if (updatedAt) {
            updatedAt = formatTime(updatedAt);
        }
        updatedAtCell.innerText = updatedAt;
        updatedAtCell.classList.add("updatedAt");
        updatedAtCell.id = `updatedAtCell-${urlSlug}`;

        //publish at
        const publishAtCell = document.createElement("td");
        if (publishAt) {
            publishAt = formatTime(publishAt);
        }
        publishAtCell.innerText = publishAt;
        publishAtCell.classList.add("publishAt");
        publishAtCell.id = `publishAtCell-${urlSlug}`;

        // status 
        const statusCell = document.createElement("td");
        const statusSpan = document.createElement("span");
        statusSpan.innerText = status[0].toUpperCase() + status.slice(1);
        statusCell.classList.add("status");
        statusCell.id = `statusCell-${urlSlug}`;
        statusCell.append(statusSpan);

        if (status === "draft") {
            statusSpan.classList.add("draft");
        } else if (status === "published") {
            statusSpan.classList.add("published");
        } else {
            statusSpan.classList.add("sheduled");
        }

        tr.append(titleCell, urlSlugCell, authorNameCell, createdAtCell, modifiedByAuthorNameCell, updatedAtCell, publishAtCell, statusCell);
        tr.addEventListener("mouseover", () => {
            dropdown.classList.remove("notVisible");
        })
        tr.addEventListener("mouseout", () => {
            dropdown.classList.add("notVisible");
        })
        tbody.append(tr)
    })
    table.append(tbody);
}
function search() {
    //revert status and created by to all
    lastStatus = lastUserId = "All";

    statusDropDownValue.innerText = lastStatus;
    Array.from(statusDropDown.children).forEach((elem) => {
        if (elem.classList.contains("hide")) {
            elem.classList.remove("hide");
        }
        if (elem.id === "allBtn") {
            elem.classList.add("hide");
        }
    })

    createdByDropDownValue.innerText = lastUserId;
    Array.from(createdByDropDown.children).forEach((elem) => {
        if (elem.classList.contains("hide")) {
            elem.classList.remove("hide");
        }
        if (elem.id === "All") {
            elem.classList.add("hide");
        }
    })

    //search
    const searchedText = searchInput.value.toLowerCase();

    const filteredBlogs = allBlogsData.filter((blog) => {
        return blog.title.toLowerCase().includes(searchedText)
            || blog.urlSlug.toLowerCase().includes(searchedText)
            || blog.authorName.toLowerCase().includes(searchedText)
            || blog.modifiedByAuthorName?.toLowerCase().includes(searchedText);
    })
    showUserData(filteredBlogs);
}
function findBtnById(id) {
    const btns = [draftBtn, scheduledBtn, publishedBtn, allBtn];
    let matchedBtn;
    btns.forEach((btn) => {
        if (btn.id === id) {
            matchedBtn = btn;
        }
    })
    return matchedBtn;
}
function showCreatedByDropDown() {
    if (!allBlogsData) {
        showNoBlogsPage();
        return;
    }

    createdByDropDown.innerText = "";

    let allUserNames = new Set();
    let userIds = [];

    console.log(allBlogsData);
    allBlogsData.forEach((blog) => {
        if (!allUserNames.has(blog.authorName)) {
            allUserNames.add(blog.authorName);
            userIds.push(blog.createdBy);
        }
    })
    let index = 0;
    const createdByAllBtn = document.createElement("a");
    createdByAllBtn.innerText = "All";
    createdByAllBtn.id = "All";
    createdByAllBtn.classList = "icon hide";
    createdByDropDown.prepend(createdByAllBtn);

    allUserNames.forEach((userNames) => {
        const dropDownElem = document.createElement("a");
        dropDownElem.innerText = userNames;
        dropDownElem.id = `${userNames}-${userIds[index++]}`;
        dropDownElem.classList = "icon";
        createdByDropDown.append(dropDownElem);
    })
}
function findPrevUserNameBtn() {
    let prevBtn;
    Array.from(createdByDropDown.children).forEach((btn) => {
        if (btn.classList.contains("hide")) {
            prevBtn = btn;
        }
    })
    return prevBtn;
}
function filterBlogsOnSelectedUser(event) {
    searchInput.value = "";

    const selectedBtn = event.target;
    console.log(selectedBtn);
    const selectedUserId = selectedBtn.id.split("-")[1];
    const selectedUserName = selectedBtn.id.split("-")[0];

    //change Text
    const prevselectedBtn = findPrevUserNameBtn();
    createdByDropDownValue.innerText = selectedUserName;
    selectedBtn.classList.add("hide");
    prevselectedBtn.classList.remove("hide");

    //filter
    let filteredBlogs;
    if (lastStatus === "All" && selectedBtn.innerText === "All") {
        filteredBlogs = allBlogsData;
        lastUserId = "All";
    } else if (lastStatus === "All" && selectedBtn.innerText !== "All") {
        filteredBlogs = allBlogsData.filter((blog) => {
            return blog.createdBy.toString() === selectedUserId;
        })
        lastUserId = selectedUserId;
    } else if (lastStatus !== "All" && selectedBtn.innerText === "All") {
        filteredBlogs = allBlogsData.filter((blog) => {
            return blog.status === lastStatus;
        })
        lastUserId = "All";
    } else {
        filteredBlogs = allBlogsData.filter((blog) => {
            return blog.createdBy.toString() === selectedUserId && blog.status === lastStatus;
        })
        lastUserId = selectedUserId;
    }
    showUserData(filteredBlogs);
}
function filterBlogsOnSelectedStatus(event) {
    searchInput.value = "";

    //change Text
    const btn = event.target
    const prevBtn = findBtnById(statusDropDownValue.innerText.toLowerCase() + "Btn");
    const btnText = btn.id.split("Btn")[0]
    statusDropDownValue.innerText = btnText[0].toUpperCase() + btnText.slice(1);
    btn.classList.add("hide");
    prevBtn.classList.remove("hide");

    //filter
    let filteredBlogs;
    if (lastUserId === "All" && btnText === "all") {
        filteredBlogs = allBlogsData;
        lastStatus = "All";
    } else if (lastUserId === "All" && btnText !== "all") {
        filteredBlogs = allBlogsData.filter((blog) => {
            return blog.status === btnText;
        })
        lastStatus = btnText;
    } else if (lastUserId !== "All" && btnText === "all") {
        filteredBlogs = allBlogsData.filter((blog) => {
            return blog.createdBy.toString() === lastUserId;
        })
        lastStatus = "All";
    } else {
        filteredBlogs = allBlogsData.filter((blog) => {
            return blog.status === btnText && blog.createdBy.toString() === lastUserId;
        })
        lastStatus = btnText;
    }
    showUserData(filteredBlogs);
}
function displayStatus(statusArray, removeIdx, addIdx1, addIdx2) {
    statusArray[removeIdx].classList.remove("hide");
    statusArray[addIdx1].classList.add("hide");
    statusArray[addIdx2].classList.add("hide");
}
function makeAjaxRequest(url, method, data, headers = null) {
    const options = {
        url: url,
        method: method,
    }

    if (headers) {
        options.headers = headers;
    } else {
        options.data = data;
        if (data instanceof FormData) {
            options.processData = false;
            options.contentType = false;
        } else {
            options.contentType = "application/json";
        }
    }

    return new Promise(function (resolve, reject) {
        options.success = function (response) {
            resolve(response);
        };
        options.error = function (error) {
            reject(error);
        };
        $.ajax(options);
    });
}
async function deletePreviousShedulers(urlSlug) {
    makeAjaxRequest("http://localhost:4000/api/v1/blog/cancelScheduledJobs", "GET", "", {
        'Content-Type': 'application/json',
        "urlSlug": urlSlug
    });
}
async function editDeleteBlog(event) {
    const btn = event.target;

    if (btn.innerText === "Delete") {
        showPageLoader();
        const urlSlug = btn.id.split("-")[1] ?? urlInput.value;
        const res = await makeAjaxRequest("http://localhost:4000/api/v1/user/dashboard/blog/delete", 'DELETE', JSON.stringify({ urlSlug }))

        await getUserData().then(async (userData) => {
            allBlogsData = await getAllBlogsData(userData);
        });

        hidePageLoader();
        deletePreviousShedulers(urlSlug);
        showUserData(allBlogsData);
        showAllBlogsPage();
        showCreatedByDropDown();

    } else if (btn.innerText === "Edit") {
        showCreateEditBlogPage();

        isEditing = true;
        const urlSlug = btn.id.split("-")[1];
        const currBlog = allBlogsData.find((blog) => {
            return blog.urlSlug === urlSlug;
        })

        const { title, subText, body, attachments, authorName, showAuthor, status } = currBlog;

        titleInput.value = title;
        subTextInput.value = subText;
        if (body) {
            textEditor.children[0].innerHTML = body;
        }

        urlInput.value = urlSlug;
        authorInput.value = authorName;
        showAuthorCheckBox.checked = showAuthor;

        if (attachments) {
            const prevAttachment = document.getElementById("prevAttachment");
            prevAttachment.innerText = "";
            const anchorTag = document.createElement("a");
            prevAttachment.nextSibling.nextSibling.innerText = "Choose new file instead";
            anchorTag.href = attachments;
            anchorTag.innerText = "link";
            anchorTag.target = "_blank";
            anchorTag.style.margin = "5px";
            const text = document.createTextNode("Previous Uploaded Attachment");
            prevAttachment.append(text, anchorTag);
        }

        const allStatus = editCreateBlogPageStatus.querySelectorAll("a");

        if (status === "draft") {
            displayStatus(allStatus, 0, 1, 2);
        } else if (status === "published") {
            displayStatus(allStatus, 1, 0, 2);
        } else {
            displayStatus(allStatus, 2, 0, 1);
        }

        urlInput.readOnly = true;
    }
}

//edit update blog 
function openModal() {
    modal.style.display = "block";
}
function closeModal() {
    modal.style.display = "none";
}
function homePage() {
    if (!allBlogsData) {
        showNoBlogsPage();
        return;
    }
    titleInput.value = subTextInput.value = fileInput.value = urlInput.value = authorInput.value = "";
    textEditor.children[0].innerHTML = "";
    dateInput.value = timeInput.value = "";
    showAuthorCheckBox.checked = false;
    showAllBlogsPage();
}
async function storeData(event) {
    showPageLoader();
    if (!titleInput.value) {
        showError("Title is Required");
        hidePageLoader();
        return;
    }
    if (!urlInput.value) {
        showError("URL is Required");
        hidePageLoader();
        return;
    }
    urlInput.value = urlInput.value.trim();
    if (urlInput.value.includes(" ")) {
        showError("spaces are not allowed in URL");
        hidePageLoader();
        return;
    }
    if (allBlogsData?.find((blog) => blog.urlSlug === urlInput.value) && !isEditing) {
        showError("URL already Exists");
        hidePageLoader();
        return;
    }
    const currBlog = allBlogsData?.find((blog) => blog.urlSlug === urlInput.value);
    const bodyContent = quill.root.innerHTML;

    let formData = new FormData();
    formData.append('urlSlug', urlInput.value);
    formData.append('title', titleInput.value);
    formData.append('subText', subTextInput.value);
    formData.append('body', bodyContent);
    formData.append('attachments', fileInput.files[0]);
    formData.append('authorName', currUserData.userName);
    formData.append('modifiedByAuthorName', "");
    formData.append('showAuthor', showAuthorCheckBox.checked);
    formData.append('status', "draft");
    formData.append('publishAt', "");
    formData.append('messageAt', "");
    let dateTimeString = dateInput.value + 'T' + timeInput.value + ':00';
    let publishAt = new Date(dateTimeString);


    if (event.target.innerText === "Publish") {
        if (publishAt < Date.now()) {
            showError("Selected Time and Date Should in Future");
            hidePageLoader();
            return;
        }

        formData.set('status', "scheduled");

        let messageAt = new Date(publishAt.getTime() - (60 * 60 * 1000));
        if (messageAt.getTime() < Date.now()) {
            messageAt = new Date(Date.now() + (30 * 1000)); //30 sec
        }

        publishAt = formatTimeForDB(publishAt);
        messageAt = formatTimeForDB(messageAt);

        formData.set('publishAt', publishAt);
        formData.set('messageAt', messageAt);

        if (isEditing) {
            deletePreviousShedulers(urlInput.value);
        }
        //schedule email
        makeAjaxRequest("http://localhost:4000/api/v1/blog/scheduleBlogMail", 'GET', null, {
            'Content-Type': 'application/json',
            "urlSlug": urlInput.value,
            "messageAt": messageAt
        })
        //publish blog
        makeAjaxRequest("http://localhost:4000/api/v1/blog/publishBlog", 'GET', null, {
            'Content-Type': 'application/json',
            "urlSlug": urlInput.value,
            "publishAt": publishAt
        })
    }

    let apiUrlPath = "save", method = "POST";

    if (isEditing) {
        apiUrlPath = "update";
        method = "PATCH";
        if (!fileInput.files[0]) {
            formData.set("attachments", currBlog.attachments);
        }
        formData.set('modifiedByAuthorName', currUserData.userName);
        formData.set('updatedBy', currUserData.id);
    } else {

        formData.set('createdBy', currUserData.id);
    }

    try {
        await makeAjaxRequest(`http://localhost:4000/api/v1/user/dashboard/blog/${apiUrlPath}`, method, formData);
    } catch (error) {
        showError(error);
        hidePageLoader();
    }
    //get updated new data
    await getUserData().then(async (userData) => {
        allBlogsData = await getAllBlogsData(userData);
    });
    //change display
    hidePageLoader();
    closeModal();
    homePage();
    showUserData(allBlogsData);
    showCreatedByDropDown();
}
function previewPage() {
    const title = titleInput.value,
        subText = subTextInput.value,
        body = textEditor.children[0].innerHTML,
        author = authorInput.value,
        showAuthor = showAuthorCheckBox.checked;

    localStorage.setItem("BlogData", JSON.stringify({
        title, subText, body, author, showAuthor
    }));

    let url = "preview.html";
    window.open(url, '_blank');
}

//Get Data
async function getUserData() {
    const cookies = document.cookie.split(";");
    const idx = getCookieIndex(cookies);

    currUserData = await makeAjaxRequest('http://localhost:4000/api/v1/user/dashboard/userData', 'GET', null, {
        'Content-Type': 'application/json',
        "access_token": cookies[idx]
    })
    currUserData = currUserData.data;
    return currUserData;
}
async function getAllBlogsData(userData) {
    userBlogsData = await makeAjaxRequest('http://localhost:4000/api/v1/user/dashboard/userBlogsData', 'GET', null, {
        'Content-Type': 'application/json',
        "id": userData.id
    })

    allBlogsData = await makeAjaxRequest('http://localhost:4000/api/v1/user/dashboard/allBlogsData', 'GET', null, {
        'Content-Type': 'application/json',
    })

    userBlogsData = userBlogsData.data;
    allBlogsData = allBlogsData.data;

    return allBlogsData;
}


//Get all neccessary data from the DB
getUserData().then(async (userData) => {
    //update userIconText
    showPageLoader();
    const userInitialLetter = userData.userName[0].toUpperCase();
    nameIconText.innerText = userInitialLetter;

    const blogData = await getAllBlogsData(userData);
    createEditBlogPage.classList.add("hide");
    if (blogData) {
        showAllBlogsPage();
        showCreatedByDropDown();
        showUserData(blogData);
    } else {
        showNoBlogsPage();
    }

    //all blog page event listners
    searchInput.addEventListener("input", search);
    statusDropDown.addEventListener("click", filterBlogsOnSelectedStatus);
    table.addEventListener("click", editDeleteBlog);
    createdByDropDown.addEventListener("click", filterBlogsOnSelectedUser);
    hidePageLoader();
})


//side bar event listneres
window.addEventListener("click", isLoggedIn);
window.addEventListener("load", isLoggedIn);

const randomColor = getRandomColor();
logOutBtn.style.backgroundColor = randomColor;

logOutBtn.addEventListener("click", logOut);
dashboardIcon.addEventListener("click", homePage);
libraryIcon.addEventListener("click", createNew);
Array.from(addBtns).forEach((btn) => {
    btn.addEventListener("click", createNew);
})


//event listners of edit create page
backIcon.addEventListener("click", homePage);
backToHomePage.addEventListener("click", homePage);
cancelBtn.addEventListener("click", homePage);
previewBtn.addEventListener("click", previewPage);
deleteBtn.addEventListener("click", editDeleteBlog);
saveBtn.addEventListener("click", storeData);
publishBtnMain.addEventListener("click", storeData);
window.addEventListener("click", (event) => {
    if (event.target == modal) {
        closeModal();
    }
})
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeModal();
    }
})