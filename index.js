import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import routes from "./src/routes/index.js";
import ENV from "./env.js";

dotenv.config();
const app = express();

const PORT = process.env.PORT || parseInt(ENV.PORT) || 3078;
app.use(cors());
app.disable("x-powered-by");
app.use(express.json({ limit: "10mb" }));

app.use("/api", routes);
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

