const express=require('express')
const cors=require('cors')
const body_parser=require('body-parser')
const app=express();
app.use(cors());
app.use(body_parser.json());
const usersroute=require('./routes/users');                                                        
app.use('/users',usersroute);
app.listen(5000,()=>{
   console.log('server running on http://localhost:5000');
}
);