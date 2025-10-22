/*
  INSTRUCTION: setup the Comment controller here
*/

const Comment = require("../models/comment");

// Get all comments for a post (with pagination, sorting, and populate)
const getComments = async (postId, page = 1, limit = 10, sort = "created_on", order = "desc") => {
  // sort order: 1 for ASC, -1 for DESC
  const sortOrder = order === "asc" ? 1 : -1;

  // since created_on doesn’t exist in schema, use _id instead for sorting (by creation order)
  const sortField = sort === "created_on" ? "_id" : sort;

  // find comments by postId
  const comments = await Comment.find({ post: postId })
    .populate("user") // populate user details
    .sort({ [sortField]: sortOrder })
    .skip((page - 1) * limit)
    .limit(limit);

  return comments;
};

// Add a new comment to a post
const addComment = async (postId, userId, content) => {
  const newComment = new Comment({
    content,
    post: postId,
    user: userId,
  });

  await newComment.save();
  return newComment;
};

// Update a comment
const updateComment = async (commentId, content) => {
  const updatedComment = await Comment.findByIdAndUpdate(
    commentId,
    { content },
    { new: true }
  );
  return updatedComment;
};

// Delete a comment
const deleteComment = async (commentId) => {
  return await Comment.findByIdAndDelete(commentId);
};

module.exports = {
  getComments,
  addComment,
  updateComment,
  deleteComment,
};