package com.flashcard.backend.service.algorithm;

import com.flashcard.backend.entity.Card;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class Sm2Algorithm implements SpacedRepetitionAlgorithm {
    private static final int Max_Quality = 5;

    @Override
    public void calculateNextReview(Card card, int quality) {
        if (quality < 3) {
            card.setRepetition(0);
            card.setIntervalDays(1);
        } else {
            card.setRepetition(card.getRepetition() + 1);
            if (card.getRepetition() == 1) {
                card.setIntervalDays(1);
            } else if (card.getRepetition() == 2) {
                card.setIntervalDays(6);
            } else {
                card.setIntervalDays((int) (card.getIntervalDays() * card.getEfFactor()));
            }

            double newEf = card.getEfFactor() + (0.1 - (Max_Quality - quality) * (0.08 + (Max_Quality - quality) * 0.02));
            if (newEf < 1.3) newEf = 1.3;
            card.setEfFactor(newEf);
        }
        
        LocalDate nextDate = LocalDate.now().plusDays(card.getIntervalDays());
        card.setNextReviewDate(nextDate);
    }
}