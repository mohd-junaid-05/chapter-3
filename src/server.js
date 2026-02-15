console.log(`
    -the output is starting from here-

`);

import express from "express"
import path , {dirname} from "path"
import { fileURLToPath } from "url";
import authRoutes from './Routes/authRoutes.js'
import todoRoutes from './Routes/todoRoutes.js'
import authMiddleWare from "./middleware/authMiddleware.js";
import db from "./db.js";

const app = express();
const PORT = process.env.PORT || 5000


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


app.use(express.static(path.join(__dirname,'../public')));
app.use(express.json());    



app.use('/auth', authRoutes);
app.use('/todos',authMiddleWare, todoRoutes);
app.listen(PORT, () =>{
    console.log("server is running on http://localhost:5000");
})

app.get('/' , async(req,res) =>{
    res.sendFile(path.join(__dirname,'public' , 'index.html'));
})

