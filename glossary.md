- **repository**: là kho lưu trữ trực tuyến trên đám mây dùng để chứa mã nguồn, tệp, tài liệu và toàn bộ lịch sử thay đổi của một dự án phần mềm, trên máy cá nhân là localrepo, có chứa thư mục git ẩn, còn trên github là remoterepo
- **commit**: commit là một bản ghi có lưu lại mã và nội dung, khi chưa push lên repo thì nó vẫn nằm trong máy local.
- **branch**: branch thực chất chỉ là một con trỏ nhẹ, có thể di chuyển được, dán trực tiếp lên một commit cụ thể.
- **fast-forward**: Xảy ra khi ta đang đứng tại nhánh main ở commit cũ và tại main không có commit nào mới mà GitHub chưa có, lúc đó git sẽ dời nhãn main lên commit mới đó. Commit mới đó do GitHub tạo, git không tạo commit mới.o
- **merge**: Gộp những thay đổi từ nhánh khác vào nhánh đang đứng. Khi lịch sử rẽ đôi, commit mới là merge commit có chứa 2 commit cha.
- **conflict**: Xảy ra trong tình huống những thay đổi của hai nhánh là khác nhau tại cùng một vị trí. Khi xảy ra conflict ta cần mở file đó ra, sửa lại theo đúng ý mình, sau đó sẽ xoá đi các phần thừa do git chú thích, lưu lại và git add sau đó commit lại.

