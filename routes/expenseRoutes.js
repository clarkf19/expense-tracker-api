const express = require("express");
const router = express.Router();

const {
  addExpense,
  getExpenses,
  deleteExpense,
  getExpenseSummary,
  getCategorySummary,
} = require("../controllers/expenseController");

const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, addExpense);
router.get("/", protect, getExpenses);
router.get("/summary",protect,getExpenseSummary);
router.get("/categories",protect,getCategorySummary);
router.delete("/:id", protect, deleteExpense);

module.exports = router;
