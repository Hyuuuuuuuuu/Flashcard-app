import React, { useEffect, useState } from 'react';
import { CardService } from '../services/CardService';
import { useNavigate } from 'react-router-dom';
import CardFormModal from './CardFormModal';
import ConfirmModal from './ConfirmModal'; // <--- 1. Import mới
import './StudySession.css';

const CardList = () => {
    const [cards, setCards] = useState([]);
    const navigate = useNavigate();

    // State cho Modal Thêm/Sửa
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingCard, setEditingCard] = useState(null);

    // State cho Modal Xóa (Mới)
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [deleteId, setDeleteId] = useState(null); // Lưu ID thẻ cần xóa

    useEffect(() => {
        loadCards();
    }, []);

    const loadCards = async () => {
        try {
            const data = await CardService.getAllCards();
            setCards(data);
        } catch (error) {
            console.error("Lỗi tải danh sách:", error);
        }
    };

    // --- 2. LOGIC MỚI: Bấm nút Xóa -> Mở Modal ---
    const handleDeleteClick = (id) => {
        setDeleteId(id);       // Lưu ID lại
        setIsDeleteOpen(true); // Mở modal hỏi
    };

    // --- 3. LOGIC MỚI: Bấm "Có" trong Modal -> Xóa thật ---
    const handleConfirmDelete = async () => {
        if (!deleteId) return;
        try {
            await CardService.deleteCard(deleteId);
            setIsDeleteOpen(false); // Đóng modal
            setDeleteId(null);
            loadCards(); // Tải lại danh sách
        } catch (error) {
            alert("Lỗi khi xóa!");
        }
    };

    // Logic Thêm/Sửa (Giữ nguyên)
    const handleAddNew = () => {
        setEditingCard(null);
        setIsFormOpen(true);
    };

    const handleEdit = (card) => {
        setEditingCard(card);
        setIsFormOpen(true);
    };

    const handleSaveData = async (formData) => {
        try {
            if (formData.id) {
                await CardService.updateCard(formData.id, formData);
            } else {
                await CardService.createCard(formData);
            }
            setIsFormOpen(false);
            loadCards();
        } catch (error) {
            alert("Lỗi khi lưu dữ liệu!");
        }
    };

    return (
        <div className="study-container" style={{ justifyContent: 'flex-start', paddingTop: '80px', overflowY: 'auto' }}>
            <div className="header">
                <h1 className="logo" style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>Flashcard</h1>
                <div className="action-buttons">
                    <button className="btn-action" onClick={() => navigate('/')}>← Quay lại học</button>
                    <button className="btn-action btn-add" onClick={handleAddNew} style={{background: '#2ed573', border: 'none'}}>+ Thêm từ mới</button>
                </div>
            </div>

            <div className="list-content">
                <h2>Danh sách từ vựng ({cards.length})</h2>
                <table className="card-table">
                    <thead>
                        <tr>
                            <th>Mặt trước</th>
                            <th>Mặt sau</th>
                            <th style={{width: '150px'}}>Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cards.map(card => (
                            <tr key={card.id}>
                                <td>{card.frontText}</td>
                                <td>{card.backText}</td>
                                <td>
                                    <button className="btn-small btn-edit" onClick={() => handleEdit(card)}>Sửa</button>
                                    {/* Gọi hàm click mới */}
                                    <button className="btn-small btn-del" onClick={() => handleDeleteClick(card.id)}>Xóa</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal Thêm/Sửa */}
            <CardFormModal 
                isOpen={isFormOpen} 
                onClose={() => setIsFormOpen(false)} 
                onSave={handleSaveData} 
                initialData={editingCard}
            />

            {/* Modal Xóa (Mới) */}
            <ConfirmModal
                isOpen={isDeleteOpen}
                onClose={() => setIsDeleteOpen(false)}
                onConfirm={handleConfirmDelete}
                message="Bạn có chắc chắn muốn xóa từ vựng này không? Hành động này không thể hoàn tác."
            />
        </div>
    );
};

export default CardList;