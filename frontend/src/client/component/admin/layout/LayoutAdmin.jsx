import React from 'react';
import { Outlet } from 'react-router-dom'

const AdminLayout = ({ children, title = "Dashboard" }) => {
    return (
        <>
            <div className="min-h-screen bg-slate-900 text-slate-100 flex">
                <aside className="w-64 bg-slate-800 border-r border-slate-700 hidden md:block">
                    <div className="h-16 flex items-center justify-center border-b border-slate-700">
                        <span className="text-xl font-bold tracking-wider text-orange-500">ADMIN PANEL</span>
                    </div>
                    <div className="p-4">
                        {/* Thêm các liên kết menu của admin ở đây */}
                        <ul className="space-y-2">
                            <li><a href="/admin/dashboard" className="block p-2 rounded hover:bg-slate-700 transition-colors">Trang chủ Admin</a></li>
                            <li><a href="/admin/tours" className="block p-2 rounded hover:bg-slate-700 transition-colors">Quản lý Tours</a></li>
                            <li><a href="/admin/users" className="block p-2 rounded hover:bg-slate-700 transition-colors">Quản lý Người dùng</a></li>
                        </ul>
                    </div>
                </aside>

                <div className="flex-1 flex flex-col min-w-0">
                    <header className="h-16 bg-slate-800 border-b border-slate-700 flex items-center justify-between px-6 shadow-sm">
                        <h1 className="text-lg font-semibold text-white">{title}</h1>
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-slate-300">Xin chào, Admin</span>
                        </div>
                    </header>

                    {/* Main Content Area */}
                    <main className="flex-1 p-6 overflow-y-auto bg-slate-900">
                        <Outlet />
                    </main>
                </div>
            </div>

        </>
    );
};

export default AdminLayout;