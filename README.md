# Physics Modeling - Galperin's Billiard Ball Simulation

Mô phỏng va chạm đàn hồi của Galperin để tính số Pi thông qua số lần va chạm.

🔗 **Live Demo**: [https://htungitmo420.github.io/Physics-Modeling-1/](https://htungitmo420.github.io/Physics-Modeling-1/)

## Giới thiệu

Đây là một mô phỏng vật lý trực quan về **Galperin's Billiard Ball Problem** - một phương pháp độc đáo để tính số Pi thông qua đếm số lần va chạm đàn hồi giữa hai vật thể có khối lượng khác nhau.

### Nguyên lý hoạt động

Khi khối lượng của vật 2 bằng $100^n$ lần khối lượng vật 1, số lần va chạm sẽ bắt đầu bằng các chữ số của Pi:

- $m_2 = 100 \times m_1$ → 31 va chạm (3.1...)
- $m_2 = 10000 \times m_1$ → 314 va chạm (3.14...)
- $m_2 = 1000000 \times m_1$ → 3141 va chạm (3.141...)

![alt text](Presentation/images/image.png/)

- n = 2 | m2/m1 = 100.0 | N_collisions = 31

![alt text](Presentation/images/image2.png)

## Tính năng

- Mô phỏng va chạm đàn hồi chính xác
- Hiển thị số lần va chạm real-time
- Điều chỉnh khối lượng và vận tốc ban đầu (Khối lượng tối đa là 1M)
- Chế độ va chạm đàn hồi và không đàn hồi

## Hướng dẫn sử dụng

1. **Khởi tạo giá trị**:

   - Nhập khối lượng cho vật 1 và vật 2
   - Đặt vận tốc ban đầu (vật 1 thường = 0, vật 2 < 0)
   - Chọn màu sắc cho mỗi vật

2. **Chạy mô phỏng**:

   - Nhấn nút **Start** để bắt đầu
   - Nhấn **Stop** để tạm dừng
   - Nhấn **Reset** để thiết lập lại

- [UPD 13/12/2025] > Hiện xảy ra một số lỗi nếu cho vận tốc quá nhanh (hãy để vật 2 vận tốc là -2 để có thể mô phỏng **chính xác** nhất)

## Tham khảo

- [3Blue1Brown - Pi hiding in prime regularities](https://www.youtube.com/watch?v=HEfHFsfGXjs)
- [Galperin, G. (2003) - Playing pool with π](https://www.maths.tcd.ie/~lebed/Galperin.%20Playing%20pool%20with%20pi.pdf)
