package com.grocery.dto;

import lombok.Data;

@Data
public class CartItemDto {

    private Long id;
    private Long productId;
    private String productName;
    private String imageUrl;
    private Double price;
    private Integer quantity;

    // getters & setters
}
