'use client';
import Link from "next/link";
import { useEffect, useState } from "react";
import { FormData } from "../../../types/form";


export default function ResultPage() {

    const [formData, setFormData] = useState<FormData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        try {
            const data = sessionStorage.getItem('formData');
            if (!data) {
                setError("No data found");
                setLoading(false);
                return;
            }

            const parsedData = JSON.parse(decodeURIComponent(data));
            setFormData(parsedData);
            setLoading(false);
        } catch (error) {
            setError("Invalid data format");
            setLoading(false);
            return;
        }
    }, []);

    // Nếu đang tải dữ liệu
    if (loading) {
        return (
            <div className="max-w-2xl mx-auto my-8 p-6 bg-white rounded-lg shadow-md">
                <p className="text-center">Đang tải...</p>
            </div>
        );
    }

    // Nếu có lỗi hoặc không có dữ liệu
    if (error || !formData) {
        return (
            <div className="max-w-2xl mx-auto my-8 p-6 bg-white rounded-lg shadow-md">
                <h1 className="text-2xl font-bold mb-4 text-center text-red-600">Lỗi</h1>
                <p className="text-center mb-6">{error}</p>
                <div className="text-center">
                    <Link
                        href="/problem1"
                        className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                    >
                        Quay lại form đăng ký
                    </Link>
                </div>
            </div>
        );
    }

    // Nếu có dữ liệu, hiển thị trang kết quả
    return (
        <div className="max-w-2xl mx-auto my-8 p-6 bg-white rounded-lg shadow-md">
            <h1 className="text-2xl font-bold mb-6 text-center">Thông tin đăng ký</h1>

            <div className="space-y-4">
                <div className="border-b pb-3">
                    <p className="text-gray-600">Họ và tên:</p>
                    <p className="font-semibold">{formData.fullname}</p>
                </div>

                <div className="border-b pb-3">
    <p className="text-gray-600">Email:</p>
    <p className="font-semibold">{formData.email}</p>
</div>

                <div className="border-b pb-3">
                    <p className="text-gray-600">Giới tính:</p>
                    <p className="font-semibold">{formData.gender === 'male' ? 'Nam' : formData.gender === 'female' ? 'Nữ' : 'Khác'}</p>
                </div>

                <div className="border-b pb-3">
                    <p className="text-gray-600">Sở thích:</p>  
                    {formData.hobbies.length > 0 ? (
                        <ul className="list-disc pl-5">
                            {formData.hobbies.map((hobby, index) => (
                                <li key={index} className="font-semibold">
                                    {hobby === 'reading' ? 'Đọc sách' :
                                        hobby === 'music' ? 'Nghe nhạc' :
                                            hobby === 'sport' ? 'Thể thao' :
                                                hobby === 'travel' ? 'Du lịch' : hobby}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="font-semibold">Không có sở thích nào được chọn</p>
                    )}
                </div>

                <div className="border-b pb-3">
                    <p className="text-gray-600">Quốc gia:</p>
                    <p className="font-semibold">
                        {formData.country === 'vietnam' ? 'Việt Nam' :
                            formData.country === 'usa' ? 'Hoa Kỳ' :
                                formData.country === 'japan' ? 'Nhật Bản' :
                                    formData.country === 'korea' ? 'Hàn Quốc' : 'Khác'}
                    </p>
                </div>
            </div>

            <div className="mt-6 text-center">
                <Link
                    href="/problem1"
                    className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                > Quay lại form đăng ký</Link>
            </div>

        </div>
    );
}