<?php
// ajax/get_testimonials.php
require_once '../includes/config.php';

try {
    $db = getDB();
    $stmt = $db->query("SELECT * FROM testimonials ORDER BY id DESC");
    $testimonials = $stmt->fetchAll();
    jsonSuccess($testimonials, 'Testimonials loaded');
} catch (PDOException $e) {
    jsonError('Failed to fetch testimonials');
}
