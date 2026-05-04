const router = require('express').Router();
const ctrl   = require('../controllers/userController');
const { protect, soloBibliotecario } = require('../middleware/authMiddleware');

router.get('/',        protect, soloBibliotecario, ctrl.getUsers);
router.put('/:id',     protect, soloBibliotecario, ctrl.updateUser);
router.delete('/:id',  protect, soloBibliotecario, ctrl.deleteUser);

module.exports = router;