package com.flashcard.backend.service;
import com.flashcard.backend.repository.CardRepository;
import com.flashcard.backend.service.algorithm.SpacedRepetitionAlgorithm;
import com.flashcard.backend.entity.Card;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;

import java.time.LocalDate;
import java.util.List;
@Service
public class CardService {
    @Autowired
    private CardRepository cardRepository;
    @Autowired
    private SpacedRepetitionAlgorithm algorithm;

    public List<Card>getAllCards(){
        return cardRepository.findAll();
    }

    public Card createCard(Card card) {
        card.setNextReviewDate(LocalDate.now());
        card.setRepetition(0);
        card.setIntervalDays(1);
        card.setEfFactor(2.5);
        return cardRepository.save(card);
    }

    @SuppressWarnings("null")
    public Card saveCard(Card card){
        return (cardRepository.save(card));
    }

    public Card updateCard(long id, Card newCardData){
        Card oldCard = cardRepository.findById(id).orElse(null);
        if(oldCard!=null){
            oldCard.setFrontText(newCardData.getFrontText());
            oldCard.setBackText(newCardData.getBackText());
            return cardRepository.save(oldCard);
        }
        return null;
    }

    public void deleteCard(long id){
        cardRepository.deleteById(id);
    }

    public List<Card> getDueTodayCards(){
        return cardRepository.findByNextReviewDateLessThanEqual(java.time.LocalDate.now());
    
    }

    public Card reviewCard(long id, int quality) {
        Card card = cardRepository.findById(id).orElse(null);
        if (card == null) return null;
        algorithm.calculateNextReview(card, quality);
        return cardRepository.save(card);
    }
}
