'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Menu from '@/components/Menu';
import Cookies from 'js-cookie';

export default function Home() {
    const [username, setUsername] = useState<string | null>(null);

    useEffect(() => {
        // Đọc từ cookie thay vì sessionStorage
        const storedUsername = Cookies.get('username');
        // const storedUsername = sessionStorage.getItem('username');
        if (storedUsername) setUsername(storedUsername);
    }, []);

    return (
        <>
            <Menu />
            <div className="container mx-auto py-8 px-4">
                <h1 className="text-3xl font-bold mb-6 text-center">Trang chủ</h1>
            {username ? (
                <div className='bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6'>
                    <p>Chào mừng, <strong>{username}</strong>! Bạn đã đăng nhập thành công.</p>
                </div>
            ) : (
                <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-6">
                    <p>Bạn chưa đăng nhập. <Link href='/problem2' className="text-blue-500 underline">Đăng nhập ngay</Link></p>
                </div>
            )}

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <h2 className="text-xl font-semibold mb-4">Nội dung trang chủ</h2>
                <p className="mb-4">Đây là trang chủ của ứng dụng</p>

                <div className="mt-6 text-center">
                    <Link href="/problem2/contact"
                        className='bg-blue-500 text-white py-2 px-4 round-md hover:bg-blue-600 inline-block'>Đi đến trang liên hệ</Link>
                </div>
            </div>
        </div>
        </>
    )

}