<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
header('Content-Type: application/json');

require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $booking_id = intval($data['booking_id']);
    
    // Get booking details and check if already cancelled
    $result = $conn->query("SELECT event_id, tickets, status FROM bookings WHERE id=$booking_id");
    
    if ($result && $result->num_rows > 0) {
        $booking = $result->fetch_assoc();
        
        // Check if already cancelled
        if ($booking['status'] === 'cancelled') {
            echo json_encode(['success' => false, 'message' => 'Booking already cancelled']);
            exit;
        }
        
        // Update booking status to cancelled
        $sql = "UPDATE bookings SET status='cancelled' WHERE id=$booking_id";
        
        if ($conn->query($sql)) {
            // Return tickets by reducing booked_tickets
            $tickets = intval($booking['tickets']);
            $event_id = intval($booking['event_id']);
            
            $updateTickets = "UPDATE events SET booked_tickets = booked_tickets - $tickets WHERE id=$event_id";
            
            if ($conn->query($updateTickets)) {
                // Verify the update
                $check = $conn->query("SELECT booked_tickets FROM events WHERE id=$event_id");
                $updated = $check->fetch_assoc();
                
                echo json_encode([
                    'success' => true, 
                    'message' => "Booking cancelled. $tickets tickets returned.",
                    'updated_booked_tickets' => $updated['booked_tickets']
                ]);
            } else {
                echo json_encode(['success' => false, 'message' => 'Failed to update tickets: ' . $conn->error]);
            }
        } else {
            echo json_encode(['success' => false, 'message' => 'Cancellation failed: ' . $conn->error]);
        }
    } else {
        echo json_encode(['success' => false, 'message' => 'Booking not found']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}
?>
