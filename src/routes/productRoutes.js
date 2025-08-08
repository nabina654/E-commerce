import express from 'express';
import {createProduct, deleteProductById, getAllProduct, getAllProductById, updateProduct} from '../controllers/productControllers.js';
import { uploads } from '../config/cloudinary.js';
import { isLoggedIn } from '../middleWare/isLoggedIn.js';
import { isAdmin } from '../middleWare/IsAdmin.js';

const router = express.Router()
router.get('/products', getAllProduct)

router.get("/test",async(req, res) => {

    console.log(result.data)
    res.send(result.data)
})

router.post('/',isLoggedIn,isAdmin, uploads.single('image'), createProduct)
router.get('/product/:id', getAllProductById)
router.delete('/:id',isLoggedIn, isAdmin, deleteProductById)
router.put('/:id',isLoggedIn, isAdmin, uploads.single('image'),updateProduct)


export default router;
