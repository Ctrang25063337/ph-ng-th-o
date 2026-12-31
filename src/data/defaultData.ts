import {
  AcademicBarMetric,
  ProfileData,
  ProjectItem,
  RadarMetric,
  ReflectionData,
  ToolItem,
} from '../types';

export const DEFAULT_PROFILE: ProfileData = {
  name: 'Tạ Phương Thảo',
  studentId: '25063313',
  major: 'Luật Kinh Doanh',
  universityShort: 'Trường ĐH Luật, ĐHQGHN',
  universityFull: 'Trường Đại học Luật, Đại học Quốc gia Hà Nội',
  courseName: 'Nhập môn Công nghệ số và Trí tuệ Nhân tạo',
  courseCode: 'VNU1001',
  classCode: 'QHL4',
  sealChar: 'PT',
  welcomeLead:
    'Chào mừng bạn đến với Digital Portfolio của Phương Thảo. Đây là nơi tổng hợp toàn bộ 6 bài thực hành học phần **Nhập môn Công nghệ số và Trí tuệ Nhân tạo (VNU1001 QHL4)**, sắp xếp rõ ràng kèm đầy đủ nội dung báo cáo và ảnh chụp minh chứng sắc nét.',
  aboutParagraph:
    'Em là Tạ Phương Thảo (MSV: 25063313), sinh viên ngành Luật Kinh Doanh, Trường Đại học Luật, Đại học Quốc gia Hà Nội. Trong quá trình học tập và nghiên cứu pháp lý, em chú trọng kết hợp kỹ năng tra cứu văn bản quy phạm, tư duy phản biện độc lập với các công cụ số và trí tuệ nhân tạo có trách nhiệm.',
  learningGoalsIntro: 'Ba mục tiêu cụ thể em đặt ra cho học phần này:',
  learningGoals: [
    'Làm chủ kỹ năng quản lý tệp tin, thư mục và khai thác hiệu quả công cụ cộng tác trực tuyến cho dự án nhóm môn Luật.',
    'Rèn thói quen tìm kiếm, kiểm chứng thông tin học thuật pháp lý từ nguồn uy tín (Google Scholar, SSRN, cơ sở dữ liệu VBQPPL, Án lệ gốc).',
    'Ứng dụng AI tạo sinh (ChatGPT, DALL-E, Canva AI) một cách minh bạch, sáng tạo nhưng luôn giữ vững liêm chính học thuật.',
  ],
  longTermDirection:
    'Kết hợp nền tảng khoa học pháp lý với năng lực số và tư duy phản biện để làm chủ công nghệ trong học tập, nghiên cứu và hành nghề luật trong kỷ nguyên số.',
  portfolioPurposeParagraph:
    'Website này được em tạo ra để lưu trữ quá trình rèn luyện, minh chứng cho các kỹ năng số đã học và là tấm gương phản chiếu sự phát triển của bản thân qua từng bài học.\nLàm chủ các thao tác quản lý dữ liệu trên hệ điều hành Windows.\nThiết kế và xây dựng cấu trúc thư mục khoa học, nhất quán để tối ưu hóa việc lưu trữ và tìm kiếm tài liệu học tập.\nNâng cao nhận thức về an toàn dữ liệu và các rủi ro hệ thống.',
};

export const RADAR_METRICS: RadarMetric[] = [
  {
    labelLines: ['Quản lý dữ liệu'],
    value: 92,
    weekCode: '01',
    projectId: 'bai-1',
    description: 'Thành thạo 12 bước tạo, đổi tên, sao chép, di chuyển, xóa và khôi phục tệp/thư mục trên Windows.',
  },
  {
    labelLines: ['Tìm kiếm &', 'đánh giá học thuật'],
    value: 93,
    weekCode: '02',
    projectId: 'bai-2',
    description: 'Thu thập và xếp hạng độ tin cậy 12 tài liệu pháp lý về Smart Contracts từ Google Scholar, SSRN, VBQPPL.',
  },
  {
    labelLines: ['Prompt', 'engineering'],
    value: 90,
    weekCode: '03',
    projectId: 'bai-3',
    description: 'Thiết kế và đối sánh 9 phiên bản prompt (Cơ bản – Cải tiến – Nâng cao) cho 3 tác vụ Luật Kinh Doanh.',
  },
  {
    labelLines: ['Cộng tác trực tuyến'],
    value: 88,
    weekCode: '04',
    projectId: 'bai-4',
    description: 'Điều phối dự án nhóm môn Luật Dân sự với Trello, Google Docs, Google Drive và Google Meet.',
  },
  {
    labelLines: ['Ứng dụng AI', 'tạo sinh'],
    value: 89,
    weekCode: '05',
    projectId: 'bai-5',
    description: 'Phối hợp ChatGPT, DALL-E và Canva AI thiết kế infographic “5 Rủi Ro Pháp Lý Doanh Nghiệp”.',
  },
  {
    labelLines: ['Liêm chính', 'học thuật'],
    value: 96,
    weekCode: '06',
    projectId: 'bai-6',
    description: 'Thực hành Human-in-the-loop, kiểm chứng Án lệ 08/2016/AL và thiết lập 5 nguyên tắc dùng AI.',
  },
];

export const ACADEMIC_BARS: AcademicBarMetric[] = [
  {
    label: 'Tư duy phản biện pháp lý',
    value: 92,
    barClass: 'bg-[#E1669B] dark:bg-[#F289B5]',
    note: 'Phát hiện lỗi ảo giác (hallucination) của AI khi tóm tắt án lệ và chủ động lập luận độc lập.',
  },
  {
    label: 'Biên tập & kiểm chứng nguồn',
    value: 93,
    barClass: 'bg-[#F29FBD] dark:bg-[#F9B4CE]',
    note: 'Đối chiếu trực tiếp BLDS 2015, BLHS 2015, Luật Giao dịch điện tử 2023 và congbobanan.toaan.gov.vn.',
  },
  {
    label: 'Liêm chính học thuật',
    value: 96,
    barClass: 'bg-[#E3AE53] dark:bg-[#F2C46D]',
    note: 'Tuân thủ quy định của ĐHQGHN & Trường ĐH Luật, minh bạch việc sử dụng công cụ AI và trích dẫn APA.',
  },
  {
    label: 'Trình bày & thiết kế nội dung số',
    value: 88,
    barClass: 'bg-[#C482D6] dark:bg-[#D6A0E8]',
    note: 'Tổ chức báo cáo mạch lạc, xây dựng infographic trực quan và biên tập hình ảnh sắc nét.',
  },
];

export const TOOLS_USED: ToolItem[] = [
  { name: 'Windows File Explorer', projectId: 'bai-1', weekCode: '01' },
  { name: 'Google Scholar', projectId: 'bai-2', weekCode: '02' },
  { name: 'SSRN', projectId: 'bai-2', weekCode: '02' },
  { name: 'Microsoft Academic', projectId: 'bai-2', weekCode: '02' },
  { name: 'ChatGPT', projectId: 'bai-3', weekCode: '03' },
  { name: 'Trello', projectId: 'bai-4', weekCode: '04' },
  { name: 'Google Docs', projectId: 'bai-4', weekCode: '04' },
  { name: 'Google Drive', projectId: 'bai-4', weekCode: '04' },
  { name: 'Google Meet', projectId: 'bai-4', weekCode: '04' },
  { name: 'DALL-E', projectId: 'bai-5', weekCode: '05' },
  { name: 'Canva AI', projectId: 'bai-5', weekCode: '05' },
  { name: 'Cổng công bố bản án', projectId: 'bai-6', weekCode: '06' },
];

export const PORTFOLIO_COUNTS = {
  academicSources: 12,
  promptExperiments: 17,
};

