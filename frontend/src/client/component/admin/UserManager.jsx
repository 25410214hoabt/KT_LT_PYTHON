import React, { useEffect, useState } from 'react';
import { GetALLUser } from '../../../api/tour';

const AdminUserManagement = () => {
    const [users, setUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        GetALLUser().then((data) => {
            console.log('Fetched users:', data);
            // Kiểm tra nếu data trả về có dạng { data: [...] } hoặc là một mảng trực tiếp
            const userList = Array.isArray(data) ? data : (data?.data || []);
            setUsers(userList);
        }).catch((error) => {
            console.error('Error fetching users:', error);
        });
    }, []);

    // Lọc danh sách user theo từ khóa tìm kiếm
    const filteredUsers = users.filter((user) =>
        user.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.username?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-8" role="main">
            <div className="max-w-7xl mx-auto space-y-6">

                {/* Page Title & Search */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-800 pb-4">
                    <div>
                        <h3 className="text-2xl font-bold text-white">Quản lý người dùng</h3>
                    </div>

                    <div className="w-full sm:w-64">
                        <div className="flex rounded-lg overflow-hidden border border-slate-700 bg-slate-900">
                            <input
                                type="text"
                                className="w-full px-3 py-1.5 text-sm bg-transparent text-white placeholder-slate-400 focus:outline-none"
                                placeholder="Search for..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <button className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 text-sm font-medium transition-colors" type="button">
                                Go!
                            </button>
                        </div>
                    </div>
                </div>

                <div className="clearfix"></div>

                {/* X_Panel & User Grid */}
                <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 shadow-xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {filteredUsers.map((user, index) => (
                            <div key={user.user_id || index} className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between shadow-md space-y-4">

                                {/* Top Content */}
                                <div className="space-y-3">
                                    <h4 className="text-xs font-semibold uppercase tracking-wider text-orange-400 italic">
                                        {user.is_active || 'Chưa kích hoạt'}
                                    </h4>

                                    <div className="grid grid-cols-12 gap-4 items-center">
                                        <div className="col-span-7 space-y-1">
                                            <h2 className="text-lg font-bold text-white truncate">{user.fullName || user.username}</h2>
                                            <p className="text-xs text-slate-400 truncate"><strong>About: </strong> {user.username}</p>
                                            <ul className="space-y-1 text-xs text-slate-300 pt-1">
                                                <li className="flex items-center gap-1.5 truncate">
                                                    <i className="fa fa-building text-slate-500"></i> Address: {user.address || 'Chưa cập nhật'}
                                                </li>
                                                <li className="flex items-center gap-1.5 truncate">
                                                    <i className="fa fa-phone text-slate-500"></i> Phone #: {user.phone_number || 'Chưa cập nhật'}
                                                </li>
                                            </ul>
                                        </div>

                                        <div className="col-span-5 flex justify-center">
                                            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-slate-700 shadow bg-slate-800 flex items-center justify-center">
                                                <img
                                                    src={user.avatar ? `admin/assets/images/user-profile/${user.avatar}` : 'https://via.placeholder.com/150'}
                                                    alt=""
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Bottom Action Buttons */}
                                <div className="pt-3 border-t border-slate-800 flex flex-wrap justify-end gap-2">
                                    {(!user.is_active || user.is_active === 'Chưa kích hoạt') && (
                                        <button
                                            type="button"
                                            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 shadow"
                                            data-attr={JSON.stringify({ userId: user.user_id, action: '/admin/active-user' })}
                                            id="btn-active"
                                        >
                                            <i className="fa fa-check"></i> Kích hoạt
                                        </button>
                                    )}

                                    <button
                                        type="button"
                                        className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 shadow"
                                        data-attr={JSON.stringify({ userId: user.user_id, action: '/admin/status-user', status: 'b' })}
                                        id="btn-ban"
                                        style={{ display: user.status === 'b' ? 'none' : 'inline-flex' }}
                                    >
                                        <i className="fa fa-ban"></i> Chặn
                                    </button>

                                    <button
                                        type="button"
                                        className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 shadow"
                                        data-attr={JSON.stringify({ userId: user.user_id, action: '/admin/status-user', status: '' })}
                                        id="btn-unban"
                                        style={{ display: user.status !== 'b' ? 'none' : 'inline-flex' }}
                                    >
                                        <i className="fa fa-ban"></i> Bỏ chặn
                                    </button>

                                    <button
                                        type="button"
                                        className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 shadow"
                                        data-attr={JSON.stringify({ userId: user.user_id, action: '/admin/status-user', status: 'd' })}
                                        id="btn-delete"
                                        style={{ display: user.status === 'd' ? 'none' : 'inline-flex' }}
                                    >
                                        <i className="fa fa-close"></i> Xóa
                                    </button>

                                    <button
                                        type="button"
                                        className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 shadow"
                                        data-attr={JSON.stringify({ userId: user.user_id, action: '/admin/status-user', status: '' })}
                                        id="btn-restore"
                                        style={{ display: user.status !== 'd' ? 'none' : 'inline-flex' }}
                                    >
                                        <i className="fa fa-close"></i> Khôi phục
                                    </button>
                                </div>

                            </div>
                        ))}

                    </div>
                </div>

            </div>
        </div>
    );
};

export default AdminUserManagement;