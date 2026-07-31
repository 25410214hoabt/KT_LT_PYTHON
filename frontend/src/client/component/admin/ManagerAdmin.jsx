import React, { useState } from 'react';

const AdminProfileTourForm = () => {
    // Dữ liệu profile admin mẫu (bạn có thể thay thế bằng props hoặc state lấy từ API)
    const [adminProfile, setAdminProfile] = useState({
        fullName: 'Bui Tan Hoa',
        email: 'admin@example.com',
        address: 'Ho Chi Minh City',
        password: '••••••••',
        avatar: 'admin/assets/images/user-profile/avt_admin.jpg'
    });

    const [avatarPreview, setAvatarPreview] = useState(adminProfile.avatar);

    // Xử lý thay đổi input form
    const handleChange = (e) => {
        const { name, value } = e.target;
        setAdminProfile((prev) => ({ ...prev, [name]: value }));
    };

    // Xử lý thay đổi ảnh đại diện
    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setAvatarPreview(URL.createObjectURL(file));
        }
    };

    // Xử lý submit form
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Submitted Admin Profile:", adminProfile);
        alert("Cập nhật thông tin thành công!");
    };

    return (
        <div className="right_col min-h-screen bg-slate-950 text-slate-100 p-6 md:p-8" role="main">
            <div className="max-w-7xl mx-auto space-y-6">

                {/* Page Title & Search */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-800 pb-4">
                    <div className="title_left">
                        <h3 className="text-2xl font-bold text-white">Thông tin admin</h3>
                    </div>

                    <div className="title_right">
                        <div className="w-full sm:w-64">
                            <div className="flex rounded-lg overflow-hidden border border-slate-700 bg-slate-900">
                                <input
                                    type="text"
                                    className="w-full px-3 py-1.5 text-sm bg-transparent text-white placeholder-slate-400 focus:outline-none"
                                    placeholder="Search for..."
                                />
                                <button className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 text-sm font-medium transition-colors" type="button">
                                    Go!
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="clearfix"></div>

                {/* Main Row */}
                <div className="row">
                    <div className="col-md-12 col-sm-12">
                        <div className="x_panel bg-slate-900/60 border border-slate-800 rounded-xl p-6 shadow-xl">

                            {/* Panel Header Tools */}
                            <div className="x_title flex justify-end border-b border-slate-800 pb-3 mb-6">
                                <ul className="nav navbar-right panel_toolbox flex gap-3 text-slate-400">
                                    <li><a className="collapse-link hover:text-white cursor-pointer"><i className="fa fa-chevron-up"></i></a></li>
                                    <li><a className="close-link hover:text-white cursor-pointer"><i className="fa fa-close"></i></a></li>
                                </ul>
                                <div className="clearfix"></div>
                            </div>

                            {/* Content */}
                            <div className="x_content grid grid-cols-1 lg:grid-cols-12 gap-8">

                                {/* Left Column: Profile Left */}
                                <div className="col-md-3 col-sm-3 profile_left lg:col-span-3 border-b lg:border-b-0 lg:border-r border-slate-800 pb-6 lg:pb-0 lg:pr-6 space-y-4">
                                    <div className="profile_img text-center">
                                        <div id="crop-avatar" className="space-y-4">
                                            {/* Current avatar */}
                                            <div className="relative inline-block w-36 h-36 rounded-full overflow-hidden border-2 border-slate-700 shadow-md">
                                                <img
                                                    id="avatarAdminPreview"
                                                    className="w-full h-full object-cover"
                                                    src={avatarPreview}
                                                    alt="Avatar"
                                                    title="Change the avatar"
                                                />
                                            </div>
                                            <input
                                                type="file"
                                                name="avatarAdmin"
                                                id="avatarAdmin"
                                                style={{ display: 'none' }}
                                                accept="image/*"
                                                onChange={handleAvatarChange}
                                            />
                                        </div>
                                    </div>
                                    <br />
                                    <label
                                        htmlFor="avatarAdmin"
                                        id="btn_avatar"
                                        className="btn btn-success bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs py-2 px-4 rounded-lg cursor-pointer transition-colors shadow flex items-center justify-center gap-2 mx-auto w-3/4"
                                    >
                                        <i className="fa fa-edit m-right-xs"></i> Tải ảnh lên
                                    </label>

                                    <h3 id="nameAdmin" className="text-lg font-bold text-white text-center pt-2">{adminProfile.fullName}</h3>

                                    <ul className="list-unstyled user_data space-y-2 text-sm text-slate-300 pt-2">
                                        <li className="flex items-center gap-2">
                                            <i className="fa fa-map-marker user-profile-icon text-orange-400"></i>
                                            <span id="emailAdmin" className="truncate">{adminProfile.address}</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <i className="fa fa-briefcase user-profile-icon text-orange-400"></i>
                                            <span id="addressAdmin" className="truncate">{adminProfile.email}</span>
                                        </li>
                                    </ul>
                                    <br />
                                </div>

                                {/* Right Column: Form Edit Profile */}
                                <div className="col-md-9 col-sm-9 lg:col-span-9">
                                    <form
                                        onSubmit={handleSubmit}
                                        id="formProfileAdmin"
                                        className="form-horizontal form-label-left space-y-5"
                                    >
                                        <div className="item form-group flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4">
                                            <label className="col-form-label col-md-3 col-sm-3 label-align w-full md:w-1/4 text-sm font-medium text-slate-300" htmlFor="fullName">
                                                Tên admin <span className="required text-rose-500">*</span>
                                            </label>
                                            <div className="col-md-6 col-sm-6 w-full md:w-3/4">
                                                <input
                                                    type="text"
                                                    id="fullName"
                                                    name="fullName"
                                                    required
                                                    className="form-control w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
                                                    placeholder="Nhập tên admin"
                                                    value={adminProfile.fullName}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                        </div>

                                        <div className="item form-group flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4">
                                            <label className="col-form-label col-md-3 col-sm-3 label-align w-full md:w-1/4 text-sm font-medium text-slate-300" htmlFor="password">
                                                Mật khẩu <span className="required text-rose-500">*</span>
                                            </label>
                                            <div className="col-md-6 col-sm-6 w-full md:w-3/4">
                                                <input
                                                    type="password"
                                                    id="password"
                                                    name="password"
                                                    required
                                                    className="form-control w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
                                                    placeholder="Nhập mật khẩu"
                                                    value={adminProfile.password}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                        </div>

                                        <div className="item form-group flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4">
                                            <label htmlFor="email" className="col-form-label col-md-3 col-sm-3 label-align w-full md:w-1/4 text-sm font-medium text-slate-300">
                                                Email
                                            </label>
                                            <div className="col-md-6 col-sm-6 w-full md:w-3/4">
                                                <input
                                                    id="email"
                                                    className="form-control w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
                                                    type="email"
                                                    name="email"
                                                    required
                                                    placeholder="Nhập email"
                                                    value={adminProfile.email}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                        </div>

                                        <div className="item form-group flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4">
                                            <label htmlFor="address" className="col-form-label col-md-3 col-sm-3 label-align w-full md:w-1/4 text-sm font-medium text-slate-300">
                                                Địa chỉ
                                            </label>
                                            <div className="col-md-6 col-sm-6 w-full md:w-3/4">
                                                <input
                                                    id="address"
                                                    className="form-control w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
                                                    type="text"
                                                    name="address"
                                                    required
                                                    placeholder="Nhập địa chỉ"
                                                    value={adminProfile.address}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                        </div>

                                        <div className="ln_solid border-t border-slate-800 my-4"></div>

                                        <div className="item form-group">
                                            <div className="col-md-6 col-sm-6 offset-md-3">
                                                <button type="submit" className="btn btn-success bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-2 rounded-lg transition-colors shadow-md text-sm">
                                                    Cập nhật
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AdminProfileTourForm;