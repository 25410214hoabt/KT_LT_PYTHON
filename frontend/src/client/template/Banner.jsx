import React from 'react';
// Import hình ảnh trực tiếp từ cây thư mục
import bannerImg from '../assets/images/banner/banner.jpg';

const Banner = ({ title = 'Tiêu đề trang' }) => {
    return (
        <section
            className="relative z-10 pt-40 pb-28 bg-cover bg-center bg-no-repeat mt-[72px] lg:mt-[88px]"
            // Sử dụng template string để chèn biến bannerImg vào
            style={{ backgroundImage: `url(${bannerImg})` }}
        >
            {/* Lớp phủ mờ (Overlay) giúp chữ màu trắng nổi bật hơn trên nền ảnh */}
            <div className="absolute inset-0 bg-black/60 -z-10"></div>

            <div className="container mx-auto px-4">
                <div className="text-center text-white">

                    {/* Tiêu đề trang */}
                    <h2
                        className="text-4xl md:text-5xl font-bold mb-4"
                        data-aos="fade-left"
                        data-aos-duration="1500"
                        data-aos-offset="50"
                    >
                        {title}
                    </h2>

                    {/* Breadcrumb (Đường dẫn) */}
                    <nav aria-label="breadcrumb">
                        <ol
                            className="flex justify-center items-center space-x-3 text-base md:text-lg"
                            data-aos="fade-right"
                            data-aos-delay="200"
                            data-aos-duration="1500"
                            data-aos-offset="50"
                        >
                            <li>
                                <a href="/" className="hover:text-orange-500 transition-colors">
                                    Trang chủ
                                </a>
                            </li>
                            <li className="text-gray-400">/</li>
                            <li className="text-orange-500 font-semibold cursor-default">
                                {title}
                            </li>
                        </ol>
                    </nav>

                </div>
            </div>
        </section>
    );
};

export default Banner;