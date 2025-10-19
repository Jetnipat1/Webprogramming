import express from "express";
import bodyParser from "body-parser";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 3000;

// สำหรับ path ของโฟลเดอร์ views
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ตั้งค่า view engine เป็น EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views")); // สมมติว่ามีโฟลเดอร์ views อยู่ในโปรเจกต์

console.log("__dirname =", __dirname);
console.log("views path =", path.join(__dirname, "views"));

app.use(bodyParser.urlencoded({ extended: true }));

const studentjson = `[
  {
    "std_id": "665021000732",
    "name": "eiei",
    "surname": "fafa",
    "age": "21",
    "faculty": "engineering",
    "major": "computer"
  },
  {
    "std_id": "665021000845",
    "name": "mimi",
    "surname": "lolo",
    "age": "20",
    "faculty": "engineering",
    "major": "computer"
  },
  {
    "std_id": "665021000999",
    "name": "nana",
    "surname": "papa",
    "age": "22",
    "faculty": "business",
    "major": "marketing"
  }
]`;

app.get("/", (req, res) => {
  const data = JSON.parse(studentjson);
  res.render("index", { std: data });
});


app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
