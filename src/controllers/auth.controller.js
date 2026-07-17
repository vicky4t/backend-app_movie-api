import { prisma } from "../config/db.js";
import bcrypt from "bcryptjs";
import { genearateToken } from "../utils/generatetoken.js";


// user register controller fun 
const register = async (req, res) => {
  const { name, email, password } = req.body;

  // check if user is exist 

  const userExitsts = await prisma.user.findUnique({
    where : {email: email},
  });

  if(userExitsts) {
    return res.status(400).json({
        message: "error : this user is already exitsts with this email."
    });
  };

  // hash 
//   const salt = bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, 10);

  // create user 

  const user = await  prisma.user.create({
    data : {
        name,
        email,
        password: hashedPassword
    }
  });

  const Token = genearateToken(user.id, res)

  res.status(201).json({
    status: "success",
    data: {
        user: {
            id : user.id,
            name: name,
            email: email
        },
        Token,
    },
    
  });
};


// user login controller fun
const login = async (req , res) =>{
    const { email, password } = req.body;

    // check user is exist in table 
    const user = await prisma.user.findUnique({
        where: {email: email}
    });

    if (!user) {
        res.status(401).json({
            message: "invalid email or password"
        });
    }

    // verify password
    const passwordValid = await bcrypt.compare(password , user.password);

    if (!passwordValid) {
        res.status(401).json({
            message: "invalid email or password"
        });
    }

    // generate token
    const Token = genearateToken(user.id, res)

    res.status(201).json({
        status: "success",
        data:{
            user: {
                id: user.id,
                email: email
            },
            Token,
        }
    });
};


// logout controller fun 
const logout = async (req , res) => {
    res.cookie("jwt","", {
        httpOnly: true,
        expires: new Date(0)
    })
    res.status(200).json({
        status: "success",
        message: "logged out successfully"
    });


}

export { register , login , logout};
