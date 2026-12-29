# devops-lab
Để chạy dự án:
- Yêu cầu: Cài đặt môi trường Nodejs và công cụ cài đặt npm bằng lệnh: sudo apt install -y nodejs npm
- Cài đặt: git clone git@github.com:hoduky01217-sketch/devops-lab.git , cd devops-lab, chạy lệnh npm i để cài thư viện
- Chạy lệnh dự án: npm start trong terminal 1
- Kiểm tra: curl -i http://localhost:3000/health trong terminal 2
## Security
- Cài gitleaks: Tạo một folder trống sau đó tiến hành tải gitleaks về folder đó
`curl -sSL -o gitleaks.tar.gz https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_linux_x64.tar.gz`
- Giải nén: `tar -xzf gitleaks.tar.gz`
- Chép chương trình vào folder mà hệ thống tìm lệnh:
`sudo install gitleaks /usr/local/bin/gitleaks`
-Tạo file chứa hook:
`nano .git/hook/pre-commit`
- Nội dung trong file:
`#!/bin/sh`
`gitleaks git --pre-commit --staged --redact --verbose` 
- Vì hook nằm trong .git/hook/pre-commit không được git theo dõi và git commit --no-verify bỏ qua các client-side hook liên quan đến commit và sẽ sẽ tạo commit ngay lập tức
