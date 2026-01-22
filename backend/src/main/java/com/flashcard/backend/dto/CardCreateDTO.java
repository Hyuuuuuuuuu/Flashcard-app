package com.flashcard.backend.dto;
import lombok.Data;
import jakarta.validation.constraints.NotBlank;
@Data
public class CardCreateDTO {

    @NotBlank(message = "Mặt trước không được để trống")
    private String frontText;
    @NotBlank(message = "Mặt sau không được để trống")
    private String backText;
}
