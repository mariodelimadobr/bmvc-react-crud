<?php

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
 http_response_code(204);
 exit;
}

require __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'];
$input = json_decode(file_get_contents('php://input'), true) ?? [];

switch ($method) {
 case 'GET':
  $stmt = $pdo->query('SELECT id, name, email, role FROM items ORDER BY id DESC');
  echo json_encode($stmt->fetchAll());
  break;

 case 'POST':
  $name  = trim($input['name'] ?? '');
  $email = trim($input['email'] ?? '');
  $role  = trim($input['role'] ?? '') ?: 'Usuário';

  if ($name === '' || $email === '') {
   http_response_code(400);
   echo json_encode(['error' => 'Nome e e-mail são obrigatórios']);
   exit;
  }

  $stmt = $pdo->prepare('INSERT INTO items (name, email, role) VALUES (?, ?, ?)');
  $stmt->execute([$name, $email, $role]);
  $id = (int) $pdo->lastInsertId();

  http_response_code(201);
  echo json_encode(['id' => $id, 'name' => $name, 'email' => $email, 'role' => $role]);
  break;

 case 'PUT':
  $id    = (int) ($_GET['id'] ?? 0);
  $name  = trim($input['name'] ?? '');
  $email = trim($input['email'] ?? '');
  $role  = trim($input['role'] ?? '') ?: 'Usuário';

  if ($id <= 0 || $name === '' || $email === '') {
   http_response_code(400);
   echo json_encode(['error' => 'Dados inválidos']);
   exit;
  }

  $stmt = $pdo->prepare('UPDATE items SET name = ?, email = ?, role = ? WHERE id = ?');
  $stmt->execute([$name, $email, $role, $id]);

  echo json_encode(['id' => $id, 'name' => $name, 'email' => $email, 'role' => $role]);
  break;

 case 'DELETE':
  $id = (int) ($_GET['id'] ?? 0);
  if ($id <= 0) {
   http_response_code(400);
   echo json_encode(['error' => 'ID inválido']);
   exit;
  }

  $stmt = $pdo->prepare('DELETE FROM items WHERE id = ?');
  $stmt->execute([$id]);

  echo json_encode(['deleted' => true, 'id' => $id]);
  break;

 default:
  http_response_code(405);
  echo json_encode(['error' => 'Método não permitido']);
}
