/* INSTRUCTION: setup the posts & comments router here */
const express = require("express");
// create a express router
const router = express.Router();

const { isAdmin, isAuthor, isBoth } = require("../middleware/roles");
const { isValidUser } = require("../middleware/auth");

const {
  getPosts,
  getPost,
  publishPost,
  addPost,
  updatePost,
  deletePost,
} = require("../controllers/post");

const {
  getComments,
  addComment,
  updateComment,
  deleteComment,
} = require("../controllers/comment");

// GET /products - list all the products
router.get("/", async (req, res) => {
  const user = req.query.user;
  const category = req.query.category;
  const sort = req.query.sort;
  const order = req.query.order;
  const page = req.query.page;
  const posts = await getPosts(user, category, sort, order, page);
  res.status(200).send(posts);
});

// GET /products/:id - get a specific product
router.get("/:id", async (req, res) => {
  // retrieve id from params
  const id = req.params.id;
  const post = await getPost(id);
  res.send(post);
});

router.post("/:id/publish", isBoth, async (req, res) => {
  try {
    const post = await publishPost(req.params.id);
    res.status(200).json({
      message: "Post published successfully",
      post,
    });
  } catch (error) {
    console.error(error);
    const status = error.code || 500;
    res.status(status).json({ message: error.message });
  }
});

router.post("/", isBoth, async (req, res) => {
  try {
    const title = req.body.title;
    const content = req.body.content;
    const user = req.body.user;
    const category = req.body.category;
    const status = req.body.status;
    const created_on = req.body.created_on;
    const published_on = req.body.published_on;

    // check error - make sure all the fields are not empty
    if (
      !title ||
      !content ||
      !user ||
      !category ||
      !status ||
      !created_on ||
      !published_on
    ) {
      res.status(400).send({
        message: "All the fields are required",
      });
    }
    res
      .status(200)
      // short hand
      .send(
        await addPost(
          title,
          content,
          user,
          category,
          status,
          created_on,
          published_on
        )
      );
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// PUT /products/68941f1bcef7f0dcfa6a9a4b - update product
router.put("/:id", isBoth, async (req, res) => {
  try {
    const id = req.params.id; // id of the product
    const title = req.body.title;
    const content = req.body.content;
    const user = req.body.user;
    const category = req.body.category;
    const status = req.body.status;
    const created_on = req.body.created_on;
    const published_on = req.body.published_on;

    // check error - make sure all the fields are not empty
    if (
      !title ||
      !content ||
      !user ||
      !category ||
      !status ||
      !created_on ||
      !published_on
    ) {
      res.status(400).send({
        message: "All the fields are required",
      });
    }

    res
      .status(200)
      .send(
        await updatePost(
          id,
          title,
          content,
          user,
          category,
          status,
          created_on,
          published_on
        )
      );
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// DELETE /products/68941f1bcef7f0dcfa6a9a4b - delete product
router.delete("/:id", isBoth, async (req, res) => {
  try {
    const id = req.params.id;

    await deletePost(id);

    res.status(200).send({
      message: `Product with the ID of ${id} has been deleted`,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// GET /posts/:postId/comments
router.get("/:postId/comments", async (req, res) => {
  try {
    const postId = req.params.postId;
    const sort = req.query.sort;
    const order = req.query.order;
    const page = req.query.page;

    const comments = await getComments(postId, page, sort, order);
    res.status(200).send(comments);
  } catch (error) {
    console.error(error);
    res.status(400).send({ message: "Failed to get comments" });
  }
});

// POST /posts/:postId/comments
router.post("/:postId/comments", isValidUser, async (req, res) => {
  try {
    const postId = req.params.postId;
    const user = req.body.user;
    const content = req.body.content;

    if (!content || !user) {
      return res.status(400).send({ message: "Content and user are required" });
    }

    const comment = await addComment(postId, user, content);
    res.status(200).send(comment);
  } catch (error) {
    console.error(error);
    res.status(400).send({ message: "Failed to add comment" });
  }
});

// PUT /posts/:postId/comments/:commentId
router.put("/:postId/comments/:commentId", isValidUser, async (req, res) => {
  try {
    const commentId = req.params.commentId;
    const content = req.body.content;

    if (!content) {
      return res.status(400).send({ message: "Content is required" });
    }

    const updated = await updateComment(commentId, content);
    res.status(200).send(updated);
  } catch (error) {
    console.error(error);
    res.status(400).send({ message: "Failed to update comment" });
  }
});

// DELETE /posts/:postId/comments/:commentId
router.delete("/:postId/comments/:commentId", isValidUser, async (req, res) => {
  try {
    const commentId = req.params.commentId;
    await deleteComment(commentId);
    res.status(200).send({ message: "Comment deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(400).send({ message: "Failed to delete comment" });
  }
});

module.exports = router;
