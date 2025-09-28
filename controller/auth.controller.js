const { readFile, writeFile } = require("../utils/fileManager");
const { v4 } = require("uuid");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const users = readFile("auth.json");
    const foundedUser = users.find((user) => user.email === email);
    if (!username || !email || !password) {
      return res.status(400).json({
        message: "Data is not complate!",
      });
    }
    if (foundedUser) {
      return res.status(401).json({
        message: "User already exists!",
      });
    }
    const hashPassword = await bcryptjs.hash(password, 12);
    users.push({
      id: v4(),
      username,
      email,
      role: "user",
      password: hashPassword,
    });
    writeFile("auth.json", users);
    return res.status(201).json({
      message: "Register new user.",
    });
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({
      message: "Internal server error!",
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const users = readFile("auth.json");
    const foundedUser = users.find((user) => user.email === email);
    if (!email || !password) {
      return res.status(400).json({
        message: "Data is not complate!",
      });
    }
    if (!foundedUser) {
      return res.status(401).json({
        message: "User not found!",
      });
    }
    const decode = await bcryptjs.compare(password, foundedUser.password);
    if (decode) {
      const payload = {
        id: foundedUser.id,
        username: foundedUser.username,
        email: foundedUser.email,
        role: foundedUser.role,
      };
      const token = jwt.sign(payload, process.env.SECRET_KEY, {
        expiresIn: "5d",
      });
      return res.status(200).json({
        message: "Success",
        token: token,
      });
    } else {
      return res.status(401).json({
        message: "Invalid password",
      });
    }
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({
      message: "Internal server error!",
    });
  }
};

module.exports = {
    register,
    login
}
