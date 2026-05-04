const router = require('express').Router();
const ctrl   = require('../controllers/bookController');
const { protect, soloBibliotecario } = require('../middleware/authMiddleware');

router.get('/',              protect, ctrl.getBooks);
router.get('/:id',           protect, ctrl.getBook);
router.post('/',             protect, soloBibliotecario, ctrl.createBook);
router.put('/:id',           protect, soloBibliotecario, ctrl.updateBook);
router.delete('/:id',        protect, soloBibliotecario, ctrl.deleteBook);
router.patch('/:id/toggle',  protect, soloBibliotecario, ctrl.toggleDisponibilidad);

module.exports = router;