package com.grocery.dto;

import java.time.LocalDateTime;
import java.util.List;

import lombok.Data;

@Data
public class OrderResponseDto {

    private Long orderId;
    private Double totalAmount;
    private String address;
    private String paymentMethod;
    private LocalDateTime createdAt;
    private List<CartItemDto> items;

    // getters & setters
}
