import React, { useState, useEffect } from 'react';
import './StudySession.css'; // Dùng chung CSS cho đẹp

const CardFormModal = ({ isOpen, onClose, onSave, initialData }) => {
    const [formData, setFormData] = useState({ id: null, frontText: '', backText: '' });

    // Mỗi khi mở Modal hoặc đổi thẻ cần sửa, cập nhật lại dữ liệu vào ô input
    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else {
            setFormData({ id: null, frontText: '', backText: '' }); // Reset nếu là thêm mới
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = () => {
        if (!formData.frontText || !formData.backText) {
            alert("Vui lòng nhập đủ thông tin!");
            return;
        }
        // Gửi dữ liệu ngược lại cho component cha xử lý
        onSave(formData);
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3>{formData.id ? "Sửa Thẻ" : "Thêm Thẻ Mới"}</h3>
                
                <div className="form-group">
                    <label>Mặt trước (Từ vựng)</label>
                    <input 
                        type="text" 
                        className="form-input" 
                        value={formData.frontText}
                        onChange={(e) => setFormData({...formData, frontText: e.target.value})}
                        autoFocus
                        placeholder="Ví dụ: Hello"
                    />
                </div>

                <div className="form-group">
                    <label>Mặt sau (Định nghĩa)</label>
                    <textarea 
                        className="form-input" 
                        rows="3"
                        value={formData.backText}
                        onChange={(e) => setFormData({...formData, backText: e.target.value})}
                        placeholder="Ví dụ: Xin chào"
                    />
                </div>

                <div className="modal-actions">
                    <button className="btn btn-cancel" onClick={onClose}>Hủy</button>
                    <button className="btn btn-save" onClick={handleSubmit}>Lưu lại</button>
                </div>
            </div>
        </div>
    );
};

export default CardFormModal;