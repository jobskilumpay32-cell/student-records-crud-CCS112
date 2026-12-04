<?php
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$input = getJsonInput();

$name = isset($input['name']) ? trim($input['name']) : '';
$course = isset($input['course']) ? trim($input['course']) : '';
$year_level = isset($input['year_level']) ? (int)$input['year_level'] : 0;

if ($name === '' || $course === '' || $year_level < 1 || $year_level > 5) {
    respond(['success' => false, 'message' => 'Invalid input. Name and course are required. Year level must be between 1 and 5.'], 400);
}

try {
    $stmt = $pdo->prepare('INSERT INTO students (name, course, year_level) VALUES (?, ?, ?)');
    $stmt->execute([$name, $course, $year_level]);

    $id = (int)$pdo->lastInsertId();
    respond(['success' => true, 'id' => $id], 201);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Failed to create student'], 500);
}
