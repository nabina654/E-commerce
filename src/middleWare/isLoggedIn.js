import jwt from 'jsonwebtoken';
const isLoggedIn = (req, res, next) => {
try {
  
// console.log("is logged in function")
const token = req.cookies.authtoken;
if (!token) {
    return res.status(400).send("user not authenticated" );
  }

const decoded = jwt.verify(token, "secretKey")
req.user = decoded
next();
} catch(error) {
  res.status(400).send("Error Occured")
}
}

// console.log(decoded);
// res.send(decoded) 

export { isLoggedIn }