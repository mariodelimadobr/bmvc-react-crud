import mysql from 'mysql2/promise';

const pool = mysql.createPool({
 host: '127.0.0.1',
 user: 'root',
 password: 'Root#08102015', // coloque a senha do seu MySQL, se houver
 database: 'react_crud',
 charset: 'utf8mb4',
 waitForConnections: true,
 connectionLimit: 10,
 queueLimit: 0,
});

export default pool;
