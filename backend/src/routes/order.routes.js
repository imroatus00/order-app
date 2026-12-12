import { Router } from 'express';
import { validate } from '../middlewares/validate.js';
import { createOrderSchema } from '../validators/order.validator.js';
import { createOrder, trackOrder } from '../controllers/order.controller.js';

const router = Router();
router.post('/', validate(createOrderSchema), createOrder);
router.get('/track/:code', trackOrder);

export default router;