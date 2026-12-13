<?php
// ajax/submit_contact.php
require_once '../includes/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonError('Method not allowed', 405);
}

$name    = sanitize($_POST['name'] ?? '');
$email   = sanitize($_POST['email'] ?? '');
$subject = sanitize($_POST['subject'] ?? 'No subject');
$message = sanitize($_POST['message'] ?? '');

// Validation
if (empty($name) || strlen($name) < 2) {
    jsonError('Please enter a valid name (min 2 characters)');
}
if (empty($email) || !validateEmail($email)) {
    jsonError('Please enter a valid email address');
}
if (empty($message) || strlen($message) < 10) {
    jsonError('Message must be at least 10 characters');
}
if (strlen($message) > 5000) {
    jsonError('Message too long (max 5000 characters)');
}

// Rate limiting (simple IP-based)
try {
    $db = getDB();
    $ip = getClientIP();

    $rateCheck = $db->prepare(
        "SELECT COUNT(*) FROM contacts WHERE ip_address = ? AND created_at > DATE_SUB(NOW(), INTERVAL 1 HOUR)"
    );
    $rateCheck->execute([$ip]);
    if ($rateCheck->fetchColumn() >= 5) {
        jsonError('Too many submissions. Please wait before trying again.', 429);
    }

    $stmt = $db->prepare(
        "INSERT INTO contacts (name, email, subject, message, ip_address) VALUES (?, ?, ?, ?, ?)"
    );
    $stmt->execute([$name, $email, $subject, $message, $ip]);

    jsonSuccess([
        'id'   => $db->lastInsertId(),
        'name' => $name
    ], 'Message transmitted successfully. Neural link established!');

} catch (PDOException $e) {
    jsonError('Failed to store message. Please try again.');
}
