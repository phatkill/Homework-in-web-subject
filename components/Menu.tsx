'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Cookies from 'js-cookie';

export default function Menu() {
    const [username, setUsername] = useState<string | null>(null);

    useEffect(() => {
        // const storedUsername = sessionStorage.getItem('username');
        const storedUsername = Cookies.get('username');
        if (storedUsername) setUsername(storedUsername);
    }, []);

    const handleLogout = () => {
        // Xóa cookie thay vì sessionStorage
        Cookies.remove('username');
        setUsername(null);
        window.location.href = '/problem2';
    };

    return (
        <nav className="bg-blue-600 text-white p-4 mb-6">
            <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center">
                <div className="text-xl font-bold mb-4 sm:mb-0">Web App</div>
                <div className="flex space-x-4 items-center">
                    <Link href="/problem2/home" className="hover:text-blue-200">Trang chủ</Link>
                    <Link href="/problem2/contact" className="hover:text-blue-200">Liên hệ</Link>
                    
                    {username ? (
                        <div className="flex items-center">
                            <span className="mr-3">Xin chào {username}</span>
                            <button 
                                onClick={handleLogout}
                                className="bg-red-500 hover:bg-red-600 px-2 py-1 rounded text-sm">
                                Đăng xuất
                            </button>
                        </div>
                    ) : (
                        <Link href="/problem2" className="hover:text-blue-200">Đăng nhập</Link>
                    )}
                </div>
            </div>
        </nav>
    );

}