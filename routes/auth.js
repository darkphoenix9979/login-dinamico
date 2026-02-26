const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Registro
router.post("/register", async (req, res) => {
    try {
        const { email, password } = req.body;

        const userExist = await User.findOne({ email });
        if (userExist)
            return res.status(400).json({ message: "El usuario ya existe" });

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.json({ message: "Usuario registrado correctamente" });

    } catch (error) {
        res.status(500).json({ message: "Error en el servidor" });
    }
});

// Login
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user)
            return res.status(400).json({ message: "Usuario no encontrado" });

        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword)
            return res.status(400).json({ message: "Contraseña incorrecta" });

        res.json({ message: "Login exitoso" });

    } catch (error) {
        res.status(500).json({ message: "Error en el servidor" });
    }
});

module.exports = router;