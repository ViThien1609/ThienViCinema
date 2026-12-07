import { useState } from "react";

function Login({ onLoginSuccess, onSwitchRegister }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("Chức năng đăng nhập cần kết nối với backend.");
    };

    return (
        <div className="auth-form">
            <h2>Đăng nhập</h2>
            <p>Đăng nhập tài khoản Thiên Vĩ Cinema</p>

            <form onSubmit={handleSubmit}>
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
                    placeholder="Nhập mật khẩu"
                    required
                />

                {error && <p style={{ color: "#e51b35" }}>{error}</p>}

                <button type="submit">Đăng nhập</button>
            </form>

            <p>
                Chưa có tài khoản?{" "}
                <button type="button" onClick={onSwitchRegister}>
                    Đăng ký
                </button>
            </p>
        </div>
    );
}

export default Login;