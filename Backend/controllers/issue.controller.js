import mongoose from "mongoose";
import { Issue } from "../models/issue.model.js";
import { Repository } from "../models/repo.model.js";
import { User } from "../models/user.model.js";

export async function createIssue(req, res) {
  const { title, description } = req.body;
  const { id } = req.params;

  try {
    const repo = await Repository.findById(id);
    const issueRepo = await Issue.create({
      title,
      description,
      repository: id,
    });

    await issueRepo.save();
    repo.issues.push(issueRepo);

    res.status(201).json({
      message: "Issue Created",
      issueRepo,
    });
  } catch (err) {
    console.error("Error in Creating Issue: ", err.message);
    res.status(500).send("Server Error");
  }
}

export async function getAllIssue(req, res) {
  try {
    const issueResult = await Issue.find({}).populate({
      path: "repository",
      options: { lean: true },
    });

    if (!issueResult) {
      return res.status(404).send("Issue Not Found");
    }

    res.status(200).json({
      message: "Issues Fetched!",
      issueResult,
    });
  } catch (err) {
    console.error("Error in Fetching Issues: ", err.message);
    res.status(500).send("Server Error");
  }
}

export async function getIssueByID(req, res) {
  const { id } = req.params;
  try {
    const issueRepo = await Issue.findById(id).populate({
      path: "repository",
      options: { lean: true },
    });

    if (!issueRepo) {
      return res.status(404).send("Issue not Found");
    }

    res.status(200).json({
      message: "Issue fetched!",
      issueRepo,
    });
  } catch (err) {
    console.error("Error in Fetching Issue", err.message);
    res.status(500).send("Server Error");
  }
}

export async function updateIssue(req, res) {
  const issueId = req.params.id;
  const { title, description, status } = req.body;

  try {
    const issueRepo = await Issue.findById(issueId);
    if (!issueRepo) {
      return res.status(404).send("Issue Not Found");
    }

    issueRepo.title = title;
    issueRepo.description = description;
    issueRepo.status = status;

    await issueRepo.save();

    res.json({
      message: "Issue Updated!",
      issueRepo,
    });
  } catch (err) {
    console.error("Error in updation: ", err.message);
    res.status(500).send("Server Error");
  }
}

export async function deleteIssue(req, res) {
  const issueId = req.params.id;

  try {
    const issueRepo = await Issue.findByIdAndDelete(issueId);
    if (!issueRepo) {
      return res.status(404).send("Issue Not Found");
    }

    res.json({
      message: "Issue Deleted!",
    });
  } catch (err) {
    console.error("Error in updation: ", err.message);
    res.status(500).send("Server Error");
  }
};
