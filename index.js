const express = require('express');
const mysql = require('mysql2');

const app = express();

app.use('/css', express.static(__dirname + '/css'));
app.use('/img', express.static(__dirname + '/img'));
app.use('/js', express.static(__dirname + '/js'));

const conexion = mysql.createConnection({
  host: process.env.MYSQLHOST,
  port: process.env.MYSQLPORT,
  database: process.env.MYSQLDATABASE,
  user: process.env.MYSQLUSER,
  password: process.env.MYSQLPASSWORD
});

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get('/', function (req, res) {
  res.sendFile(__dirname + '/index.html');
});

app.post('/validar', function (req, res) {
  const datos = req.body;
  console.log(datos);

  const nombres = datos.nombres;
  const celular = datos.celular;
  const correo = datos.correo;
  const mensaje = datos.mensaje;

  const registrar =
    'INSERT INTO info (nombres, celular, correo, mensaje) VALUES (?, ?, ?, ?)';

  conexion.query(
    registrar,
    [nombres, celular, correo, mensaje],
    function (error) {
      if (error) {
        console.error('Error al insertar en MySQL:', error);
        return res
          .status(500)
          .send('Error al guardar los datos en la base de datos.');
      }

      res.send(`
        <script>
          alert("Datos enviados correctamente");
          window.location.href="/";
        </script>
      `);
    }
  );
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
