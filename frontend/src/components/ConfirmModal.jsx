import React from 'react';
import './StudySession.css'; // Dùng lại CSS cũ

const ConfirmModal = ({ isOpen, onClose, onConfirm, message }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content" style={{ width: '350px', textAlign: 'center' }}>
                {/* Tiêu đề màu đỏ để cảnh báo */}
                <h3 style={{ color: '#ff4757', marginBottom: '15px' }}> Xác nhận xóa</h3>
                
                {/* Nội dung thông báo */}
                <p style={{ color: '#e0e0e0', fontSize: '16px', marginBottom: '30px' }}>
                    {message || "Bạn có chắc chắn muốn xóa thẻ này không?"}
                </p>
                
                {/* Nút bấm căn giữa */}
                <div className="modal-actions" style={{ justifyContent: 'center', gap: '15px' }}>
                    <button className="btn btn-cancel" onClick={onClose} style={{ minWidth: '80px' }}>
                        Không
                    </button>
                    <button 
                        className="btn" 
                        onClick={onConfirm}
                        style={{ background: '#ff4757', color: 'white', border: 'none', minWidth: '80px' }}
                    >
                        Có
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmModal;