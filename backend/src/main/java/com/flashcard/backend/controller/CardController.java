package com.flashcard.backend.controller;

import com.flashcard.backend.service.CardService;
import com.flashcard.backend.dto.CardCreateDTO;
import com.flashcard.backend.dto.CardResponseDTO;
import com.flashcard.backend.entity.Card;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/cards")
@CrossOrigin(origins = "http://localhost:5173")
public class CardController {

    @Autowired
    private CardService cardService;


    private Card convertToEntity(CardCreateDTO cardDTO) {
        Card card = new Card();
        card.setFrontText(cardDTO.getFrontText());
        card.setBackText(cardDTO.getBackText());
        return card;
    }

    private CardResponseDTO convertToDTO(Card card) {
        CardResponseDTO cardDTO = new CardResponseDTO();
        cardDTO.setId(card.getId());
        cardDTO.setFrontText(card.getFrontText());
        cardDTO.setBackText(card.getBackText());
        cardDTO.setNextReviewDate(card.getNextReviewDate());
        cardDTO.setRepetition(card.getRepetition());   
        return cardDTO;
    }

    @GetMapping
    public List<CardResponseDTO> getAll() {
        List<Card> entities = cardService.getAllCards();
        List<CardResponseDTO> dtos = new ArrayList<>();
        for (Card card : entities) {
            dtos.add(convertToDTO(card));
        }
        return dtos;
    }


    @PostMapping
    public CardResponseDTO createCard(@RequestBody CardCreateDTO cardDTO) {
        Card entity = convertToEntity(cardDTO);
        Card savedCard = cardService.createCard(entity);
        return convertToDTO(savedCard);
    }

    @PutMapping("/{id}")
    public CardResponseDTO updateCard(@PathVariable long id, @RequestBody CardCreateDTO cardDTO) {
        Card cardUpdates = convertToEntity(cardDTO);
        Card updatedCard = cardService.updateCard(id, cardUpdates);
        return convertToDTO(updatedCard);
    }

    @DeleteMapping("/{id}")
    public void deleteCard(@PathVariable long id) {
        cardService.deleteCard(id);
    }


    @GetMapping("/due-today")
    public List<CardResponseDTO> getDueTodayCards() {
        List<Card> entities = cardService.getDueTodayCards();
        List<CardResponseDTO> dtos = new ArrayList<>();
        for (Card card : entities) {
            dtos.add(convertToDTO(card));
        }
        return dtos;
    }

    @PostMapping("/{id}/review")
    public CardResponseDTO reviewCard(@PathVariable long id, @RequestParam int quality) {
        Card reviewedCard = cardService.reviewCard(id, quality);
        return convertToDTO(reviewedCard);
    }
}