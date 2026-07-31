import React from 'react';
import { FaUser, FaClock, FaArrowUp, FaChevronUp, FaTimes, FaWrench, FaSquare } from 'react-icons/fa'; ``

const Dashboard = ({
    summary = { tourWorking: 0, countBooking: 0, totalAmount: 0 },
    dataDomain = { values: [0, 0, 0] },
    paymentStatus = {},
    toursBooked = [],
    newBooking = [],
    revenue = []
}) => {
    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 p-6">
            <div className="main_container space-y-6">

                {/* --- Top Tiles --- */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 shadow-sm">
                        <span className="text-slate-400 text-sm flex items-center gap-2 mb-2">
                            <FaUser className="text-orange-500" /> Tổng số tours đang hoạt động
                        </span>
                        <div className="text-2xl font-bold text-emerald-400 flex items-center gap-1">
                            <FaArrowUp className="text-sm" /> {summary?.tourWorking || 0}
                        </div>
                    </div>

                    <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 shadow-sm">
                        <span className="text-slate-400 text-sm flex items-center gap-2 mb-2">
                            <FaClock className="text-orange-500" /> Tổng số lượt booking
                        </span>
                        <div className="text-2xl font-bold text-emerald-400 flex items-center gap-1">
                            <FaArrowUp className="text-sm" /> {summary?.countBooking || 0}
                        </div>
                    </div>

                    <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 shadow-sm">
                        <span className="text-slate-400 text-sm flex items-center gap-2 mb-2">
                            <FaUser className="text-orange-500" /> Số người dùng đăng ký
                        </span>
                        <div className="text-2xl font-bold text-emerald-400 flex items-center gap-1">
                            <FaArrowUp className="text-sm" /> 2,500
                        </div>
                    </div>

                    <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 shadow-sm">
                        <span className="text-slate-400 text-sm flex items-center gap-2 mb-2">
                            <FaUser className="text-orange-500" /> Tổng doanh thu
                        </span>
                        <div className="text-xl font-bold text-rose-500">
                            {Number(summary?.totalAmount || 0).toLocaleString('vi-VN')} vnđ
                        </div>
                    </div>
                </div>

                {/* --- Row 2 --- */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-sm">
                        <div className="flex justify-between items-center pb-4 border-b border-slate-700 mb-6">
                            <h2 className="text-lg font-bold text-white">Điểm đến</h2>
                            <div className="flex items-center gap-3 text-slate-400">
                                <button className="hover:text-white transition-colors"><FaChevronUp /></button>
                                <button className="hover:text-white transition-colors"><FaWrench /></button>
                                <button className="hover:text-white transition-colors"><FaTimes /></button>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
                            <div className="flex justify-center">
                                <canvas
                                    className="canvasDoughnut max-w-[140px] max-h-[140px]"
                                    data-chart-values={JSON.stringify(dataDomain?.values || [0, 0, 0])}
                                ></canvas>
                            </div>
                            <div>
                                <table className="w-full space-y-3">
                                    <tbody className="space-y-3 block">
                                        <tr className="flex justify-between items-center">
                                            <td className="flex items-center gap-2 text-slate-300"><FaSquare className="text-rose-500" /> Miền Bắc</td>
                                            <td className="font-semibold">{dataDomain?.values?.[0] || 0}</td>
                                        </tr>
                                        <tr className="flex justify-between items-center">
                                            <td className="flex items-center gap-2 text-slate-300"><FaSquare className="text-emerald-500" /> Miền Trung</td>
                                            <td className="font-semibold">{dataDomain?.values?.[1] || 0}</td>
                                        </tr>
                                        <tr className="flex justify-between items-center">
                                            <td className="flex items-center gap-2 text-slate-300"><FaSquare className="text-purple-500" /> Miền Nam</td>
                                            <td className="font-semibold">{dataDomain?.values?.[2] || 0}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-sm">
                        <div className="flex justify-between items-center pb-4 border-b border-slate-700 mb-6">
                            <h2 className="text-lg font-bold text-white">Đặt tour</h2>
                            <div className="flex items-center gap-3 text-slate-400">
                                <button className="hover:text-white transition-colors"><FaChevronUp /></button>
                                <button className="hover:text-white transition-colors"><FaWrench /></button>
                                <button className="hover:text-white transition-colors"><FaTimes /></button>
                            </div>
                        </div>
                        <div
                            id="echart_donut"
                            data-payment-method={JSON.stringify(paymentStatus || {})}
                            className="w-full h-[350px] flex items-center justify-center relative"
                        ></div>
                    </div>
                </div>

                {/* --- Row 3 --- */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-sm">
                        <div className="flex justify-between items-center pb-4 border-b border-slate-700 mb-6">
                            <h2 className="text-lg font-bold text-white">Tours <span className="text-xs font-normal text-slate-400">được đặt nhiều nhất</span></h2>
                            <div className="flex items-center gap-3 text-slate-400">
                                <button className="hover:text-white transition-colors"><FaChevronUp /></button>
                                <button className="hover:text-white transition-colors"><FaTimes /></button>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-700 text-slate-400 text-sm">
                                        <th className="py-3 px-4">ID</th>
                                        <th className="py-3 px-4">Tên</th>
                                        <th className="py-3 px-4">Số chỗ đã đặt</th>
                                        <th className="py-3 px-4">Số chỗ còn trống</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-700/50">
                                    {toursBooked?.map((item) => (
                                        <tr key={item.tourId} className="hover:bg-slate-700/30 transition-colors">
                                            <th scope="row" className="py-3 px-4 font-medium">{item.tourId}</th>
                                            <td className="py-3 px-4">{item.title}</td>
                                            <td className="py-3 px-4 text-emerald-400 font-semibold">{item.booked_quantity}</td>
                                            <td className="py-3 px-4">{item.quantity}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-sm">
                        <div className="flex justify-between items-center pb-4 border-b border-slate-700 mb-6">
                            <h2 className="text-lg font-bold text-white">Đơn đặt mới</h2>
                            <div className="flex items-center gap-3 text-slate-400">
                                <button className="hover:text-white transition-colors"><FaChevronUp /></button>
                                <button className="hover:text-white transition-colors"><FaTimes /></button>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse border border-slate-700">
                                <thead>
                                    <tr className="bg-slate-700/50 text-slate-300 text-sm">
                                        <th className="py-3 px-4 border border-slate-700">ID</th>
                                        <th className="py-3 px-4 border border-slate-700">Họ và tên</th>
                                        <th className="py-3 px-4 border border-slate-700">Tên tours</th>
                                        <th className="py-3 px-4 border border-slate-700">Tổng tiền</th>
                                        <th className="py-3 px-4 border border-slate-700">Trạng thái</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-700">
                                    {newBooking?.map((item) => (
                                        <tr key={item.bookingId} className="hover:bg-slate-700/30 transition-colors">
                                            <th scope="row" className="py-3 px-4 border border-slate-700 font-medium">
                                                <a href={`/admin/booking-detail/${item.bookingId}`} className="text-orange-400 hover:underline">
                                                    {item.bookingId}
                                                </a>
                                            </th>
                                            <td className="py-3 px-4 border border-slate-700">{item.fullName}</td>
                                            <td className="py-3 px-4 border border-slate-700">{item.tour_name}</td>
                                            <td className="py-3 px-4 border border-slate-700">{Number(item.totalPrice || 0).toLocaleString('vi-VN')}</td>
                                            <td className="py-3 px-4 border border-slate-700">
                                                <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs px-2.5 py-1 rounded-full font-medium">
                                                    Chưa xác nhận
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* --- Row 4 --- */}
                <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-sm">
                    <div className="flex justify-between items-center pb-4 border-b border-slate-700 mb-6">
                        <h2 className="text-lg font-bold text-white">Doanh thu theo tháng</h2>
                        <div className="flex items-center gap-3 text-slate-400">
                            <button className="hover:text-white transition-colors"><FaChevronUp /></button>
                            <button className="hover:text-white transition-colors"><FaWrench /></button>
                            <button className="hover:text-white transition-colors"><FaTimes /></button>
                        </div>
                    </div>
                    <div className="w-full h-80">
                        <canvas id="lineChart" data-revenue-per-month={JSON.stringify(revenue || [])}></canvas>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;