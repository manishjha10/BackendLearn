require('dotenv').config()
const express = require("express");

const app = express();

const PORT = 3000;

app.get(("/") , (req,res) => {
    res.send("Hello world");
});

const gitHubData = {
    "login": "manishjha",
    "id": 4692051,
    "node_id": "MDQ6VXNlcjQ2OTIwNTE=",
    "avatar_url": "https://avatars.githubusercontent.com/u/4692051?v=4",
    "gravatar_id": "",
    "url": "https://api.github.com/users/manishjha",
    "html_url": "https://github.com/manishjha",
    "followers_url": "https://api.github.com/users/manishjha/followers",
    "following_url": "https://api.github.com/users/manishjha/following{/other_user}",
    "gists_url": "https://api.github.com/users/manishjha/gists{/gist_id}",
    "starred_url": "https://api.github.com/users/manishjha/starred{/owner}{/repo}",
    "subscriptions_url": "https://api.github.com/users/manishjha/subscriptions",
    "organizations_url": "https://api.github.com/users/manishjha/orgs",
    "repos_url": "https://api.github.com/users/manishjha/repos",
    "events_url": "https://api.github.com/users/manishjha/events{/privacy}",
    "received_events_url": "https://api.github.com/users/manishjha/received_events",
    "type": "User",
    "user_view_type": "public",
    "site_admin": false,
    "name": null,
    "company": null,
    "blog": "",
    "location": null,
    "email": null,
    "hireable": null,
    "bio": null,
    "twitter_username": null,
    "public_repos": 0,
    "public_gists": 0,
    "followers": 0,
    "following": 0,
    "created_at": "2013-06-13T20:12:42Z",
    "updated_at": "2016-02-27T09:15:05Z"
}


app.get(("/yutube"), (req, res) => {
     res.send("Welcome to Yutube");
})
app.get(("/about"), (req, res) => {
    res.send("<H1>Hello  Yaro...</H1>");
})
 
app.get("/connect", (req, res) => {
    res.send('<a href="https://www.vecteezy.com/photo/41166062-ai-generated-hawk-high-quality-image">Open Image</a>');
});


app.get(("/github"), (req, res) => {
    res.json(gitHubData);
})

app.listen(process.env.PORT, () =>{
    console.log(`Server is running on port " + ${PORT}`);
})
