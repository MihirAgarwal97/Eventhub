<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $name = $conn->real_escape_string($data['name']);
    $email = $conn->real_escape_string($data['email']);
    $phone = $conn->real_escape_string($data['phone']);
    $country = $conn->real_escape_string($data['country'] ?? '');
    $city = $conn->real_escape_string($data['city'] ?? '');
    $password = password_hash($data['password'], PASSWORD_BCRYPT);
    
    // Check if email exists
    $check = $conn->query("SELECT id FROM users WHERE email='$email'");
    if ($check->num_rows > 0) {
        echo json_encode(['success' => false, 'message' => 'Email already registered']);
        exit;
    }
    
    $sql = "INSERT INTO users (name, email, phone, country, city, password) 
            VALUES ('$name', '$email', '$phone', '$country', '$city', '$password')";
    
    if ($conn->query($sql)) {
        echo json_encode(['success' => true, 'message' => 'Registration successful']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Registration failed: ' . $conn->error]);
    }
}
?>
