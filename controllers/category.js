/*
  INSTRUCTION: setup the Category controller here
*/

const Category = require("../models/category");

const getCategories = async (name, sort = "name", order = "asc", page = 1, per_page = 20) => {
  // create a container for filter
  let filter = {};
  // Exact match filter
  if (name) {
    filter.name = name;
  }

  // Sort order (1 = ASC, -1 = DESC)
  const sortOrder = order === "desc" ? -1 : 1;

  // Query
  const categories = await Category.find(filter)
    .sort({ [sort]: sortOrder })
    .skip((page - 1) * per_page)
    .limit(per_page);
  return categories;
};

async function getCategory(id) {
  const category = await Category.findById(id);
  return category;
}

const addCategory = async (name) => {
  // create new category in mongodb
  const newCategory = new Category({
    name,
  });
  await newCategory.save();

  return newCategory;
};

const updateCategory = async (id, name) => {
  const updatedCategory = await Category.findByIdAndUpdate(
    id,
    {
      name,
    },
    {
      new: true,
    }
  );
  return updatedCategory;
};

const deleteCategory = async (id) => {
  return await Category.findByIdAndDelete(id);
};

module.exports = {
  getCategories,
  getCategory,
  addCategory,
  updateCategory,
  deleteCategory,
};
