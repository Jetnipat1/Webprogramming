import express from "express";
import bodyParser from "body-parser";
import { dirname } from "path";
import { fileURLToPath } from "url";
const __dirname = dirname(fileURLToPath(import.meta.url));
import pg from "pg";
const app = express();
const port = 3000;

const db = new pg.Client({
    user: "postgres",
    host: "localhost",
    database: "postgres",
    password: "414428",
    port: 5432
});
db.connect();

app.use(bodyParser.urlencoded({ extended: true }));

async function passwordCheck(req, res, next) {
    const inputUsername = req.body.username;
    const inputPassword = req.body.password;

    try {
        const result = await db.query(
            "SELECT password, role FROM login WHERE username = $1",
            [inputUsername]
        );

        if (result.rows.length > 0) {
            const user = result.rows[0];
           
            // เปรียบเทียบรหัสผ่าน (ถ้าใช้ bcrypt ในงานจริง ต้องเปลี่ยนเป็น bcrypt.compare)
            if (user.password === inputPassword) {
                // *** สำคัญ: เก็บ role ไว้ใน req.user เพื่อใช้ใน authorize middleware ***
                req.user = { role: user.role };
                next();
            } else {
                res.send("รหัสผ่านไม่ถูกต้อง");
            }
        } else {
            res.send("ไม่พบชื่อผู้ใช้");
        }

    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Internal Server Error");
    }
    function authorize(requiredRole) {
    return (req, res, next) => {
        // ตรวจสอบว่า req.user ถูกกำหนดค่ามาแล้วหรือไม่
        if (!req.user || !req.user.role) {
            // ถ้าไม่มี req.user แปลว่าไม่ได้ผ่าน Login มาก่อน (ไม่ควรเกิดขึ้นที่นี่ถ้าใช้ถูก Route)
            return res.status(401).send("Unauthorized: Please log in.");
        }

        // ตรวจสอบว่า Role ของผู้ใช้ตรงกับ Role ที่จำเป็นหรือไม่
        if (req.user.role === requiredRole) {
            next(); // มีสิทธิ์: ไป Route handler
        } else {
            // ไม่มีสิทธิ์: ปฏิเสธการเข้าถึง
            res.status(403).send("Forbidden: You do not have permission to view this page.");
        }
    };
}

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// POST: รับข้อมูล Login (ใช้ passwordCheck เพื่อยืนยันตัวตนและกำหนด req.user)
app.post("/check", passwordCheck, (req, res) => {
    // เมื่อ Login สำเร็จ ให้ Redirect ไปหน้า Dashboard หรือหน้าลับ
    res.redirect("/dashboard");
});

app.get("/dashboard", (req, res) => {
    res.send(`<h1>Welcome to your Dashboard!</h1>`);
});


// NEW! Route ที่เข้าถึงได้เฉพาะ "admin" เท่านั้น
app.get("/admin", passwordCheck, authorize("admin"), (req, res) => {
    // ต้องผ่านทั้ง passwordCheck (Login) และ authorize("admin")
    res.send(`<h1>Admin Control Panel: Access Granted!</h1><p>Your Role: ${req.user.role}</p>`);
});

// ----------------------------------------------------
// 6. การเปิดเซิร์ฟเวอร์
// ----------------------------------------------------
app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});
}


//To see how the final website should work, run "node solution.js".
//Make sure you have installed all the dependencies with "npm i".
//The password is ILoveProgramming