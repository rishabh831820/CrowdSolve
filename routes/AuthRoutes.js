import express from "express"
import { signIn, signUp } from "../controller/AuthController.js";

const AuthRoutes = express.Router();

AuthRoutes.post("/login", signIn);
AuthRoutes.post("/signup", signUp);

export default AuthRoutes; 
