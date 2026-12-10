const getUserData = (username, onSuccess, onFailure) => {
  setTimeout(() => {
    if (username === "abc") {
      const user = {
        name: "ABC",
        city: "Delhi",
        id: 32323232,
      };
      onSuccess(user);
    } else {
      onFailure("Oops wrong user");
    }
  }, 3000);
};

const getPostData = (userId, onSuccess, onFailure) => {
  setTimeout(() => {
    if (userId) {
      const post = {
        caption: "Trip to manali",
        id: 43484983490,
      };
      onSuccess(post);
    } else {
      onFailure("Oops no post");
    }
  }, 3000);
};

const getComment = (postId, onSuccess, onFailure) => {
  setTimeout(() => {
    if (postId) {
      const comment = {
        text: "Woow",
        id: "243243323432",
      };
      onSuccess(comment);
    } else {
      onFailure("oops no comment");
    }
  });
};

console.log("Start");
getUserData(
  "abc",
  (userData) => {
    console.log("User", userData);
    getPostData(
      userData.id,
      (post) => {
        console.log("Post", post);
        getComment(
          post.id,
          (comment) => {
            console.log("Comment", comment);
          },
          (e) => {
            console.log(e);
          },
        );
      },
      (err) => {
        console.log(err);
      },
    );
  },
  (err) => {
    console.log(err);
  },
);
