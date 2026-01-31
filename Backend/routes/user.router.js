import express from "express";
import {
  DeleteUser,
  getAllUser,
  Login,
  ShowUser,
  SignUp,
  UpdateUser,
} from "../controllers/user.controller.js";

const UserRouter = express.Router();

UserRouter.get("/AllUser", getAllUser);
UserRouter.post("/Login", Login);
UserRouter.post("/SignUp", SignUp);
UserRouter.put("/UpdateUser/:id", UpdateUser);
UserRouter.delete("/DeleteUser/:id", DeleteUser);
UserRouter.get("/ShowUser/:id", ShowUser);

export default UserRouter;
