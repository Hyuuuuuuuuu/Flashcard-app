import React, { useState, useEffect } from 'react';
import { CardService } from '../services/CardService';
import { useNavigate } from 'react-router-dom'; // Import hook chuyển trang
import './StudySession.css';

const StudySession = () => {
    const [cards, setCards] = useState([]);
    const [currentCard, setCurrentCard] = useState(null);
    const [isFlipped, setIsFlipped] = useState(false);
    
    const navigate = useNavigate(); // Khởi tạo hook

    useEffect(() => {
        fetchDueCards();
    }, []);

    const fetchDueCards = async () => {
        try {
            const data = await CardService.getDueToday();
            setCards(data);
            if (data.length > 0) setCurrentCard(data[0]);
        } catch (error) {
            console.error(error);
        }
    };

    const handleFlip = () => setIsFlipped(!isFlipped);

    const handleReview = async (quality) => {
        if (!currentCard) return;
        await CardService.reviewCard(currentCard.id, quality);
        
        // Logic next card
        const remaining = cards.filter(c => c.id !== currentCard.id);
        setCards(remaining);
        setIsFlipped(false);
        setCurrentCard(remaining.length > 0 ? remaining[0] : null);
    };

    return (
        <div className="study-container">
            {/* HEADER MỚI */}
            <div className="header">
                <h1 className="logo">Flashcard</h1>
                <div className="action-buttons">
                    <button className="btn btn-good" onClick={fetchDueCards}>Tải lại</button>  
                    <button className="btn-action" onClick={() => navigate('/list')}>
                         Danh sách từ
                    </button>
                </div>
            </div>

            {/* NỘI DUNG HỌC (Giữ nguyên) */}
            {!currentCard ? (
                <div style={{textAlign: 'center'}}>
                    <h2> Bạn đã học xong từ vựng của hôm nay!</h2>
                    <h2> Thêm từ vựng ở góc bên phải nhé!</h2>
                </div>
            ) : (
                <>
                    <h2 style={{marginTop: '60px'}}>Hôm nay còn: {cards.length} thẻ</h2>
                    <div className="card-scene" onClick={handleFlip}>
                        <div className={`card-object ${isFlipped ? "is-flipped" : ""}`}>
                            <div className="card-face front">
                                <p>{currentCard.frontText}</p>
                            </div>
                            <div className="card-face back">
                                <p>{currentCard.backText}</p>
                            </div>
                        </div>
                    </div>
                    {isFlipped && (
                        <div className="controls">
                            <button className="btn btn-again" onClick={() => handleReview(1)}>Quên</button>
                            <button className="btn btn-hard" onClick={() => handleReview(2)}>Khó</button>
                            <button className="btn btn-good" onClick={() => handleReview(4)}>Được</button>
                            <button className="btn btn-easy" onClick={() => handleReview(5)}>Dễ</button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default StudySession;