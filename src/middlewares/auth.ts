
import jwt from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET || "shhh";

export const authenticate = async (req: any, res: any, next: any) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    jwt.verify(token, JWT_SECRET,(err:any,user:any)=>{
        if(err) return res.status(403).json({message:"Failed to Authenticate"});
        req.user=user;
        next();
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
}