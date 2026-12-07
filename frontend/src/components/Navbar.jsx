
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    CButton,
    CCollapse,
    CContainer,
    CForm,
    CNavbar,
    CNavbarBrand,
    CNavbarNav,
    CNavbarToggler,
    CNavItem,
    CNavLink,
} from "@coreui/react";

import {
    Clapperboard,
    Ticket,
    CupSoda,
    Search,
    UserRound,
    LogIn,
    UserPlus,
    LogOut,
    X,
} from "lucide-react";

import Login from "../pages/Login";
import Register from "../pages/Register";
import "./Navbar.css";

import "@coreui/coreui/dist/css/coreui.min.css";

function Navbar() {
    const [visible, setVisible] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [showRegister, setShowRegister] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [keyword, setKeyword] = useState("");

    const getUser = () => {
        try {
            return JSON.parse(localStorage.getItem("user")) || null;
        } catch {
            return null;
        }
    };

    const user = getUser();

    const closeModal = () => {
        setShowLogin(false);
        setShowRegister(false);
    };

    const openLogin = () => {
        setShowRegister(false);
        setShowLogin(true);
        setVisible(false);
    };

    const openRegister = () => {
        setShowLogin(false);
        setShowRegister(true);
        setVisible(false);
    };

    const handleLogout = () => {
        localStorage.removeItem("user");
        window.location.reload();
    };

    const handleSearch = (event) => {
        event.preventDefault();

        const value = keyword.trim();
        if (!value) return;

        window.location.href = `/tim-kiem?q=${encodeURIComponent(value)}`;
    };

    return (
        <>
            <CNavbar expand="lg" className="tv-core-navbar">
                <CContainer fluid className="tv-core-container">
                    {/* LOGO */}
                    <CNavbarBrand
                        as={Link}
                        to="/"
                        className="tv-core-brand"
                    >
                        <span className="tv-core-logo-icon">
                            <Clapperboard size={30} />
                        </span>

                        <span className="tv-core-brand-text">
                            <strong>THIÊN VĨ</strong>
                            <small>CINEMA</small>
                        </span>
                    </CNavbarBrand>

                    {/* NÚT ĐẶT VÉ VÀ BẮP NƯỚC */}
                    <div className="tv-core-booking">
                        <CButton
                            as={Link}
                            to="/phim"
                            className="tv-core-btn-book"
                        >
                            <Ticket size={18} />
                            <span>Đặt Vé Ngay</span>
                        </CButton>

                        <CButton
                            as={Link}
                            to="/bap-nuoc"
                            className="tv-core-btn-food"
                        >
                            <CupSoda size={18} />
                            <span>Đặt Bắp Nước</span>
                        </CButton>
                    </div>

                    {/* NÚT MENU MOBILE */}
                    <CNavbarToggler
                        className="tv-core-toggler"
                        aria-label="Mở hoặc đóng menu"
                        aria-expanded={visible}
                        onClick={() => setVisible(!visible)}
                    />

                    <CCollapse
                        className="navbar-collapse tv-core-collapse"
                        visible={visible}
                    >
                        {/* MENU */}
                        <CNavbarNav className="tv-core-links">
                            <CNavItem>
                                <CNavLink
                                    as={Link}
                                    to="/"
                                    onClick={() => setVisible(false)}
                                >
                                    Trang chủ
                                </CNavLink>
                            </CNavItem>

                            <CNavItem>
                                <CNavLink
                                    href="/#movies"
                                    onClick={() => setVisible(false)}
                                >
                                    Phim
                                </CNavLink>
                            </CNavItem>

                            <CNavItem>
                                <CNavLink
                                    href="/#promotions"
                                    onClick={() => setVisible(false)}
                                >
                                    Khuyến mãi
                                </CNavLink>
                            </CNavItem>

                            <CNavItem>
                                <CNavLink
                                    href="/#cinemas"
                                    onClick={() => setVisible(false)}
                                >
                                    Hệ thống rạp
                                </CNavLink>
                            </CNavItem>
                        </CNavbarNav>

                        {/* TÀI KHOẢN */}
                        <div className="tv-core-account">
                            {user ? (
                                <>
                                    <div className="tv-core-user">
                                        <UserRound size={19} />
                                        <span title={user.name || user.email}>
                                            {user.name ||
                                                user.email ||
                                                "Khách hàng"}
                                        </span>
                                    </div>

                                    <CButton
                                        type="button"
                                        className="tv-core-account-btn"
                                        onClick={handleLogout}
                                    >
                                        <LogOut size={16} />
                                        Đăng xuất
                                    </CButton>
                                </>
                            ) : (
                                <>
                                    <CButton
                                        type="button"
                                        className="tv-core-account-btn"
                                        onClick={openLogin}
                                    >
                                        <LogIn size={17} />
                                        Đăng nhập
                                    </CButton>

                                    <CButton
                                        type="button"
                                        className="tv-core-register-btn"
                                        onClick={openRegister}
                                    >
                                        <UserPlus size={17} />
                                        Đăng ký
                                    </CButton>
                                </>
                            )}
                        </div>
                    </CCollapse>

                    {/* TÌM KIẾM */}
                    <button
                        type="button"
                        className="tv-core-search-toggle"
                        aria-label="Mở tìm kiếm"
                        aria-expanded={searchOpen}
                        onClick={() => setSearchOpen(!searchOpen)}
                    >
                        {searchOpen ? <X size={21} /> : <Search size={21} />}
                    </button>
                </CContainer>

                {searchOpen && (
                    <div className="tv-core-search-panel">
                        <CForm
                            className="tv-core-search-form"
                            onSubmit={handleSearch}
                        >
                            <input
                                type="search"
                                className="tv-core-search-input"
                                placeholder="Tìm phim, rạp..."
                                value={keyword}
                                onChange={(event) =>
                                    setKeyword(event.target.value)
                                }
                                autoFocus
                            />

                            <CButton
                                type="submit"
                                className="tv-core-search-submit"
                            >
                                <Search size={17} />
                                Tìm kiếm
                            </CButton>
                        </CForm>
                    </div>
                )}
            </CNavbar>

            {/* POPUP ĐĂNG NHẬP */}
            {showLogin && (
                <div className="auth-overlay" onClick={closeModal}>
                    <div
                        className="auth-modal"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="auth-close"
                            onClick={closeModal}
                            aria-label="Đóng đăng nhập"
                        >
                            <X size={20} />
                        </button>

                        <Login
                            onLoginSuccess={closeModal}
                            onSwitchRegister={openRegister}
                        />
                    </div>
                </div>
            )}

            {/* POPUP ĐĂNG KÝ */}
            {showRegister && (
                <div className="auth-overlay" onClick={closeModal}>
                    <div
                        className="auth-modal"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="auth-close"
                            onClick={closeModal}
                            aria-label="Đóng đăng ký"
                        >
                            <X size={20} />
                        </button>

                        <Register
                            onRegisterSuccess={closeModal}
                            onSwitchLogin={openLogin}
                        />
                    </div>
                </div>
            )}
        </>
    );
}

export default Navbar;
