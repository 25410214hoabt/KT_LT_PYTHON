import React from 'react';
import {
    FaStar, FaHeart, FaMapMarkerAlt, FaAngleRight,
    FaArrowRight, FaChevronRight
} from 'react-icons/fa';
import { GiCampingTent } from 'react-icons/gi';

// --- IMPORT TẤT CẢ HÌNH ẢNH DÙNG TRONG TRANG ---
// Lưu ý: Hãy đảm bảo đường dẫn thư mục ../assets/... khớp với cấu trúc thực tế của bạn
import aboutImg from '../assets/images/about/about.png';
import featureBoxImg from '../assets/images/features/features-box.jpg';
import author1 from '../assets/images/features/feature-author1.jpg';
import author2 from '../assets/images/features/feature-author2.jpg';
import author3 from '../assets/images/features/feature-author3.jpg';
import cta1 from '../assets/images/cta/cta1.jpg';
import cta2 from '../assets/images/cta/cta2.jpg';
import cta3 from '../assets/images/cta/cta3.jpg';

const HomeContent = ({ tours = [], toursPopular = [] }) => {
    return (
        <div className="w-full">
            {/* --- Destinations Area start --- */}
            <section className="bg-gray-900 pt-24 pb-16 relative z-10">
                <div className="container mx-auto px-4">
                    <div className="flex justify-center">
                        <div className="w-full lg:w-8/12 text-center mb-16" data-aos="fade-up" data-aos-duration="1500" data-aos-offset="50">
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Khám phá kho báu Việt Nam cùng Travela</h2>
                            <p className="text-gray-400 text-lg">
                                Website <span className="count-text plus text-orange-500 font-bold" data-speed="3000" data-stop="24080">2400</span> phổ biến nhất mà bạn sẽ nhớ
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {tours.map((tour, index) => (
                            <div key={tour.tourId || index} className="bg-white rounded-2xl overflow-hidden shadow-lg group flex flex-col" data-aos="fade-up" data-aos-duration="1500" data-aos-offset="50">
                                {/* Hình ảnh */}
                                <div className="relative h-64 overflow-hidden">
                                    <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1 z-10 shadow-md">
                                        <FaStar /> {tour.rating ? tour.rating.toFixed(1) : '0.0'}
                                    </div>
                                    <button className="absolute top-4 right-4 text-white hover:text-red-500 text-xl z-10 transition-colors drop-shadow-md">
                                        <FaHeart />
                                    </button>
                                    <img
                                        src={`/admin/assets/images/gallery-tours/${tour.images?.[0]}`}
                                        alt="Destination"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                </div>

                                {/* Nội dung */}
                                <div className="p-6 flex-1">
                                    <span className="text-orange-500 text-sm font-semibold flex items-center gap-2 mb-2">
                                        <FaMapMarkerAlt />{tour.destination}
                                    </span>
                                    <h5 className="text-xl font-bold mb-3 leading-snug">
                                        <a href={`/tour-detail/${tour.tourId}`} className="hover:text-orange-500 transition-colors">{tour.title}</a>
                                    </h5>
                                    <span className="text-gray-500 text-sm block">{tour.time}</span>
                                </div>

                                {/* Footer Card */}
                                <div className="border-t border-gray-100 p-6 flex justify-between items-center">
                                    <span className="text-gray-900 font-bold text-lg">
                                        {tour.priceAdult ? tour.priceAdult.toLocaleString('vi-VN') : 0} <span className="text-sm font-normal text-gray-500">VND / người</span>
                                    </span>
                                    <a href={`/tour-detail/${tour.tourId}`} className="text-orange-500 hover:text-orange-600 font-semibold flex items-center gap-2 transition-colors">
                                        Đặt ngay <FaAngleRight />
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/* --- Destinations Area end --- */}


            {/* --- About Us Area start --- */}
            <section className="py-24 relative z-10 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row items-center gap-16">

                        {/* Cột chữ */}
                        <div className="w-full lg:w-5/12" data-aos="fade-left" data-aos-duration="1500" data-aos-offset="50">
                            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 leading-tight">
                                Du lịch với sự tự tin. Lý do hàng đầu để chọn công ty chúng tôi
                            </h2>
                            <p className="text-gray-600 mb-8 leading-relaxed">
                                Chúng tôi sẽ nỗ lực hết mình để biến giấc mơ du lịch của bạn thành hiện thực, từ những viên ngọc ẩn giấu đến những điểm tham quan không thể bỏ qua.
                            </p>

                            <div className="bg-orange-50 rounded-xl p-6 mb-8 border-l-4 border-orange-500">
                                <span className="text-lg font-semibold text-gray-900">
                                    Chúng tôi có <span className="text-orange-500 text-2xl font-bold mx-1 count-text plus" data-speed="3000" data-stop="5">0</span> Năm kinh nghiệm
                                </span>
                            </div>

                            <div className="flex flex-wrap gap-8 mb-10">
                                <div>
                                    <span className="block text-4xl font-bold text-gray-900 mb-1 count-text k-plus" data-speed="2000" data-stop="1">0</span>
                                    <span className="text-gray-600 font-medium">Điểm đến phổ biến</span>
                                </div>
                                <div>
                                    <span className="block text-4xl font-bold text-gray-900 mb-1 count-text m-plus" data-speed="3000" data-stop="8">0</span>
                                    <span className="text-gray-600 font-medium">Khách hàng hài lòng</span>
                                </div>
                            </div>

                            <a href="/destination" className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-lg transition-all shadow-lg hover:shadow-orange-500/40">
                                Khám phá Điểm đến <FaArrowRight />
                            </a>
                        </div>

                        {/* Cột hình ảnh - Đã giới hạn chiều rộng tối đa (max-w-md hoặc max-w-lg) để không bị quá to */}
                        <div className="w-full lg:w-7/12 flex justify-center" data-aos="fade-right" data-aos-duration="1500" data-aos-offset="50">
                            <div className="relative rounded-3xl overflow-hidden shadow-xl max-w-lg w-full">
                                <img src={aboutImg} alt="About" className="w-full h-auto object-cover" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* --- About Us Area end --- */}


            {/* --- Popular Destinations Area start --- */}
            <section className="relative z-10 py-12">
                <div className="container mx-auto px-4">
                    <div className="bg-gray-50 rounded-[40px] p-8 md:p-16 shadow-sm">
                        <div className="text-center mb-16" data-aos="fade-up" data-aos-duration="1500" data-aos-offset="50">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Khám phá các điểm đến phổ biến</h2>
                            <p className="text-gray-600">
                                Website <span className="count-text plus text-orange-500 font-bold" data-speed="3000" data-stop="24080">0</span> trải nghiệm phổ biến nhất
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                            {toursPopular.map((tour, index) => (
                                <div
                                    key={tour.tourId || index}
                                    className={`relative rounded-2xl overflow-hidden group cursor-pointer h-72 ${(index === 2 || index === 3) ? "md:col-span-2" : "xl:col-span-1"
                                        }`}
                                    data-aos="zoom-in" data-aos-duration="1500" data-aos-offset="50"
                                >
                                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-500 z-10"></div>
                                    <img
                                        src={`/admin/assets/images/gallery-tours/${tour.images?.[0]}`}
                                        alt="Destination"
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />

                                    <button className="absolute top-4 right-4 text-white hover:text-red-500 text-xl z-20 transition-colors drop-shadow-md">
                                        <FaHeart />
                                    </button>

                                    <div className="absolute bottom-0 left-0 right-0 p-6 z-20 flex justify-between items-end">
                                        <div>
                                            <h6 className="text-2xl font-bold text-white mb-1 drop-shadow-md">
                                                <a href={`/tour-detail/${tour.tourId}`} className="hover:text-orange-400 transition-colors">{tour.title}</a>
                                            </h6>
                                            <span className="text-gray-200 text-sm drop-shadow-md">{tour.time}</span>
                                        </div>
                                        <a href={`/tour-detail/${tour.tourId}`} className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center hover:bg-orange-600 transition-colors shadow-lg">
                                            <FaChevronRight />
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            {/* --- Popular Destinations Area end --- */}


            {/* --- Features Area start --- */}
            <section className="py-24 relative z-10 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col xl:flex-row gap-16 items-center">

                        {/* Cột trái: Hình ảnh & Box Khách hàng (Đã thu gọn kích thước ảnh) */}
                        <div className="w-full xl:w-5/12" data-aos="fade-right" data-aos-duration="1500" data-aos-offset="50">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 leading-tight">
                                Trải nghiệm du lịch tuyệt đỉnh mang đến sự khác biệt
                            </h2>
                            <div className="relative rounded-3xl overflow-hidden shadow-xl max-w-md mx-auto xl:mx-0">
                                <img src={featureBoxImg} alt="Features" className="w-full h-[380px] object-cover" />

                                {/* Box nổi lên trên ảnh */}
                                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-lg">
                                    <div className="flex -space-x-3 mb-3">
                                        <img src={author1} alt="Author" className="w-11 h-11 rounded-full border-2 border-white object-cover" />
                                        <img src={author2} alt="Author" className="w-11 h-11 rounded-full border-2 border-white object-cover" />
                                        <img src={author3} alt="Author" className="w-11 h-11 rounded-full border-2 border-white object-cover" />
                                        <div className="w-11 h-11 rounded-full border-2 border-white bg-orange-500 text-white font-bold flex items-center justify-center text-xs z-10">4k+</div>
                                    </div>
                                    <h6 className="font-bold text-gray-900 text-sm mb-1">850K+ Khách hàng hài lòng</h6>
                                    <div className="text-gray-500 text-xs">
                                        <span className="font-bold text-orange-500 count-text plus" data-speed="3000" data-stop="5">0</span> Năm cung cấp hành trình cá nhân hóa
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Cột phải: 4 Tính năng (Grid 2x2) */}
                        <div className="w-full xl:w-7/12" data-aos="fade-left" data-aos-duration="1500" data-aos-offset="50">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-xl transition-all duration-300 border border-gray-100 group">
                                    <div className="w-14 h-14 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center text-2xl mb-4 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                                        <GiCampingTent />
                                    </div>
                                    <h5 className="text-lg font-bold mb-2"><a href="/tours" className="hover:text-orange-500">Chinh Phục Cảnh Quan</a></h5>
                                    <p className="text-gray-600 text-sm leading-relaxed">Khám phá những cảnh đẹp hùng vĩ và tuyệt vời của đất nước Việt Nam.</p>
                                </div>
                                <div className="bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-xl transition-all duration-300 border border-gray-100 group md:mt-8">
                                    <div className="w-14 h-14 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center text-2xl mb-4 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                                        <GiCampingTent />
                                    </div>
                                    <h5 className="text-lg font-bold mb-2"><a href="/tours" className="hover:text-orange-500">Trải Nghiệm Đặc Sắc</a></h5>
                                    <p className="text-gray-600 text-sm leading-relaxed">Trải nghiệm những hoạt động và lễ hội đặc trưng của văn hóa Việt.</p>
                                </div>
                                <div className="bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-xl transition-all duration-300 border border-gray-100 group">
                                    <div className="w-14 h-14 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center text-2xl mb-4 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                                        <GiCampingTent />
                                    </div>
                                    <h5 className="text-lg font-bold mb-2"><a href="/tours" className="hover:text-orange-500">Khám Phá Di Sản</a></h5>
                                    <p className="text-gray-600 text-sm leading-relaxed">Khám phá các di sản thế giới và những kỳ quan thiên nhiên nổi tiếng.</p>
                                </div>
                                <div className="bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-xl transition-all duration-300 border border-gray-100 group md:mt-8">
                                    <div className="w-14 h-14 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center text-2xl mb-4 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                                        <GiCampingTent />
                                    </div>
                                    <h5 className="text-lg font-bold mb-2"><a href="/tours" className="hover:text-orange-500">Vẻ Đẹp Thiên Nhiên</a></h5>
                                    <p className="text-gray-600 text-sm leading-relaxed">Chinh phục vẻ đẹp tự nhiên hoang sơ và kỳ vĩ của Việt Nam.</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
            {/* --- Features Area end --- */}


            {/* --- CTA Area start --- */}
            <section className="pt-16 pb-24 relative z-10 bg-white">
                <div className="container-fluid px-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-0">

                        {/* CTA 1 */}
                        <div className="relative h-[400px] flex flex-col justify-center items-center text-center p-8 group overflow-hidden" data-aos="zoom-in-up" data-aos-duration="1500">
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-500 z-10"></div>
                            <img src={cta1} alt="CTA 1" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="relative z-20">
                                <span className="text-orange-400 font-bold tracking-wider uppercase text-sm mb-4 block">Văn Hóa</span>
                                <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 leading-snug">Tìm hiểu những giá trị văn hóa độc đáo của các vùng miền Việt Nam.</h2>
                                <a href="/tours" className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition-colors">
                                    Khám phá <FaArrowRight />
                                </a>
                            </div>
                        </div>

                        {/* CTA 2 */}
                        <div className="relative h-[400px] flex flex-col justify-center items-center text-center p-8 group overflow-hidden" data-aos="zoom-in-up" data-aos-delay="100" data-aos-duration="1500">
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-500 z-10"></div>
                            <img src={cta2} alt="CTA 2" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="relative z-20">
                                <span className="text-orange-400 font-bold tracking-wider uppercase text-sm mb-4 block">Bãi biển Sea</span>
                                <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 leading-snug">Bãi trong xanh dạt dào ở Việt Nam</h2>
                                <a href="/tours" className="inline-flex items-center gap-2 bg-white text-gray-900 hover:bg-orange-500 hover:text-white font-bold py-3 px-8 rounded-lg transition-colors">
                                    Khám phá <FaArrowRight />
                                </a>
                            </div>
                        </div>

                        {/* CTA 3 */}
                        <div className="relative h-[400px] flex flex-col justify-center items-center text-center p-8 group overflow-hidden md:col-span-2 xl:col-span-1" data-aos="zoom-in-up" data-aos-delay="200" data-aos-duration="1500">
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-500 z-10"></div>
                            <img src={cta3} alt="CTA 3" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="relative z-20">
                                <span className="text-orange-400 font-bold tracking-wider uppercase text-sm mb-4 block">Thác nước</span>
                                <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 leading-snug">Khám phá thác nước lớn nhất Việt Nam</h2>
                                <a href="/tours" className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition-colors">
                                    Khám phá <FaArrowRight />
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
            {/* --- CTA Area end --- */}
        </div>
    );
};

export default HomeContent;