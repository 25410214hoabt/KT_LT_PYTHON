import React, { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import {
    FaPaw, FaTachometerAlt, FaTable, FaHome, FaEnvelope,
    FaChevronDown, FaBars, FaCog, FaExpand, FaEyeSlash,
    FaSignOutAlt, FaUser
} from 'react-icons/fa';

const Sidebar = ({ adminName = "Admin", unreadCount = 0, unreadContacts = [] }) => {
    // State mở/đóng menu Quản lý Tours
    const [isToursOpen, setIsToursOpen] = useState(false);
    // State mở menu user dropdown góc phải trên
    const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
    // State mở menu thông báo tin nhắn
    const [isMsgDropdownOpen, setIsMsgDropdownOpen] = useState(false);

    // ⭐ STATE QUẢN LÝ THÒ THỤT (ẨN/HIỆN) SIDEBAR
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-row">

            {/* --- SIDEBAR (Đã cố định vị trí, không bị trôi khi cuộn) --- */}
            <aside className={`bg-slate-800 border-r border-slate-700 flex flex-col justify-between shrink-0 sticky top-0 h-screen transition-all duration-300 z-40 ${isSidebarCollapsed ? 'w-0 md:w-20 overflow-hidden' : 'w-64'
                }`}>
                <div className="flex flex-col h-full overflow-y-auto">
                    <div className="h-16 flex items-center px-6 border-b border-slate-700 shrink-0">
                        <Link to="/admin" className="flex items-center gap-2 text-xl font-bold text-white whitespace-nowrap">
                            <FaPaw className="text-orange-500 text-2xl" />
                            <span className={`${isSidebarCollapsed ? 'md:hidden' : 'inline'}`}>Admin</span>
                        </Link>
                    </div>

                    <div className="p-6 border-b border-slate-700/50 flex items-center gap-4 shrink-0">
                        <img
                            src="/admin/assets/images/user-profile/avt_admin.jpg"
                            alt="Avatar"
                            className="w-12 h-12 rounded-full object-cover border-2 border-orange-500 shrink-0"
                        />
                        <div className={`${isSidebarCollapsed ? 'md:hidden' : 'block'}`}>
                            <span className="text-xs text-slate-400 block">Xin chào,</span>
                            <h2 className="text-base font-bold text-white">{adminName}</h2>
                        </div>
                    </div>

                    <div className="p-4 flex-1">
                        <div className={`text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-3 ${isSidebarCollapsed ? 'md:hidden' : 'block'}`}>Tổng quan</div>
                        <ul className="space-y-1">
                            <li>
                                <Link to="/admin" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-700 text-slate-300 hover:text-white transition-colors whitespace-nowrap">
                                    <FaTachometerAlt className="text-lg" /> <span className={`${isSidebarCollapsed ? 'md:hidden' : 'inline'}`}>Dashboard</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="/admin/manage" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-700 text-slate-300 hover:text-white transition-colors whitespace-nowrap">
                                    <FaTable className="text-lg" /> <span className={`${isSidebarCollapsed ? 'md:hidden' : 'inline'}`}>Quản lý Admin</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="/admin/user" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-700 text-slate-300 hover:text-white transition-colors whitespace-nowrap">
                                    <FaTable className="text-lg" /> <span className={`${isSidebarCollapsed ? 'md:hidden' : 'inline'}`}>Quản lý người dùng</span>
                                </Link>
                            </li>

                            <li>
                                <button
                                    onClick={() => setIsToursOpen(!isToursOpen)}
                                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-slate-700 text-slate-300 hover:text-white transition-colors whitespace-nowrap"
                                >
                                    <span className="flex items-center gap-3"><FaTable className="text-lg" /> <span className={`${isSidebarCollapsed ? 'md:hidden' : 'inline'}`}>Quản lý Tours</span></span>
                                    <FaChevronDown className={`text-xs transition-transform duration-300 ${isToursOpen ? 'rotate-180' : ''} ${isSidebarCollapsed ? 'md:hidden' : 'inline'}`} />
                                </button>
                                {isToursOpen && !isSidebarCollapsed && (
                                    <ul className="pl-9 mt-1 space-y-1">
                                        <li><Link to="/admin/tours/add" className="block py-2 text-sm text-slate-400 hover:text-white transition-colors">Thêm Tours</Link></li>
                                        <li><Link to="/admin/tours" className="block py-2 text-sm text-slate-400 hover:text-white transition-colors">Danh sách Tours</Link></li>
                                    </ul>
                                )}
                            </li>

                            <li>
                                <Link to="/admin/booking" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-700 text-slate-300 hover:text-white transition-colors whitespace-nowrap">
                                    <FaHome className="text-lg" /> <span className={`${isSidebarCollapsed ? 'md:hidden' : 'inline'}`}>Quản lý Booking</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="/admin/contact" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-700 text-slate-300 hover:text-white transition-colors whitespace-nowrap">
                                    <FaEnvelope className="text-lg" /> <span className={`${isSidebarCollapsed ? 'md:hidden' : 'inline'}`}>Liên hệ</span>
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="p-4 border-t border-slate-700 flex justify-around text-slate-400 bg-slate-800 shrink-0">
                        <button title="Settings" className="hover:text-white transition-colors p-2"><FaCog /></button>
                        <button title="FullScreen" onClick={() => document.documentElement.requestFullscreen?.()} className="hover:text-white transition-colors p-2"><FaExpand /></button>
                        <button title="Lock" className="hover:text-white transition-colors p-2"><FaEyeSlash /></button>
                        <Link to="/admin/logout" title="Logout" className="hover:text-rose-500 transition-colors p-2"><FaSignOutAlt /></Link>
                    </div>
                </div>
            </aside>

            {/* --- MAIN CONTENT & HEADER --- */}
            <div className="flex-1 flex flex-col min-w-0">

                {/* Header cố định trên cùng */}
                <header className="h-16 bg-slate-800 border-b border-slate-700 flex items-center justify-between px-6 shadow-sm sticky top-0 z-30">
                    <div className="flex items-center">
                        {/* ⭐ NÚT THÒ THỤT SIDEBAR HOẠT ĐỘNG TẠI ĐÂY */}
                        <button
                            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                            className="text-slate-300 hover:text-white text-lg p-2 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer"
                        >
                            <FaBars />
                        </button>
                    </div>

                    <div className="flex items-center gap-6">
                        {/* Notification Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setIsMsgDropdownOpen(!isMsgDropdownOpen)}
                                className="relative text-slate-300 hover:text-white p-2 rounded-full hover:bg-slate-700 transition-colors flex items-center"
                            >
                                <FaEnvelope className="text-xl" />
                                {unreadCount > 0 && (
                                    <span className="absolute top-1 right-1 bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                                        {unreadCount}
                                    </span>
                                )}
                            </button>

                            {isMsgDropdownOpen && (
                                <div className="absolute right-0 mt-2 w-80 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl py-2 z-50">
                                    <div className="px-4 py-2 border-b border-slate-700 text-xs font-semibold text-slate-400">Tin nhắn chưa đọc</div>
                                    <div className="max-h-64 overflow-y-auto divide-y divide-slate-700/50">
                                        {unreadContacts?.slice(0, 3).map((item, idx) => (
                                            <Link key={idx} to="/admin/contact" className="block px-4 py-3 hover:bg-slate-700/50 transition-colors">
                                                <div className="flex justify-between items-center mb-1">
                                                    <span className="font-bold text-sm text-white">{item.fullName}</span>
                                                    <span className="text-xs text-slate-400">{item.phoneNumber}</span>
                                                </div>
                                                <p className="text-xs text-slate-300 truncate">{item.message}</p>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* User Profile Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                                className="flex items-center gap-3 text-slate-300 hover:text-white py-1 px-2 rounded-lg hover:bg-slate-700 transition-colors"
                            >
                                <img
                                    src="/admin/assets/images/user-profile/avt_admin.jpg"
                                    alt="Avatar"
                                    className="w-8 h-8 rounded-full object-cover border border-orange-500"
                                />
                                <span className="font-medium text-sm">{adminName}</span>
                                <FaChevronDown className="text-xs" />
                            </button>

                            {isUserDropdownOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl py-2 z-50">
                                    <button className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white transition-colors flex items-center gap-2">
                                        <FaUser /> Thông tin cá nhân
                                    </button>
                                    <Link to="/admin/logout" className="w-full text-left px-4 py-2 text-sm text-rose-400 hover:bg-slate-700 hover:text-rose-300 transition-colors flex items-center gap-2">
                                        <FaSignOutAlt /> Đăng xuất
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Phần nội dung chính (Chỉ có phần này cuộn trang) */}
                <main className="flex-1 p-6 overflow-y-auto bg-slate-900">
                    <Outlet />
                </main>

            </div>
        </div>
    );
};

export default Sidebar;