<?php
// Member 3: Read + search feature
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$search = isset($_GET['search']) ? trim($_GET['search']) : '';

try {
    if ($search !== '') {
        $like = '%' . $search . '%';
        $stmt = $pdo->prepare(
            'SELECT id, name, course, year_level, created_at
             FROM students
             WHERE name LIKE ? OR course LIKE ?
             ORDER BY name ASC, id ASC'
        );
        $stmt->execute([$like, $like]);
    } else {
        $stmt = $pdo->query(
            'SELECT id, name, course, year_level, created_at
             FROM students
             ORDER BY name ASC, id ASC'
        );
    }

    $students = $stmt->fetchAll();
    respond(['success' => true, 'data' => $students], 200);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Failed to fetch student records'], 500);
}