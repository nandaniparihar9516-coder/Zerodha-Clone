const router = require("express").Router();

const { Signup, Login } = require("../Controllers/AuthController");
const { userVerification } = require("../Middlewares/middleWare");

router.post("/signup", Signup);

router.post("/login", Login);

router.post("/", userVerification, (req, res) => {
  return res.json({
    status: true,
    user: req.user.username,
  });
});

module.exports = router;
