<?php
// ajax/get_skills.php
require_once '../includes/config.php';

try {
    $db = getDB();
    $stmt = $db->query("SELECT * FROM skills ORDER BY percentage DESC");
    $skills = $stmt->fetchAll();
    jsonSuccess($skills, 'Skills loaded');
} catch (PDOException $e) {
    jsonError('Failed to fetch skills');
}
