window.PORTFOLIO_DATA = {
  email: "nvtruong1401@gmail.com",
  phone: "0962957250",
  github: "https://github.com/NVTruong456838",
  projects: {
    "smart-assessment-ai": {
      category: "Web & Backend",
      title: "Smart Assessment AI",
      subtitle: "Nền tảng đánh giá năng lực học sinh theo định hướng các kỳ thi TSA / HSA",
      role: "Fullstack & AI Pipeline Developer",
      stack: "Next.js · TypeScript · Java · PostgreSQL · Python · Docker",
      context:
        "Đồ án xây dựng hệ thống đánh giá năng lực học sinh tích hợp ứng dụng web, REST API, cơ sở dữ liệu PostgreSQL (PL/pgSQL) và các pipeline Python thu thập, trích xuất, chuẩn hóa ngân hàng câu hỏi.",
      highlights: [
        "Tổ chức kiến trúc đa thành phần gồm frontend (Next.js/TypeScript), backend API (Java) và database PostgreSQL.",
        "Xây dựng pipeline crawler và xử lý dữ liệu bằng Python để chuẩn hóa và kiểm duyệt ngân hàng câu hỏi.",
        "Đóng gói hạ tầng phát triển đồng bộ với Docker và quy trình CI/CD trên GitHub."
      ],
      repoUrl: "https://github.com/NVTruong456838/competency_assessment_and_analysis"
    },
    "multi-label-news": {
      category: "AI & ML",
      title: "Multi-Label News Classification",
      subtitle: "Phân loại tin tức tiếng Việt đa nhãn sử dụng BiLSTM, BiGRU và PhoBERT",
      role: "AI / NLP Developer",
      stack: "Python · PhoBERT · BiLSTM · BiGRU · NLP",
      context:
        "Nghiên cứu và triển khai bài toán phân loại văn bản tin tức tiếng Việt thuộc nhiều chủ đề cùng lúc (multi-label classification), đối chiếu hiệu năng giữa mô hình tuần tự và mô hình tiền huấn luyện tiếng Việt.",
      highlights: [
        "Tiền xử lý dữ liệu tin tức tiếng Việt và thiết kế bài toán gán nhiều nhãn song song.",
        "Huấn luyện và so sánh các mô hình học sâu gồm BiLSTM, BiGRU và PhoBERT.",
        "Đánh giá chất lượng phân loại đa nhãn trên tập dữ liệu kiểm thử."
      ],
      repoUrl: "https://github.com/NVTruong456838/multi_label_news_classification"
    },
    "skyimage": {
      category: "Web & Backend",
      title: "SkyImage — Web bán ảnh",
      subtitle: "Ứng dụng web chia sẻ, tương tác cộng đồng và mua bán ảnh trực tuyến",
      role: "Fullstack Python Developer",
      stack: "Python · Flask · SQLite · PayPal · HTML/CSS/JS",
      context:
        "Xây dựng nền tảng web hoàn chỉnh cho phép người dùng đăng tải ảnh, tương tác xã hội và thực hiện giao dịch mua ảnh bản quyền thông qua cổng thanh toán PayPal.",
      highlights: [
        "Phát triển tính năng đăng ký, đăng nhập, quản lý hồ sơ, tải ảnh và phân quyền công khai / riêng tư.",
        "Hỗ trợ tìm kiếm ảnh, thích, bình luận, theo dõi người dùng và thông báo hoạt động.",
        "Tích hợp liên kết PayPal để thanh toán mua ảnh, lưu lịch sử giao dịch và trang quản trị."
      ],
      repoUrl: "https://github.com/NVTruong456838/SkyImage"
    },
    "captcha-solver": {
      category: "AI & ML",
      title: "CaptchaSolver",
      subtitle: "Giải mã và nhận diện chuỗi ký tự ảnh CAPTCHA bằng mô hình CNN",
      role: "Deep Learning / Computer Vision Developer",
      stack: "Python · CNN · Deep Learning · Computer Vision",
      context:
        "Xây dựng mô hình mạng nơ-ron tích chập (Convolutional Neural Network) nhằm tự động trích xuất đặc trưng hình ảnh và giải mã chuỗi ký tự CAPTCHA.",
      highlights: [
        "Thiết kế kiến trúc mạng CNN xử lý ảnh đầu vào nhiều nhiễu và biến dạng ký tự.",
        "Chuẩn bị dữ liệu huấn luyện, chuẩn hóa ảnh và dự đoán đồng thời chuỗi ký tự.",
        "Đánh giá độ chính xác nhận diện trên tập mẫu ảnh kiểm thử."
      ],
      repoUrl: "https://github.com/NVTruong456838/CaptchaSolver"
    },
    "bike-rental": {
      category: "AI & ML",
      title: "Smart Bike Rental Prediction",
      subtitle: "Phân tích dữ liệu và dự báo nhu cầu thuê xe đạp theo thời tiết & thời gian",
      role: "Data Analysis & ML Developer",
      stack: "Python · Jupyter Notebook · Data Analysis · Machine Learning",
      context:
        "Thực hiện phân tích dữ liệu lịch sử (day.csv) và xây dựng mô hình học máy dự báo lượng xe đạp được thuê dựa trên các yếu tố thời tiết, mùa và thời gian.",
      highlights: [
        "Phân tích khám phá dữ liệu (EDA), trực quan hóa tương quan giữa thời tiết, nhiệt độ và nhu cầu thuê xe.",
        "Tiền xử lý đặc trưng thời gian và xây dựng mô hình dự báo trong Jupyter Notebook.",
        "Đánh giá sai số dự báo để hỗ trợ tối ưu kế hoạch phân bổ xe."
      ],
      repoUrl: "https://github.com/NVTruong456838/Smart-Bike-Rental-Prediction"
    },
    "assignment-manager": {
      category: "Mobile App",
      title: "Assignment Manager",
      subtitle: "Ứng dụng di động Flutter quản lý bài tập, dự án và deadline học tập",
      role: "Mobile App Developer (Flutter)",
      stack: "Flutter · Dart · Provider · Localstore · CRUD",
      context:
        "Ứng dụng di động xây dựng bằng Flutter giúp đơn giản hóa việc theo dõi bài tập, dự án và hạn nộp cá nhân với giao diện trực quan và lưu trữ ngoại tuyến.",
      highlights: [
        "Triển khai đầy đủ các thao tác CRUD (Tạo, Đọc, Sửa, Xóa) bài tập và quản lý trạng thái bằng Provider.",
        "Lưu trữ dữ liệu cục bộ bằng Localstore, hoạt động mượt mà không cần máy chủ ngoài.",
        "Tích hợp DateTime Picker giúp thiết lập ngày giờ deadline nhanh chóng."
      ],
      repoUrl: "https://github.com/NVTruong456838/assignment_manager"
    }
  }
};
