const express = require('express');
const { check, body } = require('express-validator');
const validateRequest = require('../middlewares/validateRequest');
const ctrl = require('../controllers/quizController');

const router = express.Router();

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);

router.post('/',
  [
    check('title').notEmpty().withMessage('title is required'),
    check('questions').isArray({ min: 1 }).withMessage('questions must be a non-empty array'),
    body('questions.*.text').notEmpty(),
    body('questions.*.options').isArray({ min: 2 }),
    body('questions.*.correctIndex').isInt()
  ],
  validateRequest,
  ctrl.create
);

router.put('/:id',
  [
    check('title').optional().notEmpty()
    // additional validation optional
  ],
  validateRequest,
  ctrl.update
);

router.delete('/:id', ctrl.remove);

module.exports = router;
