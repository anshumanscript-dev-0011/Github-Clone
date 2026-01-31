import express from "express";
import cors from "cors";
import http from "node:http";
import bodyParser from "body-parser";
import "dotenv/config";
import connectDB from "./DB/DB.js";
import { Server } from "socket.io";
import mongoose from "mongoose";

import { hideBin } from "yargs/helpers";
import yargs from "yargs";

import { InitRepo } from "./controllers/init.js";
import { addRepo } from "./controllers/add.js";
import { commitRepo } from "./controllers/commit.js";
import { pushRepo } from "./controllers/push.js";
import { revertRepo } from "./controllers/revert.js";
import { pullRepo } from "./controllers/pull.js";
import mainRouter from "./routes/main.router.js";

yargs(hideBin(process.argv))
  .command("start", "Starts a server", {}, startServer)
  .command("init", "This Initializes a file", {}, InitRepo)
  .command(
    "add <file>",
    "This adds a file",
    (yargs) => {
      yargs.positional("file", {
        describe: "File to add",
        type: "string",
      });
    },
    (argv) => {
      addRepo(argv.file);
    },
  )
  .command(
    "commit <message>",
    "This commits to staging files",
    (yargs) => {
      yargs.positional("message", {
        type: "string",
        describe: "Give message to save commit",
      });
    },
    (argv) => {
      commitRepo(argv.message);
    },
  )
  .command("push", "This pushes a file", {}, pushRepo)
  .command("pull", "This pulls a file", {}, pullRepo)
  .command(
    "revert <CommitId>",
    "This reverts a file with corresponding CommitId",
    (yargs) => {
      yargs.positional("CommitId", {
        type: "string",
        describe: "Write the CommitId",
      });
    },
    (argv) => {
      revertRepo(argv.CommitId);
    },
  )
  .help()
  .alias("help", "h")
  .demandCommand(1, "Must give atleast one Command").argv;

function startServer() {
  const app = express();
  const port = process.env.PORT || 8080;

  app.use(bodyParser.json());
  app.use(express.json());

  connectDB();

  app.use(cors({ origin: "*" }));
  app.use(mainRouter);

  const httpServer = http.createServer(app);
  const io = new Server({
    cors: {
      origin: "*",
      methods: ["GET", "PUT", "POST", "DELETE"],
    },
  });

  io.on("connection", (socket) => {
    socket.on("joinRoom", (userId) => {
      ((user = userId), console.log("========="));
      console.log(user);
      console.log("=========");
      socket.join(userId);
    });
  });

  const db = mongoose.connection;
  db.once("open", async () => {
    console.log("All CRUD operation performed");
  });

  httpServer.listen(port, () => {
    console.log(`App is listening at port ${process.env.PORT}`);
  });
}
