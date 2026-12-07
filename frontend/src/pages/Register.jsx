import { useState } from "react";

function Register({ onRegisterSuccess, onSwitchLogin }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            setError("Mật khẩu xác nhận không khớp.");
            return;
        }

        setError("Chức năng đăng ký cần kết nối với backend.");
    };

    return (
        <div className="auth-form">
            <h2>Đăng ký tài khoản</h2>
            <p>Tạo tài khoản Thiên Vĩ Cinema</p>

            <form onSubmit={handleSubmit}>
                <label>Họ và tên</label>
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nhập họ và tên"
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Nhập email"
                    required
                />

                <label>Mật khẩu</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Tạo mật khẩu"
                    minLength={6}
                    required
                />

                <label>Xác nhận mật khẩu</label>
                <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Nhập lại mật khẩu"
                    required
                />

                {error && <p style={{ color: "#e51b35" }}>{error}</p>}

                <button type="submit">Đăng ký</button>
            </form>

            <p>
                Đã có tài khoản?{" "}
                <button type="button" onClick={onSwitchLogin}>
                    Đăng nhập
                </button>
            </p>
        </div>
    );
}

export default Register;