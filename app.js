const path = require("node:path");
const express = require("express");
const session = require("express-session");
const passport = require("./config/passport");

// routers
const indexRouter = require("./routes/index");
const signupRouter = require("./routes/signup");
const loginRouter = require("./routes/login");
const logoutRouter = require("./routes/logout");
const messagesRouter = require("./routes/messages");
const membershipRouter = require("./routes/membership");
const adminRouter = require("./routes/admin");

const app = express();
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(session({ secret: "cats", resave: false, saveUninitialized: false }));
app.use(passport.session());
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  next();
});

app.use("/", indexRouter);
app.use("/signup", signupRouter);
app.use("/login", loginRouter);
app.use("/logout", logoutRouter);
app.use("/messages", messagesRouter);
app.use("/membership", membershipRouter);
app.use("/admin", adminRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`app listening on port ${PORT} !`);
});
