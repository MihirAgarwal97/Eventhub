<?php
header('Content-Type: application/json');
error_reporting(E_ALL);
ini_set('display_errors', 0);

$host = 'localhost';
$dbname = 'eventhub';
$username = 'root';
$password = '';

$conn = new mysqli($host, $username, $password, $dbname);

if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'Database connection failed']);
    exit;
}

$input = file_get_contents('php://input');
$data = json_decode($input, true);

if (!$data) {
    echo json_encode(['success' => false, 'message' => 'Invalid data']);
    exit;
}

$event_id = intval($data['event_id']);
$user_id = intval($data['user_id'] ?? 1);
$customer_name = $conn->real_escape_string($data['customer_name']);
$customer_email = $conn->real_escape_string($data['customer_email']);
$customer_phone = $conn->real_escape_string($data['customer_phone']);
$tickets = intval($data['tickets']);
$total_amount = floatval($data['total_amount']);

$sql = "INSERT INTO bookings (event_id, user_id, customer_name, customer_email, customer_phone, tickets, total_amount, status) 
        VALUES ($event_id, $user_id, '$customer_name', '$customer_email', '$customer_phone', $tickets, $total_amount, 'confirmed')";

if ($conn->query($sql)) {
    $conn->query("UPDATE events SET booked_tickets = COALESCE(booked_tickets, 0) + $tickets WHERE id=$event_id");
    echo json_encode(['success' => true, 'message' => 'Booking confirmed']);
} else {
    echo json_encode(['success' => false, 'message' => 'Booking failed: ' . $conn->error]);
}

$conn->close();
?>
