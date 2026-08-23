import { Router } from 'express';
import * as usuariosController from '../controllers/usuarios.controller.js';
import { validarUsuario, validarId } from '../middlewares/validacao.middleware.js';

const router = Router();

router.get('/', usuariosController.listar);
router.get('/:id', validarId, usuariosController.buscarPorId);
router.post('/', validarUsuario, usuariosController.cadastrar);
router.put('/:id', validarId, validarUsuario, usuariosController.atualizar);
router.delete('/:id', validarId, usuariosController.remover);

export default router;