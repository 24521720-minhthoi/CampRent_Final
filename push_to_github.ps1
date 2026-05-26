# Khởi tạo git (sẽ bỏ qua nếu đã có .git)
git init

# Thêm toàn bộ các thay đổi
git add .

# Commit
git commit -m "Push to new repository"

# Tạo nhánh main
git branch -M main

# Cố gắng xóa origin cũ (nếu có)
git remote remove origin

# Thêm origin mới
git remote add origin https://github.com/24521720-minhthoi/CampRent_Final.git

# Push code lên
git push -u origin main

Write-Host "Da push thanh cong, vui long nhan Enter de thoat..."
Read-Host
