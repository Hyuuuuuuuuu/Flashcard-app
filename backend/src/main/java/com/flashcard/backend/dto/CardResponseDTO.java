package com.flashcard.backend.dto;

import java.time.LocalDate;
import lombok.Data;
@Data

public class CardResponseDTO {
    private Long id;
    private String frontText;
    private String backText;
    private LocalDate nextReviewDate;
    private int repetition;
    private int intervalDays;
}
