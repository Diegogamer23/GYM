import mysql from 'mysql2'

const bd = mysql.createConnection({
  host: '127.0.0.1',
  user: 'root',
  password: 'NuevaClave123!',
  database: 'GimnasioBD',
})

bd.connect((error) => {
  if (error) {
    console.log('Error al conectarse a la base de datos: ' + error.stack)
    return
  }

  console.log('Conectado a MySQL')
})

export default bd