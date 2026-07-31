import React, { useRef, useState } from 'react';
import { FaChevronUp, FaTimes } from 'react-icons/fa';
import JoditEditor from 'jodit-react';

const AddTour = ({
    onSubmitStep1,
    onSubmitTimeline,
    dropzoneAction = "#"
}) => {
    const [currentStep, setCurrentStep] = useState(1);
    const [description, setDescription] = useState(''); // Thêm state này nếu dùng cho phần mô tả
    const editor = useRef(null);
    const [content, setContent] = useState('');
    const [timelines, setTimelines] = useState([{ title: '', content: '' }]);

    const addTimelineItem = () => {
        setTimelines([...timelines, { title: '', content: '' }]);
    };

    const removeTimelineItem = (index) => {
        const newTimelines = timelines.filter((_, i) => i !== index);
        setTimelines(newTimelines);
    };

    const handleTimelineChange = (index, field, value) => {
        const newTimelines = [...timelines];
        newTimelines[index][field] = value;
        setTimelines(newTimelines);
    };

    const [images, setImages] = useState([]);

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        setImages((prevImages) => [...prevImages, ...files]);
    };

    const removeImage = (index) => {
        setImages((prevImages) => prevImages.filter((_, i) => i !== index));
    };

    const [formDataStep1, setFormDataStep1] = useState({
        name: '',
        destination: '',
        domain: '',
        number: '',
        price_adult: '',
        price_child: '',
        start_date: '',
        end_date: ''
    });

    const handleChangeStep1 = (e) => {
        const { name, value } = e.target;
        setFormDataStep1((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 p-6 md:px-10">
            <div className="space-y-6">

                {/* Page Title & Search */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h3 className="text-2xl font-bold text-white">Thêm Tours</h3>
                    </div>
                    <div className="w-full md:w-72">
                        <div className="flex rounded-lg overflow-hidden border border-slate-700 bg-slate-800">
                            <input
                                type="text"
                                className="w-full bg-transparent px-4 py-2 text-sm text-white focus:outline-none placeholder-slate-400"
                                placeholder="Search for..."
                            />
                            <button className="bg-slate-700 hover:bg-slate-600 px-4 py-2 text-sm text-white transition-colors" type="button">
                                Go!
                            </button>
                        </div>
                    </div>
                </div>

                <div className="clearfix"></div>

                {/* Main Panel */}
                <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-sm overflow-hidden">

                    {/* Panel Header */}
                    <div className="flex justify-between items-center px-6 py-4 border-b border-slate-700">
                        <h2 className="text-lg font-bold text-white">Form</h2>
                        <div className="flex items-center gap-3 text-slate-400">
                            <button className="hover:text-white transition-colors"><FaChevronUp /></button>
                            <button className="hover:text-white transition-colors"><FaTimes /></button>
                        </div>
                    </div>

                    {/* Panel Content */}
                    <div className="p-6 md:p-8 space-y-6">
                        <p className="text-slate-400 text-sm">Thêm thông tin chi tiết để tạo một tour mới và bắt đầu thu hút khách hàng!</p>

                        {/* Smart Wizard Container */}
                        <div id="wizard" className="space-y-8">

                            {/* Wizard Steps Indicator */}
                            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-slate-700 pb-6">
                                <li
                                    onClick={() => setCurrentStep(1)}
                                    className={`flex items-center gap-4 p-3 rounded-xl border cursor-pointer transition-all ${currentStep === 1
                                        ? 'bg-orange-500/10 border-orange-500'
                                        : 'bg-slate-700/30 border-slate-700 hover:border-slate-500'
                                        }`}
                                >
                                    <span className={`w-10 h-10 rounded-full font-bold flex items-center justify-center shrink-0 ${currentStep === 1 ? 'bg-orange-500 text-white' : 'bg-slate-700 text-slate-300'
                                        }`}>1</span>
                                    <div>
                                        <span className="text-sm font-bold text-white block">Bước 1</span>
                                        <small className="text-xs text-slate-400">Nhập thông tin cơ bản</small>
                                    </div>
                                </li>

                                <li
                                    onClick={() => setCurrentStep(2)}
                                    className={`flex items-center gap-4 p-3 rounded-xl border cursor-pointer transition-all ${currentStep === 2
                                        ? 'bg-orange-500/10 border-orange-500'
                                        : 'bg-slate-700/30 border-slate-700 hover:border-slate-500'
                                        }`}
                                >
                                    <span className={`w-10 h-10 rounded-full font-bold flex items-center justify-center shrink-0 ${currentStep === 2 ? 'bg-orange-500 text-white' : 'bg-slate-700 text-slate-300'
                                        }`}>2</span>
                                    <div>
                                        <span className="text-sm font-bold text-white block">Bước 2</span>
                                        <small className="text-xs text-slate-400">Thêm hình ảnh tour</small>
                                    </div>
                                </li>

                                <li
                                    onClick={() => setCurrentStep(3)}
                                    className={`flex items-center gap-4 p-3 rounded-xl border cursor-pointer transition-all ${currentStep === 3
                                        ? 'bg-orange-500/10 border-orange-500'
                                        : 'bg-slate-700/30 border-slate-700 hover:border-slate-500'
                                        }`}
                                >
                                    <span className={`w-10 h-10 rounded-full font-bold flex items-center justify-center shrink-0 ${currentStep === 3 ? 'bg-orange-500 text-white' : 'bg-slate-700 text-slate-300'
                                        }`}>3</span>
                                    <div>
                                        <span className="text-sm font-bold text-white block">Bước 3</span>
                                        <small className="text-xs text-slate-400">Lịch trình chi tiết</small>
                                    </div>
                                </li>
                            </ul>

                            {/* --- BƯỚC 1 --- */}
                            {currentStep === 1 && (
                                <div id="step-1" className="w-full">
                                    <form onSubmit={(e) => {
                                        e.preventDefault();
                                        if (onSubmitStep1) onSubmitStep1(e, description, formDataStep1);
                                        setCurrentStep(2);
                                    }} className="space-y-5" id="form-step1">

                                        <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4">
                                            <label className="w-full md:w-1/5 text-sm font-medium text-slate-300 md:text-right">
                                                Tên <span className="text-rose-500">*</span>
                                            </label>
                                            <div className="w-full md:w-4/5">
                                                <input
                                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500"
                                                    name="name"
                                                    value={formDataStep1.name}
                                                    onChange={handleChangeStep1}
                                                    placeholder="Nhập tên Tour"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4">
                                            <label className="w-full md:w-1/5 text-sm font-medium text-slate-300 md:text-right">
                                                Điểm đến <span className="text-rose-500">*</span>
                                            </label>
                                            <div className="w-full md:w-4/5">
                                                <input
                                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500"
                                                    name="destination"
                                                    value={formDataStep1.destination}
                                                    onChange={handleChangeStep1}
                                                    placeholder="Điểm đến"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4">
                                            <label className="w-full md:w-1/5 text-sm font-medium text-slate-300 md:text-right">
                                                Khu vực <span className="text-rose-500">*</span>
                                            </label>
                                            <div className="w-full md:w-4/5">
                                                <select
                                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500"
                                                    name="domain"
                                                    id="domain"
                                                    value={formDataStep1.domain}
                                                    onChange={handleChangeStep1}
                                                >
                                                    <option value="" disabled>Chọn khu vực</option>
                                                    <option value="b">Miền Bắc</option>
                                                    <option value="t">Miền Trung</option>
                                                    <option value="n">Miền Nam</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4">
                                            <label className="w-full md:w-1/5 text-sm font-medium text-slate-300 md:text-right">
                                                Số lượng <span className="text-rose-500">*</span>
                                            </label>
                                            <div className="w-full md:w-4/5">
                                                <input
                                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500"
                                                    type="number"
                                                    name="number"
                                                    value={formDataStep1.number}
                                                    onChange={handleChangeStep1}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4">
                                            <label className="w-full md:w-1/5 text-sm font-medium text-slate-300 md:text-right">
                                                Giá người lớn <span className="text-rose-500">*</span>
                                            </label>
                                            <div className="w-full md:w-4/5">
                                                <input
                                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500"
                                                    type="number"
                                                    name="price_adult"
                                                    value={formDataStep1.price_adult}
                                                    onChange={handleChangeStep1}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4">
                                            <label className="w-full md:w-1/5 text-sm font-medium text-slate-300 md:text-right">
                                                Giá trẻ em <span className="text-rose-500">*</span>
                                            </label>
                                            <div className="w-full md:w-4/5">
                                                <input
                                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500"
                                                    type="number"
                                                    name="price_child"
                                                    value={formDataStep1.price_child}
                                                    onChange={handleChangeStep1}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4">
                                            <label className="w-full md:w-1/5 text-sm font-medium text-slate-300 md:text-right">
                                                Ngày khởi hành <span className="text-rose-500">*</span>
                                            </label>
                                            <div className="w-full md:w-4/5">
                                                <input
                                                    type="date"
                                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500 datetimepicker"
                                                    id="start_date"
                                                    name="start_date"
                                                    value={formDataStep1.start_date}
                                                    onChange={handleChangeStep1}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4">
                                            <label className="w-full md:w-1/5 text-sm font-medium text-slate-300 md:text-right">
                                                Ngày kết thúc <span className="text-rose-500">*</span>
                                            </label>
                                            <div className="w-full md:w-4/5">
                                                <input
                                                    type="date"
                                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500 datetimepicker"
                                                    id="end_date"
                                                    name="end_date"
                                                    value={formDataStep1.end_date}
                                                    onChange={handleChangeStep1}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {/* Phần Mô tả */}
                                        <div className="flex flex-col md:flex-row items-start md:gap-4">
                                            <label className="w-full md:w-1/5 text-sm font-medium text-slate-300 md:text-right pt-2">
                                                Mô tả <span className="text-rose-500">*</span>
                                            </label>
                                            <div className="w-full md:w-4/5 bg-slate-900 border border-slate-700 rounded-lg overflow-hidden text-black">
                                                <JoditEditor
                                                    ref={editor}
                                                    value={content}
                                                    tabIndex={1}
                                                    onBlur={newContent => setContent(newContent)}
                                                    onChange={newContent => { setContent(newContent); setDescription(newContent); }}
                                                />
                                            </div>
                                        </div>

                                        <div className="flex justify-between pt-4">
                                            <div></div>
                                            <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors shadow-lg">
                                                Tiếp tục (Thêm ảnh) &rarr;
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            )}

                            {/* --- BƯỚC 2 --- */}
                            {currentStep === 2 && (
                                <div id="step-2" className="w-full space-y-6">
                                    <h2 className="text-xl font-bold text-white">Thêm hình ảnh</h2>
                                    <div className="space-y-4">
                                        {/* Input chọn file ẩn hoặc tích hợp trực tiếp với handler upload ảnh */}
                                        <input
                                            type="file"
                                            id="tour-images"
                                            multiple
                                            accept="image/*"
                                            onChange={handleImageUpload}
                                            className="hidden"
                                        />

                                        <label
                                            htmlFor="tour-images"
                                            className="dropzone dz-clickable border-2 border-dashed border-slate-600 rounded-xl bg-slate-900/50 p-12 text-center cursor-pointer hover:border-orange-500 transition-colors block"
                                        >
                                            <div className="dz-default dz-message text-slate-400 space-y-2">
                                                <svg className="mx-auto h-12 w-12 text-slate-500" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                                <span>Chọn hình ảnh về tours để upload hoặc kéo thả vào đây</span>
                                            </div>
                                        </label>

                                        {/* Khu vực hiển thị danh sách ảnh đã chọn / preview */}
                                        {images.length > 0 && (
                                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 pt-2">
                                                {images.map((img, index) => (
                                                    <div key={index} className="relative group bg-slate-800 border border-slate-700 rounded-lg p-2">
                                                        <img
                                                            src={typeof img === 'string' ? img : URL.createObjectURL(img)}
                                                            alt={`Preview ${index}`}
                                                            className="h-24 w-full object-cover rounded-md"
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => removeImage(index)}
                                                            className="absolute top-3 right-3 bg-red-600 hover:bg-red-700 text-white rounded-full p-1.5 shadow transition-colors text-xs"
                                                            title="Xóa ảnh này"
                                                        >
                                                            ✕
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex justify-between pt-4">
                                        <button type="button" onClick={() => setCurrentStep(1)} className="bg-slate-700 hover:bg-slate-600 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors">
                                            &larr; Quay lại
                                        </button>
                                        <button type="button" onClick={() => setCurrentStep(3)} className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors shadow-lg">
                                            Tiếp tục (Lộ trình) &rarr;
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* --- BƯỚC 3 --- */}
                            {currentStep === 3 && (
                                <form action="#" onSubmit={onSubmitTimeline} id="timeline-form" method="POST" className="w-full space-y-6">
                                    <input type="hidden" name="tourId" className="hiddenTourId" />
                                    <div id="step-3" className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <h2 className="text-xl font-bold text-white">Nhập lộ trình</h2>
                                            <button
                                                type="button"
                                                onClick={addTimelineItem}
                                                className="bg-cyan-600 hover:bg-cyan-700 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors shadow-md flex items-center gap-2"
                                            >
                                                + Thêm Timeline
                                            </button>
                                        </div>

                                        {/* Danh sách các timeline */}
                                        <div id="timeline-container" className="space-y-6">
                                            {timelines.map((item, index) => (
                                                <div key={index} className="p-5 bg-slate-900 border border-slate-700 rounded-lg space-y-4 relative">
                                                    <div className="text-sm font-semibold text-slate-300">
                                                        Ngày {index + 1}
                                                    </div>

                                                    <div>
                                                        <input
                                                            type="text"
                                                            placeholder="Ngày thứ..."
                                                            value={item.title}
                                                            onChange={(e) => handleTimelineChange(index, 'title', e.target.value)}
                                                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm"
                                                        />
                                                    </div>

                                                    <div className="space-y-2">
                                                        <label className="block text-xs font-medium text-slate-400">Lộ trình:</label>
                                                        {/* Tích hợp JoditEditor để lưu nội dung vào state */}
                                                        <div className="text-black">
                                                            <JoditEditor
                                                                value={item.content}
                                                                tabIndex={1}
                                                                onBlur={(newContent) => handleTimelineChange(index, 'content', newContent)}
                                                                onChange={(newContent) => handleTimelineChange(index, 'content', newContent)}
                                                            />
                                                        </div>
                                                    </div>

                                                    <div>
                                                        <button
                                                            type="button"
                                                            onClick={() => removeTimelineItem(index)}
                                                            className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors shadow"
                                                        >
                                                            Xóa Timeline này
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex justify-between pt-4">
                                        <button type="button" onClick={() => setCurrentStep(2)} className="bg-slate-700 hover:bg-slate-600 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors">
                                            &larr; Quay lại
                                        </button>
                                        <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors shadow-lg">
                                            Hoàn tất thêm Tour
                                        </button>
                                    </div>
                                </form>
                            )}

                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AddTour;