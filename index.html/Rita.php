<?php
header('Content-Type: application/json');

$data = json_decode(file_get_contents('php://input'), true);

if (isset($data['answer']) && $data['answer'] === 'YES') {
    $timestamp = date('Y-m-d H:i:s');
    $log = "[$timestamp] SUCCESS! She said YES! ❤️\n";
    
    // Enregistre dans un fichier sur ton serveur
    file_put_contents('valentine_log.txt', $log, FILE_APPEND);
    
    echo json_encode(['status' => 'success']);
} else {
    echo json_encode(['status' => 'error']);
}
?>
