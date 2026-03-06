<?php
header('Content-Type: application/json');
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Get all unique locations
    $result = $conn->query("SELECT DISTINCT city, country FROM locations ORDER BY city ASC");
    $locations = [];
    
    while ($row = $result->fetch_assoc()) {
        $locations[] = $row;
    }
    
    echo json_encode(['success' => true, 'locations' => $locations]);
    
} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Add new location if it doesn't exist
    $data = json_decode(file_get_contents('php://input'), true);
    
    $city = $conn->real_escape_string($data['city']);
    $country = $conn->real_escape_string($data['country']);
    
    // Check if location exists
    $check = $conn->query("SELECT id FROM locations WHERE city='$city' AND country='$country'");
    
    if ($check->num_rows == 0) {
        // Add new location
        $conn->query("INSERT INTO locations (city, country) VALUES ('$city', '$country')");
        echo json_encode(['success' => true, 'message' => 'Location added']);
    } else {
        echo json_encode(['success' => true, 'message' => 'Location exists']);
    }
}
?>
