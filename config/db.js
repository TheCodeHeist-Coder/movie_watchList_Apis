import { prisma } from "../lib/prisma.js"

const connectDB = async() => {
    try {
        await prisma.$connect()
        console.log("DB connected via prisma")
    } catch (error) {
        console.log(`DBConnection error: ${error.message}`)
        process.exit(1);
    }
}

const disconnectDB = async() => {
    await prisma.$disconnect();
}

export {connectDB, disconnectDB};