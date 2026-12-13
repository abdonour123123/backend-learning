import bcrypt from "bcryptjs";

const password = "mySecret123";

const hashedPassword = await bcrypt.hash(password, 10);

console.log("Original:", password);
console.log("Hashed:", hashedPassword);

const isMatch = await bcrypt.compare(password, hashedPassword);

console.log(isMatch);
