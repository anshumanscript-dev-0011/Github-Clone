import express from "express";
import {
  createRepository,
  deleteRepositoryByID,
  fetchRepositoryByID,
  fetchRepositoryByName,
  fetchRepositoryForCurrentUser,
  getAllRepository,
  toggleVisibilityByID,
  updateRepositoryByID,
} from "../controllers/repo.controller.js";

const RepoRouter = express.Router();

RepoRouter.post("/repo/create", createRepository);
RepoRouter.get("/repo/all", getAllRepository);
RepoRouter.get("/repo/:id", fetchRepositoryByID);
RepoRouter.get("/repo/name/:name", fetchRepositoryByName);
RepoRouter.get("/repo/user/:userId", fetchRepositoryForCurrentUser);
RepoRouter.put("/repo/update/:id", updateRepositoryByID);
RepoRouter.delete("/repo/delete/:id", deleteRepositoryByID);
RepoRouter.patch("/repo/toggle/:id", toggleVisibilityByID);

export default RepoRouter;