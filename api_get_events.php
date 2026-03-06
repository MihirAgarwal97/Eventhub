<?php
header('Content-Type: application/json');
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $city = isset($_GET['city']) ? $conn->real_escape_string($_GET['city']) : '';
    
    $sql = "SELECT * FROM events WHERE 1=1";
    
    if ($city) {
        $sql .= " AND city LIKE '%$city%'";
    }
    
    $sql .= " ORDER BY event_date ASC";
    
    $result = $conn->query($sql);
    $events = [];
    
    if ($result) {
        while ($row = $result->fetch_assoc()) {
            if (!isset($row['booked_tickets'])) {
                $row['booked_tickets'] = 0;
            }
            $events[] = $row;
        }
    }
    
    echo json_encode(['success' => true, 'events' => $events]);
}
?>
