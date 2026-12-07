
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import "./App.css";

function Home() {
    return (
        <main className="cinema-home">
            <section className="cinema-hero">
                <div className="cinema-hero-content">
                    <p className="cinema-eyebrow">
                        THIÊN VĨ CINEMA
                    </p>

                    <h1>
                        Thế giới điện ảnh
                        <br />
                        <span>trong tầm tay bạn</span>
                    </h1>

                    <p className="cinema-description">
                        Khám phá những bộ phim mới nhất,
                        cập nhật lịch chiếu và đặt vé
                        nhanh chóng tại Thiên Vĩ Cinema.
                    </p>

                    <a href="/phim" className="cinema-primary-button">
                        KHÁM PHÁ PHIM
                    </a>
                </div>
            </section>

            <section className="cinema-movies" id="movies">
                <div className="cinema-section-heading">
                    <div>
                        <p className="cinema-section-label">
                            ĐIỆN ẢNH MỖI NGÀY
                        </p>
                        <h2>Phim đang chiếu</h2>
                    </div>

                    <a href="/phim" className="cinema-view-all">
                        Xem tất cả
                    </a>
                </div>

                <div className="cinema-empty-state">
                    <h3>Khám phá phim tại Thiên Vĩ Cinema</h3>
                    <p>
                        Danh sách phim sẽ được hiển thị tại đây
                        khi bạn kết nối dữ liệu phim.
                    </p>
                </div>
            </section>

            <footer className="cinema-footer">
                <div className="cinema-footer-brand">
                    THIÊN VĨ <span>CINEMA</span>
                </div>
                <p>
                    Trải nghiệm điện ảnh theo cách của bạn.
                </p>
                <p>
                    © {new Date().getFullYear()} Thiên Vĩ Cinema.
                    All rights reserved.
                </p>
            </footer>
        </main>
    );
}

function Placeholder({ title }) {
    return (
        <main className="cinema-placeholder">
            <p>THIÊN VĨ CINEMA</p>
            <h1>{title}</h1>
            <span>Nội dung trang đang được xây dựng.</span>
        </main>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route
                    path="/phim"
                    element={<Placeholder title="Danh sách phim" />}
                />
                <Route
                    path="/lich-chieu"
                    element={<Placeholder title="Lịch chiếu" />}
                />
                <Route
                    path="/rap-chieu"
                    element={<Placeholder title="Hệ thống rạp chiếu" />}
                />
                <Route
                    path="/khuyen-mai"
                    element={<Placeholder title="Khuyến mãi" />}
                />
                <Route
                    path="/dang-nhap"
                    element={<Placeholder title="Đăng nhập" />}
                />
                <Route
                    path="*"
                    element={<Placeholder title="Không tìm thấy trang" />}
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
