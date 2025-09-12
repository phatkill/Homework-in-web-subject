'use client';
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function LoginForm() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const [errors, setErrors] = useState({
        username: '',
        password: '',
        general: ''
    });

    const router = useRouter();

    //handle event
    const handleUserNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUsername(e.target.value);
        if (e.target.value) setErrors(prev => ({ ...prev, username: '' }));
    }

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
        if (e.target.value) setErrors(prev => ({ ...prev, password: '' }));
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        let hasError = false;

        const newErrors = {
            username: '',
            password: '',
            general: ''
        };


        if (!username.trim()) {
            newErrors.username = 'Tên đăng nhập không được để trống';
            hasError = true;
        }
        // b. Kiểm tra tên chỉ chứa ký tự a-z, A-Z và 0-9
        else if (!/^[a-zA-Z0-9]+$/.test(username)) {
            newErrors.username = 'Tên đăng nhập chỉ chứa ký tự a-z, A-Z và 0-9';
            hasError = true;
        }

        if (!password.trim()) {
            newErrors.password = 'Mật khẩu không được để trống';
            hasError = true;
        }

        if (!hasError) {
            if (password === '123'){
                // Thay vì sử dụng sessionStorage, chúng ta sử dụng cookies
                // Đặt cookie với thời gian hiệu lực 10 phút (10 * 60 = 600 giây)
                Cookies.set('username', username, { expires: 10/1440 }); // 10 phút = 10/1440 ngày
                // sessionStorage.setItem('username', username);
                
                setErrors(prev => ({ ...prev, general: '' }));
                alert('Đăng nhập thành công! Cookie được lưu trong 10 phút');
                router.push('/problem2/home');
            } else {
                setErrors(prev => ({ ...prev, general: 'Mật khẩu không đúng. Mật khẩu đúng là "123"' }));
            }
        }

    }

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-md shadow-md">
            <h2 className="text-2xl font-bold mb-6 text-center">Đăng nhập</h2>

            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label htmlFor="username" className="block text-gray-700 font-medium mb-2">Tên đăng nhập</label>
                    <input type="text" id="username"
                        value={username}
                        onChange={handleUserNameChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {errors.username && (
                        <p className="text-red-500 text-xs mt-1">{errors.username}</p>
                    )}
                </div>

                <div className="mb-6">
                    <label htmlFor="password" className="block text-gray-700 text-sm font-bold mb-2">
                        Mật khẩu:
                    </label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={handlePasswordChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {errors.password && (
                        <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                    )}
                </div>

                {errors.general && (
                    <div className="mb-4 p-2 bg-red-100 border border-red-400 text-red-700 rounded-md">
                        {errors.general}
                    </div>
                )}

                <button type="submit"
                    className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">Đăng nhập</button>
            </form>
        </div>
    )

}