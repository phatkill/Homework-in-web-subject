'use client';
import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { FormData } from '../types/form';

export default function RegistrationForm() {
    const [formData, setFormData] = useState<FormData>({
        fullname: '',
        email: '',
        gender: '',
        hobbies: [],
        country: ''
    });

    const router = useRouter();

    // while input change
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    }

    // while checkbox change
    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value, checked } = e.target;

        if (checked) {
            // Thêm giá trị vào mảng hobbies
            setFormData({
                ...formData,
                hobbies: [...formData.hobbies, value]
            });
        } else {
            // Xóa giá trị khỏi mảng hobbies
            setFormData({
                ...formData,
                hobbies: formData.hobbies.filter(hobby => hobby !== value)
            });
        }
    };

    // while submit form
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        sessionStorage.setItem('formData', JSON.stringify(formData));
        // localStorage.setItem('formData', JSON.stringify(formData));


        // Chuyển hướng đến trang result với dữ liệu
        router.push(`/problem1/result`);
    }





    return (

        <form className="bg-white p-6 rounded-2xl shaadow-md" onSubmit={handleSubmit}>
            <div className="mb-4">
                <label htmlFor="fullname" className="block text-gray-700 font-medium mb-2"></label>
                <input type="text"
                    id="fullname"
                    name="fullname"
                    value={formData.fullname}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Nhập họ và tên của bạn"
                />
            </div>

            {/* Email input - thêm vào đây */}
            <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                    Email
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Nhập địa chỉ email của bạn"
                />
            </div>

            {/* Radio buttons cho giới tính - thêm vào đây */}
            <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Giới tính</label>
                <div className="flex space-x-4">
                    <div className="flex items-center">
                        <input
                            type="radio"
                            id="gender-male"
                            name="gender"
                            value="male"
                            checked={formData.gender === "male"}
                            onChange={handleInputChange}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <label htmlFor="gender-male" className="ml-2 text-gray-700">
                            Nam
                        </label>
                    </div>
                    <div className="flex items-center">
                        <input
                            type="radio"
                            id="gender-female"
                            name="gender"
                            value="female"
                            checked={formData.gender === "female"}
                            onChange={handleInputChange}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <label htmlFor="gender-female" className="ml-2 text-gray-700">
                            Nữ
                        </label>
                    </div>
                    <div className="flex items-center">
                        <input
                            type="radio"
                            id="gender-other"
                            name="gender"
                            value="other"
                            checked={formData.gender === "other"}
                            onChange={handleInputChange}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <label htmlFor="gender-other" className="ml-2 text-gray-700">
                            Khác
                        </label>
                    </div>
                </div>
            </div>

            {/* Checkboxes cho sở thích - thêm vào đây */}
            <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Sở thích</label>
                <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            id="hobby-reading"
                            name="hobbies"
                            value="reading"
                            checked={formData.hobbies.includes("reading")}
                            onChange={handleCheckboxChange}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <label htmlFor="hobby-reading" className="ml-2 text-gray-700">
                            Đọc sách
                        </label>
                    </div>
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            id="hobby-music"
                            name="hobbies"
                            value="music"
                            checked={formData.hobbies.includes("music")}
                            onChange={handleCheckboxChange}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <label htmlFor="hobby-music" className="ml-2 text-gray-700">
                            Nghe nhạc
                        </label>
                    </div>
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            id="hobby-sport"
                            name="hobbies"
                            value="sport"
                            checked={formData.hobbies.includes("sport")}
                            onChange={handleCheckboxChange}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <label htmlFor="hobby-sport" className="ml-2 text-gray-700">
                            Thể thao
                        </label>
                    </div>
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            id="hobby-travel"
                            name="hobbies"
                            value="travel"
                            checked={formData.hobbies.includes("travel")}
                            onChange={handleCheckboxChange}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <label htmlFor="hobby-travel" className="ml-2 text-gray-700">
                            Du lịch
                        </label>
                    </div>
                </div>
            </div>

            {/* Select/Option cho quốc gia - thêm vào đây */}
            <div className="mb-4">
                <label htmlFor="country" className="block text-gray-700 font-medium mb-2">
                    Quốc gia
                </label>
                <select
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="">-- Chọn quốc gia --</option>
                    <option value="vietnam">Việt Nam</option>
                    <option value="usa">Hoa Kỳ</option>
                    <option value="japan">Nhật Bản</option>
                    <option value="korea">Hàn Quốc</option>
                    <option value="other">Khác</option>
                </select>
            </div>


            <button
                type="submit"
                className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            > đăng ký</button>
        </form>
    )
}