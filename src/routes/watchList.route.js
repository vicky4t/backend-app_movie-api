import express from "express";
import { addToWatchList, removeFromWatchList, updateWatchListItem } from '../controllers/watchList.controller.js'
import { authMiddleware } from "../middleware/auth.middleware.js";
import { validateRequest } from "../middleware/valiadeRequest.middleware.js";
import { addToWatchListSchema } from "../validators/watchList.validator.js"

const Router = express.Router();

// Router.use(authMiddleware);
Router.post("/", validateRequest(addToWatchListSchema), addToWatchList);
Router.put("/:id", updateWatchListItem);
Router.delete("/:id", removeFromWatchList);



export default Router