const  mysql=require('mysql2')
const connection=mysql.createConnection(
    {
        host:'127.0.0.1',
        user:'root',
        password:'',
        database:'esr rukira',
        port: 3306
    }

);
connection.connect((err)=>{
if(err) throw err;
console.log('mysql are connected');
}

);
module.exports=connection;