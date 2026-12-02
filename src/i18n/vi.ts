
import type { Dict } from './en'

export const vi: Dict = {
  placeholder: 'Sẽ bổ sung',

  nav: {
    about: 'Giới thiệu',
    skills: 'Kỹ năng',
    projects: 'Dự án',
    education: 'Học vấn',
    experience: 'Kinh nghiệm',
    interests: 'Định hướng',
    contact: 'Liên hệ',
  },

  hero: {
    role: 'Sinh viên Công nghệ thông tin · Đại học Kinh tế Quốc dân, Hà Nội',
    headline: 'Học cách xây dựng hệ thống hữu ích.',
    intro: 'Tôi là sinh viên năm ba ngành Công nghệ thông tin, đang tìm kiếm cơ hội thực tập trong lĩnh vực CNTT. Tôi quan tâm đến phát triển phần mềm, dữ liệu và cơ sở dữ liệu, công nghệ kinh doanh và ERP, cũng như phân tích hệ thống.',
    viewProjects: 'Xem dự án',
    contact: 'Liên hệ',
    cvSoon: 'CV — sắp có',
    portraitAlt: 'Ảnh chân dung của Tong My An',
    facts: {
      university: 'Trường',
      major: 'Ngành',
      year: 'Năm học',
      location: 'Địa điểm',
      objective: 'Mục tiêu',
    },
  },

  about: {
    title: 'Giới thiệu',
    body: [
      'Tôi là sinh viên năm ba ngành Công nghệ thông tin tại Đại học Kinh tế Quốc dân (NEU), Hà Nội, Việt Nam. Tôi quan tâm đến phát triển phần mềm, dữ liệu và cơ sở dữ liệu, công nghệ kinh doanh và ERP, cùng phân tích hệ thống.',
      'Tôi đang tìm một kỳ thực tập CNTT để vận dụng kiến thức đã học, tích lũy kinh nghiệm thực tế và phát triển kỹ năng nghề nghiệp. Đến nay, kinh nghiệm của tôi đến từ các dự án ở trường và công việc gia sư.',
    ],
  },

  skills: {
    title: 'Kỹ năng chuyên môn',
    intro: 'Các công nghệ tôi đã sử dụng trong dự án học tập.',
    groups: {
      languages: 'Ngôn ngữ lập trình',
      frameworks: 'Framework và thư viện',
      databases: 'Cơ sở dữ liệu',
      web: 'Công nghệ web',
    },
  },

  projects: {
    title: 'Dự án học tập tiêu biểu',
    intro: 'Một dự án nhóm trong quá trình học tại trường đại học.',
    open: 'Xem chi tiết',
    back: 'Tất cả dự án',
    academic: 'Dự án học tập',
    group: 'Dự án nhóm',

    labels: {
      overview: 'Tổng quan dự án',
      features: 'Chức năng của dự án (cả nhóm)',
      contributions: 'Phần đóng góp của tôi',
      contribIntro: 'Phần việc của tôi trong dự án nhóm, chủ yếu liên quan đến cơ sở dữ liệu.',
      stack: 'Công nghệ',
      links: 'Liên kết',
      repo: 'Mã nguồn',
      demo: 'Bản demo',
      status: 'Trạng thái',
      type: 'Loại',
    },

    notFound: 'Không tìm thấy dự án.',

    items: {
      'neu-store': {
        title: 'NEU STORE',
        type: 'Dự án học tập về phát triển web',
        summary: 'Ứng dụng web thương mại điện tử mô phỏng cửa hàng trực tuyến chính thức của Đại học Kinh tế Quốc dân.',
        overview: 'NEU STORE là ứng dụng web thương mại điện tử do một nhóm sinh viên phát triển trong khuôn khổ học tập, mô phỏng cửa hàng trực tuyến chính thức của Đại học Kinh tế Quốc dân với các sản phẩm như đồng phục, giáo trình và quà lưu niệm.',

        features: [
          'Đăng ký, đăng nhập và quản lý hồ sơ người dùng.',
          'Xem, tìm kiếm, lọc sản phẩm và xem chi tiết sản phẩm.',
          'Quản lý giỏ hàng.',
          'Đặt hàng và xem lịch sử đơn hàng.',
          'Hủy đơn hàng theo các điều kiện áp dụng.',
          'Quản trị viên quản lý sản phẩm, danh mục, khách hàng và đơn hàng.',
          'Quản lý tồn kho và trạng thái đơn hàng.',
        ],

        contributions: [
          'Tham gia phân tích và thiết kế cơ sở dữ liệu cùng các thành viên trong nhóm, góp phần xác định các thực thể, thuộc tính và mối quan hệ.',
          'Góp phần thiết kế các bảng dữ liệu, bao gồm khóa chính và các quan hệ khóa ngoại.',
          'Sử dụng SQL và SQLAlchemy để triển khai các thao tác liên quan đến cơ sở dữ liệu trong ứng dụng.',
          'Phối hợp với nhóm xây dựng cấu trúc cơ sở dữ liệu cho hệ thống thương mại điện tử.',
          'Trực tiếp thuyết trình phần nội dung được phân công trước giảng viên, trình bày các chức năng liên quan của hệ thống và nội dung triển khai dự án.',
        ],
      },
    },
  },

  education: {
    title: 'Học vấn',
    degree: 'Công nghệ thông tin (sinh viên năm ba)',
    school: 'Đại học Kinh tế Quốc dân (NEU), Hà Nội, Việt Nam',
  },

  experience: {
  title: 'Kinh nghiệm',
  items: {
    tutoring: {
      role: 'Gia sư tiếng Anh và Toán',
      text: 'Có kinh nghiệm dạy kèm tiếng Anh và Toán cho học sinh tiểu học và THCS bằng cả tiếng Việt và tiếng Anh. Giảng dạy Toán bằng tiếng Anh, giải thích các khái niệm và hướng dẫn học sinh giải bài tập bằng tiếng Anh. Chủ động chuẩn bị tài liệu phù hợp, thiết kế bài tập, theo dõi tiến độ học tập và điều chỉnh phương pháp giảng dạy theo nhu cầu của học sinh.'
    }
  }
},

  interests: {
    title: 'Định hướng nghề nghiệp',
    intro: 'Những lĩnh vực tôi muốn tìm hiểu qua kỳ thực tập.',
    items: [
      {
        title: 'Phát triển phần mềm',
        text: 'Xây dựng ứng dụng web, như trong NEU STORE.',
      },
      {
        title: 'Dữ liệu và cơ sở dữ liệu',
        text: 'Thiết kế và truy vấn dữ liệu có cấu trúc.',
      },
      {
        title: 'Công nghệ kinh doanh và ERP',
        text: 'Cách phần mềm hỗ trợ quy trình kinh doanh.',
      },
      {
        title: 'Phân tích hệ thống',
        text: 'Tìm hiểu yêu cầu và thiết kế hệ thống.',
      },
    ],
  },

  contact: {
    title: 'Liên hệ',
    intro: 'Tôi sẵn sàng đón nhận các cơ hội thực tập trong lĩnh vực CNTT.',
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },

  cv: {
    title: 'Hồ sơ ứng tuyển',
    en: 'CV tiếng Anh',
    vi: 'CV tiếng Việt',
    soon: 'Sắp có',
    view: 'Xem CV',
    download: 'Tải CV',
  },

  footer: {
    note: 'Xây dựng bằng React và TypeScript.',
  },
}
