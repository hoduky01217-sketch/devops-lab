- **repository**: là một không gian lưu trữ trên đám mây, dùng để chứa tất cả tệp, mã nguồn, tài liệu và lịch sử thay đổi của một dự án lập trình.
- **commit**: commit là một bản ghi có lưu lại mã và nội dung, khi chưa push lên repo thì nó vẫn nằm trong máy local.
- **branch**: là một nhánh, HEAD ở nhánh nào thì ta đang làm việc trên nhánh đó.
- **fast-forward**: Xảy ra khi ta đang đứng tại nhánh main ở commit cũ và tại main không có commit nào mới mà GitHub chưa có, lúc đó git sẽ dời nhãn main lên commit mới đó. Commit mới đó do GitHub tạo.
- **merge**: Gộp những thay đổi từ nhánh khác vào nhánh đang đứng. Khi lịch sử rẽ đôi, commit mới là merge commit có chứa 2 commit cha.
- **conflict**: Xảy ra trong tình huống những thay đổi có hai nhánh là khác nhau tại cùng một vị trí. Khi xảy ra conflict ta cần mở file đó ra, sửa lại theo đúng ý mình, sau đó sẽ xoá đi các phần thừa do git chú thích, lưu lại và git add sau đó commit lại.

