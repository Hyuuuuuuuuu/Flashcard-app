import api from './api';

export const CardService = {
    
    // 1. Lấy tất cả thẻ (Cho trang List)
    getAllCards: async () => {
        const response = await api.get('');
        return response.data;
    },

    // 2. Lấy thẻ cần học hôm nay
    getDueToday: async () => {
        const response = await api.get('/due-today');
        return response.data;
    },

    // 3. Tạo thẻ mới
    createCard: async (cardData) => {
        const response = await api.post('', cardData);
        return response.data;
    },

    // 4. Chấm điểm thẻ
    reviewCard: async (cardId, quality) => {
        const response = await api.post(`/${cardId}/review`, null, {
            params: { quality: quality }
        });
        return response.data;
    },

    // --- CÁC HÀM BẠN ĐANG THIẾU ---

    // 5. Cập nhật thẻ (Sửa)
    // PUT: /api/cards/{id}
    updateCard: async (id, cardData) => {
        // cardData chứa { frontText, backText }
        const response = await api.put(`/${id}`, cardData);
        return response.data;
    },

    // 6. Xóa thẻ
    // DELETE: /api/cards/{id}
    deleteCard: async (id) => {
        await api.delete(`/${id}`);
    }
};