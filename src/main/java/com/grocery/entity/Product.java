package com.grocery.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "products")
public class Product {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private Double price;

    private String category;     // fruits, dairy, snacks, etc.
    private String imageUrl;
    private Double rating;
    private String discount;     // "15%"
    private String deliveryTime; // "10 min"
    private Integer stock;

    // getters & setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() {return name;}
    public void setName(String name) {this.name = name;}

    public Double getPrice() {return price;}
    public void setPrice(Double price) {this.price = price;}

    public String getCategory() {return category;}
    public void setCategory(String category) {this.category = category;}

    public String getImageUrl() {return imageUrl;}
    public void setImageUrl(String imageUrl) {this.imageUrl = imageUrl;}

    public Double getRating() {return rating;}
    public void setRating(Double rating) {this.rating = rating;}

    public String getDiscount() {return discount;}
    public void setDiscount(String discount) {this.discount = discount;}

    public String getDeliveryTime() {return deliveryTime;}
    public void setDeliveryTime(String deliveryTime) {this.deliveryTime = deliveryTime;}

    public Integer getStock() {return stock;}
    public void setStock(Integer stock) {this.stock = stock;}
}
