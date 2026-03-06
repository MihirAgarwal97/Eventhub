<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

require_once 'config.php';
session_start();

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (!$data) {
        echo json_encode(['success' => false, 'message' => 'Invalid data']);
        exit;
    }
    
    $user_id = isset($_SESSION['user_id']) ? $_SESSION['user_id'] : 1;
    $title = $conn->real_escape_string($data['title']);
    $city = $conn->real_escape_string($data['city']);
    $country = $conn->real_escape_string($data['country'] ?? 'India');
    $address = $conn->real_escape_string($data['address'] ?? '');
    $map_link = $conn->real_escape_string($data['map_link'] ?? '');
    $type = $conn->real_escape_string($data['type']);
    $description = $conn->real_escape_string($data['description']);
    $event_date = $conn->real_escape_string($data['event_date'] ?? $data['datetime']);
    $price = floatval($data['price']);
    $total_tickets = intval($data['total_tickets'] ?? $data['tickets']);
    $image = $conn->real_escape_string($data['image']);
    
    // Auto-add location if new
    $check = $conn->query("SELECT id FROM locations WHERE city='$city' AND country='$country'");
    if ($check->num_rows == 0) {
        $conn->query("INSERT INTO locations (city, country) VALUES ('$city', '$country')");
    }
    
    $sql = "INSERT INTO events (user_id, title, city, country, address, map_link, type, description, event_date, price, total_tickets, booked_tickets, image) 
            VALUES ($user_id, '$title', '$city', '$country', '$address', '$map_link', '$type', '$description', '$event_date', $price, $total_tickets, 0, '$image')";
    
    if ($conn->query($sql)) {
        echo json_encode(['success' => true, 'message' => 'Event posted successfully']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to post event']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}
?>
