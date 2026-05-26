$body = @{
    message = "Hỗ trợ cho tôi kiếm sản phẩm bán chạy nhất"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:8000/api/chat/assistant" -Method Post -Headers @{"Accept"="text/event-stream"; "Content-Type"="application/json"} -Body $body -UseBasicParsing | Select-Object -ExpandProperty Content
