import express from "express";
import { authenticate } from "../middleware/userMiddleware.js";
import { addWishlistItem, getWishlist, removeWishlistItem } from "../controllers/wishlistController.js";

const wishlistRouter = express.Router();

wishlistRouter.get("/", authenticate, getWishlist);
wishlistRouter.put("/:productId", authenticate, addWishlistItem);
wishlistRouter.delete("/:productId", authenticate, removeWishlistItem);

export default wishlistRouter;
