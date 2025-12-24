package com.grocery.dto;

import lombok.Data;

@Data
public class ProductDto {

    private Long id;
    private String name;
    private Double price;
    private String category;
    private String imageUrl;
    private Double rating;
    private String discount;
    private String deliveryTime;
    private Integer stock;

    // getters & setters
    // ...
}