export const DEFAULT_PROJECTS: ProjectItem[] = [
  /* ───────────────────────────── BÀI 01 ───────────────────────────── */
  {
    id: 'bai-1',
    week: 1,
    code: '01',
    shortNavTitle: 'Thao tác cơ bản với tệp tin và thư mục',
    shortCategory: 'Quản lý dữ liệu',
    title: 'Thao tác cơ bản với tệp tin và thư mục trên Windows',
    subtitle:
      'Chủ đề bài thực hành 1.4 — 01. TẠO, ĐỔI TÊN, SAO CHÉP, DI CHUYỂN VÀ XÓA TỆP TIN, THƯ MỤC',
    artKey: 'files',
    coverCaption: '22 ảnh chụp minh chứng sắc nét cho đủ 12 bước thực hành trên Windows',
    objectives: [
      'Rèn luyện kỹ năng tạo, đổi tên, sao chép, di chuyển, xóa tệp tin và thư mục một cách thành thạo trên hệ điều hành Windows (có thể điều chỉnh cho macOS/Linux).',
    ],
    steps: [
      {
        id: 'b1-s1',
        number: '1',
        title: 'Mở File Explorer',
        description:
          'Mở **File Explorer** bằng tổ hợp phím **Windows + E** hoặc nhấp vào biểu tượng thư mục màu vàng trên thanh tác vụ (Taskbar).',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-1/img-01.png',
            caption: 'Thanh tác vụ Windows hiển thị biểu tượng File Explorer (thư mục màu vàng).',
            layout: 'wide',
          },
        ],
      },
      {
        id: 'b1-s2',
        number: '2',
        title: 'Truy cập This PC và ổ đĩa lưu trữ',
        description:
          'Truy cập vào **This PC** và mở một ổ đĩa không phải ổ hệ thống (ví dụ D:, E:) hoặc mở thư mục **Documents** nếu máy tính chỉ có ổ C:.',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-1/img-02.png',
            caption: 'Cây thư mục This PC hiển thị Local Disk (C:) và Network.',
            layout: 'compact',
          },
        ],
      },
      {
        id: 'b1-s3',
        number: '3',
        title: 'Tạo thư mục mới',
        description:
          'Tạo thư mục mới trong **Documents** bằng cách nhấp chuột phải → **New** → **Folder**. Đặt tên thư mục theo cú pháp **ThucHanh_HoTenSinhVien**.',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-1/img-03.png',
            caption: 'Thao tác nhấp chuột phải → New → Folder trong thư mục Documents.',
            layout: 'wide',
          },
        ],
      },
      {
        id: 'b1-s4',
        number: '4',
        title: 'Mở thư mục vừa tạo',
        description:
          'Mở thư mục thực hành vừa tạo bằng cách nhấp đúp chuột trái vào biểu tượng thư mục.',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-1/img-04.png',
            caption: 'Giao diện bên trong thư mục thực hành khi vừa được tạo (trống).',
            layout: 'wide',
          },
        ],
      },
      {
        id: 'b1-s5',
        number: '5',
        title: 'Tạo tệp tin văn bản mới GhiChu.txt',
        description:
          'Nhấp chuột phải vào vùng trống trong thư mục → chọn **New** → **Text Document** và đặt tên tệp là **GhiChu.txt**.',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-1/img-05.png',
            caption: 'Chọn menu chuột phải → New → Text Document để tạo tệp văn bản mới.',
            layout: 'wide',
          },
          {
            src: '/assets/exercises/bai-1/img-06.png',
            caption: 'Tệp văn bản GhiChu.txt đã được tạo thành công trong thư mục thực hành.',
            layout: 'wide',
          },
        ],
      },
      {
        id: 'b1-s6',
        number: '6',
        title: 'Đổi tên tệp GhiChu.txt thành GhiChuQuanTrong.txt',
        description:
          'Nhấp chuột phải vào tệp **GhiChu.txt**, chọn chức năng **Rename** (hoặc nhấn phím **F2**) và đổi tên thành **GhiChuQuanTrong.txt**.',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-1/img-07.png',
            caption: 'Mở menu chuột phải trên tệp GhiChu.txt và chọn lệnh Rename.',
            layout: 'wide',
          },
          {
            src: '/assets/exercises/bai-1/img-08.png',
            caption: 'Tệp đã được đổi tên thành GhiChuQuanTrong.txt (hiển thị loại Text Document, 0 KB).',
            layout: 'wide',
          },
        ],
      },
      {
        id: 'b1-s7',
        number: '7',
        title: 'Tạo thư mục con TaiLieu',
        description:
          'Nhấp chuột phải → **New** → **Folder** bên trong thư mục thực hành và đặt tên thư mục con là **TaiLieu**.',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-1/img-09.png',
            caption: 'Thực hiện thao tác New → Folder để tạo thư mục con mới.',
            layout: 'wide',
          },
          {
            src: '/assets/exercises/bai-1/img-10.png',
            caption: 'Thư mục con TaiLieu hiển thị cùng tệp GhiChuQuanTrong.txt.',
            layout: 'wide',
          },
        ],
      },
      {
        id: 'b1-s8',
        number: '8',
        title: 'Sao chép tệp tin (Ctrl + C / Ctrl + V)',
        description:
          'Chọn tệp **GhiChuQuanTrong.txt** và nhấn **Ctrl + C** (hoặc chuột phải → **Copy**). Sau đó mở thư mục **TaiLieu** và nhấn **Ctrl + V** (hoặc **Paste**) để dán bản sao.',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-1/img-11.png',
            caption: 'Nhấp chuột phải chọn Copy đối với tệp GhiChuQuanTrong.txt.',
            layout: 'wide',
          },
          {
            src: '/assets/exercises/bai-1/img-12.png',
            caption: 'Mở thư mục TaiLieu (đang trống) và mở menu Paste để dán bản sao.',
            layout: 'wide',
          },
          {
            src: '/assets/exercises/bai-1/img-13.png',
            caption: 'Bản sao GhiChuQuanTrong.txt đã xuất hiện bên trong thư mục TaiLieu.',
            layout: 'wide',
          },
        ],
      },
      {
        id: 'b1-s9',
        number: '9',
        title: 'Di chuyển tệp tin (Cut / Ctrl + V)',
        description:
          'Tạo mục mới mang tên **DiChuyen.txt** ở thư mục ngoài, chọn tệp và nhấn **Cut** (Ctrl + X), sau đó mở thư mục **TaiLieu** và nhấn **Ctrl + V** để di chuyển vào trong.',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-1/img-14.png',
            caption: 'Tạo mục mới bên trong thư mục thực hành.',
            layout: 'wide',
          },
          {
            src: '/assets/exercises/bai-1/img-15.png',
            caption: 'Mục DiChuyen.txt đã được tạo ở cấp thư mục ngoài cùng TaiLieu và GhiChuQuanTrong.txt.',
            layout: 'wide',
          },
          {
            src: '/assets/exercises/bai-1/img-16.png',
            caption: 'Nhấp chuột phải chọn Cut đối với DiChuyen.txt.',
            layout: 'wide',
          },
          {
            src: '/assets/exercises/bai-1/img-17.png',
            caption: 'Mở thư mục con TaiLieu và chọn Paste (Ctrl + V) để di chuyển.',
            layout: 'wide',
          },
          {
            src: '/assets/exercises/bai-1/img-18.png',
            caption: 'Kết quả sau khi di chuyển: DiChuyen.txt nằm bên trong thư mục TaiLieu.',
            layout: 'wide',
          },
        ],
      },
      {
        id: 'b1-s10',
        number: '10',
        title: 'Xóa tệp tin vào Thùng rác (Delete)',
        description:
          'Trong thư mục **TaiLieu**, chọn tệp **GhiChuQuanTrong.txt** và nhấn **Delete** (hoặc chuột phải → **Delete**) để chuyển tệp vào Recycle Bin.',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-1/img-19.png',
            caption: 'Chọn Delete trong menu chuột phải để xóa tệp GhiChuQuanTrong.txt trong TaiLieu.',
            layout: 'wide',
          },
        ],
      },
      {
        id: 'b1-s11',
        number: '11',
        title: 'Xóa vĩnh viễn (Shift + Delete)',
        description:
          'Chọn **DiChuyen.txt** và nhấn tổ hợp phím **Shift + Delete** để xóa hoàn toàn mà không đưa vào Thùng rác. Hộp thoại xác nhận xóa vĩnh viễn hiển thị trước khi nhấn **Yes**.',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-1/img-20.png',
            caption: 'Hộp thoại xác nhận xóa vĩnh viễn DiChuyen.txt khi thực hiện Shift + Delete.',
            layout: 'wide',
          },
        ],
      },
      {
        id: 'b1-s12',
        number: '12',
        title: 'Khôi phục tệp từ Thùng rác (Recycle Bin)',
        description:
          'Mở **Recycle Bin**, tìm tệp **GhiChuQuanTrong.txt** đã xóa ở bước 10, nhấp chuột phải và chọn **Restore** để khôi phục tệp về đúng vị trí ban đầu.',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-1/img-21.png',
            caption: 'Trong Recycle Bin, nhấp chuột phải vào GhiChuQuanTrong.txt và chọn Restore.',
            layout: 'wide',
          },
          {
            src: '/assets/exercises/bai-1/img-22.png',
            caption: 'Thư mục thực hành sau khi khôi phục, hiển thị đầy đủ TaiLieu và GhiChuQuanTrong.txt.',
            layout: 'wide',
          },
        ],
      },
    ],
    conclusion:
      "Thông qua bài thực hành: em đã có sự chuyển biến rõ rệt từ việc thao tác máy móc sang tư duy quản trị dữ liệu một cách khoa học. Trước đây, kỹ năng tổ chức tệp tin của em còn khá mơ hồ, thường xuyên lưu trữ rải rác dẫn đến việc thất lạc và tốn thời gian truy tìm thông tin. Sau khi hoàn thành các bài tập, em không chỉ cải thiện được tốc độ làm việc thông qua hệ thống phím tắt mà còn thiết lập được một cấu trúc thư mục có tính logic cao, giúp tối ưu hóa hiệu suất học tập. Đặc biệt, em đã nhận thức sâu sắc về các rủi ro bảo mật và an toàn dữ liệu, chẳng hạn như nguy cơ mất trắng tài liệu khi lạm dụng lệnh 'Shift + Delete' hoặc sự cố ngắt kết nối đột ngột khi di chuyển dữ liệu sang USB. Những bài học về việc ưu tiên lệnh 'Copy/Paste' thay vì 'Cut' và tầm quan trọng của việc sao lưu trên các nền tảng đám mây như OneDrive hay Google Drive đã giúp em hình thành phong cách làm việc chuyên nghiệp, thận trọng và an toàn hơn trong môi trường số.",
    toolsUsed: ['Windows File Explorer', 'Recycle Bin', 'Phím tắt Windows (Win+E, Ctrl+C/X/V, Shift+Delete)'],
    reportPdfUrl: '/assets/aistudio/Ba_n_sao_cu_a_Bai_1_Thao_tac_co_ban_voi_tep_tin_va_thu_muc_e3ae084a.pdf',
    reportPdfName: 'Bai_1_Thao_tac_co_ban_voi_tep_tin_va_thu_muc.pdf',
  },

  /* ───────────────────────────── BÀI 02 ───────────────────────────── */
  {
    id: 'bai-2',
    week: 2,
    code: '02',
    shortNavTitle: 'Tìm kiếm và đánh giá thông tin học thuật',
    shortCategory: 'Thông tin học thuật',
    title: 'Tìm kiếm và đánh giá thông tin học thuật',
    subtitle:
      'Chủ đề bài thực hành 2.4 — 01. ẢNH HƯỞNG CỦA TRÍ TUỆ NHÂN TẠO ĐẾN QUYỀN RIÊNG TƯ VÀ BẢO VỆ DỮ LIỆU CÁ NHÂN TẠI VIỆT NAM',
    artKey: 'search',
    coverCaption: '12 tài liệu học thuật & pháp lý được thu thập, phân loại và xếp hạng độ tin cậy',
    objectives: [
      'Phát triển kỹ năng tìm kiếm và đánh giá thông tin học thuật từ các nguồn đáng tin cậy.',
      'Khai thác đa dạng nguồn học thuật cốt lõi (Google Scholar, Tạp chí Khoa học Pháp lý, SSRN, Microsoft Academic) và nguồn mở rộng.',
      'Đánh giá độ tin cậy, phân tích ưu/nhược điểm từng loại nguồn và trình bày tài liệu tham khảo đúng chuẩn APA.',
    ],
    steps: [
      {
        id: 'b2-s1',
        number: '1',
        title: 'Chọn Chủ đề, Phạm vi và Chiến lược tìm kiếm',
        description:
          '**Chủ đề:** “Sự điều chỉnh pháp lý đối với Hợp đồng Thông minh (Smart Contracts) trong Giao dịch Thương mại tại Việt Nam”.\n**Lý do chọn:** Đây là một lĩnh vực mới và thách thức (Luật Kinh doanh, Công nghệ, Tài sản số), đòi hỏi tìm kiếm tài liệu cả trong nước và quốc tế.\n**Phạm vi:** Tập trung vào khía cạnh pháp lý của tính ràng buộc, hiệu lực và cơ chế giải quyết tranh chấp đối với Smart Contracts trong giao dịch B2B — giúp thu hẹp nguồn chuyên sâu và tránh tài liệu công nghệ chung chung.',
        table: {
          headers: ['Yếu tố', 'Mô tả Chi tiết'],
          rows: [
            [
              'Từ khóa chính',
              'Tiếng Anh: "Smart Contract legal status Vietnam", "Blockchain commercial law", "Dispute resolution smart contracts", "Digital Assets legal framework". Tiếng Việt: "Hợp đồng thông minh và pháp luật Việt Nam", "Giải quyết tranh chấp hợp đồng thông minh".',
            ],
            [
              'Nguồn Học thuật (Core)',
              'Google Scholar (tìm bài báo chất lượng cao); Tạp chí Khoa học Pháp lý (Việt Nam); SSRN (Social Science Research Network); Microsoft Academic (tìm kiếm học thuật chuyên sâu).',
            ],
            [
              'Nguồn Mở rộng',
              'Trang Chính phủ (Cổng thông tin Quốc hội, Bộ Tư pháp); Báo cáo của Tổ chức (WEF, Baker McKenzie, VCCI).',
            ],
            [
              'Kết quả Thu thập',
              '12 tài liệu được chọn lọc, trong đó có 7 Bài báo Khoa học (đạt tiêu chí chất lượng cao).',
            ],
          ],
        },
      },
      {
        id: 'b2-s2',
        number: '2',
        title: 'Kết quả Thu thập — 12 Tài liệu theo 4 nhóm',
        description:
          'Toàn bộ **12 tài liệu** được phân thành 4 nhóm chính kèm nhận xét mức độ tin cậy ban đầu (**A, A-, B+, B, C+, C**):',
        table: {
          headers: ['Nhóm', 'Mã & Thông tin tài liệu', 'Đánh giá nhanh'],
          rows: [
            [
              'Bài báo KH (1)',
              'Hiep, V. T. (2024). Legal Recognition and Enforceability of Smart Contracts under Vietnamese Law: Challenges and Prospects. Journal of Asian Economic Law, 32(1), 120–145.',
              'Bài báo quốc tế, rất cập nhật · Tin cậy A',
            ],
            [
              'Bài báo KH (2)',
              'Nguyễn, H. P. (2023). Hoàn thiện khung pháp lý về hợp đồng thông minh trong giao dịch điện tử tại Việt Nam. Tạp chí Khoa học Pháp lý - Đại học Luật TPHCM, (152), 3–15.',
              'Bài báo trong nước, tác giả uy tín · Tin cậy A-',
            ],
            [
              'Bài báo KH (3)',
              'Wong, J. L., & Chen, S. (2022). Blockchain and the Future of Contract Law: A Comparative Analysis of Asian Jurisdictions. International Review of Law and Economics, 70, 106038.',
              'Phân tích so sánh, lý thuyết mạnh · Tin cậy A',
            ],
            [
              'Bài báo KH (4)',
              'Lê, T. V., & Trần, V. Đ. (2023). Thực trạng và đề xuất giải quyết tranh chấp hợp đồng thông minh bằng Trọng tài tại Việt Nam. Tạp chí Nghiên cứu Lập pháp, (456), 25–38.',
              'Tập trung giải quyết tranh chấp · Tin cậy B+',
            ],
            [
              'Bài báo KH (5)',
              'Smith, K. (2021). Code is Law? Regulatory Responses to Smart Contracts in Common Law Systems. Vanderbilt Journal of Transnational Law, 54(3), 601–640.',
              'Nghiên cứu so sánh cơ bản · Tin cậy A',
            ],
            [
              'Bài báo KH (6)',
              'Phạm, T. M. (2024). Tính hiệu lực của chữ ký số và mã hóa trong hợp đồng thông minh theo Luật Giao dịch điện tử 2023. Tạp chí Khoa học Kỹ thuật, (19), 50–57.',
              'Liên ngành, cập nhật luật mới · Tin cậy B',
            ],
            [
              'Bài báo KH (7)',
              'Zhu, Y. (2020). Legal status of algorithmic agreements and automated transactions. Journal of Financial Law, 4(2), 55–70.',
              'Bài báo nền tảng về khái niệm · Tin cậy B+',
            ],
            [
              'Sách chuyên khảo (8)',
              'De Filippi, P., & Wright, A. (2018). Blockchain and the Law: The Rule of Code. Harvard University Press.',
              'Nguồn lý thuyết kinh điển · Tin cậy A',
            ],
            [
              'Báo cáo (9)',
              'Baker McKenzie. (2024). Future of Finance in Asia: Regulatory Landscape of Digital Assets.',
              'Báo cáo thực tiễn, xu hướng thị trường · Tin cậy C',
            ],
            [
              'Báo cáo (10)',
              'Ngân hàng Thế giới (World Bank). (2023). Digital Transformation in Vietnam: Legal and Institutional Framework.',
              'Báo cáo đánh giá tổng thể · Tin cậy C+',
            ],
            [
              'Văn bản Pháp quy (11)',
              'Quốc hội Việt Nam. (2023). Luật Giao dịch điện tử (Số 20/2023/QH15).',
              'Nguồn pháp lý chính thức · Tin cậy A',
            ],
            [
              'Văn bản Pháp quy (12)',
              'Quốc hội Việt Nam. (2015). Bộ luật Dân sự (Số 91/2015/QH13) (Chương về Hợp đồng).',
              'Nguồn pháp lý chính thức · Tin cậy A',
            ],
          ],
        },
      },
      {
        id: 'b2-s3',
        number: '3',
        title: 'Bảng Đánh giá Hệ thống và Xếp hạng độ tin cậy',
        description:
          'Đối chiếu 6 tài liệu đại diện tiêu biểu theo loại nguồn, tác giả/cơ quan xuất bản, phương pháp nghiên cứu và tính cập nhật:',
        table: {
          headers: ['STT', 'Tài liệu (VD)', 'Loại Nguồn', 'Tác giả & Cơ quan XB', 'Phương pháp Nghiên cứu', 'Tính Cập nhật'],
          rows: [
            ['1', '[BBKH 1] Hiep (2024)', 'Bài báo KH Quốc tế', 'V. T. Hiep (Đã bình duyệt)', 'Pháp lý so sánh, Phân tích quy định', 'Rất Cao (2024)'],
            ['2', '[VB 11] Luật Giao dịch điện tử', 'Văn bản Pháp luật', 'Quốc hội Việt Nam (Chính thức)', 'Pháp quy', 'Cao (2023)'],
            ['3', '[Sách 8] De Filippi (2018)', 'Sách Chuyên khảo', 'P. De Filippi (Harvard UP)', 'Lý thuyết, Liên ngành (Luật-Code)', 'Trung bình (2018)'],
            ['4', '[BBKH 2] Nguyễn (2023)', 'Bài báo KH Việt Nam', 'H. P. Nguyễn (ĐH Luật TPHCM)', 'Luật Giáo điều, Phân tích nội địa', 'Cao (2023)'],
            ['5', '[BBKH 4] Lê & Trần (2023)', 'Bài báo KH Việt Nam', 'Lê/Trần (Nghiên cứu Lập pháp)', 'Nghiên cứu Trọng tài, Thực tiễn', 'Cao (2023)'],
            ['6', '[BC 9] Baker McKenzie (2024)', 'Báo cáo chuyên môn', 'Baker McKenzie (Tổ chức tư vấn)', 'Khảo sát thị trường, Xu hướng', 'Rất Cao (2024)'],
          ],
        },
      },
      {
        id: 'b2-s4',
        number: '4',
        title: 'Phân tích Ưu / Nhược điểm của từng loại nguồn',
        description:
          'Tổng hợp ưu điểm nổi bật và hạn chế cần lưu ý khi vận dụng từng nhóm tài liệu vào nghiên cứu pháp lý:',
        table: {
          headers: ['Loại Nguồn', 'Phân tích Ưu điểm', 'Phân tích Nhược điểm / Hạn chế'],
          rows: [
            [
              'Bài báo Khoa học Quốc tế (A)',
              'Độ tin cậy học thuật tối đa (đã qua bình duyệt), tác giả có trình độ chuyên môn cao, sử dụng phương pháp Luật so sánh giúp mở rộng tầm nhìn về giải pháp pháp lý.',
              'Có thể tập trung vào hệ thống Luật Chung (Common Law), cần diễn giải cẩn thận để áp dụng vào bối cảnh Luật Dân sự Việt Nam.',
            ],
            [
              'Văn bản Pháp luật (A)',
              'Độ chính xác và tính ràng buộc pháp lý tuyệt đối. Là cơ sở duy nhất để đánh giá hiệu lực của Hợp đồng thông minh.',
              'Thiếu tính linh hoạt, không đề cập trực tiếp đến Smart Contract mà phải suy luận qua các quy định về giao dịch điện tử và hợp đồng.',
            ],
            [
              'Sách Chuyên khảo (A)',
              'Cung cấp khung lý thuyết vững chắc (ví dụ: Code is Law), giúp định vị Smart Contract trong triết lý pháp luật, thường có tác giả là người đặt nền móng.',
              'Có thể lỗi thời nhanh chóng về mặt kỹ thuật hoặc quy định cụ thể, vì công nghệ Blockchain thay đổi liên tục.',
            ],
            [
              'Báo cáo Chuyên môn (C)',
              'Cực kỳ cập nhật (2024), cung cấp cái nhìn thực tiễn về nhu cầu và xu hướng của các doanh nghiệp, là nguồn bổ sung cho tính ứng dụng.',
              'Độ tin cậy học thuật thấp, thiên về góc độ tư vấn kinh doanh, không có quy trình bình duyệt khoa học.',
            ],
          ],
        },
      },
      {
        id: 'b2-s5',
        number: '5',
        title: 'Cấu trúc Báo cáo Chuyên nghiệp & Định dạng APA',
        description:
          '**Cấu trúc Báo cáo chuẩn:**\n1. Trang bìa\n2. Mục lục\n3. Nội dung từng mục:\n- I. Giới thiệu và Khảo sát Ban đầu (Chủ đề, Phạm vi, Lý do chọn)\n- II. Quá trình Thu thập và Phân loại Tài liệu (Từ khóa, nguồn đã dùng)\n- III. Đánh giá Hệ thống Nguồn Thông tin (Bảng tổng hợp + phân tích ưu/nhược điểm & xếp hạng tin cậy)\n- IV. Kết luận (Kinh nghiệm và bài học tìm kiếm/đánh giá)\n- V. Danh mục Tài liệu Tham khảo\n\n**Ví dụ Danh mục Tài liệu Tham khảo chuẩn APA:**',
        references: [
          'Bài báo khoa học: Smith, J. (2023). Legal Challenges and Regulatory Approaches to Smart Contracts in E-commerce: A Comparative Study. Harvard Law Review, 136(2), 450-480.',
          'Sách chuyên khảo: De Filippi, P., & Wright, A. (2018). Blockchain and the Law: The Rule of Code. Harvard University Press.',
          'Văn bản pháp luật: Quốc hội Việt Nam. (2023). Luật Giao dịch điện tử (Số 20/2023/QH15).',
        ],
      },
    ],
    conclusion:
      'Việc kết hợp nguồn học thuật bình duyệt (Google Scholar, SSRN), văn bản pháp quy chính thức (BLDS 2015, Luật Giao dịch điện tử 2023), sách chuyên khảo và báo cáo thực tiễn giúp bảo đảm nghiên cứu về Smart Contracts vừa vững chắc về mặt lý luận vừa cập nhật sát với thực tiễn pháp lý Việt Nam.',
    toolsUsed: ['Google Scholar', 'Tạp chí Khoa học Pháp lý', 'SSRN', 'Microsoft Academic', 'Cổng TT Quốc hội'],
    reportPdfUrl: '/assets/aistudio/Ba_n_sao_cu_a_Bai_2__Tim_kiem_va_danh_gia_thong_tin_hoc_thuat_c3d8f9bb.pdf',
    reportPdfName: 'Bai_2_Tim_kiem_va_danh_gia_thong_tin_hoc_thuat.pdf',
  },

  /* ───────────────────────────── BÀI 03 ───────────────────────────── */
  {
    id: 'bai-3',
    week: 3,
    code: '03',
    shortNavTitle: 'Viết Prompt hiệu quả cho các tác vụ học tập',
    shortCategory: 'Prompt engineering',
    title: 'Viết Prompt hiệu quả cho các tác vụ học tập',
    subtitle:
      'Chủ đề bài thực hành 3.4 — 01. THỰC HÀNH XÂY DỰNG VÀ ĐÁNH GIÁ HIỆU QUẢ PROMPT TRONG HỌC TẬP',
    artKey: 'prompt',
    coverCaption: '9 mẫu prompt và bảng đối sánh chi tiết cho 3 tác vụ học tập ngành Luật',
    objectives: [
      'Phát triển kỹ năng viết prompt hiệu quả để tận dụng tối đa khả năng của các mô hình ngôn ngữ lớn trong học tập.',
      'Thiết kế 3 phiên bản prompt (Cơ bản – Cải tiến – Nâng cao) áp dụng role prompting, few-shot và chain-of-thought khi phù hợp.',
      'Thử nghiệm trên cùng một phiên ChatGPT, so sánh kết quả và rút ra 8 nguyên tắc viết prompt hiệu quả.',
    ],
    steps: [
      {
        id: 'b3-s1',
        number: '1',
        title: 'Phân tích ba tác vụ học tập',
        description:
          '**1. Tóm tắt một bài đọc / tài liệu học thuật:** Rút gọn nội dung dài thành các ý chính, giữ ý nghĩa học thuật, giúp người đọc nắm nhanh luận điểm. *Thách thức:* giữ tính chính xác, phân biệt luận điểm chính/phụ, giọng điệu học thuật và giới hạn độ dài.\n\n**2. Giải thích một khái niệm phức tạp:** Làm rõ khái niệm để người chưa biết có thể hiểu; liên hệ ví dụ thực tế và mental models. *Thách thức:* điều chỉnh độ sâu đúng trình độ người học, tránh quá chuyên môn hoặc quá đơn giản.\n\n**3. Tạo bộ câu hỏi ôn tập cho một chủ đề:** Sinh bộ câu hỏi phân tầng mức độ nhận thức (**Bloom’s Taxonomy**) để đánh giá và củng cố kiến thức. *Thách thức:* phân chia đúng cấp độ tư duy, kèm đáp án gợi ý phù hợp và bao phủ chủ đề.',
      },
      {
        id: 'b3-s2',
        number: '2',
        title: 'Tác vụ 1 — Tóm tắt Bản án số 33/2023/HS-PT (TAND Cấp cao tại Đà Nẵng)',
        description:
          '**Nội dung vụ án (ngày 15/3/2023):** Sau khi ly hôn, bị hại D vẫn ghen tuông, nhắn tin đe dọa giết chị P và gia đình chị P, đồng thời đe dọa bị cáo Nguyễn Duy L. Khoảng 02h00 ngày 29/5/2021, D đập cửa, hò hét và ném đá vào cửa sổ phòng ngủ chị P. Khoảng 19h00 ngày 30/5/2021, anh Nguyễn Văn D chạy xe Dream 43K1-2411 chở cháu Nguyễn Thùy D đến trước quán Bê thui B P (nhà bị cáo L). Khi lời qua tiếng lại, hai bên xô xát; do trời tối, anh D tưởng cây bồ cào là cây tre nên xông vào chém L, L dùng bồ cào đánh trả đâm trúng tay phải khiến D rớt dao. L nhặt được dao và chém nhiều nhát vào tay, vùng thắt lưng hông phải của D khiến D ngã xuống sân. Anh Nguyễn Duy T dùng xe đạp chắn ngang ngăn lại thì L dừng tay và nhờ gọi Công an, đưa D đi cấp cứu tại Bệnh viện Thái Bình D.\n\n**Toà án sơ thẩm tuyên xử:** Nguyễn Duy L phạm tội “Giết người” (khoản 2 Điều 123 BLHS), phạt **04 năm tù** (tính từ ngày bắt tạm giam 31/12/2021).\n\n**Nhận định & tuyên xử phúc thẩm:** Xuất phát từ lỗi nghiêm trọng, liên tiếp của bị hại D (ghen tuông, đánh đập chị P trước khi ly hôn, quấy rối và tấn công sau khi ly hôn), HĐXX phúc thẩm chuyển tội danh sang **“Giết người trong trạng thái tinh thần bị kích động mạnh”** theo khoản 1 **Điều 125 BLHS**, chấp nhận kháng cáo, sửa án sơ thẩm và tuyên phạt bị cáo **02 năm tù** (tính từ 31/12/2021).',
        table: {
          headers: ['Cấp độ', 'Prompt', 'Kết quả'],
          rows: [
            [
              'Cơ bản',
              '“Tóm tắt bản án số 33/2023/HS-PT ngày 15/3/2023 của TAND Cấp cao tại Đà Nẵng.”',
              'AI liệt kê nội dung bản án nhưng không chỉ rõ vấn đề pháp lý và lập luận của tòa.',
            ],
            [
              'Cải tiến',
              '“Tóm tắt bản án số 33/2023/HS-PT (TAND Cấp cao tại Đà Nẵng, 15/3/2023), trình bày rõ: (1) Sự kiện chính, (2) Vấn đề pháp lý, (3) Lập luận của tòa, (4) Phán quyết.”',
              'Kết quả rõ ràng hơn, có bố cục pháp lý cụ thể.',
            ],
            [
              'Nâng cao',
              '“Là sinh viên luật, hãy tóm tắt và phân tích bản án số 33/2023/HS-PT ngày 15/3/2023 của TAND Cấp cao tại Đà Nẵng trong 250 từ. Nêu rõ: sự kiện, tội danh, vấn đề pháp lý trọng tâm, lập luận của tòa, và đánh giá tính hợp lý của phán quyết theo Bộ luật Hình sự 2015.”',
              'Phản hồi có chiều sâu, thể hiện tư duy lập luận pháp lý và quan điểm bình luận của sinh viên.',
            ],
          ],
        },
      },
      {
        id: 'b3-s3',
        number: '3',
        title: 'Tác vụ 2 — Giải thích khái niệm “Năng lực pháp luật dân sự”',
        description:
          '**Cơ sở lý luận & pháp lý (Điều 16 BLDS 2015):** Cá nhân là chủ thể đầu tiên của các quan hệ xã hội, tham gia quan hệ tài sản và nhân thân với năng lực chủ thể gồm năng lực pháp luật và năng lực hành vi.\n• **Năng lực pháp luật dân sự (NLPLDS)** của cá nhân là khả năng có quyền dân sự và nghĩa vụ dân sự; mọi cá nhân đều có NLPLDS như nhau; có từ khi sinh ra và chấm dứt khi chết.\n• **Khoản 3 Điều 16 BLDS 2015:** Gắn liền với cá nhân suốt đời, không bị ảnh hưởng bởi trạng thái tinh thần, tuổi tác, hoàn cảnh, tài sản.\n• **Ngoại lệ về thai nhi:** “Người sinh ra và còn sống sau thời điểm mở thừa kế nhưng đã thành thai trước khi người để lại di sản thừa kế chết” vẫn được hưởng di sản thừa kế.',
        table: {
          headers: ['Cấp độ', 'Prompt', 'Kết quả'],
          rows: [
            [
              'Cơ bản',
              '“Giải thích khái niệm năng lực pháp luật dân sự.”',
              'AI chỉ đưa định nghĩa chung, không trích điều luật.',
            ],
            [
              'Cải tiến',
              '“Giải thích khái niệm ‘năng lực pháp luật dân sự của cá nhân’ theo Bộ luật Dân sự 2015, kèm dẫn chứng điều luật và ví dụ minh họa.”',
              'Câu trả lời đầy đủ hơn, có căn cứ Điều 16 BLDS 2015.',
            ],
            [
              'Nâng cao',
              '“Đóng vai giảng viên Luật Dân sự, hãy giải thích khái niệm ‘năng lực pháp luật dân sự’ cho sinh viên năm nhất. Nêu: (1) Định nghĩa, (2) Căn cứ pháp lý, (3) Thời điểm phát sinh và chấm dứt, (4) So sánh với năng lực hành vi dân sự.”',
              'Kết quả mang tính hệ thống, có lập luận và so sánh – tương tự bài giảng chuyên môn.',
            ],
          ],
        },
      },
      {
        id: 'b3-s4',
        number: '4',
        title: 'Tác vụ 3 — Tạo bộ câu hỏi ôn tập (Yếu tố lỗi — BLDS 2015)',
        description:
          'Xây dựng câu hỏi ôn tập phân tầng nhận thức về **yếu tố lỗi trong trách nhiệm bồi thường thiệt hại ngoài hợp đồng** theo **BLDS 2015 (Điều 584–589)**.',
        table: {
          headers: ['Cấp độ', 'Prompt', 'Kết quả'],
          rows: [
            [
              'Cơ bản',
              '“Hãy tạo 5 câu hỏi ôn tập về yếu tố lỗi trong trách nhiệm bồi thường thiệt hại ngoài hợp đồng theo Bộ luật Dân sự 2015.”',
              'Thiếu sự phân cấp độ nhận thức hoặc ví dụ minh họa.',
            ],
            [
              'Cải tiến',
              '“Hãy tạo 5 câu hỏi ôn tập về yếu tố lỗi trong trách nhiệm bồi thường thiệt hại ngoài hợp đồng (theo BLDS 2015, từ Điều 584–589). Trong đó: 3 câu trắc nghiệm kiểm tra khái niệm, phân loại lỗi, vai trò của lỗi; 2 câu tự luận yêu cầu phân tích tình huống hoặc so sánh lỗi cố ý – lỗi vô ý. Viết câu hỏi rõ ràng, có đáp án gợi ý.”',
              '3 câu trắc nghiệm và 2 câu tự luận, có đáp án ngắn gọn. Giúp sinh viên ôn tập toàn diện phần “yếu tố lỗi”.',
            ],
            [
              'Nâng cao',
              '“Đóng vai giảng viên môn Luật Dân sự 1 đang chuẩn bị đề cương ôn tập cho sinh viên. Hãy tạo 7 câu hỏi ôn tập về ‘Yếu tố lỗi trong trách nhiệm bồi thường thiệt hại ngoài hợp đồng theo BLDS 2015’. Yêu cầu: (1) 3 câu nhận biết – khái niệm, vai trò của lỗi; (2) 2 câu thông hiểu – phân biệt lỗi cố ý và vô ý, xác định lỗi trong ví dụ; (3) 2 câu vận dụng – phân tích tình huống thực tế. Mỗi câu có đáp án gợi ý chi tiết, trích dẫn điều luật (Điều 584–589) và giải thích vì sao đúng.”',
              '7 câu hỏi có cấu trúc rõ ràng, có giải thích chi tiết và trích dẫn điều luật. Thích hợp dùng trong ôn thi, bài tập nhóm hoặc dạy học.',
            ],
          ],
        },
      },
      {
        id: 'b3-s5',
        number: '5',
        title: 'Thử nghiệm và Bảng so sánh tổng hợp (9 phiên bản)',
        description:
          '**Phương pháp thử nghiệm:** Sử dụng **ChatGPT (giao diện web)** trong cùng một phiên, sao chép từng prompt và lưu lại kết quả (nhiệt độ mặc định, giữ nguyên model để đảm bảo nhất quán).\n\n**Quan sát chính:**\n1. **Prompt cơ bản:** Đầu ra ngắn, thiếu cấu trúc, đôi chỗ chung chung; hợp trả lời nhanh nhưng chưa đạt yêu cầu học thuật.\n2. **Prompt cải tiến:** Có cấu trúc rõ rệt, độ dài kiểm soát được, hợp tài liệu học thuật ngắn.\n3. **Prompt nâng cao:** Giàu nội dung, phù hợp bối cảnh sư phạm, bổ sung phân tích sâu; cần chỉnh sửa nhẹ để chuẩn hóa ngôn từ.',
        table: {
          headers: ['Tác vụ học tập', 'Phiên bản', 'Chất lượng nội dung', 'Cấu trúc trình bày', 'Mức độ phù hợp mục tiêu'],
          rows: [
            ['Tóm tắt tài liệu', 'Cơ bản', 'Thấp – thông tin rời rạc, thiếu trọng tâm', 'Rời rạc, không theo bố cục logic', 'Thấp – chưa giúp hiểu bản chất vấn đề'],
            ['Tóm tắt tài liệu', 'Cải tiến', 'Trung bình – sắp xếp ý tương đối hợp lý', 'Có bố cục, chưa tối ưu độ mạch lạc', 'Trung bình – ôn tập khái quát nội dung'],
            ['Tóm tắt tài liệu', 'Nâng cao', 'Cao – khái quát tốt, chọn lọc trọng tâm', 'Rất tốt – mở đầu, thân bài, kết luận rõ', 'Cao – nắm toàn cảnh, tiết kiệm thời gian'],
            ['Giải thích khái niệm', 'Cơ bản', 'Thấp – định nghĩa sơ sài, thiếu ví dụ', 'Rời rạc – chỉ có 1 đoạn ngắn', 'Thấp – chưa hiểu sâu bản chất học thuật'],
            ['Giải thích khái niệm', 'Cải tiến', 'Trung bình – có phân tích và ví dụ cơ bản', 'Tốt – diễn đạt rõ ràng, có cấu trúc', 'Trung bình – giúp ghi nhớ khái niệm chính'],
            ['Giải thích khái niệm', 'Nâng cao', 'Cao – toàn diện, dẫn chiếu điều luật & ví dụ', 'Rất tốt – cấu trúc 3 phần, lập luận rõ', 'Cao – hỗ trợ phân tích, vận dụng thực tiễn'],
            ['Tạo câu hỏi ôn tập', 'Cơ bản', 'Trung bình – đúng trọng tâm nhưng thiếu phân loại', 'Rời rạc – chưa phân cấp nhận thức', 'Thấp – chỉ hỗ trợ ghi nhớ'],
            ['Tạo câu hỏi ôn tập', 'Cải tiến', 'Tốt – đa dạng trắc nghiệm và tự luận', 'Tốt – bố cục và mục tiêu rõ ràng', 'Tốt – ôn luyện hiệu quả và toàn diện'],
            ['Tạo câu hỏi ôn tập', 'Nâng cao', 'Rất tốt – câu hỏi sâu sắc, đáp án chi tiết', 'Rất tốt – phân cấp nhận biết, thông hiểu, vận dụng', 'Rất tốt – phát triển tư duy phản biện'],
          ],
        },
      },
      {
        id: 'b3-s6',
        number: '6',
        title: 'Phân tích nguyên nhân & 8 Nguyên tắc viết prompt hiệu quả',
        description:
          '**6 lý do prompt hiệu quả hơn:**\n1. **Ngữ cảnh (Role Prompting):** Gán vai trò “giảng viên”, “chuyên gia” giúp AI điều chỉnh văn phong học thuật.\n2. **Cấu trúc rõ ràng:** Nêu rõ số đoạn, độ dài, đề mục để phân bổ thông tin chính xác.\n3. **Few-shot và ví dụ mẫu:** Cung cấp 1–2 ví dụ mẫu giúp AI bắt chước đúng định dạng mong muốn.\n4. **Chain-of-thought:** Hướng dẫn giải thích từng bước giúp lập luận logic.\n5. **Rõ mục tiêu và khán giả:** Xác định đối tượng (sinh viên năm nhất, chuyên gia) để chọn độ chi tiết.\n6. **Giới hạn và constraints:** Ràng buộc số từ, số luận điểm giúp tránh lan man.\n\n**8 nguyên tắc viết prompt hiệu quả:**\n1. Xác định rõ mục tiêu · 2. Gán vai trò phù hợp · 3. Yêu cầu cấu trúc cụ thể · 4. Cho ngữ cảnh cần thiết · 5. Sử dụng few-shot khi cần phong cách cố định · 6. Yêu cầu kiểm tra tự động (self-check) · 7. Tinh chỉnh theo vòng lặp · 8. Ghi lại và so sánh kết quả.',
      },
    ],
    conclusion:
      'Cách đặt câu hỏi đúng quan trọng không kém câu trả lời đúng. Khi sinh viên luật xác định rõ vai trò, mục tiêu và phạm vi, prompt càng cụ thể thì kết quả AI càng sâu sắc và sát chuẩn học thuật pháp lý. AI không thay thế tư duy pháp lý của con người nhưng có thể trở thành trợ lý học tập mạnh mẽ nếu sử dụng đúng cách.',
    toolsUsed: ['ChatGPT (giao diện web)', 'Role Prompting', 'Few-shot', 'Bloom’s Taxonomy'],
    reportPdfUrl: '/assets/aistudio/Ba_n_sao_cu_a_Bai_3__Viet_Prompt_hieu_qua_cho_cac_tac_vu_hoc_tap_d52208a6.pdf',
    reportPdfName: 'Bai_3_Viet_Prompt_hieu_qua_cho_cac_tac_vu_hoc_tap.pdf',
  },

  /* ───────────────────────────── BÀI 04 ───────────────────────────── */
  {
    id: 'bai-4',
    week: 4,
    code: '04',
    shortNavTitle: 'Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
    shortCategory: 'Cộng tác trực tuyến',
    title: 'Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
    subtitle:
      'Chủ đề bài thực hành 4.4 — 01. THỰC HÀNH SỬ DỤNG CÁC CÔNG CỤ HỢP TÁC TRỰC TUYẾN TRONG DỰ ÁN NHÓM',
    artKey: 'collab',
    coverCaption: '6 ảnh chụp màn hình Trello, Google Docs, Google Drive & Google Meet thực tế',
    objectives: [
      'Thành thạo các công cụ hợp tác trực tuyến và thể hiện năng lực quản lý, điều phối cá nhân trong dự án nhóm.',
      'Đánh giá khách quan ưu điểm, nhược điểm và hiệu quả thực tế của từng công cụ.',
      'Nhận diện thách thức khi làm việc nhóm từ xa và xây dựng giải pháp khắc phục cụ thể.',
    ],
    steps: [
      {
        id: 'b4-s1',
        number: '1',
        title: 'Quản lý dự án nhóm bằng Trello',
        description:
          'Sử dụng bảng **Trello** chia 3 cột tiến độ rõ ràng (**Cần làm**, **Đang làm**, **Đã xong**) để phân công các đầu mục: *Xác lập quyền dân sự theo pháp luật*, *Căn cứ xác lập quyền theo sự kiện pháp lý*, *Khái niệm về căn cứ xác lập quyền dân sự* và *Căn cứ xác lập quyền dân sự theo tuyên bố ý chí*.',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-4/img-01.png',
            caption: 'Bảng Trello quản lý tiến độ và phân công nhiệm vụ bài tập nhóm môn Luật Dân sự.',
            layout: 'wide',
          },
        ],
      },
      {
        id: 'b4-s2',
        number: '2',
        title: 'Soạn thảo tài liệu cộng tác trên Google Docs',
        description:
          'Cả nhóm cùng biên soạn báo cáo **Chương 1: Tìm hiểu chung về các vấn đề liên quan đến các nguyên tắc cơ bản, căn cứ xác lập quyền và phương thức bảo vệ quyền dân sự** theo thời gian thực gồm 3 mục: **1.1** Các nguyên tắc cơ bản trong BLDS 2015, **1.2** Khái niệm căn cứ xác lập quyền dân sự (Điều 8 BLDS 2015), **1.3** Phương thức bảo vệ quyền dân sự (Điều 2, 9, 10, 11 BLDS 2015).',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-4/img-02.png',
            caption: 'Màn hình cộng tác Google Docs với mục lục tự động và mục 1.1 (Nguyên tắc cơ bản BLDS 2015).',
            layout: 'wide',
          },
          {
            src: '/assets/exercises/bai-4/img-03.png',
            caption: 'Nội dung mục 1.2: Khái niệm về căn cứ xác lập quyền dân sự (Điều 8 BLDS 2015).',
            layout: 'portrait',
          },
          {
            src: '/assets/exercises/bai-4/img-04.png',
            caption: 'Nội dung mục 1.3: Khái niệm về các phương thức bảo vệ quyền dân sự trong BLDS 2015.',
            layout: 'portrait',
          },
        ],
      },
      {
        id: 'b4-s3',
        number: '3',
        title: 'Lưu trữ và chia sẻ tệp trên Google Drive',
        description:
          'Tạo thư mục chia sẻ **BT3** trên Google Drive để tập hợp đồng bộ các tệp ảnh, tài liệu và hình chụp phục vụ thuyết trình của các thành viên trong nhóm.',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-4/img-05.png',
            caption: 'Thư mục chia sẻ BT3 trên Google Drive lưu trữ tập trung tệp của nhóm.',
            layout: 'wide',
          },
        ],
      },
      {
        id: 'b4-s4',
        number: '4',
        title: 'Giao tiếp và họp nhóm bằng Google Meet',
        description:
          'Tổ chức họp trực tuyến nhanh qua **Google Meet** để trao đổi đề cương, chia sẻ màn hình và thống nhất nội dung thuyết trình.',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-4/img-06.png',
            caption: 'Thẻ mời phòng họp nhóm Google Meet (https://meet.google.com/kku-pdjd-abn).',
            layout: 'compact',
          },
        ],
        links: [
          {
            id: 'b4-meet-link',
            label: 'Mở phòng họp Google Meet (kku-pdjd-abn)',
            url: 'https://meet.google.com/kku-pdjd-abn',
          },
        ],
      },
      {
        id: 'b4-s5',
        number: '5',
        title: 'Bảng Đánh giá Hiệu quả từng công cụ',
        description:
          'So sánh ưu điểm, nhược điểm và xếp loại mức độ hiệu quả thực tế sau dự án nhóm:',
        table: {
          headers: ['Ứng dụng', 'Ưu điểm', 'Nhược điểm', 'Hiệu quả'],
          rows: [
            [
              'Trello',
              'Giao diện trực quan, dễ sử dụng và hỗ trợ quản lý công việc bằng bảng, thẻ cùng deadline rõ ràng. Theo dõi tiến độ tốt, hỗ trợ tag, checklist và tích hợp nhiều công cụ khác.',
              'Phiên bản miễn phí giới hạn một số tính năng nâng cao, khó quản lý dự án quá lớn/phức tạp và phụ thuộc nhiều vào kết nối Internet.',
              'Tốt',
            ],
            [
              'Google Docs',
              'Nhiều người cùng chỉnh sửa theo thời gian thực, tự động lưu liên tục tránh mất thông tin. Dễ chia sẻ, nhận xét trực tiếp và xem lịch sử chỉnh sửa để đánh giá đóng góp cá nhân.',
              'Khi nhiều người sửa cùng lúc dễ trùng lặp nội dung, cần tài khoản Google để dùng đủ tính năng và định dạng chưa mạnh bằng Microsoft Word.',
              'Tốt',
            ],
            [
              'Google Drive',
              'Lưu trữ trực tuyến an toàn, chia sẻ tài liệu kèm phân quyền truy cập linh hoạt. Đồng bộ trên nhiều thiết bị và tổ chức thư mục khoa học.',
              'Dung lượng miễn phí có giới hạn, tốc độ tải lên phụ thuộc Internet và nếu phân quyền không hợp lý có thể dẫn đến rò rỉ dữ liệu.',
              'Khá',
            ],
            [
              'Google Meet',
              'Giao diện đơn giản, tạo phòng họp nhanh chóng trên cả điện thoại và máy tính, tích hợp tiện với Gmail & Google Calendar. Hỗ trợ chia sẻ màn hình, âm thanh hình ảnh khá ổn định.',
              'Một số tính năng nâng cao yêu cầu trả phí, cần tài khoản Google, ít tính năng chuyên sâu hơn Zoom/Teams; mạng yếu dễ lag, bản miễn phí giới hạn thời gian.',
              'Khá',
            ],
          ],
        },
      },
      {
        id: 'b4-s6',
        number: '6',
        title: 'Thách thức gặp phải & Cách khắc phục',
        description:
          '• **Trello:** Ban đầu một số thành viên chưa quen nên cập nhật tiến độ chậm → Hướng dẫn tạo task, gắn deadline và dùng checklist rõ ràng.\n• **Google Docs:** Nhiều người chỉnh sửa cùng lúc đôi khi gây thay đổi/trùng lặp → Phân chia mục cụ thể cho từng thành viên và dùng tính năng *Comment* để trao đổi trước khi sửa.\n• **Google Drive:** Tài liệu lưu chưa có quy tắc thống nhất nên khó tìm → Đề xuất quy tắc đặt tên tệp theo cấu trúc chung và phân cấp thư mục nhiều tầng.',
      },
    ],
    conclusion:
      'Qua dự án “Nghiên cứu căn cứ xác lập quyền trong Luật Dân sự”, em đã rèn luyện kỹ năng phối hợp công cụ hợp tác trực tuyến (Trello, Google Docs, Google Drive, Google Meet và Discord), giúp công việc nhóm được tổ chức khoa học, tiết kiệm thời gian và nâng cao hiệu quả cộng tác trong môi trường học tập hiện đại.',
    toolsUsed: ['Trello', 'Google Docs', 'Google Drive', 'Google Meet'],
    reportPdfUrl: '/assets/aistudio/Ba_n_sao_cu_a_Bai_4__Su_dung_cong_cu_hop_tac_truc_tuyen_cho_du_an_nhom_081a37b9.pdf',
    reportPdfName: 'Bai_4_Su_dung_cong_cu_hop_tac_truc_tuyen_cho_du_an_nhom.pdf',
  },

  /* ───────────────────────────── BÀI 05 ───────────────────────────── */
  {
    id: 'bai-5',
    week: 5,
    code: '05',
    shortNavTitle: 'Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',
    shortCategory: 'AI tạo sinh & media',
    title: 'Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',
    subtitle:
      'Chủ đề bài thực hành 5.4 — 01. BÁO CÁO SỬ DỤNG CÔNG CỤ AI TẠO SINH TRONG SÁNG TẠO NỘI DUNG SỐ',
    artKey: 'media',
    coverCaption: '9 hình ảnh quá trình tạo nội dung, minh họa, bố cục và infographic hoàn chỉnh',
    objectives: [
      'Thành thạo việc sử dụng các công cụ AI tạo sinh để hỗ trợ quá trình sáng tạo nội dung số.',
      'Rèn khả năng phối hợp nhiều công cụ AI tạo sinh (ChatGPT, DALL-E, Canva AI) mà vẫn giữ bản sắc và vai trò biên tập cá nhân.',
      'Tạo sản phẩm Infographic trực quan, dễ chia sẻ, đúng trọng tâm pháp lý.',
    ],
    steps: [
      {
        id: 'b5-s1',
        number: '1',
        title: 'Viết nội dung pháp lý & phác thảo ý tưởng (ChatGPT)',
        description:
          'Sử dụng **ChatGPT** để brainstorm nội dung và rút gọn ý đưa vào Infographic:\n• **Prompt 1:** *“Hãy liệt kê 5 rủi ro pháp lý mà sinh viên ngành luật nên biết khi ký hợp đồng thương mại, kèm giải thích ngắn gọn và ví dụ thực tế.”*\n• **Prompt 2:** *“Tóm tắt 3 rủi ro pháp lý trong hợp đồng thương mại thành các bullet ngắn, dễ hiểu, phù hợp infographic.”*',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-5/img-01.png',
            caption: 'Kết quả ChatGPT Prompt 1: 5 rủi ro pháp lý khi ký hợp đồng thương mại kèm ví dụ thực tế.',
            layout: 'wide',
          },
          {
            src: '/assets/exercises/bai-5/img-02.png',
            caption: 'ChatGPT Prompt 2: Yêu cầu tóm tắt 3 rủi ro pháp lý ngắn gọn phù hợp thiết kế infographic.',
            layout: 'wide',
          },
          {
            src: '/assets/exercises/bai-5/img-03.png',
            caption: 'Phản hồi rút gọn dạng bullet từ ChatGPT cho nội dung chính của infographic.',
            layout: 'wide',
          },
        ],
      },
      {
        id: 'b5-s2',
        number: '2',
        title: 'Tạo ý tưởng hình ảnh minh họa (DALL-E)',
        description:
          'Xây dựng prompt tiếng Anh chi tiết hướng tới phong cách thiết kế phẳng (flat vector) chuyên nghiệp ngành Luật:\n• **Prompt 1:** *“A clean, flat design illustration of a business contract being signed, with an obvious warning icon (a large red triangle with an exclamation mark) placed prominently beside the pen. Use a professional legal color palette (navy blue, burnt orange, white, and a touch of warning yellow/red).”*\n• **Prompt 2:** *“Minimalist, flat icon representing ‘legal capacity’ (a small gavel and a checkmark)”*',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-5/img-04.png',
            caption: 'Định hướng thiết kế (Design Brief) và hình minh họa hợp đồng thương mại từ Prompt 1.',
            layout: 'portrait',
          },
          {
            src: '/assets/exercises/bai-5/img-05.png',
            caption: 'Phần hướng dẫn bảng màu, kiểu vector và nguồn tham khảo minh họa cho DALL-E.',
            layout: 'portrait',
          },
          {
            src: '/assets/exercises/bai-5/img-06.png',
            caption: 'Phân tích bố cục icon tối giản đại diện “legal capacity” (chiếc búa & dấu tích) từ Prompt 2.',
            layout: 'portrait',
          },
        ],
      },
      {
        id: 'b5-s3',
        number: '3',
        title: 'Xây dựng bố cục Infographic (Canva AI)',
        description:
          'Dùng **Canva AI** để gợi ý tiêu đề chuyên nghiệp và tạo nhanh khung bố cục Infographic:\n• **Prompt 1:** *“Tạo tiêu đề Infographic chuyên nghiệp về rủi ro pháp lý khi ký hợp đồng thương mại.”*\n• **Prompt 2:** *“Cụ thể hơn một chút: có hình ảnh minh họa.”*',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-5/img-07.png',
            caption: 'Gợi ý 5 phương án tiêu đề Infographic chuyên nghiệp từ Canva AI (Prompt 1).',
            layout: 'wide',
          },
          {
            src: '/assets/exercises/bai-5/img-08.png',
            caption: '4 mẫu bố cục Infographic trực quan do Canva AI đề xuất theo Prompt 2.',
            layout: 'wide',
          },
        ],
      },
      {
        id: 'b5-s4',
        number: '4',
        title: 'So sánh 3 công cụ AI đã sử dụng',
        description: 'Đánh giá điểm mạnh nổi bật và hạn chế cần can thiệp cá nhân của từng công cụ:',
        table: {
          headers: ['Công cụ AI', 'Điểm mạnh Nổi bật', 'Điểm yếu cần can thiệp cá nhân'],
          rows: [
            [
              'ChatGPT',
              'Tạo khung tri thức nhanh chóng, cung cấp nền tảng pháp lý và các biện pháp phòng ngừa cơ bản.',
              'Thiếu phong cách: cung cấp thông tin thô, cần sáng tạo cá nhân để biến thành ngôn ngữ thân thiện, hấp dẫn cho Infographic.',
            ],
            [
              'DALL-E',
              'Sáng tạo hình ảnh độc đáo (hợp đồng + cảnh báo) không có sẵn trên kho ảnh stock, đảm bảo sự độc nhất.',
              'Yêu cầu prompt chính xác về phong cách, màu sắc; nếu sơ sài hình ảnh sẽ lệch khỏi thiết kế phẳng (flat design) và mục đích giáo dục.',
            ],
            [
              'Canva AI',
              'Tăng tốc độ thực thi: giảm khoảng 70% thời gian lên bố cục cơ bản, giúp tập trung tinh chỉnh thẩm mỹ.',
              'Dễ bị lặp lại: cần can thiệp thủ công lớn để cá nhân hóa (màu sắc, phông chữ, thay icon) tránh sản phẩm “na ná” mẫu có sẵn.',
            ],
          ],
        },
      },
      {
        id: 'b5-s5',
        number: '5',
        title: 'Chỉnh sửa cá nhân — Sản phẩm Infographic hoàn chỉnh',
        description:
          'Từ bản phác thảo của Canva AI và nội dung rút gọn của ChatGPT, em tự biên tập lại cấu trúc, số liệu thống kê minh họa, câu chữ pháp lý, phối màu xanh navy đồng bộ và sắp xếp điểm nhấn thị giác để hoàn thiện Infographic **“5 Rủi Ro Pháp Lý Doanh Nghiệp”**.',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-5/img-09.jpg',
            caption: 'Infographic hoàn chỉnh sau khi biên tập cá nhân: “5 Rủi Ro Pháp Lý Doanh Nghiệp”.',
            layout: 'portrait',
          },
        ],
      },
      {
        id: 'b5-s6',
        number: '6',
        title: 'Phân tích vai trò của AI trong quá trình sáng tạo',
        description: 'Tổng kết những phần AI làm tốt và những giới hạn bắt buộc con người phải kiểm soát:',
        table: {
          headers: ['Lĩnh vực', 'AI làm tốt (Điểm mạnh)', 'Hạn chế của AI (Cần Can thiệp Cá nhân)'],
          rows: [
            [
              'Nghiên cứu & Nội dung',
              'Tốc độ: ChatGPT cung cấp ngay danh sách rủi ro pháp lý và giải thích cơ bản, rút ngắn 80% thời gian nghiên cứu ban đầu.',
              'Độ chính xác & Sắc bén: Dễ chung chung hoặc gặp “Hallucination” (bịa đặt). Bắt buộc dùng kiến thức chuyên môn để kiểm tra tính pháp lý.',
            ],
            [
              'Hình ảnh & Thiết kế',
              'Độc đáo: DALL-E tạo ý tưởng minh họa độc quyền (hợp đồng + cảnh báo), hạn chế rủi ro bản quyền ảnh stock.',
              'Thiếu tính thẩm mỹ: AI chỉ cung cấp khung sườn hoặc hình thô; cần can thiệp phối màu, phông chữ và bố cục chuyên nghiệp.',
            ],
            [
              'Hiệu suất',
              'Tối ưu quy trình: Tự động hóa tác vụ lặp lại (tạo nháp, xóa nền, xếp bố cục), tập trung vào công việc giá trị cao hơn.',
              'Thiếu tư duy phân cấp: AI không tự biết thông tin nào quan trọng nhất; phân cấp logic và nhấn mạnh thị giác vẫn cần con người quyết định.',
            ],
          ],
        },
      },
      {
        id: 'b5-s7',
        number: '7',
        title: 'Thay đổi quy trình sáng tạo & Vấn đề đạo đức',
        description:
          '**Chuyển dịch vai trò:** Từ *“Người Thực hiện”* sang *“Người Sáng tạo và Biên tập”*. Quy trình trở nên phi tuyến tính và phản ứng nhanh — cho phép thử nghiệm nhiều ý tưởng trong thời gian ngắn, nâng cao chất lượng và tiết kiệm khoảng **60% thời gian tổng thể**.\n\n**3 vấn đề đạo đức cần đặt lên hàng đầu trong lĩnh vực Pháp lý:**\n• **Tính chính xác & trách nhiệm giải trình:** Luôn coi đầu ra AI là bản nháp cần kiểm duyệt; bắt buộc fact-check bằng nguồn pháp lý uy tín trước khi xuất bản.\n• **Bản quyền & đạo văn:** Bảo đảm đóng góp sáng tạo cá nhân **trên 50%**, kết hợp và cá nhân hóa sâu sắc thay vì phụ thuộc hoàn toàn vào mẫu có sẵn.\n• **Minh bạch:** Ghi rõ đã sử dụng công cụ AI nào trong báo cáo để thể hiện sự trung thực học thuật và năng lực làm chủ công nghệ.',
      },
    ],
    conclusion:
      'Việc phối hợp ChatGPT, DALL-E và Canva AI biến em từ người thực hiện thủ công thành người biên tập và kiểm duyệt sáng tạo — tiết kiệm khoảng 60% thời gian nhưng vẫn giữ vững kiểm chứng pháp lý, tính thẩm mỹ cá nhân và sự minh bạch học thuật.',
    toolsUsed: ['ChatGPT', 'DALL-E', 'Canva AI'],
    reportPdfUrl: '/assets/aistudio/Ba_n_sao_cu_a_Bai_5__Su_dung_AI_tao_sinh_de_ho_tro_sang_tao_noi_dung_5a12405e.pdf',
    reportPdfName: 'Bai_5_Su_dung_AI_tao_sinh_de_ho_tro_sang_tao_noi_dung.pdf',
    docLink: 'https://docs.google.com/document/d/1V6oWhyGAlkHilbt6rLPGOSJuUqNh4YEa7sOlquGqwql/edit?usp=sharing',
    docLinkLabel: 'Bài 5',
  },

  /* ───────────────────────────── BÀI 06 ───────────────────────────── */
  {
    id: 'bai-6',
    week: 6,
    code: '06',
    shortNavTitle: 'Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
    shortCategory: 'Liêm chính học thuật',
    title: 'Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
    subtitle:
      'Chủ đề bài thực hành 6.4 — 01. SỬ DỤNG AI CÓ TRÁCH NHIỆM VÀ ĐẠO ĐỨC TRONG HỌC TẬP, NGHIÊN CỨU',
    artKey: 'ethics',
    coverCaption: 'Infographic “CÁN CÂN — Sử dụng AI có trách nhiệm trong học thuật”',
    objectives: [
      'Phát triển kỹ năng sử dụng AI có trách nhiệm và đạo đức trong học tập và nghiên cứu.',
      'Thực nghiệm quy trình sử dụng AI hỗ trợ nghiên cứu pháp luật (Legal Research) đảm bảo chính xác và tuân thủ đạo đức.',
      'Phân tích các vấn đề bản quyền, trách nhiệm giải trình và tác động tới tư duy pháp lý.',
      'Thiết lập bộ 5 nguyên tắc cá nhân để học tập và hành nghề luật minh bạch trong kỷ nguyên số.',
    ],
    steps: [
      {
        id: 'b6-s1',
        number: '1',
        title: 'Nghiên cứu chính sách về AI của Trường & ĐHQGHN',
        description:
          '• **Chính sách hiện hành:** Dựa trên *Quy định về Liêm chính học thuật của ĐHQGHN* và quy chế đào tạo tín chỉ của **Trường Đại học Luật**. Việc dùng AI tạo sinh (ChatGPT, Gemini...) để viết bài luận, tiểu luận rồi nộp như bài làm của mình bị coi là hành vi gian lận / đạo văn.\n• **Yêu cầu bắt buộc:** Phải trích dẫn nguồn gốc rõ ràng cho mọi thông tin không do mình tự sáng tạo; AI được khuyến khích như **công cụ hỗ trợ tư duy**, không phải công cụ làm thay.\n• **So sánh với khối Kỹ thuật (VD: ĐH Công nghệ – ĐHQGHN):** Trường kỹ thuật có thể tập trung vào việc AI viết code đúng hay sai, còn tại Trường Luật, trọng tâm là **“tính nguyên bản” (originality)** và **“cơ sở pháp lý”**.\n• **Nhận định cá nhân:** Nghề luật đòi hỏi độ chính xác tuyệt đối về câu chữ và logic của con người; nếu phó mặc cho AI, sinh viên sẽ đánh mất kỹ năng cốt lõi nhất: *Tư duy phản biện pháp lý*.',
      },
      {
        id: 'b6-s2',
        number: '2',
        title: 'Thực nghiệm nhiệm vụ môn Luật Dân sự (Quy trình Human-in-the-loop)',
        description:
          '**Nhiệm vụ:** Phân tích *“Điều kiện có hiệu lực của hợp đồng dân sự theo Bộ luật Dân sự 2015”* và tìm Án lệ liên quan.\n\n**Bước 1 — Tra cứu cơ sở pháp lý:**\n*Prompt:* “Hãy liệt kê các điều kiện có hiệu lực của giao dịch dân sự theo Bộ luật dân sự 2015 của Việt Nam. Trích dẫn điều luật cụ thể.”\n*Kết quả:* AI liệt kê đúng 4 điều kiện theo **Điều 117 BLDS 2015** (Năng lực chủ thể, Tự nguyện, Mục đích/nội dung không vi phạm điều cấm, Hình thức).\n\n**Bước 2 — Tìm kiếm Án lệ & phát hiện lỗi ảo giác (Hallucination):**\n*Prompt:* “Hãy tìm cho tôi một Án lệ của Việt Nam liên quan đến việc hợp đồng vô hiệu do giả tạo.”\n*Kết quả:* AI gợi ý **“Án lệ số 08/2016/AL”**, nhưng phần tóm tắt “nhận định của Tòa án” bị sai lệch so với bản gốc — minh chứng rõ rủi ro *hallucination*!\n\n**Bước 3 — Kiểm chứng “Human-in-the-loop”:**\nTruy cập **congbobanan.toaan.gov.vn** đọc toàn văn Án lệ gốc, tự viết lại phần phân tích thực tiễn và tích hợp với khung lý thuyết Điều 117 đã kiểm chứng.\n\n**Tuyên bố trích dẫn minh bạch:** *“Phần tổng hợp các Điều luật trong bài viết có sự hỗ trợ tra cứu của ChatGPT-4o. Việc phân tích Án lệ và lập luận pháp lý là sản phẩm tư duy độc lập của tác giả. Mọi trích dẫn luật đều được đối chiếu với Văn bản hợp nhất Bộ luật Dân sự 2015.”*',
        links: [
          {
            id: 'b6-toaan-link',
            label: 'Cổng công bố bản án, quyết định của Tòa án (congbobanan.toaan.gov.vn)',
            url: 'https://congbobanan.toaan.gov.vn',
          },
        ],
      },
      {
        id: 'b6-s3',
        number: '3',
        title: 'Phân tích các vấn đề đạo đức trong ngành Luật',
        description:
          '• **Ranh giới Hỗ trợ vs Gian lận:** *Hỗ trợ* là tóm tắt hồ sơ dài, tìm từ khóa văn bản luật, soát chính tả văn bản tố tụng. *Gian lận* là để AI viết hộ bài bình luận án, hoặc bịa ra điều luật/án lệ không có thật.\n• **Vấn đề Sở hữu trí tuệ (IP):** Dưới góc độ Luật SHTT Việt Nam, tác phẩm do AI tạo ra chưa được bảo hộ quyền tác giả (không phải sáng tạo của con người). Sao chép nguyên văn đầu ra AI vừa là đạo văn vừa tiềm ẩn rủi ro pháp lý về nguồn gốc thông tin.\n• **Tác động “Lười tư duy quy phạm”:** Nghề Luật đòi hỏi giải thích luật (*legal interpretation*) và hiểu *“tinh thần pháp luật”*; lạm dụng AI dễ tạo ra thế hệ cử nhân chỉ nắm câu chữ bề mặt.',
      },
      {
        id: 'b6-s4',
        number: '4',
        title: 'Bộ 5 nguyên tắc cá nhân sử dụng AI có trách nhiệm',
        description:
          '1. **Nguyên tắc Thượng tôn sự thật:** Không bao giờ dùng trích dẫn pháp lý do AI cung cấp nếu chưa đối chiếu với Văn bản quy phạm pháp luật gốc (Cơ sở dữ liệu Quốc gia về VBQPPL).\n2. **Nguyên tắc Trách nhiệm cá nhân:** Chịu trách nhiệm pháp lý và đạo đức cho từng câu chữ trong bài nộp, bất kể gợi ý từ công cụ nào.\n3. **Nguyên tắc Bảo mật thông tin (Client Privilege):** Tuyệt đối không đưa chi tiết tình huống, thông tin khách hàng hay đề tài nhạy cảm lên AI.\n4. **Nguyên tắc Công cụ hỗ trợ:** Xem AI như một *Trợ lý pháp lý (Paralegal)* để tra cứu, không dùng như một Luật sư trưởng để ra quyết định.\n5. **Nguyên tắc Minh bạch:** Luôn công khai việc sử dụng công cụ AI hỗ trợ trong phần “Lời nói đầu” hoặc “Tài liệu tham khảo”.',
      },
      {
        id: 'b6-s5',
        number: '5',
        title: 'Infographic “CÁN CÂN — Sử dụng AI có trách nhiệm trong học thuật”',
        description:
          'Tổng kết 3 trụ cột cân bằng khi học tập với trí tuệ nhân tạo tại Trường Đại học Luật, ĐHQGHN: **AI** (tối ưu tốc độ xử lý dữ liệu), **CON NGƯỜI** (đạo đức, trách nhiệm, tư duy phản biện) và **QUY TRÌNH** (hỏi thông minh, kiểm chứng, lập luận và trích dẫn hợp lý).',
        evidenceImages: [
          {
            src: '/assets/exercises/bai-6/img-01.png',
            caption: 'Infographic “CÁN CÂN — Sử dụng AI có trách nhiệm trong học thuật” (Sinh viên UL: Sử dụng AI thông minh – Giữ vững Liêm chính học thuật).',
            layout: 'portrait',
          },
        ],
      },
    ],
    conclusion:
      'AI là cơ hội nâng cao hiệu suất nghiên cứu nhưng không thể thay thế tư duy pháp lý độc lập — giá trị cốt lõi của sinh viên Luật. Em cam kết tuân thủ nghiêm ngặt quy định liêm chính học thuật của ĐHQGHN với phương châm: “Sử dụng minh bạch – Kiểm chứng kỹ lưỡng – Không phụ thuộc”.',
    toolsUsed: ['ChatGPT-4o', 'Cổng công bố bản án (TAND)', 'BLDS 2015 (Điều 117)', 'Án lệ 08/2016/AL'],
    reportPdfUrl: '/assets/aistudio/Ba_n_sao_cu_a_Bai_6__Su_dung_AI_co_trach_nhiem_trong_hoc_tap_va_nghien_cuu_ab40abfa.pdf',
    reportPdfName: 'Bai_6_Su_dung_AI_co_trach_nhiem_trong_hoc_tap_va_nghien_cuu.pdf',
  },
];

