import { randomBytes,pbkdf2Sync } from "node:crypto";
const password=process.env.ADMIN_PASSWORD;
if(!password||password.length<16)throw new Error("Set ADMIN_PASSWORD to a password of at least 16 characters, then run this script.");
const salt=randomBytes(16),hash=pbkdf2Sync(password,salt,310000,32,"sha256");
const encode=b=>b.toString("base64url");
console.log(`pbkdf2-sha256$310000$${encode(salt)}$${encode(hash)}`);
