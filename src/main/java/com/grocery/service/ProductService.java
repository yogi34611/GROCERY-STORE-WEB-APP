package com.grocery.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.grocery.dto.ProductDto;
import com.grocery.entity.Product;
import com.grocery.repository.ProductRepository;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    private ProductDto toDto(Product p) {
        ProductDto dto = new ProductDto();
        dto.setId(p.getId());
        dto.setName(p.getName());
        dto.setPrice(p.getPrice());
        dto.setCategory(p.getCategory());
        dto.setImageUrl(p.getImageUrl());
        dto.setRating(p.getRating());
        dto.setDiscount(p.getDiscount());
        dto.setDeliveryTime(p.getDeliveryTime());
        dto.setStock(p.getStock());
        return dto;
    }

    public List<ProductDto> getAll() {
        return productRepository.findAll()
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    public List<ProductDto> getByCategory(String cat) {
        return productRepository.findByCategoryIgnoreCase(cat)
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    public List<ProductDto> search(String keyword) {
        return productRepository.findByNameContainingIgnoreCase(keyword)
                .stream().map(this::toDto).collect(Collectors.toList());
    }
}
