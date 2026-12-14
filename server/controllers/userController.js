import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Resume from "../models/Resume.js";

const generateToken = (userId) => {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET_KEY, { expiresIn: '10d' })
    return token;
}



// controller for user registration
// POST: /api/users/register
export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // check if required fields are present
        if (!name || !email || !password) {
            return res.status(400).json({ message: "missing required fields." })
        }

        // check if user already exist
        const existUser = await User.findOne({ email });
        if (existUser) {
            return res.status(400).json({ message: "User already exist" });
        }

        //  create new user  
        const hashedPswd = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hashedPswd });

        const token = generateToken(user._id);
        user.password = undefined;

        return res.status(201).json({ message: 'User created successfully', token, user: user })
    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
}


// login controller
// POST: /api/users/login
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        //check if user alreadt exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invaild email or password" })
        }

        // check if password is correct
        if (!user.comparePassword(password)) {
            return res.status(400).json({ message: "Invaild email or password" })
        }

        const token = generateToken(user._id);
        user.password = undefined;

        return res.status(200).json({ message: "Login successful", token, user: user })
    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
}


// controller for getting user by id
// GET: /api/users/data

export const getUserById = async (req, res) => {
    try {
        const userId = req.userId;

        // user exist or not
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "user not found" })
        }

        user.password = undefined;
        return res.status(200).json({ user });

    } catch (error) {
     return res.status(400).status({message: error.message})
    }

}

// controller for getting user resumes
// GET: /api/users/resumes
export const getUserResumes = async (req,res) => {
   try {
     const userId = req.userId;

    //  return user resumes
    const resumes = await Resume.find({userId});
    return res.status(200).json({resumes});
   } catch (error) {
    return res.status(400).status({message: error.message})
   } 
}