export const DEFAULT_REFLECTION: ReflectionData = {
  experienceParagraphs: [
    'Nhìn lại hành trình xây dựng Digital Portfolio này, em cảm thấy đây không chỉ là một bài tập thu hoạch mà là một bước ngoặt trong tư duy của chính mình. Từ những ngày đầu còn bỡ ngỡ với việc sắp xếp thư mục hay viết những câu Prompt vụng về, đến nay em đã có thể tự tin phối hợp nhiều công cụ AI để tạo ra những sản phẩm truyền thông số mang đậm dấu ấn cá nhân.',
    'Điều em tự hào nhất chính là khả năng làm chủ công nghệ để phục vụ cho ngành học của mình. Em nhận thấy công nghệ thông tin và AI không hề xa rời Luật Kinh Doanh, mà trái lại, chúng là những cánh tay đắc lực giúp em nghiên cứu sâu hơn và trình bày ý tưởng sáng tạo hơn.',
    'Em xin chân thành cảm ơn thầy/cô đã hướng dẫn và tạo điều kiện để em được tiếp cận với những kỹ năng số thiết thực này. Những bài học về sự liêm chính và quản lý dự án chắc chắn sẽ là hành trang quý giá để em vững bước trong kỷ nguyên số hóa.',
  ],
  favoriteHighlightTitle: 'Khoảnh khắc tâm đắc nhất',
  favoriteHighlightBody:
    'Khoảnh khắc đáng nhớ nhất là khi thực nghiệm tìm Án lệ ở Bài 06 và phát hiện AI tóm tắt sai nội dung Án lệ số 08/2016/AL. Chính tình huống thực tế đó giúp em thấm thía giá trị của quy trình Human-in-the-loop và nguyên tắc đối chiếu trực tiếp tại congbobanan.toaan.gov.vn — kỹ năng sống còn với một sinh viên Luật.',
  keySkills: [
    {
      id: 'sk-1',
      weekCode: '01',
      skill: 'Quản lý tệp tin & thư mục',
      insight: 'Thành thạo 12 thao tác Windows File Explorer từ tạo, đổi tên, sao chép, di chuyển đến xóa vĩnh viễn và khôi phục an toàn.',
    },
    {
      id: 'sk-2',
      weekCode: '02',
      skill: 'Tìm kiếm & đánh giá học thuật',
      insight: 'Thu thập 12 tài liệu về Smart Contracts, xếp hạng độ tin cậy A–C và trích dẫn chuẩn APA.',
    },
    {
      id: 'sk-3',
      weekCode: '03',
      skill: 'Prompt engineering',
      insight: 'Phát triển 9 mẫu prompt qua 3 cấp độ để phân tích Bản án 33/2023/HS-PT, Điều 16 và Điều 584–589 BLDS 2015.',
    },
    {
      id: 'sk-4',
      weekCode: '04',
      skill: 'Cộng tác trực tuyến',
      insight: 'Điều phối hiệu quả bài tập nhóm Luật Dân sự bằng Trello, Google Docs, Google Drive và Google Meet.',
    },
    {
      id: 'sk-5',
      weekCode: '05',
      skill: 'Ứng dụng AI tạo sinh',
      insight: 'Phối hợp ChatGPT, DALL-E và Canva AI thiết kế infographic “5 Rủi Ro Pháp Lý Doanh Nghiệp” giữ vai trò biên tập cá nhân.',
    },
    {
      id: 'sk-6',
      weekCode: '06',
      skill: 'Liêm chính học thuật',
      insight: 'Thực thi bộ 5 nguyên tắc cá nhân: Thượng tôn sự thật, Trách nhiệm cá nhân, Bảo mật thông tin, Công cụ hỗ trợ và Minh bạch.',
    },
  ],
  challenges: [
    {
      id: 'ch-1',
      challenge: 'AI bịa đặt hoặc tóm tắt sai nhận định Tòa án trong Án lệ 08/2016/AL (hiện tượng hallucination).',
      solution: 'Áp dụng quy trình Human-in-the-loop: đối chiếu 100% văn bản gốc trên congbobanan.toaan.gov.vn và tự viết lập luận pháp lý.',
    },
    {
      id: 'ch-2',
      challenge: 'Các thành viên nhóm chưa quen Trello, chỉnh sửa Google Docs bị trùng lặp và đặt tên tệp thiếu đồng bộ trên Drive.',
      solution: 'Hướng dẫn dùng checklist/deadline trên Trello, phân mục cố định + trao đổi qua Comment trên Docs và chuẩn hóa cấu trúc thư mục Drive.',
    },
    {
      id: 'ch-3',
      challenge: 'Mẫu thiết kế từ Canva AI dễ lặp lại và nội dung ChatGPT cho infographic ban đầu còn chung chung.',
      solution: 'Tự biên tập lại câu chữ pháp lý, phối màu xanh navy đồng bộ, chọn phông chữ và sắp xếp phân cấp thị giác rõ ràng.',
    },
  ],
  futureDirection:
    'Hành trình số hóa của em chắc chắn sẽ không dừng lại ở đây. Em sẽ tiếp tục cập nhật Portfolio này như một minh chứng cho sự nỗ lực và phát triển không ngừng nghỉ của bản thân.',
};
