<?php
$url = "http://localhost:8000/api/chat/assistant";
$data = ['message' => 'Hỗ trợ cho tôi kiếm sản phẩm bán chạy nhất'];

$options = [
    'http' => [
        'header'  => "Content-type: application/json\r\nAccept: text/event-stream\r\n",
        'method'  => 'POST',
        'content' => json_encode($data),
    ],
];
$context  = stream_context_create($options);
$result = file_get_contents($url, false, $context);
if ($result === FALSE) { 
    echo "Error\n"; 
} else {
    echo $result;
}
