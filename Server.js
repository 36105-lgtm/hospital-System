const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const sqlite3 = require("sqlite3").verbose();

const helmet =
  require("helmet");

const cors =
  require("cors");

const rateLimit =
  require("express-rate-limit");

const geoip =
  require("geoip-lite");


const app = express();
const server = http.createServer(app);
const io = new Server(server);


// SECURITY
app.use(helmet());

app.use(cors());

const limiter = rateLimit({

  windowMs:
    15 * 60 * 1000,

  max: 100,

  message:
    "Too many requests"

});

app.use(limiter);


//  MIDDLEWARE
app.use(express.static("public"));

app.use(express.json());


//  REDIRECT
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


//  USERS TABLE
db.run(`

CREATE TABLE IF NOT EXISTS users (

  id INTEGER PRIMARY KEY AUTOINCREMENT,

  username TEXT UNIQUE,

  password TEXT,

  role TEXT

)

`);


//  ADMIN ACCOUNT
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


//  LOGIN
app.post("/login", (req, res) => {

  const username =
    req.body.username;

  const password =
    req.body.password;

  const role =
    req.body.role;


  //  IP
  const ip =

    req.headers["x-forwarded-for"] ||

    req.socket.remoteAddress;


  //  GEO LOCATION
  const geo =
    geoip.lookup(ip);


  console.log(

    "Login Attempt",

    {

      username,

      ip,

      country:
        geo?.country ||

        "Unknown",

      city:
        geo?.city ||

        "Unknown",

      time:
        new Date()
        .toLocaleString()

    }

  );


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


// REGISTER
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

        console.log(err);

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


// SOCKET
io.on("connection", () => {

  console.log(
    "🔌 User Connected"
  );

});


//  PORT
const PORT =

  process.env.PORT ||

  3000;


//  START
server.listen(PORT, () => {

  console.log(

    `Running On Port ${PORT}`

  );

});