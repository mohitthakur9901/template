import express from "express";
import { prisma } from "@repo/database";
import type { User } from "@repo/types";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    console.log("Hello World!");
    
  res.send("Hello World!");
});

app.post("/create-user", async (req, res) => {
    const {name , email} = req.body;
    console.log(name, email);

    const user = await prisma.user.create({
        data: {
            name,
            email
        }
    })
    console.log(user);
    

    res.json(user);
})

app.listen(8080, () => {
  console.log("Server started on port http://localhost:8080");
});
