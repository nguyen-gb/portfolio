import type { Locale } from "./portfolio";

export const summary: Record<Locale, string> = {
  en: "I build web applications and real-time AI systems with Python, FastAPI, React, Next.js and PostgreSQL. At ZiniSoft, I develop retrieval-augmented generation (RAG) and speech processing systems for enterprise chatbots and voice assistants.",
  vi: "Tôi xây dựng ứng dụng web và hệ thống AI thời gian thực với Python, FastAPI, React, Next.js và PostgreSQL. Tại ZiniSoft, tôi phát triển các chức năng tra cứu tài liệu bằng RAG và xử lý giọng nói cho chatbot và tổng đài AI của doanh nghiệp.",
};

// Keep one line per project in print. The web CV uses the full portfolio stack.
export const printProjectStacks = {
  onlyspeak: ["Next.js", "Python", "FastAPI", "PostgreSQL", "Azure Speech", "Gemini AI"],
  nhcinema: ["TypeScript", "React", "React Native (Expo)", "TanStack Query", "Socket.IO"],
};

// The portfolio has longer implementation notes. Keep these focused on the
// candidate's contributions and the outcomes relevant to a hiring team.
export const projectBullets = {
  onlyspeak: {
    en: [
      "Built a pronunciation practice app that uses the Web Audio API and Azure Speech SDK to give feedback on individual sounds without saving recordings to disk.",
      "Compared speech transcripts with the practice sentence on the server and used Gemini AI to suggest improvements for the next attempt.",
      "Queued practice sessions in IndexedDB and synchronized them when connectivity returned so learners could keep their progress offline.",
      "Implemented Google OAuth 2.0 and revocable sessions with HTTP-only cookies. Automated PostgreSQL migrations with Alembic and packaged services with Docker Compose.",
    ],
    vi: [
      "Xây dựng ứng dụng luyện phát âm tiếng Anh với Web Audio API và Azure Speech SDK, giúp người học nhận phản hồi về từng âm vị mà không lưu bản ghi xuống ổ đĩa.",
      "Đối chiếu kết quả nhận dạng giọng nói với câu mẫu trên máy chủ và dùng Gemini AI để gợi ý cách cải thiện cho lần đọc tiếp theo.",
      "Lưu tạm kết quả luyện tập trong IndexedDB và tự động đồng bộ khi có mạng trở lại để người học giữ được tiến trình.",
      "Tích hợp Google OAuth 2.0 và quản lý phiên đăng nhập bằng cookie HttpOnly. Tự động cập nhật cấu trúc PostgreSQL với Alembic và đóng gói dịch vụ bằng Docker Compose.",
    ],
  },
  nhcinema: {
    en: [
      "Synchronized seat reservations across web and mobile clients with Socket.IO so viewers could see which seats were held and avoid booking the same seat.",
      "Cached server data with TanStack Query and coordinated token refreshes through an Axios interceptor to prevent duplicate requests when sessions expired.",
      "Loaded routes on demand with React.lazy and analyzed bundle size with Rollup Visualizer.",
      "Built live revenue and occupancy charts with Ant Design Charts and automated unit and integration tests using Vitest, React Testing Library and MSW.",
    ],
    vi: [
      "Đồng bộ trạng thái giữ ghế theo từng phòng chiếu giữa web và ứng dụng di động bằng Socket.IO để tránh đặt trùng ghế.",
      "Lưu đệm dữ liệu với TanStack Query và dùng Axios để tránh gửi nhiều yêu cầu làm mới token khi các lệnh gọi API đồng thời gặp lỗi hết hạn phiên.",
      "Tải từng trang theo nhu cầu với React.lazy và phân tích kích thước gói JavaScript bằng Rollup Visualizer.",
      "Xây dựng biểu đồ doanh thu và tỷ lệ lấp đầy phòng chiếu bằng Ant Design Charts. Tự động hóa kiểm thử đơn vị và tích hợp với Vitest, React Testing Library và MSW.",
    ],
  },
};

export const resumeFilename = (locale: Locale) => `Tran-Van-Nguyen-CV-${locale.toUpperCase()}.pdf`;
