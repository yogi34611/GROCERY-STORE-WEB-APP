package com.grocery.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.grocery.dto.CartItemDto;
import com.grocery.entity.CartItem;
import com.grocery.entity.Product;
import com.grocery.entity.User;
import com.grocery.repository.CartItemRepository;
import com.grocery.repository.ProductRepository;

@Service
public class CartService {

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private AuthService authService;

    private CartItemDto toDto(CartItem ci) {
        CartItemDto dto = new CartItemDto();
        dto.setId(ci.getId());
        dto.setProductId(ci.getProduct().getId());
        dto.setProductName(ci.getProduct().getName());
        dto.setImageUrl(ci.getProduct().getImageUrl());
        dto.setPrice(ci.getProduct().getPrice());
        dto.setQuantity(ci.getQuantity());
        return dto;
    }

    public List<CartItemDto> getCart(Long userId) {
        User u = authService.getById(userId);
        return cartItemRepository.findByUser(u)
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    public CartItemDto addToCart(Long userId, Long productId, Integer qty) {
        User u = authService.getById(userId);
        Product p = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        CartItem ci = new CartItem();
        ci.setUser(u);
        ci.setProduct(p);
        ci.setQuantity(qty);

        return toDto(cartItemRepository.save(ci));
    }

    public void clearCart(Long userId) {
        User u = authService.getById(userId);
        cartItemRepository.deleteByUser(u);
    }
}
