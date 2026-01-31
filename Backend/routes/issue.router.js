import express from "express";
import {
  createIssue,
  deleteIssue,
  getAllIssue,
  getIssueByID,
  updateIssue,
} from "../controllers/issue.controller.js";

const IssueRouter = express.Router();

IssueRouter.get("/issue/all", getAllIssue);
IssueRouter.post("/issue/create/:id", createIssue);
IssueRouter.get("/issue/:id", getIssueByID);
IssueRouter.delete("/issue/delete/:id", deleteIssue);
IssueRouter.put("/issue/update/:id", updateIssue);

export default IssueRouter;
