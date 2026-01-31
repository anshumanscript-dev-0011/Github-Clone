import mongoose from "mongoose";
import { Repository } from "../models/repo.model.js";
import { User } from "../models/user.model.js";
import { Issue } from "../models/issue.model.js";

export async function createRepository(req, res) {
  const { owner, name, description, content, visibility, issues } = req.body;
  try {
    if (!name) {
      return res.status(400).json({ Error: "Repository name Required" });
    }
    if (!mongoose.Types.ObjectId.isValid(owner)) {
      return res.status(400).json({ Error: "Invalid User" });
    }

    const newRepository = new Repository({
      name,
      description,
      owner,
      content,
      visibility,
      issues,
    });

    const result = await newRepository.save();

    res.status(201).json({
      message: "Repository Created",
      RepositoryID: result._id,
    });
  } catch (err) {
    console.error("Error during creating repository: ", err.message);
    res.status(500).send("Srever Error");
  }
}

export async function getAllRepository(req, res) {
  try {
    const [result] = await Repository.find({})
      .populate({
        path: "owner",
        options: { lean: true },
      })
      .populate("issues");
    res.status(200).json({
      result,
      message: "All Repository fetched!",
    });
  } catch (err) {
    console.error("Error during Fetching respositories: !", err.message);
    res.status(500).send("Server Error");
  }
}

export async function fetchRepositoryByID(req, res) {
  const repoId = req.params.id;
  try {
    const [result] = await Repository.find({ _id: repoId })
      .populate({
        path: "owner",
        options: { lean: true },
      })
      .populate({
        path: "owner",
        options: { lean: true },
      });

    if (!result) {
      return res.status(404).send("Repository Not Found!");
    }

    res.status(200).json({
      result,
      message: "Repository Fetched!",
    });
  } catch (err) {
    console.error("Error during Fetching repository by id: ", err.message);
    res.send("Server Error");
  }
}

export async function fetchRepositoryByName(req, res) {
  const repoName = req.params.name;
  try {
    const [result] = await Repository.find({ name: repoName })
      .populate({
        path: "owner",
        options: { lean: true },
      })
      .populate({
        path: "issues",
        options: { lean: true },
      });

    if (!result) {
      return res.status(404).send("Repository Name Not Found");
    }

    res.status(200).json({
      result,
      message: `Repository Fetched by ${repoName}`,
    });
  } catch (err) {
    console.error("Error in fetching Repository: ", err.message);
    res.status(500).send("Server Error");
  }
}

export async function fetchRepositoryForCurrentUser(req, res) {
  const userId = req.user;
  try {
    const result = await Repository.find({
      owner: userId,
    });

    if (!result || result.length == 0) {
      return res.status(404).send(`User Repository of Not Found`);
    }

    res.json({
      message: "Repository Found",
      result,
    });
  } catch (err) {
    console.error("Error in Fetching by UserId: ", err.message);
    res.status(500).send("Server Error");
  }
}

export async function updateRepositoryByID(req, res) {
  const { id } = req.params;
  const { content, description } = req.body;

  try {
    const repository = await Repository.findById(id);
    if (!repository) {
      return res.status(404).send("User Not Found");
    }

    repository.content.push(content);
    repository.description = description;

    const updatedRepository = await repository.save();

    res.status(200).json({
      message: "Repository Updated",
      updatedRepository,
    });
  } catch (err) {
    console.error("Error in Updating: ", err.message);
    res.status(500).send("Server Error");
  }
}

export async function toggleVisibilityByID(req, res) {
  const { id } = req.params;

  try {
    const repository = await Repository.findById(id);
    if (!repository) {
      return res.status(404).send("User Not Found");
    }

    repository.visibility = !repository.visibility;

    const updatedRepository = await repository.save();

    res.status(200).json({
      message: "Repository Toggled Succesfully",
      updatedRepository,
    });
  } catch (err) {
    console.error("Error in Toggling Visibility: ", err.message);
    res.status(500).send("Server Error");
  }
}

export async function deleteRepositoryByID(req, res) {
  const { id } = req.params;

  try {
    const repository = await Repository.findByIdAndDelete(id);
    if (!repository) {
      return res.status(404).send("User Not Found");
    }

    res.status(200).json({
      message: "Repository Deleted Succesfully",
    });
  } catch (err) {
    console.error("Error in Deleting ", err.message);
    res.status(500).send("Server Error");
  }
}
