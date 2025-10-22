/*
  INSTRUCTION: setup the Post controller here
*/

const Post = require("../models/post");

const getPosts = async (user, category, sort = "published_on", order = "desc", page = 1, per_page = 10) => {
  // create a container for filter
  let filter = {};
  // Filter by category ID
  if (category) {
    filter.category = category;
  }

  // Filter by user/author ID
  if (user) {
    filter.user = user;
  }

  // Sort order: 1 for ASC, -1 for DESC
  const sortOrder = order === "asc" ? 1 : -1;

  // Build query
  const posts = await Post.find(filter)
    .populate("category")
    .populate("user")
    .sort({ [sort]: sortOrder })
    .skip((page - 1) * per_page)
    .limit(per_page);

  return posts;
};

async function getPost(id) {
  const post = await Post.findById(id);
  return post;
}

const publishPost = async (id) => {
  // find post by ID
  const post = await Post.findById(id);

  // if not found
  if (!post) {
    throw new Error("Post not found");
  }

  // if already published
  if (post.status === "published") {
    const error = new Error("Post is already published");
    error.code = 400;
    throw error;
  }

  // update post
  post.status = "published";
  post.published_on = new Date();

  // save and return updated post
  await post.save();
  return post;
};

const addPost = async (
  title,
  content,
  user,
  category,
  status,
  created_on,
  published_on
) => {
  // create new category in mongodb
  const newPost = new Post({
    title,
    content,
    user,
    category,
    status,
    created_on,
    published_on,
  });
  await newPost.save();

  return newPost;
};

const updatePost = async (
  id,
  title,
  content,
  user,
  category,
  status,
  created_on,
  published_on
) => {
  const updatedPost = await Post.findByIdAndUpdate(
    id,
    {
      title,
      content,
      user,
      category,
      status,
      created_on,
      published_on,
    },
    {
      new: true,
    }
  );
  return updatedPost;
};

const deletePost = async (id) => {
  return await Post.findByIdAndDelete(id);
};

module.exports = {
  getPosts,
  getPost,
  publishPost,
  addPost,
  updatePost,
  deletePost,
};
