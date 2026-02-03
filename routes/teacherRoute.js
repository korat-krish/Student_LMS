const express = require('express');
const router = express.Router();

const { teacherDashboard } = require('../controllers/teacherController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

// 🧑‍🏫 TEACHER DASHBOARD
router.get(
  '/dashboard',
  protect,
  authorize('teacher','admin'),
  teacherDashboard
);

module.exports = router;