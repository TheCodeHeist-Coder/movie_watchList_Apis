

import { prisma } from "../../lib/prisma.js";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

export const register = async (req, res) => {
    const { name, email, password } = req.body;

    try {



        const userExists = await prisma.user.findUnique({
            where: { email: email }
        });

        if (userExists) {
            return res.status(400).json({
                error: 'User is already exists'
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data: {
                name: name,
                email: email,
                password: hashedPassword
            }
        })

        return res.status(201).json({
            success: true,
            data: {
                id: user.id,
                name: name,
                email: email
            }
        })

    } catch (error) {
        console.error(`Something went wrong`, error)
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }

}


export const login = async (req, res) => {
    const { email, password } = req.body;

    try {



        const user = await prisma.user.findUnique({
            where: {
                email: email
            }
        })

        if (!user) {
            return res.status(401).json({
                success: false,
                error: "User doesn't exist"
            })
        }


        const isPasswordValid = bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                error: "Invalid credentials..."
            })
        }

        const payload = {
            userId: user.id,
            userEmail: user.email
        }

        const token = jwt.sign({
            payload
        }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN })

        res.cookie("jwt", token, {
            httpOnly: true,
            sameSite: "strict",
            maxAge: 1000 * 60 * 60 * 24 * 7
        });

        return res.status(200).json({
            success: true,
            data: {

                id: user.id,
                email: user.email
            },
            token,
        })

    } catch (error) {
        console.error(`Something went wrong`, error)
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }


}



export const logout = async (req, res) => {

    try {



        res.cookie("jwt", "", {
            httpOnly: true,
            expires: new Date(0),
        });


        res.status(200).json({
            success: true,
            message: "Logged out successfully..."
        })

    } catch (error) {
        console.error(`Something went wrong`, error)
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}