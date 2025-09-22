import express from "express";
import { PrismaClient } from "@prisma/client";
const app = express();
const port = 3001;
const prismaClient = new PrismaClient();
app.use(express.json());
app.get("/", async (req, res) => {
    const data = await prismaClient.user.findMany();
    res.json({ users: data });
});
app.post("/user", async (req, res) => {
    await prismaClient.user.create({
        data: {
            username: Math.random().toString(36).substring(7),
            password: Math.random().toString(36).substring(7),
        },
    });
    res.json({ message: "User created" });
});
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
//# sourceMappingURL=index.js.map