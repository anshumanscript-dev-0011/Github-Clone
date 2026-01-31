import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { ObjectId } from "mongodb";
import "dotenv/config";
import { client, connectClient } from "../DB/client.DB.js";

export async function getAllUser(req, res) {
  try {
    await connectClient();
    const db = client.db("anshuman");
    const usersCollection = db.collection("users");

    const Users = await usersCollection.find({}).toArray();
    res.json(Users);
  } catch (err) {
    console.error("Error during Fetching: ", err.message);
    res.status(500).send("Server Not Found!");
  }
}

export async function Login(req, res) {
  const { email, password } = req.body;
  try {
    await connectClient();
    const db = client.db("anshuman");
    const usersCollection = db.collection("users");

    const user = await usersCollection.findOne({ email });
    if (!user) {
      res.status(400).json({ message: "Invalid Credentials" });
    }
    const isMatch = bcrypt.compare(password, user.password);

    if (!isMatch) {
      res.status(400).json({ message: "Invalid Credentials" });
    }

    const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, {
      expiresIn: "2hr",
    });

    res.json({ token, userId: user._id });
  } catch (error) {
    console.error("Error during login: ", error.message);
    res.status(400).send("Server not Found");
  }
}

export async function SignUp(req, res) {
  const { username, password, email } = req.body;
  try {
    await connectClient();
    const db = client.db("anshuman");
    const usersCollection = db.collection("users");

    const user = await usersCollection.findOne({ username });
    if (user) {
      return res.status(400).json({ message: "User Already Exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const NewUser = {
      username,
      password: hashedPassword,
      email,
      repositories: [],
      followedUser: [],
      starRepo: [],
    };

    const result = await usersCollection.insertOne(NewUser);

    const token = jwt.sign({ id: result.insertedId }, process.env.SECRET_KEY, {
      expiresIn: "1h",
    });

    res.json(token);
  } catch (error) {
    console.log("Error during signup: ", error.message);
    res.status(500).send("Server Error");
  }
}
export async function ShowUser(req, res) {
  const CurrentId = req.params.id;
  try {
    await connectClient();
    const db = client.db("anshuman");
    const usersCollection = db.collection("users");

    const User = await usersCollection.findOne({
      _id: new ObjectId(CurrentId),
    });

    if (!User) {
      return res.status(404).send("User Not Found!");
    }

    res.send(User, { message: "Profile Fetched!" });
  } catch (err) {
    console.error("Error during Fetching Profile: ", err.message);
  }
}
export async function DeleteUser(req, res) {
  const CurrentId = req.params.id;
  try {
    await connectClient();
    const db = client.db("anshuman");
    const usersCollection = db.collection("users");

    const result = await usersCollection.deleteOne({
      _id: new ObjectId(CurrentId),
    });

    if (result.deleteCount === 0) {
      return res.status(404).json({ message: "User Not Found" });
    }

    res.json({ message: "User Profile Deleted" });
  } catch (error) {
    console.error("Error in deleting user: ", error.message);
    res.send("Server Error");
  }
}
export async function UpdateUser(req, res) {
  const CurrentId = req.params.id;
  const { email, password } = req.body;

  try {
    await connectClient();
    const db = client.db("anshuman");
    const usersCollection = db.collection("users");

    const updatedField = { email };
    if (password) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      updatedField.password = hashedPassword;
    }

    const updateResult = await usersCollection.updateOne(
      { _id: new ObjectId(CurrentId) },
      { $set: updatedField },
    );

    if (updateResult.matchedCount === 0) {
      return res.status(404).json({ message: "User Not Found" });
    }

    const updatedUser = await usersCollection.findOne({
      _id: new ObjectId(CurrentId),
    });

    res.json({
      message: "Profile Updated",
      user: updatedUser,
    });
  } catch (err) {
    console.error("Error During Updating: ", err.message);
    res.status(500).send("Server error ");
  }
}
