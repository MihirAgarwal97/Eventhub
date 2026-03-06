<?php
error_reporting(0);
ini_set('display_errors', 0);

require_once 'config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $sql = "SELECT b.*, e.title as event_title, e.city 
            FROM bookings b 
            LEFT JOIN events e ON b.event_id = e.id 
            ORDER BY b.booking_date DESC";
    
    $result = $conn->query($sql);
    $bookings = [];
    
    if ($result) {
        while ($row = $result->fetch_assoc()) {
            $bookings[] = $row;
        }
    }
    
    echo json_encode(['success' => true, 'bookings' => $bookings]);
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}
?>
