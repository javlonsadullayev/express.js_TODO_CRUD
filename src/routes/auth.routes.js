const { Router} = require("express");
const authCotroller = require("../controllers/auth.cotroller");

const authRouter = Router();

authRouter.post("/register",authCotroller.REGISTER);
authRouter.post("/login",authCotroller.LOGIN);
authRouter.post("/create",authCotroller.CREATE_TODO);
authRouter.get("/todos",authCotroller.GET_TODOS);
authRouter.delete("/delete/:id",authCotroller.DELETE_TODO);
authRouter.get("/completed/:status",authCotroller.GET_COMPLETED_TODOS);


module.exports = authRouter;