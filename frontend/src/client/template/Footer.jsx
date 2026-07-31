import React from 'react';
import {
    FaFacebookF, FaYoutube, FaPinterest, FaTwitter,
    FaMapMarkedAlt, FaEnvelope, FaClock, FaPhoneVolume, FaArrowRight
} from 'react-icons/fa';

const Footer = () => {
    return (
        <footer
            className="relative z-10 bg-cover bg-center bg-no-repeat text-white pt-20"
            style={{ backgroundImage: "url('/clients/assets/images/backgrounds/footer.jpg')" }}
        >
            {/* Lớp phủ mờ (Overlay) đen */}
            <div className="absolute inset-0 bg-black/80 -z-10"></div>

            <div className="container mx-auto px-4">

                {/* --- Footer Top --- */}
                <div className="pb-10 border-b border-gray-700/50 flex flex-col lg:flex-row justify-between gap-12">

                    {/* Cột 1: Logo & Giới thiệu */}
                    <div className="w-full lg:w-5/12" data-aos="fade-up" data-aos-duration="1500" data-aos-offset="50">
                        <div className="mb-6">
                            <a href="/">
                                <img src="/clients/assets/images/logos/logo.png" alt="Logo" className="max-w-[180px]" />
                            </a>
                        </div>
                        <p className="text-gray-300 leading-relaxed mb-6">
                            Chúng tôi biên soạn các hành trình riêng biệt phù hợp với sở thích của bạn, đảm bảo mọi
                            chuyến đi đều liền mạch và làm phong phú thêm những viên ngọc ẩn giấu.
                        </p>
                        <div className="flex space-x-3">
                            <a href="https://www.facebook.com/dienne.dev" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 transition-colors duration-300"><FaFacebookF /></a>
                            <a href="/contact" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 transition-colors duration-300"><FaYoutube /></a>
                            <a href="/contact" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 transition-colors duration-300"><FaPinterest /></a>
                            <a href="/contact" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 transition-colors duration-300"><FaTwitter /></a>
                        </div>
                    </div>

                    {/* Cột 2: Đăng ký nhận bản tin */}
                    <div className="w-full lg:w-5/12" data-aos="fade-up" data-aos-delay="50" data-aos-duration="1500" data-aos-offset="50">
                        <div className="mb-6">
                            <h2 className="text-3xl font-bold mb-3">Đăng ký nhận bản tin</h2>
                            <p className="text-gray-300">
                                Website <span className="text-orange-500 font-bold text-xl">34,500+</span> trải nghiệm phổ biến nhất mà bạn sẽ nhớ
                            </p>
                        </div>
                        <form className="flex flex-col sm:flex-row gap-3" action="#">
                            <input
                                id="news-email"
                                type="email"
                                placeholder="Email Address"
                                required
                                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-5 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                            />
                            <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg flex items-center justify-center space-x-2 transition-colors duration-300 shadow-lg hover:shadow-orange-500/50">
                                <span>Đăng ký</span>
                                <FaArrowRight />
                            </button>
                        </form>
                    </div>
                </div>

                {/* --- Footer Widget Area --- */}
                <div className="py-16 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-8">

                    {/* Cột Widget 1 */}
                    <div data-aos="fade-up" data-aos-duration="1500" data-aos-offset="50">
                        <h5 className="text-xl font-bold mb-6 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-1 after:bg-orange-500">
                            Dịch vụ
                        </h5>
                        <ul className="space-y-3 text-gray-300">
                            <li><a href="/team" className="hover:text-orange-500 transition-colors">Hướng dẫn viên du lịch tốt nhất</a></li>
                            <li><a href="/tours" className="hover:text-orange-500 transition-colors">Đặt tour</a></li>
                            <li><a href="/tours" className="hover:text-orange-500 transition-colors">Đặt vé</a></li>
                        </ul>
                    </div>

                    {/* Cột Widget 2 */}
                    <div data-aos="fade-up" data-aos-delay="50" data-aos-duration="1500" data-aos-offset="50">
                        <h5 className="text-xl font-bold mb-6 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-1 after:bg-orange-500">
                            Công ty
                        </h5>
                        <ul className="space-y-3 text-gray-300">
                            <li><a href="/about" className="hover:text-orange-500 transition-colors">Giới thiệu về công ty</a></li>
                            <li><a href="/contact" className="hover:text-orange-500 transition-colors">Việc làm và nghề nghiệp</a></li>
                            <li><a href="/contact" className="hover:text-orange-500 transition-colors">Liên hệ với chúng tôi</a></li>
                        </ul>
                    </div>

                    {/* Cột Widget 3 */}
                    <div data-aos="fade-up" data-aos-delay="100" data-aos-duration="1500" data-aos-offset="50">
                        <h5 className="text-xl font-bold mb-6 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-1 after:bg-orange-500">
                            Điểm đến
                        </h5>
                        <ul className="space-y-3 text-gray-300">
                            <li><a href="/destination" className="hover:text-orange-500 transition-colors">Miền Bắc</a></li>
                            <li><a href="/destination" className="hover:text-orange-500 transition-colors">Miền Trung</a></li>
                            <li><a href="/destination" className="hover:text-orange-500 transition-colors">Miền Nam</a></li>
                        </ul>
                    </div>

                    {/* Cột Widget 4 */}
                    <div data-aos="fade-up" data-aos-delay="150" data-aos-duration="1500" data-aos-offset="50">
                        <h5 className="text-xl font-bold mb-6 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-1 after:bg-orange-500">
                            Thể loại
                        </h5>
                        <ul className="space-y-3 text-gray-300">
                            <li><a href="/contact" className="hover:text-orange-500 transition-colors">Phiêu lưu</a></li>
                            <li><a href="/contact" className="hover:text-orange-500 transition-colors">Tour gia đình</a></li>
                            <li><a href="/contact" className="hover:text-orange-500 transition-colors">Tour động vật hoang dã</a></li>
                        </ul>
                    </div>

                    {/* Cột Widget 5 (Liên hệ) */}
                    <div className="col-span-2 md:col-span-3 xl:col-span-1" data-aos="fade-up" data-aos-delay="200" data-aos-duration="1500" data-aos-offset="50">
                        <h5 className="text-xl font-bold mb-6 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-1 after:bg-orange-500">
                            Liên hệ
                        </h5>
                        <ul className="space-y-4 text-gray-300">
                            <li className="flex items-start space-x-3">
                                <FaMapMarkedAlt className="mt-1 text-orange-500 flex-shrink-0 text-lg" />
                                <span>470 Tran Dai Nghia, Ngu Hanh Son, Da Nang</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <FaEnvelope className="text-orange-500 flex-shrink-0 text-lg" />
                                <a href="mailto:minhdien.dev@gmail.com" className="hover:text-orange-500 transition-colors break-all">minhdien.dev@gmail.com</a>
                            </li>
                            <li className="flex items-start space-x-3">
                                <FaClock className="mt-1 text-orange-500 flex-shrink-0 text-lg" />
                                <span>Thứ 2 - Thứ 6, 08am - 05pm</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <FaPhoneVolume className="text-orange-500 flex-shrink-0 text-lg" />
                                <a href="tel:+88012334588" className="hover:text-orange-500 transition-colors">+880 (123) 345 88</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* --- Footer Bottom --- */}
            <div className="border-t border-gray-700/50 py-6">
                <div className="container mx-auto px-4 flex flex-col lg:flex-row justify-between items-center gap-4">
                    <div className="text-gray-400 text-sm text-center lg:text-left">
                        <p>@Copy 2024 <a href="/" className="text-white hover:text-orange-500 font-semibold transition-colors">Travela</a>, All rights reserved</p>
                    </div>
                    <ul className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm text-gray-400">
                        <li><a href="/about" className="hover:text-orange-500 transition-colors">Điều khoản</a></li>
                        <li><a href="/about" className="hover:text-orange-500 transition-colors">Chính sách bảo mật</a></li>
                        <li><a href="/about" className="hover:text-orange-500 transition-colors">Thông báo pháp lý</a></li>
                        <li><a href="/about" className="hover:text-orange-500 transition-colors">Khả năng truy cập</a></li>
                    </ul>
                </div>
            </div>

            {/* Nút Cuộn Lên Đầu Trang */}
            <button
                className="fixed bottom-8 right-8 z-50 bg-orange-500 hover:bg-orange-600 rounded-full p-3 shadow-lg transition-transform hover:-translate-y-1"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
                <img src="/clients/assets/images/icons/scroll-up.png" alt="Scroll Up" className="w-6 h-6" />
            </button>
        </footer>
    );
};

export default Footer;