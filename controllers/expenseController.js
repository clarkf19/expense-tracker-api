const Expense = require("../models/Expense");

// ADD
const addExpense = async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;

    if (!title || !amount || !category) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const expense = await Expense.create({
      user: req.user._id,
      title,
      amount,
      category,
      date,
    });

    res.status(201).json(expense);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET
// @desc   Get expenses with filters
// @route  GET /api/expenses
// @access Private
const getExpenses = async (req, res) => {
  try {
    const { category, from, to } = req.query;

    const query = { user: req.user._id };

    // Category filter
    if (category) {
      query.category = category;
    }

    // Date filter
    if (from || to) {
      query.date = {};
      if (from) {
        query.date.$gte = new Date(from);
      }
      if (to) {
        query.date.$lte = new Date(to);
      }
    }

    const expenses = await Expense.find(query).sort({ date: -1 });

    res.json(expenses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


// DELETE
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    if (expense.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await expense.deleteOne();

    res.json({ message: "Expense deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
const getExpenseSummary=async(req,res)=>
{
    try
    {
        const expenses=await Expense.find({user:req.user._id});
        const totalSpent=expenses.reduce(
            (sum,expense)=>sum+expense.amount,0
        );
        res.json({
            totalSpent,
            count:expenses.length,
        });
    }
    catch(error)
    {
        console.error(error);
        res.status(500)/json({message:"Server Error"});
    }
};
const getCategorySummary = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user._id });

    const categorySummary = {};

    expenses.forEach((expense) => {
      const category = expense.category;

      if (!categorySummary[category]) {
        categorySummary[category] = 0;
      }

      categorySummary[category] += Number(expense.amount);
    });

    res.json(categorySummary);
  } catch (error) {
    console.error("CATEGORY SUMMARY ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  addExpense,
  getExpenses,
  deleteExpense,
  getExpenseSummary,
  getCategorySummary,
};
