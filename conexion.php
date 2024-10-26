<?php
$hn= 'localhost';
$db= 'festinoty';
$un= 'root';
$pw= '';

$conn = new mysqli($hn, $un, $pw, $db);

// Verificar la conexión
if ($conn->connect_error) {
    die("Error de conexión: " . $conn->connect_error);
}
?>
