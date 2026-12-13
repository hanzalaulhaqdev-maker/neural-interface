<?php
// ajax/get_projects.php
require_once '../includes/config.php';

try {
    $db = getDB();
    $category = isset($_GET['category']) ? sanitize($_GET['category']) : '';

    if ($category && $category !== 'All') {
        $stmt = $db->prepare("SELECT * FROM projects WHERE category = ? ORDER BY id DESC");
        $stmt->execute([$category]);
    } else {
        $stmt = $db->query("SELECT * FROM projects ORDER BY id DESC");
    }

    $projects = $stmt->fetchAll();
    jsonSuccess($projects, 'Projects loaded');
} catch (PDOException $e) {
    jsonError('Failed to fetch projects');
}
