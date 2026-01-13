import { Router } from "express";
import { addToWatchList, removeMovieFromWatchList, updateWatchListMovie } from "../controllers/watchlist.js";
import { authMiddleware } from "../../middlewares/authMiddleware.js";
import { validateRequest } from "../../middlewares/requestValidate.js";
import { addToWatchListSchema } from "../../validations/watchlistSchema.js";

const router = Router();


router.use(authMiddleware);

router.post("/",validateRequest(addToWatchListSchema), addToWatchList);

router.post("/:id", updateWatchListMovie)

router.delete("/:id", removeMovieFromWatchList )



export default router;