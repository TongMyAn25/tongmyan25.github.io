import type { Dict } from './en'

export const vi: Dict = {
  placeholder: 'Sẽ bổ sung',
  nav: { about: 'Giới thiệu', skills: 'Kỹ năng', projects: 'Dự án', education: 'Học vấn', experience: 'Kinh nghiệm', interests: 'Định hướng', contact: 'Liên hệ' },
  hero: {
    role: 'Sinh viên Công nghệ thông tin · Đại học Kinh tế Quốc dân, Hà Nội',
    headline: 'Học cách xây dựng những hệ thống hữu ích.',
    intro: 'Tôi là sinh viên năm ba ngành Công nghệ thông tin, đang tìm kiếm cơ hội thực tập trong lĩnh vực CNTT. Tôi quan tâm đến phát triển phần mềm, dữ liệu và cơ sở dữ liệu, công nghệ kinh doanh và ERP, cũng như phân tích hệ thống.',
    viewProjects: 'Xem dự án', contact: 'Liên hệ', cvSoon: 'CV — sắp có',
    portraitAlt: 'Ảnh chân dung của Tong My An',
    facts: { university: 'Trường', major: 'Ngành', year: 'Năm học', location: 'Địa điểm', objective: 'Mục tiêu' },
  },
  about: {
    title: 'Giới thiệu',
    body: [
      'Tôi là sinh viên năm ba ngành Công nghệ thông tin tại Đại học Kinh tế Quốc dân (NEU), Hà Nội, Việt Nam. Tôi quan tâm đến phát triển phần mềm, dữ liệu và cơ sở dữ liệu, công nghệ kinh doanh và ERP, cùng phân tích hệ thống.',
      'Tôi đang tìm kiếm cơ hội thực tập CNTT để vận dụng kiến thức đã học, tích lũy kinh nghiệm thực tế và phát triển kỹ năng nghề nghiệp. Kinh nghiệm của tôi đến từ các dự án học tập, website portfolio cá nhân và công việc gia sư tiếng Anh, Toán.',
    ],
  },
  skills: {
    title: 'Kỹ năng chuyên môn',
    intro: 'Các công nghệ và công cụ tôi đã sử dụng trong học tập và dự án cá nhân.',
    groups: { languages: 'Ngôn ngữ lập trình', frameworks: 'Framework và thư viện', databases: 'Cơ sở dữ liệu', web: 'Công nghệ web và công cụ' },
  },
  projects: {
    title: 'Dự án',
    intro: 'Các dự án nhóm trong học tập và website portfolio cá nhân.',
    open: 'Xem chi tiết', back: 'Tất cả dự án', academic: 'Dự án học tập', group: 'Dự án nhóm', personal: 'Dự án cá nhân',
    labels: {
      overview: 'Tổng quan dự án', features: 'Phạm vi dự án', contributions: 'Phần đóng góp của tôi',
      contribIntro: 'Các công việc và nhiệm vụ tôi đảm nhận trong dự án.',
      stack: 'Công nghệ và công cụ', links: 'Liên kết', repo: 'Mã nguồn', demo: 'Website', status: 'Loại dự án', type: 'Hình thức',
    },
    notFound: 'Không tìm thấy dự án.',
    items: {
      'neu-store': {
        title: 'NEU STORE',
        type: 'Dự án học tập về phát triển web',
        summary: 'Ứng dụng web thương mại điện tử do nhóm phát triển, mô phỏng cửa hàng trực tuyến bán sản phẩm của Đại học Kinh tế Quốc dân.',
        overview: 'NEU STORE là ứng dụng web thương mại điện tử được phát triển theo nhóm trong khuôn khổ học tập. Dự án mô phỏng cửa hàng trực tuyến bán các sản phẩm của Đại học Kinh tế Quốc dân như đồng phục, giáo trình và quà lưu niệm.',
        features: [
          'Đăng ký, đăng nhập và quản lý hồ sơ người dùng.',
          'Xem, tìm kiếm, lọc và xem chi tiết sản phẩm.',
          'Quản lý giỏ hàng và đặt hàng.',
          'Xem lịch sử và hủy đơn hàng theo điều kiện áp dụng.',
          'Quản trị viên quản lý sản phẩm, danh mục, khách hàng và đơn hàng.',
          'Quản lý tồn kho và trạng thái đơn hàng.',
        ],
        contributions: [
          'Tham gia phân tích và thiết kế cơ sở dữ liệu cùng nhóm, góp phần xác định thực thể, thuộc tính và mối quan hệ.',
          'Góp phần thiết kế các bảng dữ liệu, bao gồm khóa chính và quan hệ khóa ngoại.',
          'Sử dụng SQL và SQLAlchemy để thực hiện các thao tác liên quan đến cơ sở dữ liệu trong ứng dụng.',
          'Phối hợp với các thành viên xây dựng cấu trúc cơ sở dữ liệu cho hệ thống thương mại điện tử.',
          'Trực tiếp thuyết trình phần nội dung được phân công trước giảng viên, trình bày các chức năng liên quan và nội dung triển khai dự án.',
        ],
      },
      'blood-donation-system': {
        title: 'Hệ thống quản lý hiến máu dành cho sinh viên',
        type: 'Dự án học tập về phân tích và thiết kế hệ thống',
        summary: 'Dự án nhóm khảo sát nhu cầu hiến máu của sinh viên và xây dựng phương án thiết kế hệ thống quản lý tại Hà Nội.',
        overview: 'Dự án tập trung phân tích yêu cầu đối với hệ thống quản lý hiến máu dành cho sinh viên trên địa bàn Hà Nội. Nhóm thực hiện khảo sát, tìm hiểu nhu cầu và khó khăn của sinh viên, sau đó xây dựng tài liệu phân tích và thiết kế hệ thống. Các công nghệ được liệt kê là nội dung nghiên cứu hoặc đề xuất trong phương án thiết kế, không phải một ứng dụng hoàn chỉnh đã triển khai.',
        features: [
          'Khảo sát và phân tích nhu cầu, khó khăn của sinh viên liên quan đến hoạt động hiến máu.',
          'Tổng hợp yêu cầu chức năng và quy trình hoạt động dự kiến của hệ thống.',
          'Phân tích và thiết kế hệ thống bằng UML.',
          'Xây dựng ý tưởng giao diện trên Figma để minh họa hệ thống đề xuất.',
        ],
        contributions: [
          'Tham gia mô tả bài toán và xây dựng phiếu khảo sát dành cho sinh viên.',
          'Thu thập và tổng hợp 31 phản hồi khảo sát hợp lệ.',
          'Phân tích nhu cầu và những khó khăn của sinh viên khi tham gia hiến máu.',
          'Phối hợp với nhóm hoàn thiện báo cáo phân tích và thiết kế hệ thống.',
        ],
      },
      'personal-portfolio': {
        title: 'Website Portfolio cá nhân',
        type: 'Dự án cá nhân về phát triển web',
        summary: 'Website portfolio song ngữ Anh–Việt được xây dựng bằng React, TypeScript và triển khai qua GitHub Pages.',
        overview: 'Website portfolio cá nhân giới thiệu thông tin, kỹ năng chuyên môn, các dự án học tập và kinh nghiệm gia sư. Website hỗ trợ tiếng Anh và tiếng Việt, được triển khai thông qua GitHub Actions lên GitHub Pages.',
        features: [
          'Nội dung song ngữ Anh và Việt, có chức năng chuyển đổi ngôn ngữ.',
          'Giao diện tương thích với máy tính và thiết bị di động.',
          'Các trang trình bày thông tin chi tiết của từng dự án.',
          'Liên kết xem và tải CV tiếng Anh, tiếng Việt.',
          'Tự động build và deploy bằng GitHub Actions.',
        ],
        contributions: [
          'Tự xây dựng website bằng React, TypeScript và Vite.',
          'Phát triển các thành phần giao diện có thể tái sử dụng và tổ chức nội dung cho hai ngôn ngữ.',
          'Tách riêng dữ liệu thông tin cá nhân, dự án và kinh nghiệm để thuận tiện cập nhật.',
          'Quản lý mã nguồn bằng Git, GitHub và cấu hình triển khai website qua GitHub Pages.',
        ],
      },
    },
  },
  education: { title: 'Học vấn', degree: 'Công nghệ thông tin và Chuyển đổi số (Chương trình Chất lượng cao)', school: 'Đại học Kinh tế Quốc dân (NEU), Hà Nội, Việt Nam · 2024–Nay' },
  experience: {
    title: 'Kinh nghiệm',
    items: {
      tutoring: {
        role: 'Gia sư tiếng Anh và Toán',
        text: 'Có kinh nghiệm dạy kèm tiếng Anh và Toán cho học sinh tiểu học và THCS bằng cả tiếng Việt và tiếng Anh. Giảng dạy Toán bằng tiếng Anh, giải thích các khái niệm và hướng dẫn học sinh giải bài tập. Chủ động chuẩn bị tài liệu, thiết kế bài tập, theo dõi tiến độ và điều chỉnh phương pháp giảng dạy theo nhu cầu của học sinh.',
      },
    },
  },
  interests: {
    title: 'Định hướng nghề nghiệp',
    intro: 'Những lĩnh vực tôi muốn tìm hiểu qua kỳ thực tập.',
    items: [
      { title: 'Phát triển phần mềm', text: 'Xây dựng và cải tiến các ứng dụng web.' },
      { title: 'Dữ liệu và cơ sở dữ liệu', text: 'Làm việc với dữ liệu có cấu trúc và hệ quản trị cơ sở dữ liệu.' },
      { title: 'Công nghệ kinh doanh và ERP', text: 'Tìm hiểu cách phần mềm hỗ trợ quy trình kinh doanh.' },
      { title: 'Phân tích hệ thống', text: 'Tìm hiểu yêu cầu và thiết kế hệ thống.' },
    ],
  },
  contact: { title: 'Liên hệ', intro: 'Tôi sẵn sàng đón nhận các cơ hội thực tập trong lĩnh vực CNTT.', email: 'Email', linkedin: 'LinkedIn', github: 'GitHub' },
  cv: { title: 'Hồ sơ ứng tuyển', en: 'CV tiếng Anh', vi: 'CV tiếng Việt', soon: 'Sắp có', view: 'Xem CV', download: 'Tải CV' },
  footer: { note: 'Xây dựng bằng React và TypeScript.' },
}
