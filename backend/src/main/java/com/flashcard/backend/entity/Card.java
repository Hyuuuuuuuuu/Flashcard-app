package com.flashcard.backend.entity;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
@Entity
@Table(name = "cards")
@Data
@NoArgsConstructor  
@AllArgsConstructor
public class Card {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(columnDefinition = "TEXT")
    private String frontText;

    @Column(columnDefinition = "TEXT")
    private String backText;

    private String imageUrl;

    private int repetition = 0;
    private double efFactor = 2.5;
    private int intervalDays = 1;
    private LocalDate nextReviewDate = LocalDate.now();
}
