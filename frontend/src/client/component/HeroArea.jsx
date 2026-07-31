import React from 'react';
// Dùng thư viện react-icons (Giống với file Header)
import { FaMapMarkerAlt, FaSearch } from 'react-icons/fa';
import { FaRegCalendarAlt } from 'react-icons/fa';
import bannerImg from '../assets/images/hero/hero.jpg';

const HeroArea = () => {
    return (
        <section className="relative pt-40 pb-32 lg:pt-56 lg:pb-40 bg-gray-900 z-10 mt-[72px] lg:mt-[88px]">

            {/* Lớp nền Hình ảnh & Lớp phủ mờ (Overlay) */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/50 z-10"></div>
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{
                        backgroundImage: `url('${bannerImg}')`,
                    }}
                ></div>
            </div>

            <div className="relative z-20 container mx-auto px-4">

                {/* Tiêu đề chính */}
                <h1
                    className="text-5xl md:text-7xl font-bold text-white text-center mb-16"
                    data-aos="flip-up"
                    data-aos-delay="50"
                    data-aos-duration="1500"
                >
                    Tours Du Lịch
                </h1>

                {/* Khu vực Form Tìm kiếm */}
                <form action="/search" method="GET" id="search_form" className="max-w-6xl mx-auto">
                    <div
                        className="bg-white rounded-xl shadow-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6"
                        data-aos="zoom-out-down"
                        data-aos-duration="1500"
                    >

                        {/* 1. Chọn Điểm đến */}
                        <div className="w-full md:flex-1">
                            <div className="flex items-center text-gray-700 font-semibold mb-2">
                                <FaMapMarkerAlt className="text-orange-500 mr-2" />
                                <span className="text-sm">Điểm đến</span>
                            </div>
                            <select
                                name="destination"
                                id="destination"
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all cursor-pointer"
                            >
                                <option value="">Chọn điểm đến</option>
                                <option value="dn">Đà Nẵng</option>
                                <option value="cd">Côn Đảo</option>
                                <option value="hn">Hà Nội</option>
                                <option value="hcm">TP. Hồ Chí Minh</option>
                                <option value="hl">Hạ Long</option>
                                <option value="nb">Ninh Bình</option>
                                <option value="pq">Phú Quốc</option>
                                <option value="dl">Đà Lạt</option>
                                <option value="qt">Quảng Trị</option>
                                <option value="kh">Khánh Hòa (Nha Trang)</option>
                                <option value="ct">Cần Thơ</option>
                                <option value="vt">Vũng Tàu</option>
                                <option value="qn">Quảng Ninh</option>
                                <option value="la">Lào Cai (Sa Pa)</option>
                                <option value="bd">Bình Định (Quy Nhơn)</option>
                            </select>
                        </div>

                        {/* 2. Ngày khởi hành */}
                        <div className="w-full md:flex-1">
                            <div className="flex items-center text-gray-700 font-semibold mb-2">
                                <FaRegCalendarAlt className="text-orange-500 mr-2" />
                                <span className="text-sm">Ngày khởi hành</span>
                            </div>
                            <input
                                type="date"
                                id="start_date"
                                name="start_date"
                                // Xóa class của jQuery đi cho sạch code vì html5 đã có sẵn lịch
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all cursor-pointer"

                                // Gọi hàm showPicker() của trình duyệt khi click vào ô input
                                onClick={(e) => {
                                    if (e.target.showPicker) {
                                        e.target.showPicker();
                                    }
                                }}
                            />
                        </div>

                        {/* 3. Ngày kết thúc */}
                        <div className="w-full md:flex-1">
                            <div className="flex items-center text-gray-700 font-semibold mb-2">
                                <FaRegCalendarAlt className="text-orange-500 mr-2" />
                                <span className="text-sm">Ngày kết thúc</span>
                            </div>
                            <input
                                type="text"
                                id="end_date"
                                name="end_date"
                                className="datetimepicker datetimepicker-custom w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all cursor-pointer"
                                placeholder="Chọn ngày về"
                                readOnly
                            />
                        </div>

                        {/* 4. Nút Tìm kiếm */}
                        <div className="w-full md:w-auto mt-4 md:mt-7">
                            <button
                                className="w-full md:w-auto bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-orange-500/50"
                                type="submit"
                            >
                                <span>Tìm kiếm</span>
                                <FaSearch />
                            </button>
                        </div>

                    </div>
                </form>

            </div>
        </section>
    );
};

export default HeroArea;