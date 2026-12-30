const express = require('express');
const router = express.Router();

const {addExpense, getExpenses, deleteExpense,getSuggestedCategory} = require('../controllers/expenseController');

const requireAuth = require('../middleware/requireAuth');

router.use(requireAuth);
router.post('/',requireAuth ,addExpense);
router.get('/',requireAuth ,getExpenses);
router.delete('/:id', requireAuth,deleteExpense);
router.post('/suggest-category', requireAuth, getSuggestedCategory);

module.exports = router;