import React, { useState } from 'react';
// Import các icon chuyên dụng cho React
import { BiMenu, BiX, BiChevronDown, BiRightArrowAlt, BiSolidUserCircle } from 'react-icons/bi';
import { FaMicrophone, FaSearch } from 'react-icons/fa';

const Header = ({
    currentPath = '/',
    session = { hasAvatar: false, avatar: 'user_avatar.jpg', username: null }
}) => {
    // State để quản lý việc đóng/mở menu trên điện thoại
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Style cho các link đang active
    const activeClass = "text-orange-500 font-semibold";
    const inactiveClass = "hover:text-orange-500 transition-colors duration-300";

    return (
        <header className="absolute top-0 left-0 w-full z-50 bg-gray-900 text-white py-4 shadow-md">
            <div className="container mx-auto px-4 flex justify-between items-center">

                {/* Logo */}
                <div className="flex-shrink-0">
                    <a href="/">
                        <img
                            src="/clients/assets/images/logos/logo.png"
                            alt="Logo"
                            title="Logo"
                            className="h-10 w-auto" // Thay đổi kích thước logo ở đây
                        />
                    </a>
                </div>

                {/* Nút Toggle cho Mobile */}
                <button
                    className="lg:hidden text-3xl focus:outline-none"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <BiX /> : <BiMenu />}
                </button>

                {/* Menu Desktop */}
                <nav className="hidden lg:flex items-center space-x-8">
                    <ul className="flex items-center space-x-6 text-lg">
                        <li>
                            <a href="/" className={currentPath === '/' ? activeClass : inactiveClass}>
                                Trang chủ
                            </a>
                        </li>
                        <li>
                            <a href="/about" className={currentPath === '/about' ? activeClass : inactiveClass}>
                                Giới thiệu
                            </a>
                        </li>

                        {/* Dropdown Tours */}
                        <li className="relative group py-4">
                            <a
                                href="#"
                                className={`flex items-center ${currentPath.includes('/tours') || currentPath.includes('/team') ? activeClass : inactiveClass}`}
                            >
                                Tours <BiChevronDown className="ml-1" />
                            </a>
                            {/* Dropdown Menu (hiện khi hover) */}
                            <ul className="absolute left-0 top-full mt-0 w-48 bg-white text-gray-800 shadow-lg rounded-md overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                                <li>
                                    <a href="/tours" className="block px-4 py-2 hover:bg-orange-500 hover:text-white transition-colors">Tours</a>
                                </li>
                                <li>
                                    <a href="/team" className="block px-4 py-2 hover:bg-orange-500 hover:text-white transition-colors">Hướng dẫn viên</a>
                                </li>
                            </ul>
                        </li>

                        <li>
                            <a href="/destination" className={currentPath === '/destination' ? activeClass : inactiveClass}>
                                Điểm đến
                            </a>
                        </li>
                        <li>
                            <a href="/contact" className={currentPath === '/contact' ? activeClass : inactiveClass}>
                                Liên Hệ
                            </a>
                        </li>
                    </ul>
                </nav>

                {/* Right Section (Search, Button, User) */}
                <div className="hidden lg:flex items-center space-x-6">
                    {/* Search Form */}
                    <form action="/search-voice-text" method="GET" className="relative flex items-center bg-white/10 rounded-full px-4 py-1">
                        <input
                            type="text"
                            name="keyword"
                            placeholder="Search..."
                            className="bg-transparent border-none outline-none text-white placeholder-gray-300 w-32 focus:w-48 transition-all duration-300 text-sm"
                            required
                        />
                        <button type="button" className="text-gray-300 hover:text-orange-500 mx-2">
                            <FaMicrophone />
                        </button>
                        <button type="submit" className="text-white hover:text-orange-500">
                            <FaSearch />
                        </button>
                    </form>

                    {/* Book Now Button */}
                    <a href="/tours" className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded-full transition-colors duration-300 flex items-center">
                        <span>Book Now</span>
                        <BiRightArrowAlt className="ml-2 text-xl" />
                    </a>

                    {/* User Profile Dropdown */}
                    <div className="relative group py-4 cursor-pointer">
                        <div className="flex items-center">
                            {session.hasAvatar ? (
                                <img
                                    src={`/admin/assets/images/user-profile/${session.avatar || 'user_avatar.jpg'}`}
                                    alt="Avatar"
                                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                                />
                            ) : (
                                <BiSolidUserCircle className="text-4xl text-white hover:text-orange-500 transition-colors" />
                            )}
                        </div>
                        {/* Dropdown Menu */}
                        <ul className="absolute right-0 top-full w-48 bg-white text-gray-800 shadow-lg rounded-md overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                            {session.username ? (
                                <>
                                    <li><a href="/user-profile" className="block px-4 py-2 hover:bg-orange-500 hover:text-white">Thông tin cá nhân</a></li>
                                    <li><a href="/my-tours" className="block px-4 py-2 hover:bg-orange-500 hover:text-white">Tour đã đặt</a></li>
                                    <li className="border-t"><a href="/logout" className="block px-4 py-2 hover:bg-red-500 hover:text-white">Đăng xuất</a></li>
                                </>
                            ) : (
                                <li><a href="/login" className="block px-4 py-2 hover:bg-orange-500 hover:text-white">Đăng nhập</a></li>
                            )}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Mobile Menu (Hiển thị khi bấm nút Toggle) */}
            <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? 'max-h-screen border-t border-gray-700 mt-4' : 'max-h-0'}`}>
                <ul className="flex flex-col space-y-4 px-4 py-4 bg-gray-800">
                    <li><a href="/" className="block hover:text-orange-500">Trang chủ</a></li>
                    <li><a href="/about" className="block hover:text-orange-500">Giới thiệu</a></li>
                    <li><a href="/tours" className="block hover:text-orange-500">Tours</a></li>
                    <li><a href="/team" className="block hover:text-orange-500">Hướng dẫn viên</a></li>
                    <li><a href="/destination" className="block hover:text-orange-500">Điểm đến</a></li>
                    <li><a href="/contact" className="block hover:text-orange-500">Liên Hệ</a></li>

                    {/* User options on Mobile */}
                    <li className="border-t border-gray-700 pt-4 mt-2">
                        {session.username ? (
                            <div className="flex flex-col space-y-3">
                                <a href="/user-profile" className="hover:text-orange-500">Thông tin cá nhân</a>
                                <a href="/my-tours" className="hover:text-orange-500">Tour đã đặt</a>
                                <a href="/logout" className="text-red-400 hover:text-red-500">Đăng xuất</a>
                            </div>
                        ) : (
                            <a href="/login" className="hover:text-orange-500">Đăng nhập</a>
                        )}
                    </li>
                </ul>
            </div>
        </header>
    );
};

export default Header;