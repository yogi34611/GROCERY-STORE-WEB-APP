package com.grocery.dto;

import java.util.List;

import lombok.Data;

@Data
public class OrderRequestDto {

    private Long userId;
    private String address;
    private String paymentMethod;
    private List<CartItemDto> items;

    // getters & setters
}
