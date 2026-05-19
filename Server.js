const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const server = http.createServer(app);
const io = new Server(server);


//  MIDDLEWARE
app.use(express.static("public"));
app.use(express.json());


//  OPEN LOGIN PAGE
app.get("/", (req, res) => {

  res.redirect("/login.html");

});


//  DATABASE
const db = new sqlite3.Database(

  "./hospital.db",

  (err) => {

    if (err) {

      console.log(err.message);

    }

    else {

      console.log(
        "✅ Connected To Database"
      );

    }

  }

);


// 👥 USERS TABLE
db.run(`

CREATE TABLE IF NOT EXISTS users (

  id INTEGER PRIMARY KEY AUTOINCREMENT,

  username TEXT UNIQUE,

  password TEXT,

  role TEXT

)

`);


// 👑 ADMIN ACCOUNT
db.run(`

INSERT OR IGNORE INTO users
(

  username,

  password,

  role

)

VALUES
(

  'admin',

  '1234',

  'admin'

)

`);


// 🔐 LOGIN
app.post("/login", (req, res) => {

  const username =
    req.body.username;

  const password =
    req.body.password;

  const role =
    req.body.role;

  db.get(

    `
    SELECT * FROM users
    WHERE username = ?
    AND password = ?
    AND role = ?
    `,

    [

      username,
      password,
      role

    ],

    (err, row) => {

      if (err) {

        console.log(err);

        return res.json({

          success: false

        });

      }

      if (!row) {

        return res.json({

          success: false

        });

      }

      res.json({

        success: true,

        role: row.role

      });

    }

  );

});


// 📝 REGISTER
app.post("/register", (req, res) => {

  const username =
    req.body.username;

  const password =
    req.body.password;

  const role =
    req.body.role;

  db.run(

    `
    INSERT INTO users
    (
      username,
      password,
      role
    )
    VALUES (?, ?, ?)
    `,

    [

      username,
      password,
      role

    ],

    function(err) {

      if (err) {

        return res.json({

          success: false,

          message:
            "User already exists"

        });

      }

      res.json({

        success: true

      });

    }

  );

});


// 🚀 START SERVER
 const PORT =
  process.env.PORT || 3000;

server.listen(PORT, () => {

  console.log(
    `🏥 Running on ${PORT}`
  );

});
  //  "🏥 Running On http://localhost:3000"

  );

});