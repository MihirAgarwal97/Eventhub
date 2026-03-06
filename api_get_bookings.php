<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $user_id = isset($_GET['user_id']) ? intval($_GET['user_id']) : 0;
    
    if (!$user_id) {
        echo json_encode(['success' => false, 'message' => 'User ID required']);
        exit;
    }
    
    $sql = "SELECT b.*, e.title as event_title, e.city as event_city, e.event_date, e.image as event_image 
            FROM bookings b 
            JOIN events e ON b.event_id = e.id 
            WHERE b.user_id = $user_id 
            ORDER BY b.created_at DESC";
    
    $result = $conn->query($sql);
    $bookings = [];
    
    if ($result) {
        while ($row = $result->fetch_assoc()) {
            $bookings[] = $row;
        }
    }
    
    echo json_encode(['success' => true, 'bookings' => $bookings]);
}
?>
