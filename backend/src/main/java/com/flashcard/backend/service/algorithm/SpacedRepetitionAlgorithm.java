package com.flashcard.backend.service.algorithm;
import com.flashcard.backend.entity.Card;

public interface SpacedRepetitionAlgorithm {
    void calculateNextReview(Card card, int quality);
}
