'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Menu from '@/components/Menu';
import Cookies from 'js-cookie';

export default function Contact() {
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
                <h1 className="text-3xl font-bold mb-6 text-center">Trang Liên Hệ</h1>
            
            {username ? (
                <div className='bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6'>
                    <p>Chào mừng, <strong>{username}</strong>! Bạn đã đăng nhập thành công.</p>
                </div>
            ) : (
                <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-6">
                    <p>Bạn chưa đăng nhập. <Link href='/problem2' className="text-blue-500 underline">Đăng nhập ngay</Link></p>
                </div>
            )}

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold mb-4 text-center">Thông tin liên hệ</h2>
                
                <div className="mb-6">
                    <h3 className="text-lg font-medium mb-2">Trường Đại học Công nghệ Thông tin và Truyền thông Việt - Hàn</h3>
                    <p className="mb-1"><strong>Địa chỉ:</strong> 470 Trần Đại Nghĩa, Ngũ Hành Sơn, Đà Nẵng</p>
                    <p className="mb-1"><strong>Điện thoại:</strong> (84) 0236.3.667.117</p>
                    <p className="mb-1"><strong>Email:</strong> contact@vku.udn.vn</p>
                    <p className="mb-1"><strong>Website:</strong> www.vku.udn.vn</p>
                </div>
                
                <div className="mb-6">
                    <h3 className="text-lg font-medium mb-2 text-center">Form liên hệ</h3>
                    <form className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-gray-700 mb-1">Họ và tên</label>
                            <input 
                                type="text" 
                                id="name" 
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        
                        <div>
                            <label htmlFor="email" className="block text-gray-700 mb-1">Email</label>
                            <input 
                                type="email" 
                                id="email" 
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        
                        <div>
                            <label htmlFor="message" className="block text-gray-700 mb-1">Nội dung</label>
                            <textarea 
                                id="message" 
                                rows={4} 
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            ></textarea>
                        </div>
                        
                        <div className="text-center">
                            <button 
                                type="submit"
                                className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                Gửi tin nhắn
                            </button>
                        </div>
                    </form>
                </div>
                
                <div className="mt-6 text-center">
                    <Link 
                        href="/problem2/home" 
                        className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 inline-block"
                    >
                        Quay lại trang chủ
                    </Link>
                </div>
            </div>
        </div>
        </>
    );
}