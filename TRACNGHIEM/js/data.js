// js/data.js
const chapters = [
  {
    id: 1,
    title: 'Chapter 1',
    questions: [
      { question: "Tổ chức nào đã thiết lập các tiêu chuẩn thực tế cho các kỹ thuật quản lý dự án?",
        answers: [
          { text:"PMBOK", isCorrect:false },
          { text:"PMO", isCorrect:false },
          { text:"PMI", isCorrect:true },
          { text:"PMA", isCorrect:false }
        ]
      },
      { question: "Phó Giám đốc Marketing tiếp cận bạn và yêu cầu bạn thay đổi màn hình đăng nhập khách truy cập trên website của công ty để bao gồm tên người dùng có ít nhất sáu ký tự. Điều này được xem là:",
        answers: [
          { text:"Khởi tạo dự án", isCorrect:false },
          { text:"Hoạt động đang diễn ra", isCorrect:true },
          { text:"Một dự án", isCorrect:false },
          { text:"Thực hiện dự án", isCorrect:false }
        ]
      },
      { question: "Công ty bạn sản xuất các thiết bị nhà bếp nhỏ. Công ty đang giới thiệu một dòng sản phẩm mới với các màu sắc thiết kế và các tính năng đặc biệt cho nhà bếp nhỏ. Các sản phẩm mới này sẽ được cung cấp vô thời hạn bắt đầu từ bản phát hành catalog mùa xuân. Điều nào sau đây là đúng?",
        answers: [
          { text:"Đây là một dự án vì dòng sản phẩm mới này chưa từng được công ty sản xuất và bán trước đây.", isCorrect:true },
          { text:"Đây là một hoạt động đang diễn ra vì công ty đang kinh doanh sản xuất thiết bị nhà bếp. Việc giới thiệu màu sắc thiết kế và tính năng chỉ là một biến thể mới của quy trình hiện có.", isCorrect:false },
          { text:"Đây là một hoạt động đang diễn ra vì dòng sản phẩm mới sẽ được bán vô hạn. Nó không phải là tạm thời.", isCorrect:false },
          { text:"Điều này không phải là dự án hay hoạt động đang diễn ra.", isCorrect:false }
        ]
      },
      { question: "Công ty bạn sản xuất các thiết bị nhà bếp nhỏ. Công ty đang giới thiệu một dòng sản phẩm mới với các màu sắc thiết kế và các tính năng đặc biệt cho nhà bếp nhỏ. Các sản phẩm mới này sẽ được cung cấp vô thời hạn bắt đầu từ bản phát hành catalog mùa xuân. Để xác định các đặc điểm và tính năng của dòng sản phẩm mới, bạn sẽ phải thực hiện điều nào sau đây?",
        answers: [
          { text:"Theo dõi nhanh (Fast tracking)", isCorrect:false },
          { text:"Tư vấn với các bên liên quan", isCorrect:false },
          { text:"Lập kế hoạch vòng đời dự án", isCorrect:false },
          { text:"Phát triển dần dần (Progressive elaboration)", isCorrect:true }
        ]
      },
      { question: "Một dự án được coi là thành công khi ___________________.",
        answers: [
          { text:"sản phẩm của dự án đã được sản xuất", isCorrect:false },
          { text:"nhà tài trợ dự án thông báo dự án đã hoàn thành", isCorrect:false },
          { text:"sản phẩm của dự án được bàn giao cho bộ phận vận hành để xử lý các khía cạnh tiếp diễn của dự án", isCorrect:false },
          { text:"dự án đáp ứng hoặc vượt quá kỳ vọng của các bên liên quan", isCorrect:true }
        ]
      },
      { question: "Phó Giám đốc Dịch vụ khách hàng bày tỏ lo ngại về một dự án mà bạn tham gia. Mối quan tâm cụ thể là nếu dự án được triển khai theo kế hoạch, ông ấy sẽ phải mua thêm thiết bị để nhân sự trung tâm dịch vụ khách hàng. Chi phí này không được tính vào ngân sách dự án. Nhà tài trợ dự án khăng khăng rằng dự án phải tiếp tục theo kế hoạch ban đầu nếu không khách hàng sẽ bị ảnh hưởng. Điều nào sau đây là đúng?",
        answers: [
          { text:"Phó Giám đốc Dịch vụ khách hàng đúng. Vì chi phí không được tính đến từ đầu dự án, dự án không nên tiếp tục theo kế hoạch. Việc khởi tạo dự án nên được xem lại để kiểm tra kế hoạch dự án và xác định cách thay đổi để đáp ứng dịch vụ khách hàng.", isCorrect:true },
          { text:"Xung đột nên được giải quyết theo hướng có lợi cho khách hàng.", isCorrect:false },
          { text:"Xung đột nên được giải quyết theo hướng có lợi cho nhà tài trợ dự án.", isCorrect:false },
          { text:"Xung đột nên được giải quyết theo hướng có lợi cho Phó Giám đốc Dịch vụ khách hàng.", isCorrect:false }
        ]
      },
      { question: "Điều nào sau đây áp dụng một tập hợp các công cụ và kỹ thuật dùng để mô tả, tổ chức và giám sát công việc của các hoạt động dự án nhằm đáp ứng yêu cầu dự án?",
        answers: [
          { text:"Quản lý dự án", isCorrect:false },
          { text:"Hướng dẫn PMBOK®", isCorrect:false },
          { text:"Quản lý dự án (Project management)", isCorrect:true },
          { text:"Các bên liên quan", isCorrect:false }
        ]
      },
      { question: "Tất cả các điều sau đây đúng về quan hệ giữa các pha dự án, ngoại trừ:",
        answers: [
          { text:"Lập kế hoạch cho một pha lặp lại bắt đầu khi công việc của pha trước đang tiến triển.", isCorrect:false },
          { text:"Việc bàn giao xảy ra sau khi đánh giá kết thúc pha trong dự án có các pha chồng lấn.", isCorrect:true },
          { text:"Trong các dự án theo pha tuần tự, pha trước phải kết thúc trước khi pha tiếp theo bắt đầu.", isCorrect:false },
          { text:"Fast tracking là một kỹ thuật rút ngắn thời gian có thể áp dụng cho quan hệ pha-pha.", isCorrect:false }
        ]
      },
      { question: "Tất cả các phát biểu sau đây đúng, ngoại trừ:",
        answers: [
          { text:"Chương trình là nhóm các dự án liên quan.", isCorrect:false },
          { text:"Vòng đời dự án là tập hợp các pha dự án tuần tự và đôi khi chồng lấn.", isCorrect:false },
          { text:"Một dự án có thể là hoặc không là một phần của chương trình.", isCorrect:false },
          { text:"Danh mục dự án là tập hợp các dự án hoặc chương trình phụ thuộc lẫn nhau.", isCorrect:true }
        ]
      },
      { question: "Bạn là quản lý dự án cho một dự án xây dựng lớn. Mục tiêu dự án là xây dựng một tập hợp các công trình phụ để chứa nhóm hỗ trợ Olympic sẽ đến thành phố của bạn sau 18 tháng kể từ ngày bắt đầu dự án. Nguồn lực không có sẵn ngay vì đang được phân công cho các dự án khác. Jack, một chuyên gia vận hành cần cẩu, cần thiết cho dự án này sau hai tháng. Kỹ năng nào sau đây bạn sẽ sử dụng để Jack được phân công cho dự án?",
        answers: [
          { text:"Kỹ năng đàm phán và ảnh hưởng", isCorrect:true },
          { text:"Kỹ năng giao tiếp và tổ chức", isCorrect:false },
          { text:"Kỹ năng giao tiếp", isCorrect:false },
          { text:"Kỹ năng giải quyết vấn đề", isCorrect:false }
        ]
      },
      { question: "Bạn quyết định thử sức với quản lý dự án trong ngành giải trí. Bạn đang làm một dự án sản xuất phim và các pha được thực hiện tuần tự. Nhóm vừa hoàn thành pha storyboard của dự án. Điều nào sau đây là đúng?",
        answers: [
          { text:"Storyboard là một sản phẩm đầu ra đánh dấu kết thúc pha.", isCorrect:true },
          { text:"Pha storyboard đánh dấu kết thúc nhóm quy trình Khởi tạo, và pha tiếp theo của dự án nên bắt đầu.", isCorrect:false },
          { text:"Pha viết kịch bản có thể bắt đầu khi phần lớn pha storyboard hoàn thành.", isCorrect:false },
          { text:"Việc chia pha và xác định quy trình sử dụng trong mỗi pha gọi là tùy chỉnh (tailoring).", isCorrect:false }
        ]
      },
      { question: "Bạn đang quản lý dự án cài đặt hệ thống phần mềm bưu chính mới, tự động in nhãn và quản lý bưu phẩm chứng nhận, kiện hàng qua đêm và các nhu cầu gửi thư đặc biệt khác. Bạn đã cố gắng để có sự hợp tác của nhà phân tích kinh doanh, nhưng cô ấy khó gần và nói rằng dự án này không phải ưu tiên hàng đầu. Bạn nên làm gì để tránh tình huống tương tự trong tương lai?",
        answers: [
          { text:"Xác định nhiệm vụ của nhà phân tích kinh doanh trước hạn và nói với cô ấy rằng bạn sẽ báo cáo hiệu suất cho quản lý chức năng của cô ấy.", isCorrect:false },
          { text:"Xác định nhiệm vụ của nhà phân tích kinh doanh trước hạn và nói rằng bạn mong cô ấy đáp ứng kỳ vọng vì khách hàng dựa vào việc dự án đúng hạn để tiết kiệm chi phí lớn cho gửi thư hàng năm.", isCorrect:false },
          { text:"Đàm phán với quản lý chức năng của nhà phân tích kinh doanh trong quá trình lập kế hoạch để thiết lập kỳ vọng và yêu cầu tham gia đánh giá hiệu suất hàng năm của cô ấy.", isCorrect:true },
          { text:"Đàm phán với quản lý chức năng trong quá trình lập kế hoạch để thiết lập kỳ vọng, và thông báo cho quản lý chức năng về yêu cầu dự án. Sự đồng thuận của quản lý chức năng sẽ đảm bảo sự hợp tác của nhà phân tích kinh doanh.", isCorrect:false }
        ]
      },
      { question: "Mức độ quyền hạn mà quản lý dự án sở hữu có thể liên quan đến điều nào sau đây?",
        answers: [
          { text:"Kỹ năng giao tiếp của quản lý dự án", isCorrect:false },
          { text:"Cấu trúc tổ chức", isCorrect:true },
          { text:"Mức độ quyền hạn của quản lý quản lý dự án", isCorrect:false },
          { text:"Ảnh hưởng của các bên liên quan chính đối với dự án", isCorrect:false }
        ]
      },
      { question: "Một trong những lợi thế của tổ chức chức năng là gì?",
        answers: [
          { text:"Tất cả nhân viên báo cáo cho một quản lý và có chuỗi chỉ huy rõ ràng.", isCorrect:true },
          { text:"Tất cả nhân viên báo cáo cho hai hoặc nhiều quản lý, nhưng thành viên nhóm dự án trung thành với quản lý chức năng.", isCorrect:false },
          { text:"Tổ chức tập trung vào dự án và công việc dự án.", isCorrect:false },
          { text:"Các nhóm được đặt cùng vị trí (co-located).", isCorrect:false }
        ]
      },
      { question: "Bạn được phân công vào một dự án với mục tiêu chuyển các cuộc gọi của khách hàng đến hệ thống phản hồi giọng nói tương tác trước khi kết nối với nhân viên trực tiếp. Bạn phụ trách truyền thông phương tiện cho dự án. Bạn báo cáo cho quản lý dự án và Phó Giám đốc Marketing, những người chia sẻ trách nhiệm dự án. Bạn làm việc trong cấu trúc tổ chức nào?",
        answers: [
          { text:"Tổ chức chức năng", isCorrect:false },
          { text:"Tổ chức ma trận yếu", isCorrect:false },
          { text:"Tổ chức dự án hóa", isCorrect:false },
          { text:"Tổ chức ma trận cân bằng", isCorrect:true }
        ]
      },
      { question: "Bạn được phân công vào dự án với mục tiêu mở rộng ba dặm đường cao tốc Bắc-Nam qua thành phố của bạn thêm hai làn mỗi chiều. Bạn phụ trách pha phá dỡ, báo cáo cho quản lý dự án và được thuê theo hợp đồng, sẽ kết thúc khi pha phá dỡ hoàn tất. Cấu trúc tổ chức nào mô tả điều này?",
        answers: [
          { text:"Tổ chức chức năng", isCorrect:false },
          { text:"Tổ chức ma trận yếu", isCorrect:false },
          { text:"Tổ chức dự án hóa", isCorrect:true },
          { text:"Tổ chức ma trận cân bằng", isCorrect:false }
        ]
      },
      { question: "Năm nhóm quy trình quản lý dự án, theo thứ tự, là gì?",
        answers: [
          { text:"Khởi tạo, Thực hiện, Lập kế hoạch, Giám sát và Kiểm soát, Kết thúc", isCorrect:false },
          { text:"Khởi tạo, Giám sát và Kiểm soát, Lập kế hoạch, Thực hiện, Kết thúc", isCorrect:false },
          { text:"Khởi tạo, Lập kế hoạch, Giám sát và Kiểm soát, Thực hiện, Kết thúc", isCorrect:false },
          { text:"Khởi tạo, Lập kế hoạch, Thực hiện, Giám sát và Kiểm soát, Kết thúc", isCorrect:true }
        ]
      },
      { question: "Bạn được phân công dự án mở rộng ba dặm đường cao tốc Bắc-Nam và muốn áp dụng quy trình Design-Build để đẩy nhanh tiến độ. Ý tưởng là đội thi công sẽ làm đoạn đầu tiên trong khi đội thiết kế lập kế hoạch cho đoạn thứ ba mà không hoàn tất toàn bộ thiết kế trước khi xây dựng. Đây là ví dụ của:",
        answers: [
          { text:"Quản lý dự án theo chương trình", isCorrect:false },
          { text:"Quan hệ pha lặp lại (iterative phase-to-phase)", isCorrect:true },
          { text:"Phát triển dần dần (Progressive elaboration)", isCorrect:false },
          { text:"Theo dõi nhanh (Fast tracking)", isCorrect:false }
        ]
      },
      { question: "Trong nhóm quy trình quản lý dự án nào, rủi ro và khả năng ảnh hưởng của các bên liên quan đối với kết quả dự án cao nhất ngay đầu quy trình?",
        answers: [
          { text:"Lập kế hoạch", isCorrect:false },
          { text:"Thực hiện", isCorrect:false },
          { text:"Khởi tạo", isCorrect:true },
          { text:"Giám sát và Kiểm soát", isCorrect:false }
        ]
      },
      { question: "Bạn là quản lý dự án, đang thu thập yêu cầu và thiết lập ước lượng cho dự án. Bạn đang ở nhóm quy trình nào?",
        answers: [
          { text:"Lập kế hoạch", isCorrect:true },
          { text:"Thực hiện", isCorrect:false },
          { text:"Khởi tạo", isCorrect:false },
          { text:"Giám sát và Kiểm soát", isCorrect:false }
        ]
      }
    ]
  },
  {
    id: 2,
    title: 'Chapter 2',
    questions: [
      { question:"Khi một dự án được thực hiện theo hợp đồng, SOW (Statement of Work – Bản mô tả công việc) được cung cấp bởi ai?",
        answers:[
          {text:"Bên mua", isCorrect:true},
          {text:"Nhà tài trợ dự án", isCorrect:false},
          {text:"Quản lý dự án", isCorrect:false},
          {text:"Nhà thầu", isCorrect:false}
        ]
      },
      { question:"Bạn được thuê làm quản lý bộ phận điều chỉnh của một ngân hàng toàn quốc đặt tại thành phố bạn. Bộ phận điều chỉnh chịu trách nhiệm thực hiện các chỉnh sửa trên tài khoản khách hàng. Đây là một bộ phận lớn, với nhiều phân khu nhỏ xử lý các loại tài khoản cụ thể, như tài khoản cá nhân hay tài khoản thương mại. Bạn nhận được bộ báo cáo quản lý đầu tiên nhưng không hiểu thông tin. Mỗi phân khu dường như sử dụng phương pháp khác nhau để kiểm tra và ghi dữ liệu vào báo cáo quản lý. Bạn yêu cầu một quản lý dự án từ PMO xuống ngay để bắt đầu dự án hợp lý hóa quy trình này và làm cho dữ liệu và báo cáo nhất quán. Dự án này xuất phát từ nguyên nhân nào sau đây?",
        answers:[
          {text:"Tiến bộ công nghệ", isCorrect:false},
          {text:"Nhu cầu tổ chức", isCorrect:true},
          {text:"Yêu cầu khách hàng", isCorrect:false},
          {text:"Yêu cầu pháp lý", isCorrect:false}
        ]
      },
      { question:"Các đầu vào của quy trình Phát triển Quy chế Dự án (Develop Project Charter) là gì?",
        answers:[
          {text:"Hợp đồng, SOW dự án, hồ sơ kinh doanh, yếu tố môi trường doanh nghiệp, và tài sản quy trình tổ chức", isCorrect:true},
          {text:"SOW dự án, hồ sơ kinh doanh, và tài sản quy trình tổ chức", isCorrect:false},
          {text:"Hợp đồng, yếu tố môi trường doanh nghiệp, và tài sản quy trình tổ chức", isCorrect:false},
          {text:"SOW dự án, yếu tố môi trường doanh nghiệp, và tài sản quy trình tổ chức", isCorrect:false}
        ]
      },
      { question:"Bạn làm việc cho một nhà máy sản xuất lớn. Công ty đang nghĩ đến việc khởi xướng dự án mới để ra mắt dòng sản phẩm xuất khẩu. Đây là lần đầu tiên công ty tham gia thị trường nước ngoài, và họ muốn gây ấn tượng mạnh với sản phẩm này. Dự án liên quan đến việc sản xuất sản phẩm với công thức cô đặc và đóng gói trong các hộp nhỏ hơn sản phẩm tại Mỹ. Cần một máy mới để trộn nguyên liệu đầu tiên theo công thức cô đặc. Bước hành động tiếp theo tốt nhất mà quản lý dự án nên làm là gì?",
        answers:[
          {text:"Quản lý dự án nên ghi nhận các yêu cầu cấp cao của dự án trong tài liệu Quy chế Dự án và đề xuất dự án tiến hành.", isCorrect:false},
          {text:"Quản lý dự án biết dự án có thể triển khai và nên ghi mô tả sản phẩm trong SOW.", isCorrect:false},
          {text:"Quản lý dự án nên ghi nhận nhu cầu kinh doanh của dự án và đề xuất thực hiện nghiên cứu khả thi để xác định tính khả thi của dự án.", isCorrect:true},
          {text:"Quản lý dự án nên ghi nhận các bên liên quan chính và tác động tiềm năng của họ trong sổ đăng ký các bên liên quan.", isCorrect:false}
        ]
      },
      { question:"Bạn là quản lý dự án cho Fun Days Vacation Resorts. Dự án mới là quản lý việc khai trương khu nghỉ dưỡng Fun Days tại Austin, Texas. Bạn đang ước lượng thời gian các hoạt động của kế hoạch dự án, lập lịch trình dự án, và theo dõi/kiểm soát sự lệch khỏi lịch trình. Bạn đang làm việc trong lĩnh vực Kiến thức Quản lý Dự án nào?",
        answers:[
          {text:"Quản lý Phạm vi Dự án", isCorrect:false},
          {text:"Quản lý Chất lượng Dự án", isCorrect:false},
          {text:"Quản lý Tích hợp Dự án", isCorrect:false},
          {text:"Quản lý Thời gian Dự án", isCorrect:true}
        ]
      },
      { question:"Theo PMBOK® Guide, bản mô tả công việc dự án (Project SOW) nên chứa hoặc tham chiếu những yếu tố nào sau đây?",
        answers:[
          {text:"Kế hoạch chiến lược, mô tả phạm vi sản phẩm, các mục tiêu dự án có thể đo lường, và nhu cầu kinh doanh", isCorrect:false},
          {text:"Nhu cầu kinh doanh, kế hoạch chiến lược, mô tả phạm vi sản phẩm", isCorrect:true},
          {text:"Mục đích dự án, các mục tiêu dự án có thể đo lường, hồ sơ kinh doanh, và mô tả phạm vi sản phẩm", isCorrect:false},
          {text:"Mô tả phạm vi sản phẩm, mục đích dự án, và nhu cầu kinh doanh", isCorrect:false}
        ]
      },
      { question:"Tổ chức phi lợi nhuận của bạn chuẩn bị tổ chức cuộc chạy/bộ 5K thường niên đầu tiên tại Công viên Thành phố. Bạn đã tham gia một dự án tương tự hai năm trước khi tổ chức đồng hành cuộc chạy 10K qua Overland Pass. Tài sản quy trình tổ chức nào có thể hữu ích nhất cho dự án mới này?",
        answers:[
          {text:"Kế hoạch marketing của tổ chức", isCorrect:false},
          {text:"Thông tin lịch sử từ cuộc chạy 10K trước hoặc dự án tương tự", isCorrect:true},
          {text:"Thị trường và điều kiện chính trị", isCorrect:false},
          {text:"Hệ thống thông tin quản lý dự án của tổ chức", isCorrect:false}
        ]
      },
      { question:"Danh sách quy trình nào thuộc Lĩnh vực Kiến thức Quản lý Tích hợp Dự án (Project Integration Management)?",
        answers:[
          {text:"Định nghĩa Phạm vi, Kết thúc Mua sắm, và Thực hiện Kiểm soát Thay đổi Tích hợp", isCorrect:false},
          {text:"Phát triển Kế hoạch Quản lý Dự án, Hướng dẫn và Quản lý Thực hiện Dự án, và Thực hiện Kiểm soát Thay đổi Tích hợp", isCorrect:true},
          {text:"Định nghĩa Phạm vi, Hướng dẫn và Quản lý Thực hiện Dự án, và Quản lý Kỳ vọng các Bên liên quan", isCorrect:false},
          {text:"Định nghĩa Phạm vi, Thu thập Yêu cầu, và Kết thúc Dự án hoặc Pha", isCorrect:false}
        ]
      },
      { question:"Phương pháp so sánh, phương pháp chấm điểm, và phân tích kinh tế & dòng tiền đều thuộc về điều nào sau đây?",
        answers:[
          {text:"Phương pháp đo lường lợi ích", isCorrect:true},
          {text:"Phương pháp tối ưu hóa có ràng buộc", isCorrect:false},
          {text:"Phương pháp đo lường lợi ích, là một phần của công cụ và kỹ thuật của quy trình Phát triển Quy chế Dự án", isCorrect:false},
          {text:"Phương pháp tối ưu hóa có ràng buộc, là một phần của công cụ và kỹ thuật của quy trình Phát triển Quy chế Dự án", isCorrect:false}
        ]
      },
      { question:"Bạn là quản lý dự án cho chuỗi Late Night Smooth Jazz Club, với cửa hàng tại 12 tiểu bang. Smooth Jazz đang cân nhắc mở một câu lạc bộ mới tại Arizona hoặc Nevada. Bạn có thông tin:\nDự án Arizona: Thời gian hoàn vốn 18 tháng, NPV = -250\nDự án Nevada: Thời gian hoàn vốn 24 tháng, NPV = 300\nBạn sẽ đề xuất dự án nào cho ủy ban lựa chọn?",
        answers:[
          {text:"Dự án Arizona, vì thời gian hoàn vốn ngắn hơn Dự án Nevada", isCorrect:false},
          {text:"Dự án Nevada, vì NPV là số dương", isCorrect:true},
          {text:"Dự án Arizona, vì NPV là số âm", isCorrect:false},
          {text:"Dự án Nevada, vì NPV cao hơn NPV của Dự án Arizona", isCorrect:false}
        ]
      },
      { question:"Bạn là quản lý dự án cho chuỗi Late Night Smooth Jazz Club, đang cân nhắc mở câu lạc bộ mới tại Kansas City hoặc Spokane. Thông tin:\nDự án Kansas City: Thời gian hoàn vốn 27 tháng, IRR = 6%\nDự án Spokane: Thời gian hoàn vốn 25 tháng, IRR = 5%\nBạn sẽ đề xuất dự án nào cho ủy ban lựa chọn?",
        answers:[
          {text:"Dự án Spokane, vì thời gian hoàn vốn ngắn nhất", isCorrect:false},
          {text:"Dự án Kansas City, vì IRR cao nhất", isCorrect:true},
          {text:"Dự án Spokane, vì IRR thấp nhất", isCorrect:false},
          {text:"Dự án Kansas City, vì thời gian hoàn vốn dài nhất", isCorrect:false}
        ]
      },
      { question:"Điều nào sau đây đúng về NPV (Net Present Value – Giá trị hiện tại ròng)?",
        answers:[
          {text:"NPV giả định tái đầu tư theo chi phí vốn", isCorrect:true},
          {text:"Quyết định NPV nên dựa trên giá trị cao nhất trong tất cả các lựa chọn", isCorrect:false},
          {text:"NPV giả định tái đầu tư theo tỷ lệ hiện hành", isCorrect:false},
          {text:"NPV giả định tái đầu tư theo tỷ lệ NPV", isCorrect:false}
        ]
      },
      { question:"Bạn là quản lý dự án cho Insomniacs International. Vì bạn ít ngủ, bạn hoàn thành nhiều công việc dự án. Bạn đang cân nhắc dự án trị giá 575.000 USD; dòng tiền dự kiến 25.000 USD mỗi quý trong 2 năm đầu, sau đó 75.000 USD mỗi quý. Thời gian hoàn vốn là bao nhiêu?",
        answers:[
          {text:"40 tháng", isCorrect:false},
          {text:"38 tháng", isCorrect:false},
          {text:"39 tháng", isCorrect:true},
          {text:"41 tháng", isCorrect:false}
        ]
      },
      { question:"Điều nào sau đây đúng về IRR (Internal Rate of Return – Tỷ suất hoàn vốn nội bộ)?",
        answers:[
          {text:"IRR giả định tái đầu tư theo chi phí vốn", isCorrect:false},
          {text:"IRR không khó tính", isCorrect:false},
          {text:"IRR là phương pháp tối ưu hóa có ràng buộc", isCorrect:false},
          {text:"IRR là tỷ lệ chiết khấu khi NPV bằng 0", isCorrect:true}
        ]
      },
      { question:"Các mô hình toán học sử dụng tuyến tính, động, số nguyên hoặc thuật toán được coi là ___________________ .",
        answers:[
          {text:"tiêu chí lựa chọn dự án", isCorrect:false},
          {text:"một hình thức đánh giá chuyên gia", isCorrect:false},
          {text:"phương pháp lựa chọn dự án", isCorrect:true},
          {text:"một hình thức thông tin lịch sử", isCorrect:false}
        ]
      },
      { question:"Ủy ban lựa chọn dự án sử dụng mô hình chấm điểm có trọng số và thấy rằng Dự án B, với điểm 54, nên được chọn hơn các dự án khác. Điều nào sau đây là đúng?",
        answers:[
          {text:"Mô hình chấm điểm có trọng số là phương pháp đo lường lợi ích", isCorrect:true},
          {text:"Mô hình chấm điểm có trọng số là phương pháp tối ưu hóa có ràng buộc", isCorrect:false},
          {text:"Mô hình chấm điểm có trọng số là phương pháp đo lường lợi ích và là phương pháp lựa chọn dự án kém hiệu quả nhất", isCorrect:false},
          {text:"Mô hình chấm điểm có trọng số là loại mô hình toán học có thể dùng cho cả lựa chọn dự án và lựa chọn nhà cung cấp", isCorrect:false}
        ]
      },
      { question:"Ủy ban lựa chọn đang cân nhắc hai dự án. Dự án A có thời gian hoàn vốn 18 tháng. Dự án B có chi phí 125.000 USD, dòng tiền dự kiến 50.000 USD năm đầu và 25.000 USD mỗi quý sau đó. Bạn nên đề xuất dự án nào?",
        answers:[
          {text:"Dự án A hoặc B, vì thời gian hoàn vốn bằng nhau", isCorrect:false},
          {text:"Dự án A, vì thời gian hoàn vốn Dự án B là 21 tháng", isCorrect:true},
          {text:"Dự án A, vì thời gian hoàn vốn Dự án B là 24 tháng", isCorrect:false},
          {text:"Dự án A, vì thời gian hoàn vốn Dự án B là 20 tháng", isCorrect:false}
        ]
      },
      { question:"Điều nào sau đây đúng?",
        answers:[
          {text:"Phân tích dòng tiền chiết khấu là kém chính xác nhất vì không xét giá trị thời gian của tiền", isCorrect:false},
          {text:"NPV là kém chính xác nhất vì giả định tái đầu tư theo tỷ lệ chiết khấu", isCorrect:false},
          {text:"Thời gian hoàn vốn là kém chính xác nhất vì không xét giá trị thời gian của tiền", isCorrect:true},
          {text:"IRR là kém chính xác nhất vì giả định tái đầu tư theo chi phí vốn", isCorrect:false}
        ]
      },
      { question:"Bạn là quản lý dự án cho Zippy Tees. Ủy ban vừa chọn dự án bạn đề xuất. Dự án là sản xuất dòng gấu bông mini gắn trên áo phông thời trang. Gấu bông mặc cùng thiết kế áo mà chúng gắn trên đó. Nhà tài trợ dự án muốn bạn bắt đầu sản xuất ngay. Bạn sẽ phản hồi thế nào?",
        answers:[
          {text:"Đồng ý với nhà tài trợ vì họ là sếp của bạn và có quyền hạn lớn trong công ty", isCorrect:false},
          {text:"Yêu cầu lập ngân sách sơ bộ và danh sách nguồn lực để thông báo cho các quản lý khác về yêu cầu dự án, được công bố và ký bởi các quản lý bị ảnh hưởng", isCorrect:false},
          {text:"Yêu cầu lập Quy chế Dự án và được tất cả các bên liên quan ký trước khi triển khai", isCorrect:true},
          {text:"Đề xuất viết SOW sơ bộ để nêu rõ mục tiêu dự án", isCorrect:false}
        ]
      },
      { question:"Điều nào sau đây đúng về Quy chế Dự án (Project Charter)?",
        answers:[
          {text:"Quy chế dự án nên được công bố dưới tên quản lý ngoài dự án", isCorrect:true},
          {text:"Quy chế dự án nên được công bố dưới tên bên liên quan chính", isCorrect:false},
          {text:"Quy chế dự án nên được công bố dưới tên quản lý dự án", isCorrect:false},
          {text:"Quy chế dự án nên được công bố dưới tên nhà tài trợ dự án (project champion)", isCorrect:false}
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Chapter 3",
    questions: [
      { question: "Bạn là quản lý dự án cho Chương trình Rodeo Laredo Pioneer Traveling. Bạn đang dẫn dắt một dự án để quảng bá một dòng quà lưu niệm mới sẽ được bán tại các buổi diễn. Bạn đang chuẩn bị viết kế hoạch quản lý dự án và biết rằng tất cả những điều sau đều đúng về PMIS, ngoại trừ một điều. Điều nào sau đây không đúng?",
        answers: [
          { text: "PMIS là một công cụ và kỹ thuật của quy trình này.", isCorrect: true },
          { text: "Hệ thống quản lý cấu hình là một phân hệ của PMIS.", isCorrect: false },
          { text: "PMIS bao gồm hệ thống kiểm soát thay đổi.", isCorrect: false },
          { text: "PMIS là một hệ thống tự động.", isCorrect: false }
        ]
      },
      { question: "Điều nào sau đây đúng?",
        answers: [
          { text: "Bạn là quản lý dự án cho Chương trình Rodeo Laredo Pioneer Traveling. Bạn đang dẫn dắt dự án quảng bá dòng quà lưu niệm mới. Bạn sẵn sàng ghi lại các quy trình để thực hiện dự án cũng như xác định cách dự án sẽ được thực hiện, kiểm soát và đóng. Bạn đang làm kế hoạch quản lý phạm vi dự án.", isCorrect: false },
          { text: "Bạn đang làBạn là quản lý dự án cho Chương trình Rodeo Laredo Pioneer Traveling. Bạn đang dẫn dắt dự án quảng bá dòng quà lưu niệm mới. Bạn sẵn sàng ghi lại các quy trình để thực hiện dự án cũng như xác định cách dự án sẽ được thực hiện, kiểm soát và đóng. Bạn đang làm tuyên bố phạm vi sản phẩm.m tuyên bố phạm vi sản phẩm.", isCorrect: false },
          { text: "Bạn là quản lý dự án cho Chương trình Rodeo Laredo Pioneer Traveling. Bạn đang dẫn dắt dự án quảng bá dòng quà lưu niệm mới. Bạn sẵn sàng ghi lại các quy trình để thực hiện dự án cũng như xác định cách dự án sẽ được thực hiện, kiểm soát và cách các thay đổi sẽ được theo dõi và kiểm soát. Bạn đang làm kế hoạch quản lý dự án.", isCorrect: true },
          { text: "Bạn là quản lý dự án cho Chương trình Rodeo Laredo Pioneer Traveling. Bạn đang dẫn dắt dự án quảng bá dòng quà lưu niệm mới. Bạn sẵn sàng ghi lại các quy trình để thực hiện dự án cũng như xác định cách dự án sẽ được thực hiện, kiểm soát và đóng. Bạn đang làm tuyên bố phạm vi dự án.", isCorrect: false }
        ]
      },
      { question: "Bạn là quản lý dự án chịu trách nhiệm xây dựng một khu văn phòng mới. Bạn tiếp quản từ một quản lý dự án trước đó vừa rời công ty. Quản lý dự án trước đã hoàn thành tuyên bố phạm vi và kế hoạch quản lý phạm vi cho dự án này. Qua phỏng vấn một số thành viên chính trong nhóm, bạn kết luận điều nào sau đây?",
        answers: [
          { text: "Họ hiểu rằng tuyên bố phạm vi đánh giá tính ổn định của phạm vi dự án và nêu rõ cách phạm vi sẽ được xác minh và sử dụng để kiểm soát thay đổi. Họ cũng biết phạm vi dự án được đo lường dựa trên yêu cầu sản phẩm.", isCorrect: false },
          { text: "Họ hiểu rằng kế hoạch quản lý phạm vi mô tả cách phạm vi dự án sẽ được quản lý và kiểm soát, cũng như cách WBS sẽ được tạo và định nghĩa. Họ cũng biết phạm vi sản phẩm được đo lường dựa trên yêu cầu sản phẩm.", isCorrect: true },
          { text: "Họ hiểu rằng kế hoạch quản lý phạm vi hướng vào kết quả bàn giao và bao gồm ước tính chi phí, nhu cầu và kỳ vọng của các bên liên quan. Họ hiểu rằng phạm vi dự án được đo lường dựa trên kế hoạch quản lý dự án.", isCorrect: false },
          { text: "Họ hiểu rằng tuyên bố phạm vi mô tả cách các kết quả và yêu cầu cấp cao sẽ được định nghĩa và xác minh. Họ hiểu rằng phạm vi sản phẩm được đo lường dựa trên kế hoạch quản lý dự án.", isCorrect: false }
        ]
      },
      { question: "Đồng thuận, đa số, đa nguyên, và độc tài là bốn ví dụ của kỹ thuật nào sau đây?",
        answers: [
          { text: "Kỹ thuật sáng tạo nhóm, là một công cụ và kỹ thuật của quy trình Thu thập Yêu cầu.", isCorrect: false },
          { text: "Phỏng vấn, là một công cụ và kỹ thuật của quy trình Xác định Phạm vi.", isCorrect: false },
          { text: "Kỹ thuật hội thảo được hỗ trợ, là một công cụ và kỹ thuật của quy trình Xác định Phạm vi.", isCorrect: false },
          { text: "Kỹ thuật ra quyết định nhóm, là một công cụ và kỹ thuật của quy trình Thu thập Yêu cầu.", isCorrect: true }
        ]
      },
      { question: "Điều nào sau đây là đúng về tuyên bố phạm vi dự án?",
        answers: [
          { text: "Tuyên bố phạm vi dự án bao gồm hệ thống kiểm soát thay đổi mô tả cách thực hiện thay đổi phạm vi dự án.", isCorrect: false },
          { text: "Tuyên bố phạm vi dự án giải thích chi tiết hơn các thông tin từ các quy trình Khởi tạo và Lập kế hoạch và làm cơ sở cho các quyết định dự án trong tương lai.", isCorrect: true },
          { text: "Tuyên bố phạm vi dự án mô tả cách nhóm sẽ định nghĩa và phát triển Work Breakdown Structure (WBS).", isCorrect: false },
          { text: "Tuyên bố phạm vi dự án đánh giá độ tin cậy của phạm vi dự án và mô tả quy trình xác minh và chấp nhận các kết quả hoàn thành.", isCorrect: false }
        ]
      },
      { question: "Bạn là quản lý dự án cho một công ty cung cấp nông nghiệp. Bạn đã phỏng vấn các bên liên quan và thu thập yêu cầu. Điều nào sau đây là đúng về quy trình mà câu hỏi này đề cập?",
        answers: [
          { text: "Tài liệu yêu cầu liệt kê các yêu cầu và mô tả cách chúng sẽ được phân tích, ghi chép và quản lý trong suốt dự án.", isCorrect: false },
          { text: "Tài liệu yêu cầu gồm các văn bản chính thức, phức tạp bao gồm nhu cầu kinh doanh của dự án, yêu cầu chức năng, phi chức năng, tác động tới người khác trong và ngoài tổ chức, và các giả định và ràng buộc về yêu cầu.", isCorrect: false },
          { text: "Tài liệu yêu cầu chi tiết công việc cần thiết để tạo ra kết quả dự án, bao gồm mô tả kết quả, tiêu chí chấp nhận sản phẩm, loại trừ khỏi yêu cầu, và các giả định/ràng buộc yêu cầu.", isCorrect: false },
          { text: "Ma trận truy xuất yêu cầu liên kết yêu cầu với mục tiêu dự án, nhu cầu kinh doanh, các kết quả WBS, thiết kế sản phẩm, chiến lược kiểm thử và các yêu cầu cấp cao, và theo dõi chúng đến khi hoàn tất dự án.", isCorrect: true }
        ]
      },
      { question: "Điều nào sau đây tạo nên cơ sở phạm vi dự án (project scope baseline)?",
        answers: [
          { text: "Tuyên bố phạm vi dự án được phê duyệt", isCorrect: false },
          { text: "Kế hoạch quản lý phạm vi được phê duyệt và WBS", isCorrect: false },
          { text: "WBS, tuyên bố phạm vi dự án được phê duyệt, và WBS dictionary", isCorrect: true },
          { text: "Kế hoạch quản lý phạm vi được phê duyệt, WBS, và WBS dictionary", isCorrect: false }
        ]
      },
      { question: "Điều nào sau đây đúng về brainstorming và lateral thinking?",
        answers: [
          { text: "Chúng là hình thức đánh giá chuyên gia dùng để giúp xác định và phát triển yêu cầu cũng như phát triển tuyên bố phạm vi dự án.", isCorrect: false },
          { text: "Chúng là công cụ và kỹ thuật dùng để mở rộng mô tả phạm vi sản phẩm.", isCorrect: false },
          { text: "Chúng là kỹ thuật ra quyết định nhóm, là công cụ và kỹ thuật của quy trình Thu thập Yêu cầu.", isCorrect: false },
          { text: "Chúng là kỹ thuật xác định các phương án thay thế, là công cụ và kỹ thuật của quy trình Xác định Phạm vi.", isCorrect: true }
        ]
      },
      { question: "Công ty bạn, Kick That Ball Sports, đã bổ nhiệm bạn làm quản lý dự án cho việc giới thiệu dòng sản phẩm Cricket mới. Đây là dự án quốc gia, và tất cả các cửa hàng bán lẻ trên cả nước cần có sản phẩm mới trên kệ trước khi chiến dịch quảng cáo bắt đầu. Dòng sản phẩm gồm ba sản phẩm mới, hai trong số đó sẽ ra mắt cùng lúc và sản phẩm thứ ba sẽ theo sau trong vòng hai năm. Bạn sẵn sàng tạo WBS. Tất cả đều đúng, ngoại trừ điều nào?",
        answers: [
          { text: "WBS có thể được cấu trúc sử dụng mỗi sản phẩm như một mục cấp một.", isCorrect: false },
          { text: "WBS nên được chi tiết đến mức có thể ước tính chi phí và tiến độ dễ dàng, đây gọi là work package level.", isCorrect: false },
          { text: "Rolling wave đề cập đến cách tất cả các cấp WBS cộng gộp lại để phản ánh công việc dự án và chỉ công việc của dự án.", isCorrect: true },
          { text: "Mỗi cấp WBS đại diện cho sản phẩm hoặc kết quả có thể kiểm chứng.", isCorrect: false }
        ]
      },
      { question: "Bạn là quản lý dự án cho Giraffe Enterprises. Bạn vừa tiếp quản dự án từ một quản lý trước đó nói dối về chứng chỉ PMI và đã bị sa thải. Thật không may, anh ta đã xác định phạm vi kém. Điều nào sau đây có thể xảy ra nếu bạn không sửa?",
        answers: [
          { text: "Các bên liên quan sẽ yêu cầu nhóm dự án làm thêm giờ để giữ tiến độ.", isCorrect: false },
          { text: "Việc xác định phạm vi kém sẽ ảnh hưởng đến việc tạo Work Breakdown Structure, và chi phí sẽ tăng.", isCorrect: false },
          { text: "Quy trình của kế hoạch quản lý dự án về xác minh và chấp nhận kết quả cần được cập nhật do xác định phạm vi kém.", isCorrect: false },
          { text: "Chi phí dự án có thể tăng, có thể phải làm lại, và tiến độ có thể bị trễ.", isCorrect: true }
        ]
      },
      { question: "Bạn là quản lý dự án cho Lucky Stars nightclubs. Họ chuyên về các buổi biểu diễn nhạc country và western trực tiếp. Dự án mới nhất của bạn đang ở nhóm quy trình Planning. Bạn đang làm WBS. Giám đốc tài chính đã cung cấp hệ thống đánh số để gán cho WBS. Điều nào sau đây đúng?",
        answers: [
          { text: "Hệ thống đánh số là định danh duy nhất gọi là WBS dictionary, dùng để gán mã kiểm soát chất lượng cho từng phần công việc.", isCorrect: false },
          { text: "Hệ thống đánh số là định danh duy nhất gọi là WBS dictionary, dùng để theo dõi mô tả của từng phần công việc.", isCorrect: false },
          { text: "Hệ thống đánh số là định danh duy nhất gọi là code of accounts, dùng để theo dõi thời gian và phân bổ tài nguyên cho từng phần công việc.", isCorrect: false },
          { text: "Hệ thống đánh số là định danh duy nhất gọi là code of accounts, dùng để theo dõi chi phí của các phần WBS.", isCorrect: true }
        ]
      },
      { question: "Bạn đã xây dựng WBS cho dự án gần đây. Bạn yêu cầu các quản lý phụ dự án báo cáo sau ba tuần với WBS riêng của họ. Câu nào không đúng về WBS của các quản lý phụ dự án?",
        answers: [
          { text: "Cấp work package được phân rã để tạo danh sách hoạt động.", isCorrect: true },
          { text: "Cấp work package là cấp thấp nhất trong WBS.", isCorrect: false },
          { text: "Cấp work package hỗ trợ việc phân bổ tài nguyên.", isCorrect: false },
          { text: "Cấp work package hỗ trợ ước tính chi phí và thời gian.", isCorrect: false }
        ]
      },
      { question: "Bạn là quản lý dự án cho một sản phẩm phần mềm mới mà công ty dự định tiếp thị cho doanh nghiệp. Nhà tài trợ dự án nói rằng dự án phải hoàn thành trước ngày 1 tháng 9 để kịp demo tại triển lãm vào cuối tháng 9. Tuy nhiên, ngân sách cố định là 85,000 USD. Bạn phải hoàn thành dự án trong thời gian và ngân sách cho phép. Yếu tố nào là ràng buộc chính của dự án?",
        answers: [
          { text: "Ngân sách", isCorrect: false },
          { text: "Phạm vi", isCorrect: false },
          { text: "Thời gian", isCorrect: true },
          { text: "Chất lượng", isCorrect: false }
        ]
      },
      { question: "Câu nào về decomposition (phân rã) ít đúng nhất?",
        answers: [
          { text: "Decomposition liên quan đến việc cấu trúc và tổ chức WBS sao cho kết quả luôn liệt kê ở cấp một.", isCorrect: true },
          { text: "Decomposition cần đánh giá chuyên gia và phân tích kỹ tuyên bố phạm vi dự án.", isCorrect: false },
          { text: "Decomposition là công cụ và kỹ thuật dùng để tạo WBS.", isCorrect: false },
          { text: "Decomposition phân chia các kết quả chính thành các thành phần nhỏ hơn cho đến cấp work package.", isCorrect: false }
        ]
      },
      { question: "Bạn đang chuyển các mục tiêu dự án thành các kết quả và yêu cầu cụ thể. Tất cả các kỹ thuật sau được sử dụng trong product analysis của quy trình Define Scope, ngoại trừ:",
        answers: [
          { text: "Value engineering và value analysis", isCorrect: false },
          { text: "Product configuration và specification analysis", isCorrect: true },
          { text: "Systems analysis và systems engineering", isCorrect: false },
          { text: "Product breakdown và functional analysis", isCorrect: false }
        ]
      },
      { question: "Bạn là quản lý dự án cho công ty làm phim tài liệu. Do một thảm kịch khu vực gần đây, chủ công ty muốn nhanh chóng phát hành một bộ phim tài liệu về nỗ lực của các đội cứu hộ. Chủ công ty muốn bộ phim trở thành bộ phim tốt nhất từ trước đến nay của công ty. Bạn có quyền sử dụng mọi nguồn lực cần thiết. Tuy nhiên, nhiếp ảnh gia giỏi nhất đang làm nhiệm vụ khác. Điều nào đúng?",
        answers: [
          { text: "Ràng buộc chính là thời gian, vì chủ công ty muốn phim nhanh chóng.", isCorrect: false },
          { text: "Ràng buộc chính là tài nguyên. Mặc dù chủ công ty cho phép sử dụng nguồn lực tự do, bạn hiểu rằng không áp dụng cho những người đang làm dự án khác.", isCorrect: false },
          { text: "Ràng buộc chính là lịch trình. Nhiếp ảnh gia sẽ xong công việc hiện tại sau ba tuần, cần điều chỉnh lịch trình.", isCorrect: false },
          { text: "Ràng buộc chính là chất lượng, vì chủ công ty muốn đây là bộ phim tốt nhất.", isCorrect: true }
        ]
      },
      { question: "Dự án của bạn phụ thuộc vào một kết quả quan trọng từ nhà cung cấp đã từng hợp tác thành công trước đây, dự kiến giao hàng vào ngày 1 tháng 6. Đây là ví dụ của:",
        answers: [
          { text: "ràng buộc", isCorrect: false },
          { text: "mục tiêu", isCorrect: false },
          { text: "giả định", isCorrect: true },
          { text: "yêu cầu", isCorrect: false }
        ]
      },
      { question: "Điều gì giới hạn các lựa chọn của nhóm dự án?",
        answers: [
          { text: "Công nghệ", isCorrect: false },
          { text: "Ràng buộc", isCorrect: true },
          { text: "Kết quả", isCorrect: false },
          { text: "Giả định", isCorrect: false }
        ]
      },
      { question: "Công ty bạn cung cấp dịch vụ trả lời điện thoại cho nhiều nhà bán lẻ. Lượng cuộc gọi tăng liên tục trong 18 tháng. Hệ thống điện thoại gần đạt giới hạn tải, cần nâng cấp. Dựa trên kinh nghiệm với nhà cung cấp trước, bạn tin họ sẽ hỗ trợ. Điều nào đúng?",
        answers: [
          { text: "Bạn đã đưa ra giả định về khả năng và chuyên môn nhà cung cấp. Dự án bắt nguồn từ nhu cầu kinh doanh.", isCorrect: true },
          { text: "Khả năng và chuyên môn nhà cung cấp là ràng buộc. Dự án bắt nguồn từ nhu cầu kinh doanh.", isCorrect: false },
          { text: "Bạn đã đưa ra giả định về khả năng và chuyên môn nhà cung cấp. Dự án bắt nguồn từ nhu cầu thị trường.", isCorrect: false },
          { text: "Khả năng và chuyên môn nhà cung cấp là ràng buộc. Dự án bắt nguồn từ nhu cầu thị trường.", isCorrect: false }
        ]
      },
      { question: "Bước nào sau đây không phải là bước chính của decomposition?",
        answers: [
          { text: "Xác định các kết quả chính", isCorrect: false },
          { text: "Xác định tài nguyên", isCorrect: true },
          { text: "Xác định thành phần", isCorrect: false },
          { text: "Xác minh tính chính xác của decomposition", isCorrect: false }
        ]
      }
    ]
  },
  {
  id: 4,
  title: "Chapter 4",
  questions: [
    {
      question: "Bạn là quản lý dự án cho Changing Tides video games. Bạn đã thu thập các đầu vào cho quy trình Estimate Activity Durations. Công cụ và kỹ thuật nào sau đây bạn sẽ dùng để tạo ra đầu ra?",
      answers: [
        { text: "Danh sách hoạt động, đánh giá chuyên gia, phân tích lựa chọn, ước lượng tương tự, ước lượng tham số, ước lượng ba điểm, và phân tích dự phòng", isCorrect: false },
        { text: "Danh sách hoạt động, đánh giá chuyên gia, ước lượng tương tự, ước lượng tham số, và ước lượng ba điểm", isCorrect: false },
        { text: "Đánh giá chuyên gia, ước lượng tương tự, ước lượng tham số, ước lượng ba điểm, và phân tích dự phòng", isCorrect: true },
        { text: "Đánh giá chuyên gia, phân tích lựa chọn, ước lượng tương tự, ước lượng tham số, và ước lượng ba điểm", isCorrect: false }
      ]
    },
    {
      question: "Bạn đã tạo sơ đồ mạng tiến độ dự án và cập nhật danh sách hoạt động. Quy trình bạn vừa hoàn thành là gì?",
      answers: [
        { text: "Define Activities, xác định tất cả hoạt động dự án", isCorrect: false },
        { text: "Sequence Activities, xác định phụ thuộc giữa các hoạt động", isCorrect: true },
        { text: "Develop Schedule, vẽ sơ đồ mạng dự án và ước tính thời gian", isCorrect: false },
        { text: "Estimate Activity Durations, ước tính thời lượng hoạt động", isCorrect: false }
      ]
    },
    {
      question: "Dự án của bạn bị ràng buộc chính bởi chất lượng. Để đảm bảo nhóm không bị áp lực thời gian và tránh rủi ro tiến độ, bạn chọn công cụ ước lượng thời gian hoạt động nào?",
      answers: [
        { text: "Ước lượng ba điểm", isCorrect: false },
        { text: "Ước lượng tương tự", isCorrect: false },
        { text: "Phân tích dự phòng", isCorrect: true },
        { text: "Ước lượng tham số", isCorrect: false }
      ]
    },
    {
      question: "Bạn được thuê làm quản lý dự án hợp đồng cho Grapevine Vineyards. Một hoạt động là cài đặt và kiểm tra 10 máy chủ mới, mỗi máy mất 16 giờ, ước tính tổng là 160 giờ. Kỹ thuật ước lượng bạn dùng là gì?",
      answers: [
        { text: "Ước lượng tham số", isCorrect: true },
        { text: "Ước lượng tương tự", isCorrect: false },
        { text: "Ước lượng từ dưới lên (Bottom-up)", isCorrect: false },
        { text: "Phân tích dự phòng", isCorrect: false }
      ]
    },
    {
      question: "Tất cả câu sau mô tả activity list, ngoại trừ:",
      answers: [
        { text: "Activity list là đầu ra của Define Activities", isCorrect: false },
        { text: "Activity list bao gồm tất cả hoạt động dự án", isCorrect: false },
        { text: "Activity list là phần mở rộng và thành phần của WBS", isCorrect: true },
        { text: "Activity list bao gồm định danh và mô tả hoạt động", isCorrect: false }
      ]
    },
    {
      question: "Module kiểm tra đăng ký khách hàng phải dùng dữ liệu từ hệ thống hiện có. Module mới không thể kiểm tra cho đến khi dữ liệu được nạp. Đây là ví dụ của:",
      answers: [
        { text: "Preferential logic", isCorrect: false },
        { text: "Soft logic", isCorrect: false },
        { text: "Discretionary dependency", isCorrect: false },
        { text: "Hard logic", isCorrect: true }
      ]
    },
    {
      question: "Bạn đang dùng PDM để sơ đồ hóa phụ thuộc giữa các hoạt động. Điều nào đúng?",
      answers: [
        { text: "PDM cũng là phương pháp AON, dùng một ước lượng thời gian", isCorrect: false },
        { text: "PDM cũng là phương pháp AOA, dùng các quan hệ logic", isCorrect: false },
        { text: "PDM cũng là phương pháp ADM, quan hệ phổ biến nhất là finish-to-start", isCorrect: true },
        { text: "PDM cũng là phương pháp GERT, cho phép điều kiện, nhánh, và vòng lặp", isCorrect: false }
      ]
    },
    {
      question: "Dự án cần nguồn lực có chuyên môn quản lý khách sạn và giải trí, bạn dùng sơ đồ mạng với phụ thuộc finish-to-start. Phương pháp sơ đồ nào phù hợp?",
      answers: [
        { text: "PDM", isCorrect: false },
        { text: "ADM", isCorrect: true },
        { text: "AON", isCorrect: false },
        { text: "Network template", isCorrect: false }
      ]
    },
    {
      question: "Quan hệ logic nào PDM sử dụng phổ biến nhất?",
      answers: [
        { text: "Start-to-finish", isCorrect: false },
        { text: "Start-to-start", isCorrect: false },
        { text: "Finish-to-finish", isCorrect: false },
        { text: "Finish-to-start", isCorrect: true }
      ]
    },
    {
      question: "Bạn đang phát triển lịch trình dự án và đã xác định critical path. Điều nào đúng?",
      answers: [
        { text: "Bạn tính ngày bắt đầu và kết thúc khả thi, thời gian trôi, và ước lượng trung bình có trọng số", isCorrect: false },
        { text: "Bạn tính phụ thuộc hoạt động và ước lượng tối ưu/pessimistic", isCorrect: false },
        { text: "Bạn tính ngày bắt đầu/sớm, ngày kết thúc/trễ, và thời gian trôi cho tất cả hoạt động", isCorrect: true },
        { text: "Bạn tính thời lượng tối ưu, xấu nhất, khả thi và thời gian trôi cho tất cả hoạt động", isCorrect: false }
      ]
    },
    {
      question: "Xem biểu đồ dưới, đường nào là critical path?",
      image:"all/image.png",
      answers: [
        { text: "A-B-C-E-H", isCorrect: false },
        { text: "A-D-E-H", isCorrect: true },
        { text: "A-F-G-H", isCorrect: false },
        { text: "A-F-G-E-H", isCorrect: false }
      ]
    },
    {
      question: "Nếu B=10 ngày và G=9 ngày, đường nào là critical path?",
      image:"all/image.png",
      answers: [
        { text: "A-B-C-E-H", isCorrect: false },
        { text: "A-D-E-H", isCorrect: false },
        { text: "A-F-G-H", isCorrect: false },
        { text: "A-F-G-E-H", isCorrect: true }
      ]
    },
    {
      question: "Điều nào đúng về critical path?",
      answers: [
        { text: "Không nên nén", isCorrect: false },
        { text: "Cho phép vòng lặp và nhánh", isCorrect: false },
        { text: "Critical path technique = PERT", isCorrect: false },
        { text: "Là tổng thời gian tất cả công việc có float = 0", isCorrect: true }
      ]
    },
    {
      question: "Hoạt động critical path: Most likely=60, Pessimistic=72, Optimistic=48. Giá trị trung bình (expected value) là?",
      answers: [
        { text: "54", isCorrect: false },
        { text: "66", isCorrect: false },
        { text: "60", isCorrect: true },
        { text: "30", isCorrect: false }
      ]
    },
    {
      question: "Hoạt động trên, độ lệch chuẩn là?",
      answers: [
        { text: "22", isCorrect: false },
        { text: "20", isCorrect: false },
        { text: "2", isCorrect: false },
        { text: "4", isCorrect: true }
      ]
    },
    {
      question: "Giá trị trung bình=500, độ lệch chuẩn=12. Với khoảng tin cậy 95%, hoạt động sẽ mất?",
      answers: [
        { text: "488–512 ngày", isCorrect: false },
        { text: "464–536 ngày", isCorrect: false },
        { text: "494–506 ngày", isCorrect: false },
        { text: "476–524 ngày", isCorrect: true }
      ]
    },
    {
      question: "Giá trị trung bình=110, độ lệch chuẩn=12. Điều nào đúng?",
      answers: [
        { text: "~99% hoàn thành 86–134 ngày", isCorrect: false },
        { text: "~68% hoàn thành 98–122 ngày", isCorrect: true },
        { text: "~95% hoàn thành 98–122 ngày", isCorrect: false },
        { text: "~75% hoàn thành 86–134 ngày", isCorrect: false }
      ]
    },
    {
      question: "Dự án cần 2 nguồn R&D để kịp nộp grant. Đây là ví dụ của:",
      answers: [
        { text: "Crashing", isCorrect: true },
        { text: "Fast tracking", isCorrect: false },
        { text: "Resource leveling", isCorrect: false },
        { text: "Điều chỉnh lịch tài nguyên", isCorrect: false }
      ]
    },
    {
      question: "Dự án cài phần mềm nhân sự, analyst bị overallocated. Điều nào đúng?",
      answers: [
        { text: "Cập nhật yêu cầu tài nguyên để xác định khả dụng và cân bằng over-allocation", isCorrect: false },
        { text: "Dùng crashing để resource level critical path", isCorrect: false },
        { text: "Dùng resource leveling để cân bằng phân bổ tài nguyên", isCorrect: true },
        { text: "Dùng fast tracking để resource level critical path", isCorrect: false }
      ]
    },
    {
      question: "Vấn đề với phần mềm quản lý dự án?",
      answers: [
        { text: "Quản lý phần mềm thay vì dự án", isCorrect: true },
        { text: "Tính toán thời gian dự án đôi khi gần đúng", isCorrect: false },
        { text: "Không thể ghi đè quyết định lịch trình của phần mềm", isCorrect: false },
        { text: "Đắt và khó sử dụng", isCorrect: false }
      ]
    }
  ]
},
{
  "id": 5,
  "title": "Chapter 5",
  "questions": [
    {
      "question": "Tất cả đúng về Project Cost Management Knowledge Area ngoại trừ:",
      "answers": [
        { "text": "Mục tiêu chính là xác định lượng nguồn lực cần thiết cho hoạt động dự án", "isCorrect": true },
        { "text": "Estimate Costs và Determine Budget có thể gộp cho dự án nhỏ", "isCorrect": false },
        { "text": "Estimate Cost liên kết chặt với Estimate Activity Resources", "isCorrect": false },
        { "text": "Các kỹ thuật quản lý chung (ROI, DCF, payback) dùng để ước lượng chi phí", "isCorrect": false }
      ]
    },
    {
      "question": "Tài liệu dùng để xác lập tiêu chí lập kế hoạch, ước lượng, lập ngân sách, kiểm soát chi phí là:",
      "answers": [
        { "text": "Cost performance baseline", "isCorrect": false },
        { "text": "Performance management baseline", "isCorrect": false },
        { "text": "Project funding requirements", "isCorrect": false },
        { "text": "Cost management plan", "isCorrect": true }
      ]
    },
    {
      "question": "Bạn chuẩn bị cost management plan cho iTrim Central. Điều nào sau đây không đúng?",
      "answers": [
        { "text": "WBS cung cấp khung cho kế hoạch", "isCorrect": false },
        { "text": "Đơn vị đo nên mô tả, thường là giờ, ngày, tuần hoặc lump sum", "isCorrect": false },
        { "text": "Kế hoạch là phụ của project management plan", "isCorrect": false },
        { "text": "Ngưỡng kiểm soát mô tả cách tuân theo làm tròn ($100, $1000…)", "isCorrect": true }
      ]
    },
    {
      "question": "Feasibility study về sản phẩm giảm cân mới, bạn sẽ dùng gì trong WBS để đo lường earned value?",
      "answers": [
        { "text": "Chart of accounts", "isCorrect": false },
        { "text": "Code of accounts", "isCorrect": false },
        { "text": "Control account", "isCorrect": true },
        { "text": "Reserve account", "isCorrect": false }
      ]
    },
    {
      "question": "Tất cả là đầu vào của Estimate Costs ngoại trừ:",
      "answers": [
        { "text": "Resource calendars", "isCorrect": true },
        { "text": "Scope baseline", "isCorrect": false },
        { "text": "Project schedule", "isCorrect": false },
        { "text": "Human resource plan", "isCorrect": false }
      ]
    },
    {
      "question": "Muốn cải thiện ước lượng chi phí bằng cách xem xét rủi ro, công cụ nào dùng?",
      "answers": [
        { "text": "Analogous estimates", "isCorrect": false },
        { "text": "Three-point estimates", "isCorrect": true },
        { "text": "Parametric estimates", "isCorrect": false },
        { "text": "Bottom-up estimates", "isCorrect": false }
      ]
    },
    {
      "question": "Ước lượng chi phí có contingency để bù rủi ro. Công cụ Estimate Costs dùng là?",
      "answers": [
        { "text": "Reserve analysis", "isCorrect": true },
        { "text": "Three-point estimates", "isCorrect": false },
        { "text": "Vendor bid analysis", "isCorrect": false },
        { "text": "Analogous estimates", "isCorrect": false }
      ]
    },
    {
      "question": "Ước lượng cho hoạt động: Most likely=42, Optimistic=35, Pessimistic=54. Expected cost?",
      "answers": [
        { "text": "49", "isCorrect": false },
        { "text": "39", "isCorrect": false },
        { "text": "43", "isCorrect": true },
        { "text": "41", "isCorrect": false }
      ]
    },
    {
      "question": "Cost performance baseline dự án xây nhà mẫu, điều nào không đúng?",
      "answers": [
        { "text": "Tổng hợp chi phí ước lượng, bao gồm rủi ro và dự phòng", "isCorrect": false },
        { "text": "Dùng để đo lường biến động và hiệu suất dự án", "isCorrect": false },
        { "text": "Gán chi phí cho chi phí vận hành kỳ tiếp theo", "isCorrect": true },
        { "text": "Là ngân sách theo thời gian hoàn thành", "isCorrect": false }
      ]
    },
    {
      "question": "Sponsor yêu cầu ước lượng chi phí chính xác. Bạn dùng:",
      "answers": [
        { "text": "Analogous estimating", "isCorrect": false },
        { "text": "Bottom-up estimating", "isCorrect": true },
        { "text": "Top-down estimating", "isCorrect": false },
        { "text": "Expert judgment", "isCorrect": false }
      ]
    },
    {
      "question": "Khi xác định ngân sách dự án xây nhà mẫu, điều nào không đúng?",
      "answers": [
        { "text": "Ghi nhận reconciliation funding limit có contingency cho rủi ro chưa lường trước", "isCorrect": true },
        { "text": "Cập nhật risk register do thực hiện quy trình", "isCorrect": false },
        { "text": "Ghi nhận yêu cầu tài chính theo quý, dựa trên cost baseline", "isCorrect": false },
        { "text": "Performance measurement baseline dùng cho earned value management", "isCorrect": false }
      ]
    },
    {
      "question": "Cái nào được hiển thị dưới dạng S curve?",
      "answers": [
        { "text": "Funding requirements", "isCorrect": false },
        { "text": "Cost performance baseline", "isCorrect": true },
        { "text": "Cost estimates", "isCorrect": false },
        { "text": "Expenditures to date", "isCorrect": false }
      ]
    },
    {
      "question": "Tất cả là công cụ của Determine Budget ngoại trừ:",
      "answers": [
        { "text": "Reserve analysis", "isCorrect": false },
        { "text": "Expert judgment", "isCorrect": false },
        { "text": "Historical relationships", "isCorrect": false },
        { "text": "Cost of quality", "isCorrect": true }
      ]
    },
    {
      "question": "Sponsor cần ước lượng chi phí nhanh, chính xác không quan trọng, bạn dùng:",
      "answers": [
        { "text": "Analogous estimating", "isCorrect": true },
        { "text": "Bottom-up estimating", "isCorrect": false },
        { "text": "Parametric estimating", "isCorrect": false },
        { "text": "Three-point estimating", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn có 8 stakeholder, điều nào đúng?",
      "answers": [
        { "text": "36 kênh giao tiếp, cần xem xét khi dùng communications technology", "isCorrect": false },
        { "text": "28 kênh, xem xét khi dùng communications requirements analysis", "isCorrect": true },
        { "text": "28 kênh, xem xét khi dùng communications technology", "isCorrect": false },
        { "text": "36 kênh, xem xét khi dùng communications requirements analysis", "isCorrect": false }
      ]
    },
    {
      "question": "Tất cả đúng về Plan Communications, ngoại trừ:",
      "answers": [
        { "text": "Communications management plan là phụ kế hoạch quản lý dự án", "isCorrect": false },
        { "text": "Nên hoàn thành sớm trong dự án", "isCorrect": false },
        { "text": "Liên kết chặt với enterprise environmental factors, tất cả process assets dùng làm input", "isCorrect": false },
        { "text": "Communications requirements analysis, communication technology, phương pháp và expert judgment là công cụ", "isCorrect": true }
      ]
    },
    {
      "question": "Chuẩn bị communications management plan, điều nào không đúng?",
      "answers": [
        { "text": "Encode = chuyển ý tưởng để người khác hiểu", "isCorrect": false },
        { "text": "Medium = cách truyền thông điệp", "isCorrect": false },
        { "text": "Acknowledgment = người nhận nhận và đồng ý thông điệp", "isCorrect": true },
        { "text": "Encoding và decoding là trách nhiệm của cả người gửi và nhận", "isCorrect": false }
      ]
    },
    {
      "question": "Phân phối thông tin mà không xác nhận người nhận hiểu gọi là:",
      "answers": [
        { "text": "Push communication", "isCorrect": true },
        { "text": "Interactive communication", "isCorrect": false },
        { "text": "Medium", "isCorrect": false },
        { "text": "Message và feedback message", "isCorrect": false }
      ]
    },
    {
      "question": "Cần giao tiếp đa chiều với nhiều stakeholder. Điều nào đúng?",
      "answers": [
        { "text": "Đây là push communication, mô hình giao tiếp", "isCorrect": false },
        { "text": "Đây là interactive communication, phương pháp giao tiếp", "isCorrect": true },
        { "text": "Đây là communication requirements analysis, mô hình giao tiếp", "isCorrect": false },
        { "text": "Đây là pull communication, phương pháp giao tiếp", "isCorrect": false }
      ]
    },
    {
      "question": "Công nghệ giao tiếp tính đến tất cả yếu tố ảnh hưởng đến dự án, ngoại trừ:",
      "answers": [
        { "text": "Tính khẩn cấp của thông tin", "isCorrect": false },
        { "text": "Môi trường dự án", "isCorrect": false },
        { "text": "Lý do phân phối thông tin", "isCorrect": true },
        { "text": "Thời lượng dự án", "isCorrect": false }
      ]
    }
  ]
},
{
  "id": 6,
  "title": "Chapter 6",
  "questions": [
    {
      "question": "Bạn là quản lý dự án cho công ty đóng chai Fountain of Youth Spring Water. Dự án của bạn liên quan đến việc cài đặt hệ thống kế toán mới, và bạn đang thực hiện các quy trình lập kế hoạch rủi ro. Bạn đã xác định được một số vấn đề cùng với nguyên nhân của các vấn đề đó. Bạn sẽ sử dụng sơ đồ nào để hiển thị vấn đề và các nguyên nhân cũng như hậu quả của nó?",
      "answers": [
        { "text": "Sơ đồ cây quyết định", "isCorrect": false },
        { "text": "Sơ đồ xương cá", "isCorrect": true },
        { "text": "Sơ đồ so sánh chuẩn", "isCorrect": false },
        { "text": "Sơ đồ mô phỏng cây", "isCorrect": false }
      ]
    },
    {
      "question": "Đánh giá xác suất và hậu quả của các rủi ro đã xác định đối với các mục tiêu dự án, gán điểm rủi ro cho từng rủi ro và tạo danh sách rủi ro ưu tiên mô tả quy trình nào sau đây?",
      "answers": [
        { "text": "Thực hiện phân tích rủi ro định lượng", "isCorrect": false },
        { "text": "Xác định rủi ro", "isCorrect": false },
        { "text": "Thực hiện phân tích rủi ro định tính", "isCorrect": true },
        { "text": "Lập kế hoạch quản lý rủi ro", "isCorrect": false }
      ]
    },
    {
      "question": "Mỗi tuyên bố sau về kế hoạch quản lý rủi ro đều đúng, ngoại trừ:",
      "answers": [
        { "text": "Kế hoạch quản lý rủi ro là đầu ra của quy trình Lập kế hoạch quản lý rủi ro.", "isCorrect": false },
        { "text": "Kế hoạch quản lý rủi ro bao gồm mô tả các phản ứng đối với rủi ro và các điểm kích hoạt.", "isCorrect": true },
        { "text": "Kế hoạch quản lý rủi ro bao gồm ngưỡng, phương pháp tính điểm và giải thích, các bên chịu trách nhiệm, và ngân sách.", "isCorrect": false },
        { "text": "Kế hoạch quản lý rủi ro là đầu vào cho tất cả các quy trình lập kế hoạch rủi ro còn lại.", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn đang sử dụng kỹ thuật phỏng vấn của quy trình Thực hiện phân tích rủi ro định lượng. Bạn dự định sử dụng phân phối chuẩn và log chuẩn. Tất cả các tuyên bố sau đều đúng, ngoại trừ:",
      "answers": [
        { "text": "Kỹ thuật phỏng vấn được sử dụng để lượng hóa xác suất và tác động của rủi ro đối với các mục tiêu dự án.", "isCorrect": false },
        { "text": "Phân phối chuẩn và log chuẩn sử dụng trung bình và độ lệch chuẩn để lượng hóa rủi ro.", "isCorrect": false },
        { "text": "Phân phối hiển thị tác động của rủi ro đối với mục tiêu dự án một cách đồ họa.", "isCorrect": true },
        { "text": "Phân phối tam giác dựa vào các ước lượng lạc quan, bi quan và khả thi nhất để lượng hóa rủi ro.", "isCorrect": false }
      ]
    },
    {
      "question": "Các kỹ thuật thu thập thông tin được sử dụng trong quy trình Xác định rủi ro bao gồm tất cả các phương pháp sau, ngoại trừ ___________________.",
      "answers": [
        { "text": "Phân tích nguyên nhân gốc rễ", "isCorrect": false },
        { "text": "Kỹ thuật Delphi", "isCorrect": false },
        { "text": "Brainstorming (động não)", "isCorrect": false },
        { "text": "Phân tích danh sách kiểm tra", "isCorrect": true }
      ]
    },
    {
      "question": "Quy trình nào sau đây đánh giá khả năng xảy ra rủi ro và hậu quả của chúng bằng cách sử dụng thang điểm số?",
      "answers": [
        { "text": "Thực hiện phân tích rủi ro định tính", "isCorrect": false },
        { "text": "Xác định rủi ro", "isCorrect": false },
        { "text": "Thực hiện phân tích rủi ro định lượng", "isCorrect": true },
        { "text": "Lập kế hoạch phản ứng rủi ro", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn là quản lý dự án cho một trang web mới của sở thú địa phương. Bạn cần thực hiện quy trình Thực hiện phân tích rủi ro định tính. Khi hoàn tất quy trình này, bạn sẽ tạo ra tất cả các nội dung sau như một phần cập nhật của sổ đăng ký rủi ro, ngoại trừ:",
      "answers": [
        { "text": "Danh sách ưu tiên các rủi ro", "isCorrect": false },
        { "text": "Danh sách theo dõi các rủi ro ưu tiên thấp", "isCorrect": false },
        { "text": "Xác suất đạt được các ước lượng về thời gian và chi phí", "isCorrect": true },
        { "text": "Các rủi ro được nhóm theo danh mục", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn đã xác định một sự kiện rủi ro trong dự án hiện tại có thể tiết kiệm 100.000 USD chi phí nếu nó xảy ra. Câu nào sau đây là đúng dựa trên tuyên bố này?",
      "answers": [
        { "text": "Đây là rủi ro nên được chấp nhận vì phần thưởng vượt trội so với mối đe dọa cho dự án.", "isCorrect": false },
        { "text": "Rủi ro này là cơ hội cho dự án và nên được khai thác.", "isCorrect": true },
        { "text": "Rủi ro này nên được giảm thiểu để tận dụng khoản tiết kiệm.", "isCorrect": false },
        { "text": "Đây là rủi ro nên được tránh để tận dụng tối đa khoản tiết kiệm tiềm năng.", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn đã xác định một rủi ro có thể tiết kiệm 500.000 USD chi phí. Tổ chức của bạn đang xem xét thuê một công ty tư vấn để giúp thiết lập các kỹ thuật quản lý dự án phù hợp nhằm đảm bảo tiết kiệm này. Câu nào là đúng?",
      "answers": [
        { "text": "Đây là rủi ro nên được chấp nhận vì phần thưởng vượt trội so với mối đe dọa.", "isCorrect": false },
        { "text": "Rủi ro này là cơ hội nên được khai thác.", "isCorrect": false },
        { "text": "Rủi ro này nên được giảm thiểu để tận dụng khoản tiết kiệm.", "isCorrect": false },
        { "text": "Đây là rủi ro nên được chia sẻ để tận dụng tối đa tiết kiệm tiềm năng.", "isCorrect": true }
      ]
    },
    {
      "question": "Nhà cung cấp phần cứng để lại tin nhắn thoại cho bạn, nói rằng một cơn bão tuyết ở Midwest có thể ngăn thiết bị đến đúng thời hạn. Cô ấy muốn bạn gọi lại. Câu nào là đúng?",
      "answers": [
        { "text": "Đây là một điểm kích hoạt (trigger).", "isCorrect": true },
        { "text": "Đây là kế hoạch dự phòng (contingency plan).", "isCorrect": false },
        { "text": "Đây là rủi ro còn sót lại (residual risk).", "isCorrect": false },
        { "text": "Đây là rủi ro thứ cấp (secondary risk).", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn đang xây dựng ma trận xác suất và tác động cho dự án. Câu nào là đúng?",
      "answers": [
        { "text": "Ma trận xác suất và tác động nhân xác suất rủi ro với chi phí tác động để xác định giá trị kỳ vọng của sự kiện rủi ro.", "isCorrect": false },
        { "text": "Ma trận xác suất và tác động nhân xác suất rủi ro (0.0 đến 1.0) với tác động rủi ro từng khả năng xảy ra và cộng các kết quả để xác định điểm rủi ro.", "isCorrect": false },
        { "text": "Ma trận xác suất và tác động có ngưỡng xác định trước, sử dụng xác suất rủi ro nhân với tác động để xác định tổng điểm rủi ro.", "isCorrect": true },
        { "text": "Ma trận xác suất và tác động nhân xác suất rủi ro và tác động rủi ro (cả hai từ 0.0 đến 1.0) để xác định điểm rủi ro.", "isCorrect": false }
      ]
    },
    {
      "question": "Các bên liên quan yêu cầu phân tích rủi ro chi phí. Tất cả các tuyên bố sau đều đúng, ngoại trừ:",
      "answers": [
        { "text": "Phân tích Monte Carlo là phương pháp ưu tiên để xác định rủi ro chi phí.", "isCorrect": false },
        { "text": "Phân tích Monte Carlo là kỹ thuật mô phỏng tính chi phí dự án một lần.", "isCorrect": true },
        { "text": "Cấu trúc phân chia công việc truyền thống có thể được sử dụng như biến đầu vào cho phân tích chi phí.", "isCorrect": false },
        { "text": "Monte Carlo thường biểu diễn kết quả dưới dạng phân phối xác suất các chi phí có thể xảy ra.", "isCorrect": false }
      ]
    },
    {
      "question": "Nhà cung cấp phần cứng để lại tin nhắn thoại thông báo rằng cơn bão tuyết sẽ ngăn thiết bị đến đúng thời hạn. Bạn đã xác định chiến lược phản ứng rủi ro và sắp xếp cho một công ty địa phương cho thuê thiết bị cần thiết cho đến khi thiết bị của bạn đến. Đây là ví dụ của chiến lược phản ứng rủi ro nào?",
      "answers": [
        { "text": "Chuyển giao (Transfer)", "isCorrect": false },
        { "text": "Chấp nhận (Acceptance)", "isCorrect": false },
        { "text": "Giảm thiểu (Mitigate)", "isCorrect": true },
        { "text": "Tránh (Avoid)", "isCorrect": false }
      ]
    },
    {
      "question": "Tất cả các yếu tố sau là phần đầu vào của các yếu tố môi trường doanh nghiệp trong quy trình Xác định rủi ro mà bạn nên đánh giá, ngoại trừ:",
      "answers": [
        { "text": "Phân tích giả định", "isCorrect": true},
        { "text": "Nghiên cứu ngành", "isCorrect": false },
        { "text": "So sánh chuẩn (Benchmarking)", "isCorrect": false },
        { "text": "Thái độ rủi ro", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn làm việc cho một nhà máy sản xuất lớn, dự án mới sẽ phát hành dòng sản phẩm ở nước ngoài. Đây là lần đầu công ty tham gia thị trường nước ngoài, các bên liên quan thận trọng và cần thời gian xem xét thông tin trước khi quyết định. Dự án yêu cầu sản xuất sản phẩm với công thức tập trung và đóng gói nhỏ hơn sản phẩm Mỹ. Một máy mới cần mua để trộn nguyên liệu. Đây là lần đầu công ty mua máy từ nhà cung cấp mới. Câu nào đúng?",
      "answers": [
        { "text": "Câu hỏi mô tả mức độ chấp nhận rủi ro của các bên liên quan, cần cân nhắc khi lập kế hoạch quản lý rủi ro.", "isCorrect": true },
        { "text": "Câu hỏi mô tả công cụ phỏng vấn trong Xác định rủi ro.", "isCorrect": false },
        { "text": "Câu hỏi mô tả điểm kích hoạt rủi ro được xác định qua phỏng vấn và ghi trong sổ đăng ký rủi ro.", "isCorrect": false },
        { "text": "Câu hỏi mô tả rủi ro cần chiến lược phản ứng rủi ro tích cực.", "isCorrect": false }
      ]
    },
    {
      "question": "Nhóm dự án đã xác định nhiều rủi ro tiềm ẩn có thể tác động đáng kể. Nhóm xem xét tác động của rủi ro giữ tất cả yếu tố không chắc chắn ở giá trị cơ bản. Nhóm sẽ sử dụng loại sơ đồ nào để hiển thị thông tin này?",
      "answers": [
        { "text": "Sơ đồ xương cá", "isCorrect": false },
        { "text": "Sơ đồ lốc xoáy (Tornado diagram)", "isCorrect": true },
        { "text": "Sơ đồ ảnh hưởng (Influence diagram)", "isCorrect": false },
        { "text": "Sơ đồ luồng quy trình (Process flowchart)", "isCorrect": false }
      ]
    },
    {
      "question": "Nhóm đang xác định rủi ro dự án và có thể sử dụng tất cả công cụ sau để vẽ sơ đồ rủi ro tiềm ẩn, ngoại trừ:",
      "answers": [
        { "text": "Sơ đồ Ishikawa", "isCorrect": false },
        { "text": "Sơ đồ cây quyết định", "isCorrect": true },
        { "text": "Sơ đồ luồng quy trình", "isCorrect": false },
        { "text": "Sơ đồ ảnh hưởng", "isCorrect": false }
      ]
    },
    {
      "question": "Tất cả các tuyên bố sau về RBS đều đúng, ngoại trừ:",
      "answers": [
        { "text": "RBS được chứa trong kế hoạch quản lý rủi ro.", "isCorrect": false },
        { "text": "Nó mô tả các danh mục rủi ro, giúp xác định rủi ro có hệ thống và cung cấp cơ sở hiểu biết chung.", "isCorrect": false },
        { "text": "Cấp thấp nhất của RBS có thể được dùng như danh sách kiểm tra, là công cụ trong Xác định rủi ro.", "isCorrect": false },
        { "text": "RBS giống WBS, cấp thấp nhất có thể gán cho người chịu trách nhiệm.", "isCorrect": true }
      ]
    },
    {
      "question": "Nhóm đã xác định rủi ro và tính điểm rủi ro, đang xác định chiến lược ứng phó. Nhóm quyết định rủi ro mất quản trị mạng sẽ xử lý nếu xảy ra, không chủ động. Điều nào đúng?",
      "answers": [
        { "text": "Đây là chiến lược phản ứng rủi ro tiêu cực.", "isCorrect": false },
        { "text": "Đây là chiến lược phản ứng rủi ro tích cực.", "isCorrect": false },
        { "text": "Đây là chiến lược ứng phó cho cả rủi ro tích cực hoặc tiêu cực, gọi là kế hoạch dự phòng.", "isCorrect": false },
        { "text": "Đây là chiến lược ứng phó thụ động cho cả rủi ro tích cực hoặc tiêu cực, gọi là chấp nhận thụ động.", "isCorrect": true }
      ]
    },
    {
      "question": "Tất cả các tuyên bố sau về Thực hiện phân tích rủi ro định tính đều đúng, ngoại trừ:",
      "answers": [
        { "text": "Xác suất, tác động và phỏng vấn chuyên gia được dùng để điều chỉnh thiên kiến trong dữ liệu thu thập.", "isCorrect": false },
        { "text": "Ma trận xác suất và tác động được sử dụng để gán màu đỏ, vàng, xanh cho rủi ro.", "isCorrect": false },
        { "text": "Phân tích rủi ro định tính là phương pháp dễ dàng xác định xác suất và tác động, thường mất nhiều thời gian.", "isCorrect": true },
        { "text": "Đánh giá mức cấp bách của rủi ro là công cụ để xác định rủi ro cần kế hoạch ứng phó gần-term.", "isCorrect": false }
      ]
    }
  ]
},
{
  "id": 7,
  "title": "Chapter 7",
  "questions": [
    {
      "question": "Bạn là quản lý dự án cho một sự kiện hòa nhạc ngoài trời sắp tới. Bạn đang làm kế hoạch mua sắm cho phần mềm điều khiển ánh sáng và màn hình trong buổi hòa nhạc. Bạn đang so sánh chi phí mua phần mềm với chi phí để lập trình viên của công ty viết phần mềm tùy chỉnh. Bạn đang thực hiện điều nào sau đây?",
      "answers": [
        { "text": "Lập kế hoạch mua sắm", "isCorrect": false },
        { "text": "Sử dụng phán đoán chuyên gia", "isCorrect": false },
        { "text": "Tạo kế hoạch quản lý mua sắm", "isCorrect": false },
        { "text": "Phân tích làm hay mua (Make-or-buy)", "isCorrect": true }
      ]
    },
    {
      "question": "Bạn là quản lý dự án cho một sự kiện hòa nhạc ngoài trời, dự kiến diễn ra sau một năm. Bạn đang làm hồ sơ mua sắm cho phần mềm điều khiển ánh sáng và màn hình. Bạn đã quyết định ký hợp đồng với một công ty chuyên viết phần mềm tùy chỉnh. Để giảm rủi ro cho tổ chức, bạn sẽ chọn loại hợp đồng nào?",
      "answers": [
        { "text": "FPIF", "isCorrect": false },
        { "text": "CPFF", "isCorrect": false },
        { "text": "FFP", "isCorrect": true },
        { "text": "CPIF", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn là quản lý dự án cho công ty thời trang Heart of Texas. Công ty ra mắt dòng quần áo mới Black Sheep Ranch Wear và sẽ thuê bên thứ ba sản xuất. Nhà cung cấp yêu cầu một SOW (Statement of Work) mua sắm. Tất cả các phát biểu sau đúng ngoại trừ:",
      "answers": [
        { "text": "SOW mua sắm mô tả dòng quần áo mới.", "isCorrect": false },
        { "text": "Với tư cách là bên mua, bạn phải viết SOW mua sắm.", "isCorrect": true },
        { "text": "SOW mua sắm mô tả mục tiêu của dự án.", "isCorrect": false },
        { "text": "Nhà cung cấp cần SOW mua sắm để xác định xem có thể sản xuất dòng quần áo theo thông số kỹ thuật hay không.", "isCorrect": false }
      ]
    },
    {
      "question": "Công ty Heart of Texas muốn dùng hợp đồng hoàn trả chi phí + thưởng nếu nhà cung cấp đạt các tiêu chí hiệu suất. Loại hợp đồng nào phù hợp?",
      "answers": [
        { "text": "CPIF", "isCorrect": true },
        { "text": "CPFF", "isCorrect": false },
        { "text": "CPF", "isCorrect": false },
        { "text": "FPIF", "isCorrect": false }
      ]
    },
    {
      "question": "Tất cả các phát biểu sau đúng về quá trình Develop Human Resource Plan ngoại trừ:",
      "answers": [
        { "text": "Xác định vai trò và trách nhiệm.", "isCorrect": false },
        { "text": "Biểu đồ tổ chức dự án hiển thị mối quan hệ báo cáo.", "isCorrect": false },
        { "text": "Kế hoạch quản lý nhân sự mô tả cách và thời điểm tuyển và giải phóng nhân sự.", "isCorrect": false },
        { "text": "RAM (hoặc RACI chart) không liên quan đến việc thấy ai được giao nhiệm vụ.", "isCorrect": true }
      ]
    },
    {
      "question": "Sally là quản lý dự án cần một máy móc kỹ thuật đặc biệt. Chỉ có ba nhà sản xuất có thể đáp ứng. Giá máy rất quan trọng, ngân sách hạn chế. Khi lập tiêu chí lựa chọn nguồn cung ứng, phát biểu nào sau đây sai?",
      "answers": [
        { "text": "Sử dụng hiểu biết về nhu cầu và bảo hành làm tiêu chí đánh giá.", "isCorrect": false },
        { "text": "Xem xét scope baseline, thỏa thuận nhóm, và risk register làm đầu vào.", "isCorrect": false },
        { "text": "Chỉ dựa vào giá vì ngân sách hạn chế.", "isCorrect": true },
        { "text": "Tài liệu SOW, hình thức trả lời và các điều khoản hợp đồng được ghi trong RFP.", "isCorrect": false }
      ]
    },
    {
      "question": "Ràng buộc nào có thể xuất hiện khi Develop Human Resource Plan?",
      "answers": [
        { "text": "Cấu trúc tổ chức, thỏa thuận lao động tập thể, điều kiện kinh tế", "isCorrect": true },
        { "text": "Cấu trúc tổ chức, giao diện kỹ thuật, giao diện giữa các cá nhân", "isCorrect": false },
        { "text": "Giao diện tổ chức, thỏa thuận lao động tập thể, điều kiện kinh tế", "isCorrect": false },
        { "text": "Giao diện tổ chức, giao diện kỹ thuật, giao diện giữa các cá nhân", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn được thuê làm quản lý hợp đồng cho Grapevine Vineyards để thiết kế một câu lạc bộ rượu trực tuyến. Một module kiểm tra đăng ký phải lập trình dựa trên dữ liệu hiện có. Bạn thuê nhà cung cấp lập trình module này, trả tất cả chi phí và có thể thưởng nếu làm tốt. Phát biểu sai trong tình huống này?",
      "answers": [
        { "text": "Loại hợp đồng được xác định dựa trên rủi ro chia sẻ giữa người mua và người bán.", "isCorrect": false },
        { "text": "Bạn sẽ dùng hợp đồng CPAF cho nhà cung cấp lập trình.", "isCorrect": false },
        { "text": "Hợp đồng cố định có thể kèm thưởng khi đạt tiêu chí hiệu suất.", "isCorrect": true },
        { "text": "Mỗi hạng mục mua sắm cần SOW.", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn là quản lý dự án cho BB Tops, chuỗi cửa hàng đồ chơi. Dự án tạo mẫu trưng bày tại nhiều cửa hàng. Bạn sử dụng RACI chart. RACI là viết tắt của?",
      "answers": [
        { "text": "Responsible, accountable, consult, inform", "isCorrect": true },
        { "text": "Responsible, assignment, control, inform", "isCorrect": false },
        { "text": "Resource, activity, control, identify", "isCorrect": false },
        { "text": "Resource, accountable, consult, identify", "isCorrect": false }
      ]
    },
    {
      "question": "Quy trình nào có khả năng tác động trực tiếp lớn nhất đến tiến độ dự án?",
      "answers": [
        { "text": "Develop Human Resource Plan", "isCorrect": false },
        { "text": "Plan Procurements", "isCorrect": true },
        { "text": "Plan Communications", "isCorrect": false },
        { "text": "Plan Quality", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn thuê nhà thầu, trả tất cả chi phí hợp lệ + 6% phí cuối hợp đồng. Loại hợp đồng?",
      "answers": [
        { "text": "CPPF", "isCorrect": false },
        { "text": "CPPC", "isCorrect": true },
        { "text": "CPF", "isCorrect": false },
        { "text": "CPIF", "isCorrect": false }
      ]
    },
    {
      "question": "Tất cả đúng về Plan Quality ngoại trừ:",
      "answers": [
        { "text": "DOE (Design of Experiments) là công cụ phân tích thống kê, thay đổi yếu tố sản phẩm hoặc quy trình từng bước để tối ưu.", "isCorrect": true },
        { "text": "Đây là một trong các quy trình quan trọng của giai đoạn Planning.", "isCorrect": false },
        { "text": "Thay đổi sản phẩm do đạt tiêu chuẩn chất lượng có thể điều chỉnh chi phí hoặc tiến độ.", "isCorrect": false },
        { "text": "Các công cụ và kỹ thuật: cost-benefit, COQ, control charts, benchmarking, DOE, sampling, flowcharting, phương pháp quản lý chất lượng riêng, và công cụ lập kế hoạch chất lượng khác.", "isCorrect": false }
      ]
    },
    {
      "question": "Bốn người chịu trách nhiệm về lý thuyết chi phí chất lượng. Crosby và Juran là hai người, lý thuyết của họ là:",
      "answers": [
        { "text": "grades of quality, fitness for use", "isCorrect": false },
        { "text": "fitness for use, zero defects", "isCorrect": false },
        { "text": "zero defects, fitness for use", "isCorrect": true },
        { "text": "cost of quality, zero defects", "isCorrect": false }
      ]
    },
    {
      "question": "Lý thuyết cho rằng 85% chi phí chất lượng là vấn đề quản lý thuộc về:",
      "answers": [
        { "text": "Deming", "isCorrect": true },
        { "text": "Shewhart", "isCorrect": false },
        { "text": "Juran", "isCorrect": false },
        { "text": "Crosby", "isCorrect": false }
      ]
    },
    {
      "question": "Tất cả lợi ích khi đạt yêu cầu chất lượng ngoại trừ:",
      "answers": [
        { "text": "Tăng sự hài lòng của bên liên quan", "isCorrect": false },
        { "text": "Giảm làm lại", "isCorrect": false },
        { "text": "Giảm rủi ro", "isCorrect": true },
        { "text": "Năng suất cao hơn", "isCorrect": false }
      ]
    },
    {
      "question": "Chi phí chất lượng liên quan đến phế phẩm, làm lại, thời gian chết là:",
      "answers": [
        { "text": "Internal failure costs", "isCorrect": true },
        { "text": "External failure costs", "isCorrect": false },
        { "text": "Prevention costs", "isCorrect": false },
        { "text": "Appraisal costs", "isCorrect": false }
      ]
    },
    {
      "question": "Kế hoạch quản lý chất lượng phải bao gồm tất cả ngoại trừ:",
      "answers": [
        { "text": "Kiểm soát chất lượng", "isCorrect": false },
        { "text": "Chỉ số chất lượng", "isCorrect": true },
        { "text": "Đảm bảo chất lượng", "isCorrect": false },
        { "text": "Cải tiến quy trình liên tục", "isCorrect": false }
      ]
    },
    {
      "question": "Một nhà sản xuất ghế văn phòng muốn tối ưu sự thoải mái và khả năng chuyển đổi tư thế trong chi phí hợp lý. Đây là ví dụ của công cụ/ kỹ thuật nào trong Plan Quality?",
      "answers": [
        { "text": "Benchmarking", "isCorrect": false },
        { "text": "Quality metrics", "isCorrect": false },
        { "text": "COQ", "isCorrect": false },
        { "text": "DOE", "isCorrect": true }
      ]
    },
    {
      "question": "Six Sigma được đặc trưng bởi:",
      "answers": [
        { "text": "Chất lượng phải được quản lý trong", "isCorrect": false },
        { "text": "Tập trung cải tiến quy trình và giảm biến động bằng chiến lược dựa trên đo lường", "isCorrect": true },
        { "text": "Chất lượng phải là cách làm liên tục", "isCorrect": false },
        { "text": "Cải thiện chất lượng con người trước, sau đó cải thiện chất lượng quy trình", "isCorrect": false }
      ]
    },
    {
      "question": "Tổ chức thực hiện dự án dài hạn, cần nhân sự hợp đồng, muốn làm việc với một nhà cung cấp duy nhất, yêu cầu họ hợp tác. Phát biểu sai:",
      "answers": [
        { "text": "Sử dụng RFP làm tài liệu mua sắm.", "isCorrect": false },
        { "text": "Dùng hợp đồng FP-EPA.", "isCorrect": false },
        { "text": "Xem xét thỏa thuận hợp tác nhóm là đầu vào của Develop HR Plan.", "isCorrect": true },
        { "text": "Một số chỉ số chất lượng: on-time, failure rate, kiểm soát ngân sách, coverage test, là đầu ra của Plan Quality.", "isCorrect": false }
      ]
    }
  ]
},
{
  "id": 8,
  "title": "Chapter 8",
  "questions": [
    {
      "question": "Bạn là quản lý dự án cho một trang trại sữa đang mở rộng ra Bờ Tây. Trong giai đoạn kiểm tra, phần cứng không tương thích với mạng. Bạn thay phần cứng để tương thích. Phát biểu đúng:",
      "answers": [
        { "text": "Không phải corrective action vì chỉ liên quan đến nhân sự.", "isCorrect": false },
        { "text": "Corrective action nhằm đảm bảo kết quả dự án tương thích với kế hoạch quản lý dự án.", "isCorrect": true },
        { "text": "Không cần corrective action vì kết quả tương lai không bị ảnh hưởng.", "isCorrect": false },
        { "text": "Corrective action là change request để thay phần cứng.", "isCorrect": false }
      ]
    },
    {
      "question": "Quản lý dự án phát hiện vấn đề phần cứng và khó khăn tích hợp các yếu tố dự án. Phát biểu đúng:",
      "answers": [
        { "text": "Bạn đang trong Direct and Manage Project Execution.", "isCorrect": true },
        { "text": "Nhóm thiếu kỹ năng và kiến thức.", "isCorrect": false },
        { "text": "Bạn đang trong Information Distribution.", "isCorrect": false },
        { "text": "Nhóm cần team-building.", "isCorrect": false }
      ]
    },
    {
      "question": "Quy trình nào là đầu vào của nhau?",
      "answers": [
        { "text": "Executing, Monitoring & Controlling", "isCorrect": true },
        { "text": "Executing, Closing", "isCorrect": false },
        { "text": "Planning, Monitoring & Controlling", "isCorrect": false },
        { "text": "Executing, Initiation", "isCorrect": false }
      ]
    },
    {
      "question": "Thành viên hoàn thành đào tạo thiết bị đặc biệt, thu thập kết quả. Đây là đầu ra nào của Direct & Manage Project Execution?",
      "answers": [
        { "text": "Work performance information", "isCorrect": false },
        { "text": "Deliverable", "isCorrect": true },
        { "text": "Preventive action", "isCorrect": false },
        { "text": "Project document updates", "isCorrect": false }
      ]
    },
    {
      "question": "Báo cáo tiến độ, hoàn thành deliverables, lessons learned, sử dụng nguồn lực. Đây là đầu ra nào?",
      "answers": [
        { "text": "Project management plan updates", "isCorrect": false },
        { "text": "Deliverable", "isCorrect": false },
        { "text": "Preventive action", "isCorrect": false },
        { "text": "Work performance information", "isCorrect": true }
      ]
    },
    {
      "question": "Lựa chọn nhân sự dự án: xem xét trình độ, kinh nghiệm, hứng thú, chi phí, sẵn có. Phát biểu đúng:",
      "answers": [
        { "text": "Xem resource calendars đầu vào của Develop Project Team.", "isCorrect": false },
        { "text": "Xem project staff assignments đầu vào của Develop Project Team.", "isCorrect": false },
        { "text": "Xem enterprise environmental factors đầu vào của Acquire Project Team.", "isCorrect": true },
        { "text": "Xem project management plan đầu vào của Acquire Project Team.", "isCorrect": false }
      ]
    },
    {
      "question": "Cuộc họp nhóm giải quyết vấn đề linh kiện bị lỗi, thực hiện change request. Phát biểu đúng:",
      "answers": [
        { "text": "Đây là defect repair trong Direct & Manage Project Execution.", "isCorrect": true },
        { "text": "Đây là corrective action trong Direct & Manage Project Execution.", "isCorrect": false },
        { "text": "Đây là preventive action.", "isCorrect": false },
        { "text": "Đây là unapproved change request, phải qua Perform Integrated Change Control.", "isCorrect": false }
      ]
    },
    {
      "question": "Nhóm làm việc hòa hợp, quyết định chung. Họ đang trong giai đoạn nào của team development?",
      "answers": [
        { "text": "Forming", "isCorrect": false },
        { "text": "Norming", "isCorrect": true },
        { "text": "Storming", "isCorrect": false },
        { "text": "Adjourning", "isCorrect": false }
      ]
    },
    {
      "question": "Nhóm nghiên cứu dịch vụ mới, đang performing stage, thêm thành viên mới. Phát biểu đúng:",
      "answers": [
        { "text": "Bắt đầu lại storming stage.", "isCorrect": false },
        { "text": "Tiếp tục performing stage.", "isCorrect": false },
        { "text": "Bắt đầu lại forming stage.", "isCorrect": true },
        { "text": "Bắt đầu storming rồi nhanh chóng trở lại performing.", "isCorrect": false }
      ]
    },
    {
      "question": "Performing stage tương tự lý thuyết nào?",
      "answers": [
        { "text": "Smoothing", "isCorrect": false },
        { "text": "Achievement Theory", "isCorrect": false },
        { "text": "Hygiene Theory", "isCorrect": false },
        { "text": "Self-actualization", "isCorrect": true }
      ]
    },
    {
      "question": "Hứa thưởng nghỉ 2 ngày + 1 tuần đào tạo nếu hoàn thành sớm. Đây là ví dụ của:",
      "answers": [
        { "text": "Achievement Theory", "isCorrect": false },
        { "text": "Expectancy Theory", "isCorrect": true },
        { "text": "Maslow’s theory", "isCorrect": false },
        { "text": "Contingency Theory", "isCorrect": false }
      ]
    },
    {
      "question": "Nhóm ở hai tòa nhà, cohesion thấp, vẫn storming. Bạn nên xem xét:",
      "answers": [
        { "text": "Corrective action", "isCorrect": false },
        { "text": "Co-location", "isCorrect": true },
        { "text": "Training", "isCorrect": false },
        { "text": "Conflict resolution", "isCorrect": false }
      ]
    },
    {
      "question": "Kỹ thuật giải quyết xung đột tốt nhất cho PM:",
      "answers": [
        { "text": "Smoothing", "isCorrect": false },
        { "text": "Collaborating", "isCorrect": false },
        { "text": "Confronting", "isCorrect": true },
        { "text": "Forcing", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn được kính trọng, quyết định được theo, nhờ sức mạnh nào?",
      "answers": [
        { "text": "Referent power", "isCorrect": true },
        { "text": "Expert power", "isCorrect": false },
        { "text": "Legitimate power", "isCorrect": false },
        { "text": "Punishment power", "isCorrect": false }
      ]
    },
    {
      "question": "Theory Y tin rằng:",
      "answers": [
        { "text": "Con người chỉ được thúc đẩy bởi tiền, quyền lực, vị trí", "isCorrect": false },
        { "text": "Con người sẽ làm tốt nếu có động lực và kỳ vọng thích hợp", "isCorrect": true },
        { "text": "Con người được thúc đẩy để đạt trình độ cao", "isCorrect": false },
        { "text": "Con người được thúc đẩy bởi kết quả tốt", "isCorrect": false }
      ]
    },
    {
      "question": "Trong môi trường ma trận, Manage Project Team: phát biểu sai",
      "answers": [
        { "text": "Cải thiện năng lực, tương tác, môi trường giúp tăng hiệu suất", "isCorrect": true },
        { "text": "Quản lý nhóm ma trận thường là yếu tố thành công quan trọng", "isCorrect": false },
        { "text": "PM phải đảm bảo quan hệ báo cáo kép được quản lý hiệu quả", "isCorrect": false },
        { "text": "Loyalty issues không xảy ra trong môi trường ma trận", "isCorrect": false }
      ]
    },
    {
      "question": "Đánh giá hiệu suất theo nhiều nguồn (360-degree feedback). Phát biểu đúng:",
      "answers": [
        { "text": "Là đầu vào của organizational project performance appraisals, thuộc cập nhật organizational process assets của Manage Project Team", "isCorrect": false },
        { "text": "Là đầu vào của team performance assessment", "isCorrect": false },
        { "text": "Là đầu vào của work performance information", "isCorrect": false },
        { "text": "Là công cụ trong project performance appraisals", "isCorrect": true }
      ]
    },
    {
      "question": "Một số thành viên đã được hứa hẹn từ đề xuất dự án. Phát biểu sai:",
      "answers": [
        { "text": "Đây là preassignment, là công cụ & kỹ thuật của quy trình", "isCorrect": false },
        { "text": "Thành viên được hứa trong project charter", "isCorrect": false },
        { "text": "Công cụ khác: negotiation, virtual teams, resource availability", "isCorrect": true },
        { "text": "Thành viên có thể là part of project put out for bid hoặc internal project", "isCorrect": false }
      ]
    },
    {
      "question": "Hai kỹ thuật giải quyết xung đột mất-mất:",
      "answers": [
        { "text": "Accommodating & forcing", "isCorrect": false },
        { "text": "Smoothing & withdrawal", "isCorrect": true },
        { "text": "Compromise & confronting", "isCorrect": false },
        { "text": "Avoidance & forcing", "isCorrect": false }
      ]
    },
    {
      "question": "PM tin rằng con người sẽ làm việc hiệu quả, hài lòng nếu được công việc suốt đời. Lý thuyết áp dụng?",
      "answers": [
        { "text": "Theory X", "isCorrect": false },
        { "text": "Hygiene Theory", "isCorrect": false },
        { "text": "Theory Y", "isCorrect": false },
        { "text": "Theory Z", "isCorrect": true }
      ]
    }
  ]
},
{
  "id": 9,
  "title": "Chapter 9",
  "questions": [
    {
      "question": "Bạn đã được thuê làm quản lý dự án theo hợp đồng cho Grapevine Vineyards. Grapevine muốn bạn thiết kế một câu lạc bộ rượu vang trên Internet cho khách hàng của họ. Khách hàng phải đăng ký trước khi được phép đặt rượu vang trực tuyến để xác định độ tuổi hợp pháp. Bạn biết rằng module để xác minh đăng ký phải được viết và kiểm thử sử dụng dữ liệu từ cơ sở dữ liệu hiện có của Grapevine. Module mới này không thể được kiểm thử cho đến khi dữ liệu từ hệ thống hiện tại được nạp. Bạn sẽ thuê một nhà cung cấp thực hiện các công việc lập trình và kiểm thử cho module này để giúp tăng tốc lịch trình dự án. Bạn quyết định sử dụng IFB và bao gồm một SOW chi tiết. Đây là ví dụ về điều gì?",
      "answers": [
        { "text": "Mẫu chuẩn", "isCorrect": false },
        { "text": "Phân tích làm hay mua", "isCorrect": false },
        { "text": "Quảng cáo", "isCorrect": false },
        { "text": "Tài liệu mua sắm", "isCorrect": true }
      ]
    },
    {
      "question": "Người nhận trong mô hình truyền thông lọc thông tin qua tất cả các yếu tố sau, ngoại trừ ___________________.",
      "answers": [
        { "text": "Văn hóa", "isCorrect": false },
        { "text": "Kiến thức về chủ đề", "isCorrect": false },
        { "text": "Thói quen", "isCorrect": true },
        { "text": "Ngôn ngữ", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn đã thu thập thông tin dự án trong suốt dự án và cần phân phát một số thông tin quan trọng vừa nhận được. Điều nào sau đây không phải là công cụ phân phối thông tin?",
      "answers": [
        { "text": "Báo cáo dự án", "isCorrect": true },
        { "text": "Cơ sở dữ liệu điện tử", "isCorrect": false },
        { "text": "Thư điện tử", "isCorrect": false },
        { "text": "Hệ thống lưu trữ thủ công", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn biết rằng cuộc họp tình trạng tiếp theo sẽ cần thảo luận và đưa ra quyết định cho một vấn đề đã xuất hiện trong dự án. Để đưa ra quyết định chính xác nhất, bạn biết rằng số lượng người tham gia cuộc họp nên giới hạn ở ___________________.",
      "answers": [
        { "text": "1 đến 5", "isCorrect": false },
        { "text": "5 đến 11", "isCorrect": true },
        { "text": "7 đến 16", "isCorrect": false },
        { "text": "10 đến 18", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn đang tổ chức các cuộc họp cuối giai đoạn với các thành viên nhóm và các bên liên quan chính để tìm hiểu những gì đã cản trở và hỗ trợ hiệu suất làm việc của nhóm dự án. Tất cả các điều sau đều đúng về tình huống này, ngoại trừ điều nào? Chọn câu ít đúng nhất.",
      "answers": [
        { "text": "Những cuộc họp này được gọi là họp rút kinh nghiệm. Tài liệu rút kinh nghiệm là một kết quả của quy trình Phân phối Thông tin. Những cuộc họp này cũng là hoạt động xây dựng nhóm tốt.", "isCorrect": false },
        { "text": "Thông tin học được từ những cuộc họp này liên quan đến các quy trình và hoạt động đã xảy ra, vì vậy việc ghi lại bài học rút kinh nghiệm sẽ hữu ích nhất cho các dự án trong tương lai.", "isCorrect": true },
        { "text": "Thành phần báo cáo dự án của cập nhật tài sản quy trình tổ chức bao gồm các cuộc họp tình trạng và bài học rút kinh nghiệm.", "isCorrect": false },
        { "text": "Những cuộc họp này nên được ghi chép và luôn bao gồm nguyên nhân của vấn đề, lý do cho các hành động khắc phục, và các thông tin phù hợp khác về vấn đề.", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn là quản lý dự án cho Dakota Software Consulting Services. Bạn đang làm việc với một nhà bán lẻ lớn cung cấp sản phẩm qua catalog đặt hàng qua thư. Công ty quan tâm đến việc biết đặc điểm khách hàng, số lượng đơn hàng lần đầu, và các thông tin tương tự. Là nhà thầu tiềm năng cho dự án này, bạn đã làm việc với phản hồi RFP và nộp đề xuất. Khi ủy ban chọn lựa nhận được các phản hồi RFP từ tất cả các nhà thầu tham gia, họ sử dụng một hệ thống trọng số để lựa chọn. Đây là công cụ và kỹ thuật gì?",
      "answers": [
        { "text": "Kỹ thuật đánh giá đề xuất trong quy trình Thực hiện Mua sắm", "isCorrect": true },
        { "text": "Kỹ thuật đề xuất nhà thầu trong quy trình Thực hiện Mua sắm", "isCorrect": false },
        { "text": "Kỹ thuật quyết định làm hay mua trong quy trình Thực hiện Mua sắm", "isCorrect": false },
        { "text": "Kỹ thuật đàm phán mua sắm trong quy trình Thực hiện Mua sắm", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn được yêu cầu nộp đề xuất cho một dự án được rao thầu. Trước tiên bạn tham dự cuộc họp dành cho nhà thầu để hỏi câu hỏi và nghe các câu hỏi mà các nhà thầu khác sẽ hỏi. Điều nào sau đây đúng?",
      "answers": [
        { "text": "Cuộc họp nhà thầu là một thành phần của công cụ và kỹ thuật đàm phán mua sắm trong quy trình Thực hiện Mua sắm.", "isCorrect": false },
        { "text": "Cuộc họp nhà thầu là một đầu vào của quy trình Thực hiện Mua sắm.", "isCorrect": false },
        { "text": "Cuộc họp nhà thầu là một kết quả của quy trình Thực hiện Mua sắm.", "isCorrect": false },
        { "text": "Cuộc họp nhà thầu là một công cụ và kỹ thuật của quy trình Thực hiện Mua sắm.", "isCorrect": true }
      ]
    },
    {
      "question": "Bạn được yêu cầu nộp đề xuất cho một dự án được rao thầu. Trước khi nộp đề xuất, công ty bạn phải đăng ký để được đưa vào danh sách nhà thầu đủ điều kiện. Điều nào sau đây đúng?",
      "answers": [
        { "text": "Danh sách nhà thầu đủ điều kiện cung cấp thông tin về các nhà thầu và là một công cụ và kỹ thuật của quy trình Thực hiện Mua sắm.", "isCorrect": false },
        { "text": "Danh sách nhà thầu đủ điều kiện cung cấp thông tin về dự án và công ty viết RFP, và là kết quả của quy trình Thực hiện Mua sắm.", "isCorrect": false },
        { "text": "Danh sách nhà thầu đủ điều kiện cung cấp thông tin về dự án và công ty viết RFP, và là một thành phần của đầu vào tài liệu mua sắm trong quy trình Thực hiện Mua sắm.", "isCorrect": false },
        { "text": "Danh sách nhà thầu đủ điều kiện cung cấp thông tin về các nhà thầu và là một đầu vào của Thực hiện Mua sắm.", "isCorrect": true }
      ]
    },
    {
      "question": "Công cụ và kỹ thuật nào của quy trình Thực hiện Mua sắm được sử dụng để kiểm tra giá đề xuất?",
      "answers": [
        { "text": "Hệ thống sàng lọc", "isCorrect": false },
        { "text": "Hệ thống đánh giá nhà thầu", "isCorrect": false },
        { "text": "Ước lượng độc lập", "isCorrect": true },
        { "text": "Kỹ thuật đánh giá đề xuất", "isCorrect": false }
      ]
    },
    {
      "question": "Trong vòng mở đầu của đàm phán hợp đồng, bên kia sử dụng chiến thuật “fait accompli” (sự đã rồi). Điều nào sau đây đúng về chiến thuật này?",
      "answers": [
        { "text": "Một bên đồng ý chấp nhận đề nghị của bên kia nhưng bí mật biết rằng họ sẽ đưa vấn đề trở lại vào thời điểm sau.", "isCorrect": false },
        { "text": "Một bên cho rằng vấn đề đã được ghi nhận và chấp nhận trong nhật ký vấn đề nhưng sẵn sàng mở lại để thảo luận.", "isCorrect": false },
        { "text": "Một bên cho rằng vấn đề đang thảo luận đã được quyết định và không thể thay đổi.", "isCorrect": true },
        { "text": "Một bên đồng ý chấp nhận đề nghị của bên kia với điều kiện một yêu cầu thay đổi hợp đồng được nộp mô tả chi tiết đề nghị.", "isCorrect": false }
      ]
    },
    {
      "question": "Công cụ và kỹ thuật của quy trình Thực hiện Mua sắm bao gồm tất cả những điều sau, ngoại trừ:",
      "answers": [
        { "text": "Cuộc họp nhà thầu", "isCorrect": false },
        { "text": "Phân tích làm hay mua", "isCorrect": true },
        { "text": "Quảng cáo", "isCorrect": false },
        { "text": "Tìm kiếm trên Internet", "isCorrect": false }
      ]
    },
    {
      "question": "Mục đích của kiểm toán chất lượng bao gồm tất cả những điều sau, ngoại trừ:",
      "answers": [
        { "text": "Xác định quy trình hoặc hoạt động dự án nào không hiệu quả hoặc kém hiệu quả", "isCorrect": false },
        { "text": "Xem xét công việc dự án, hoặc kết quả của một quy trình, và chấp nhận chính thức kết quả công việc", "isCorrect": true },
        { "text": "Cải thiện quy trình và giảm chi phí chất lượng", "isCorrect": false },
        { "text": "Cải thiện quy trình và tăng tỷ lệ chấp nhận sản phẩm hoặc dịch vụ", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn là quản lý dự án theo hợp đồng cho một công ty phân phối hoa sỉ. Dự án của bạn liên quan đến việc phát triển website cho công ty cho phép các nhà bán lẻ đặt hàng hoa trực tuyến. Bạn cũng sẽ cung cấp liên kết riêng cho mua hàng cá nhân, được đóng gói và gửi trực tiếp từ trang trại đến người tiêu dùng. Dự án này liên quan đến việc phối hợp giữa công ty mẹ, các trang trại và nhà phân phối. Bạn phát hiện một vấn đề với một trong các quy trình kỹ thuật cần thực hiện dự án. Bạn quyết định thực hiện phân tích nguyên nhân gốc rễ để xác định nguyên nhân vấn đề và khuyến nghị các hành động phòng ngừa. Điều nào sau đây đúng? Chọn câu đúng nhất.",
      "answers": [
        { "text": "Bạn đang sử dụng kỹ thuật phân tích quy trình.", "isCorrect": true },
        { "text": "Bạn đang sử dụng kỹ thuật kiểm toán chất lượng.", "isCorrect": false },
        { "text": "Bạn đang sử dụng kỹ thuật xác định nguyên nhân gốc rễ.", "isCorrect": false },
        { "text": "Bạn đang sử dụng công cụ và kỹ thuật thiết kế thí nghiệm.", "isCorrect": false }
      ]
    },
    {
      "question": "Công cụ và kỹ thuật của quy trình Thực hiện Đảm bảo Chất lượng bao gồm tất cả những điều sau, ngoại trừ:",
      "answers": [
        { "text": "Kiểm toán chất lượng", "isCorrect": false },
        { "text": "Phân tích quy trình", "isCorrect": false },
        { "text": "Phương pháp quản lý chất lượng độc quyền", "isCorrect": true },
        { "text": "Kế hoạch chất lượng và các công cụ và kỹ thuật thực hiện kiểm soát chất lượng", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn đang làm việc trên dự án và phát hiện một người dùng kinh doanh chịu trách nhiệm kiểm thử sản phẩm chưa hoàn thành hoạt động này. Cô ấy đã viết email yêu cầu một thành viên trong nhóm bạn bỏ hết công việc để hỗ trợ một vấn đề mà có thể tránh được nếu cô ấy hoàn thành kiểm thử. Nhân viên này báo cáo cho một bên liên quan, không phải nhóm dự án. Tất cả các thành viên nhóm và các bên liên quan đều cùng một địa điểm. Vì nhóm bạn cần cô ấy tham gia kiểm thử sắp tới, bạn quyết định làm gì?",
      "answers": [
        { "text": "Ghi vấn đề vào nhật ký vấn đề và đưa lên cuộc họp tình trạng tiếp theo. Mọi người sẽ hiểu được tầm quan trọng của việc các bên liên quan thực hiện vai trò và trách nhiệm của họ trong dự án.", "isCorrect": false },
        { "text": "Ghi vấn đề vào nhật ký vấn đề và sau đó gọi điện cho bên liên quan để giải thích những gì đã xảy ra. Bạn biết rằng trao đổi trực tiếp là cách hiệu quả nhất để giải quyết vấn đề.", "isCorrect": false },
        { "text": "Tổ chức cuộc họp trực tiếp với bên liên quan vì đây là cách hiệu quả nhất để giải quyết vấn đề với họ.", "isCorrect": true },
        { "text": "Gửi email cho bên liên quan và giải thích những gì đã xảy ra một cách chuyên nghiệp để bạn có thể ghi lại phản hồi của họ trong báo cáo tình trạng tiếp theo.", "isCorrect": false }
      ]
    },
    {
      "question": "Dự án của bạn đang tiến triển như kế hoạch. Nhóm dự án đã tạo ra một bản demo mà đội bán hàng sẽ sử dụng khi thuyết trình cho khách hàng tiềm năng. Bạn sẽ làm gì trong cuộc họp tình trạng dự án với các bên liên quan tiếp theo?",
      "answers": [
        { "text": "Trình chiếu bản demo cho các bên liên quan và nhận sự chấp thuận và ký xác nhận.", "isCorrect": false },
        { "text": "Báo cáo tiến độ của bản demo và ghi chú rằng đây là nhiệm vụ đã hoàn thành.", "isCorrect": true },
        { "text": "Xem xét tài liệu kỹ thuật của bản demo và nhận sự chấp thuận và ký xác nhận.", "isCorrect": false },
        { "text": "Báo cáo rằng bản demo đã được ghi nhận là nhiệm vụ hoàn thành trong hệ thống truy xuất thông tin.", "isCorrect": false }
      ]
    },
    {
      "question": "Hợp đồng đã được đàm phán sẽ được sử dụng làm hợp đồng cuối cùng là yêu cầu của kết quả nào sau đây của quy trình Thực hiện Mua sắm?",
      "answers": [
        { "text": "Ước lượng độc lập", "isCorrect": false },
        { "text": "Cập nhật tài liệu dự án", "isCorrect": false },
        { "text": "Trao hợp đồng mua sắm", "isCorrect": false },
        { "text": "Chọn nhà thầu", "isCorrect": true }
      ]
    },
    {
      "question": "Theo PMBOK® Guide, bên nào chịu trách nhiệm quản lý kỳ vọng của các bên liên quan?",
      "answers": [
        { "text": "Quản lý dự án, vì quản lý kỳ vọng của các bên liên quan sẽ giảm rủi ro dự án và giúp giải quyết các vấn đề chưa được giải quyết nhanh chóng.", "isCorrect": true },
        { "text": "Nhà tài trợ dự án, vì sự thành công hay thất bại tổng thể của dự án phụ thuộc vào cá nhân này.", "isCorrect": false },
        { "text": "Tất cả các bên liên quan có trách nhiệm đảm bảo kỳ vọng của họ được quản lý và nhận thông tin phù hợp đúng thời điểm.", "isCorrect": false },
        { "text": "Quản lý dự án và các thành viên nhóm dự án cùng nhau chịu trách nhiệm vì quản lý dự án một mình không thể quản lý tất cả các bên liên quan trong dự án lớn, phức tạp.", "isCorrect": false }
      ]
    },
    {
      "question": "Hoạt động này có thể trở thành một quy trình riêng với các đầu vào và đầu ra trong các dự án lớn hoặc phức tạp.",
      "answers": [
        { "text": "Lựa chọn nhà thầu", "isCorrect": false },
        { "text": "Đàm phán mua sắm", "isCorrect": true },
        { "text": "Trao hợp đồng mua sắm", "isCorrect": false },
        { "text": "Đánh giá đề xuất", "isCorrect": false }
      ]
    },
    {
      "question": "Điều nào sau đây đúng về vòng đời hợp đồng?",
      "answers": [
        { "text": "Giai đoạn yêu cầu là giai đoạn đầu tiên của vòng đời hợp đồng và được thực hiện trong quy trình Lập kế hoạch Mua sắm. Người mua chuẩn bị SOW trong giai đoạn này.", "isCorrect": false },
        { "text": "Giai đoạn trao thưởng là giai đoạn thứ tư của vòng đời hợp đồng và được thực hiện trong quy trình Thực hiện Mua sắm. Người mua trao hợp đồng trong giai đoạn này.", "isCorrect": false },
        { "text": "Giai đoạn mời thầu là giai đoạn thứ ba của vòng đời hợp đồng và được thực hiện trong quy trình Thực hiện Mua sắm. Giai đoạn này nhận các đề xuất và áp dụng tiêu chí đánh giá để xếp hạng các phản hồi.", "isCorrect": true },
        { "text": "Giai đoạn đề nghị là giai đoạn thứ hai của vòng đời hợp đồng và được thực hiện trong quy trình Lập kế hoạch Mua sắm. Người mua chuẩn bị SOW trong giai đoạn này.","isCorrect": false }
      ]
    }
  ]
},
{
  "id": 10,
  "title": "Chapter 10",
  "questions": [
    {
      "question": "Bạn là quản lý dự án cho một công ty marketing quốc tế. Bạn sẵn sàng phân công tài nguyên cho dự án mới bằng hệ thống ủy quyền công việc. Điều nào sau đây không đúng?",
      "answers": [
        { "text": "Hệ thống ủy quyền công việc làm rõ và khởi xướng công việc cho mỗi gói công việc.", "isCorrect": false },
        { "text": "Hệ thống ủy quyền công việc là các thủ tục viết sẵn được xác định bởi tổ chức.", "isCorrect": false },
        { "text": "Hệ thống ủy quyền công việc được sử dụng trong suốt các quy trình Thực hiện dự án.", "isCorrect": false },
        { "text": "Hệ thống ủy quyền công việc là một công cụ và kỹ thuật của quy trình Giám sát và Kiểm soát Công việc Dự án.", "isCorrect": true }
      ]
    },
    {
      "question": "Bạn đang làm việc trên dự án và phát hiện một người dùng kinh doanh chịu trách nhiệm kiểm thử sản phẩm chưa hoàn thành hoạt động này. Cô ấy đã viết email yêu cầu một thành viên trong nhóm bạn bỏ hết công việc để hỗ trợ một vấn đề mà có thể tránh được nếu cô ấy hoàn thành kiểm thử. Nhân viên này báo cáo cho một bên liên quan, không phải nhóm dự án. Bạn ước tính dự án có thể không hoàn thành đúng hạn do hoạt động bị bỏ lỡ này. Tất cả những điều sau là đúng, ngoại trừ điều nào?",
      "answers": [
        { "text": "Bạn nên đề xuất hành động khắc phục để đưa hiệu suất dự kiến của dự án trở lại phù hợp với kế hoạch quản lý dự án do việc nhân viên này không hoàn thành hoạt động.", "isCorrect": false },
        { "text": "Bạn nên đề xuất hành động phòng ngừa để giảm khả năng hiệu suất dự án trong tương lai lệch khỏi kế hoạch quản lý dự án do việc nhân viên này không hoàn thành hoạt động.", "isCorrect": true },
        { "text": "Bạn nên đề xuất một yêu cầu thay đổi, là kết quả của quy trình Giám sát và Kiểm soát Công việc Dự án, để đưa hiệu suất dự án trở lại phù hợp với kế hoạch quản lý dự án.", "isCorrect": false },
        { "text": "Bạn có thể phải yêu cầu thay đổi lịch trình dự án do hoạt động bị bỏ lỡ này.", "isCorrect": false }
      ]
    },
    {
      "question": "Phương pháp được ưa thích nhất để giải quyết khiếu nại và tranh chấp theo PMBOK® Guide là gì?",
      "answers": [
        { "text": "Trọng tài", "isCorrect": false },
        { "text": "Hợp tác", "isCorrect": false },
        { "text": "ADR (Giải quyết tranh chấp thay thế)", "isCorrect": false },
        { "text": "Đàm phán", "isCorrect": true }
      ]
    },
    {
      "question": "Tùy chọn nào bao gồm tất cả công cụ và kỹ thuật của quy trình Quản lý Mua sắm?",
      "answers": [
        { "text": "Hệ thống kiểm soát thay đổi hợp đồng, chuyên gia đánh giá, kiểm tra và kiểm toán, báo cáo hiệu suất, hệ thống thanh toán, quản lý khiếu nại, và hệ thống quản lý hồ sơ.", "isCorrect": false },
        { "text": "Hệ thống kiểm soát thay đổi hợp đồng, đánh giá hiệu suất mua sắm, kiểm tra và kiểm toán, báo cáo hiệu suất, hệ thống thanh toán, quản lý khiếu nại, hệ thống quản lý cấu hình, và hệ thống quản lý hồ sơ.", "isCorrect": false },
        { "text": "Hệ thống kiểm soát thay đổi hợp đồng, chuyên gia đánh giá, kiểm tra và kiểm toán, báo cáo hiệu suất, hệ thống thanh toán, quản lý khiếu nại, hệ thống quản lý cấu hình, và hệ thống quản lý hồ sơ.", "isCorrect": false },
        { "text": "Hệ thống kiểm soát thay đổi hợp đồng, đánh giá hiệu suất mua sắm, kiểm tra và kiểm toán, báo cáo hiệu suất, hệ thống thanh toán, quản lý khiếu nại, và hệ thống quản lý hồ sơ.", "isCorrect": true }
      ]
    },
    {
      "question": "Bạn là quản lý dự án cho một công ty kỹ thuật. Công ty bạn trúng thầu để lắp đặt đèn điều tiết lưu lượng trên một số lối vào cao tốc. Bạn đã thuê lại một phần dự án cho công ty khác. Hiệu suất của nhà thầu phụ không đáp ứng yêu cầu hợp đồng. Điều nào sau đây không phải là lựa chọn hợp lệ?",
      "answers": [
        { "text": "Ghi lại hiệu suất kém bằng văn bản và gửi cho nhà thầu phụ.", "isCorrect": false },
        { "text": "Chấm dứt hợp đồng do hiệu suất kém và nộp yêu cầu thay đổi thông qua Quản lý Mua sắm.", "isCorrect": false },
        { "text": "Nộp yêu cầu thay đổi thông qua Quản lý Mua sắm yêu cầu nhà thầu phụ tuân thủ các điều khoản hợp đồng.", "isCorrect": true },
        { "text": "Đồng ý gặp nhà thầu phụ để xem liệu có thể đạt giải pháp thỏa đáng không.", "isCorrect": false }
      ]
    },
    {
      "question": "Quy trình Quản lý Mua sắm gắn kết chặt chẽ với tất cả các quy trình sau, ngoại trừ:",
      "answers": [
        { "text": "Hướng dẫn và Quản lý Thực hiện Dự án", "isCorrect": false },
        { "text": "Thực hiện Đảm bảo Chất lượng", "isCorrect": true },
        { "text": "Kiểm soát Thay đổi Tích hợp", "isCorrect": false },
        { "text": "Báo cáo Hiệu suất", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn đang tổ chức một cuộc họp tình trạng định kỳ cho dự án. Tất cả các điều sau là đúng về cuộc họp tình trạng, ngoại trừ:",
      "answers": [
        { "text": "Cuộc họp tình trạng là một loại giao tiếp tương tác.", "isCorrect": true },
        { "text": "Cuộc họp tình trạng là một loại phương pháp giao tiếp, là công cụ và kỹ thuật của quy trình Báo cáo Hiệu suất.", "isCorrect": false },
        { "text": "Cuộc họp tình trạng là cách trao đổi thông tin chính thức và cập nhật tình trạng dự án cho các bên liên quan.", "isCorrect": false },
        { "text": "Cuộc họp tình trạng nên được tổ chức xuyên suốt dự án theo các khoảng thời gian định kỳ.", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn đang thực hiện các hành động như phân tích hiệu suất trong quá khứ, đánh giá tình trạng hiện tại của rủi ro và vấn đề, mô tả công việc hoàn thành trong giai đoạn này, và tóm tắt các thay đổi được phê duyệt trong giai đoạn này. Quy trình nào bạn đang thực hiện?",
      "answers": [
        { "text": "Báo cáo Hiệu suất", "isCorrect": true },
        { "text": "Kiểm soát Thay đổi Tích hợp", "isCorrect": false },
        { "text": "Giám sát và Kiểm soát Công việc Dự án", "isCorrect": false },
        { "text": "Quản lý Mua sắm", "isCorrect": false }
      ]
    },
    {
      "question": "Tất cả các công cụ và kỹ thuật của quy trình Báo cáo Hiệu suất, ngoại trừ:",
      "answers": [
        { "text": "Hệ thống quản lý hồ sơ", "isCorrect": true },
        { "text": "Phương pháp giao tiếp", "isCorrect": false },
        { "text": "Phân tích sai lệch", "isCorrect": false },
        { "text": "Phương pháp dự báo", "isCorrect": false }
      ]
    },
    {
      "question": "Phương pháp Delphi, dự báo công nghệ, và dự báo theo tương tự là ví dụ thuộc loại phương pháp dự báo nào?",
      "answers": [
        { "text": "Dãy thời gian", "isCorrect": false },
        { "text": "Phán đoán", "isCorrect": true },
        { "text": "Nhân quả", "isCorrect": false },
        { "text": "Kinh tế học", "isCorrect": false }
      ]
    },
    {
      "question": "Dự án của bạn đang tiến triển như kế hoạch. Nhóm dự án đã tạo ra bản demo mà đội bán hàng sẽ sử dụng khi thuyết trình cho khách hàng tiềm năng. Bạn sẽ làm gì trong cuộc họp tình trạng dự án với các bên liên quan tiếp theo? Chọn câu trả lời tốt nhất.",
      "answers": [
        { "text": "Trình chiếu bản demo cho các bên liên quan và nhận sự chấp thuận và ký xác nhận.", "isCorrect": false },
        { "text": "Báo cáo tiến độ của bản demo và ghi chú rằng đây là nhiệm vụ đã hoàn thành.", "isCorrect": true },
        { "text": "Xem xét tài liệu kỹ thuật của bản demo và nhận sự chấp thuận và ký xác nhận.", "isCorrect": false },
        { "text": "Báo cáo rằng bản demo đã tạo ra yêu cầu thay đổi đã được ghi chép trong hệ thống kiểm soát thay đổi.", "isCorrect": false }
      ]
    },
    {
      "question": "Tất cả các phát biểu sau về dự báo đều đúng, ngoại trừ:",
      "answers": [
        { "text": "Dự báo dự đoán hiệu suất dự án trong tương lai dựa trên hiệu suất thực tế đến thời điểm hiện tại.", "isCorrect": false },
        { "text": "Dự báo là công cụ và kỹ thuật của quy trình Giám sát và Kiểm soát Công việc Dự án.", "isCorrect": true },
        { "text": "Phương pháp nhân quả/kinh tế học và phương pháp phán đoán là hai loại phương pháp dự báo.", "isCorrect": false },
        { "text": "Phương pháp dãy thời gian là một loại phương pháp dự báo.", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn là quản lý dự án cho Bluebird Technologies. Bluebird viết các ứng dụng thanh toán tùy chỉnh cho nhiều ngành. Một thay đổi lịch trình đã được yêu cầu. Bạn biết rằng thay đổi từ quan điểm Thực hiện Kiểm soát Thay đổi Tích hợp liên quan đến tất cả các điều sau, ngoại trừ:",
      "answers": [
        { "text": "Ảnh hưởng các yếu tố bỏ qua quy trình kiểm soát thay đổi", "isCorrect": false },
        { "text": "Phát hành yêu cầu thay đổi", "isCorrect": true },
        { "text": "Xem xét thay đổi", "isCorrect": false },
        { "text": "Duy trì tính toàn vẹn của các cơ sở", "isCorrect": false }
      ]
    },
    {
      "question": "Bạn là quản lý dự án cho Bluebird Technologies. Một người dùng của bạn yêu cầu bằng miệng thay đổi một màn hình. Bạn giải thích rằng thay đổi phải thông qua hệ thống kiểm soát thay đổi, một phần của hệ thống quản lý cấu hình. Bạn giải thích rằng hệ thống kiểm soát thay đổi thực hiện tất cả các điều sau, ngoại trừ:",
      "answers": [
        { "text": "Ghi lại thủ tục cho yêu cầu thay đổi", "isCorrect": false },
        { "text": "Theo dõi trạng thái các yêu cầu thay đổi", "isCorrect": false },
        { "text": "Mô tả tác động quản lý của thay đổi", "isCorrect": false },
        { "text": "Xác định xem thay đổi được chấp thuận hay từ chối", "isCorrect": true }
      ]
    },
    {
      "question": "Bạn là quản lý dự án cho Star Light Strings. Dự án mới yêu cầu một thay đổi. Bạn đã ghi lại đặc điểm và chức năng của sản phẩm bằng công cụ và kỹ thuật nào?",
      "answers": [
        { "text": "Hệ thống kiểm soát thay đổi", "isCorrect": false },
        { "text": "Hành động khắc phục", "isCorrect": false },
        { "text": "Quản lý cấu hình", "isCorrect": true },
        { "text": "Cập nhật kế hoạch quản lý dự án", "isCorrect": false }
      ]
    },
    {
      "question": "Một quản lý đơn vị kinh doanh gửi một thay đổi thông qua hệ thống kiểm soát thay đổi sử dụng CCB. Điều nào sau đây đúng về CCB?",
      "answers": [
        { "text": "CCB mô tả cách quản lý các yêu cầu thay đổi.", "isCorrect": false },
        { "text": "CCB yêu cầu tất cả yêu cầu thay đổi phải bằng văn bản.", "isCorrect": false },
        { "text": "CCB phê duyệt hoặc từ chối yêu cầu thay đổi.", "isCorrect": true },
        { "text": "CCB yêu cầu cập nhật kế hoạch quản lý phù hợp.", "isCorrect": false }
      ]
    },
    {
      "question": "Tất cả các hoạt động của hệ thống quản lý cấu hình, ngoại trừ:",
      "answers": [
        { "text": "Phân tích sai lệch", "isCorrect": true },
        { "text": "Xác định", "isCorrect": false },
        { "text": "Kế toán trạng thái", "isCorrect": false },
        { "text": "Xác minh và kiểm toán", "isCorrect": false }
      ]
    },
    {
      "question": "Theo PMBOK® Guide, hệ thống nào quản lý trung tâm các thay đổi và cơ sở dữ liệu được phê duyệt trong dự án?",
      "answers": [
        { "text": "Hệ thống quản lý hồ sơ", "isCorrect": false },
        { "text": "Hệ thống kiểm soát thay đổi", "isCorrect": false },
        { "text": "Hệ thống ủy quyền công việc", "isCorrect": false },
        { "text": "Hệ thống quản lý cấu hình", "isCorrect": true }
      ]
    },
    {
      "question": "Bạn đang thực hiện các hoạt động: so sánh hiệu suất thực tế với kế hoạch dự án, đánh giá hiệu suất để xác định nếu cần hành động khắc phục, xác định rủi ro mới, cung cấp dự báo cập nhật chi phí và lịch trình, và giám sát thực hiện các thay đổi được phê duyệt. Bạn đang ở quy trình nào?",
      "answers": [
        { "text": "Thực hiện Kiểm soát Thay đổi Tích hợp", "isCorrect": false },
        { "text": "Báo cáo Hiệu suất", "isCorrect": false },
        { "text": "Giám sát và Kiểm soát Công việc Dự án", "isCorrect": true },
        { "text": "Giám sát và Kiểm soát Rủi ro", "isCorrect": false }
      ]
    },
    {
      "question": "Tất cả các từ viết tắt cho các hội đồng khác thực hiện cùng chức năng với CCB, ngoại trừ:",
      "answers": [
        { "text": "TAB", "isCorrect": false },
        { "text": "TRB", "isCorrect": false },
        { "text": "ARB", "isCorrect": true },
        { "text": "ERB", "isCorrect": false }
      ]
    }
  ]
}
];
