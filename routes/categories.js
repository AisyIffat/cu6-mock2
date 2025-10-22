/* INSTRUCTION: setup the categories router here */
const express = require("express");
// create a express router
const router = express.Router();

const { isAdmin, isAuthor, isBoth } = require("../middleware/roles");

const {
    getCategories,
    getCategory,
    addCategory,
    updateCategory,
    deleteCategory,
} = require("../controllers/category");

// GET /products - list all the products
router.get("/", async (req, res) => {
    const name = req.query.name;
    const sort = req.query.sort;
    const order = req.query.order;
    const page = req.query.page;
    const products = await getCategories(name, sort, order, page);    
    res.status(200).send(products);
});

// GET /products/:id - get a specific product
router.get("/:id", async (req, res) => {
    // retrieve id from params
    const id = req.params.id;
    const product = await getCategory(id);
    res.send(product);
});

router.post("/", isAdmin, async (req, res) => {
    try {
        const name = req.body.name;

        // check error - make sure all the fields are not empty
        if ( !name ) {
            res.status(400).send({
                message: "All the fields are required",
            });
        }
        res
            .status(200)
            // short hand
            .send(await addCategory(name));
    } catch (error) {
        console.log(error);
        res.status(400).send({ message: "Unknown error" });
    }
});

// PUT /products/68941f1bcef7f0dcfa6a9a4b - update product
router.put("/:id", isAdmin, async (req, res) => {
    try {
        const id = req.params.id; // id of the product
        const name = req.body.name;

        // check error - make sure all the fields are not empty
        if ( !name ) {
            res.status(400).send({
                message: "All the fields are required",
            });
        }

        res
            .status(200)
            .send(
                await updateCategory(id, name)
            );
    } catch (error) {
        console.log(error);
        res.status(400).send({ message: "Unknown error" });
    }
});

// DELETE /products/68941f1bcef7f0dcfa6a9a4b - delete product
router.delete("/:id", isAdmin, async (req, res) => {
    try {
        const id = req.params.id;

        await deleteCategory(id);

        res.status(200).send({
            message: `Product with the ID of ${id} has been deleted`,
        });
    } catch (error) {
        console.log(error);
        res.status(400).send({ message: "Unknown error" });
    }
});

module.exports = router;