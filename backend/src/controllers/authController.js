const User = require("../models/User");
const Organization = require("../models/Organization");
const { generateToken } = require("../utils/jwt");

// exports.register = async (req, res) => {
//   try {
//     const { name, email, password, orgName } = req.body;

//     let org = await Organization.findOne({ name: orgName });
//     if (!org) {
//       org = await Organization.create({ name: orgName });
//     }

//     const userExists = await User.findOne({ email });
//     if (userExists) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     const user = await User.create({
//       name,
//       email,
//       password,
//       role: "admin",
//       orgId: org._id,
//     });

//     const token = generateToken({
//       userId: user._id,
//       orgId: user.orgId,
//       role: user.role,
//     });

//     res.status(201).json({ token });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };
exports.register = async (req, res) => {
  try {
    const { name, email, password, orgName } = req.body;

    let org = await Organization.findOne({ name: orgName });
    if (!org) {
      org = await Organization.create({ name: orgName });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: "admin",
      orgId: org._id,
    });

    const token = generateToken({
      userId: user._id,
      orgId: user.orgId,
      role: user.role,
    });

    res.status(201).json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        orgId: user.orgId,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user || !(await user.comparePassword(password))) {
//       return res.status(401).json({ message: "Invalid credentials" });
//     }

//     const token = generateToken({
//       userId: user._id,
//       orgId: user.orgId,
//       role: user.role,
//     });

//     res.json({ token });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("-password");
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = generateToken({
      userId: user._id,
      orgId: user.orgId,
      role: user.role,
    });

    res.json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        orgId: user.orgId,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
