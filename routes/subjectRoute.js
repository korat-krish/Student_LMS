const express = require('express');
const router = express.Router();

const { assignSubject ,  getSubjectsForTeacher } = require('../controllers/subjectController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

router.get(
    '/mySubjects',
    protect,
    authorize('teacher','admin'),
    getSubjectsForTeacher
);
router.post('/', protect, authorize('admin'), assignSubject);

module.exports = router;
