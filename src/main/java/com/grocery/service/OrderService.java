package com.grocery.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.grocery.dto.CartItemDto;
import com.grocery.dto.OrderRequestDto;
import com.grocery.dto.OrderResponseDto;
import com.grocery.entity.Order;
import com.grocery.entity.OrderItem;
import com.grocery.entity.User;
import com.grocery.repository.OrderRepository;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private AuthService authService;

    @Autowired
    private CartService cartService;

    public OrderResponseDto placeOrder(OrderRequestDto req) {
        User user = authService.getById(req.getUserId());

        List<CartItemDto> cartItems = req.getItems();
        double total = cartItems.stream()
                .mapToDouble(i -> i.getPrice() * i.getQuantity()).sum();

        Order order = new Order();
        order.setUser(user);
        order.setAddress(req.getAddress());
        order.setPaymentMethod(req.getPaymentMethod());
        order.setCreatedAt(LocalDateTime.now());
        order.setTotalAmount(total);

        List<OrderItem> orderItems = cartItems.stream().map(ci -> {
            OrderItem oi = new OrderItem();
            oi.setProductId(ci.getProductId());
            oi.setProductName(ci.getProductName());
            oi.setPrice(ci.getPrice());
            oi.setQuantity(ci.getQuantity());
            oi.setImageUrl(ci.getImageUrl());
            return oi;
        }).collect(Collectors.toList());

        order.setItems(orderItems);

        Order saved = orderRepository.save(order);

        // clear cart after order placed
        cartService.clearCart(user.getId());

        OrderResponseDto resp = new OrderResponseDto();
        resp.setOrderId(saved.getId());
        resp.setAddress(saved.getAddress());
        resp.setPaymentMethod(saved.getPaymentMethod());
        resp.setTotalAmount(saved.getTotalAmount());
        resp.setCreatedAt(saved.getCreatedAt());
        resp.setItems(cartItems);

        return resp;
    }

    public List<OrderResponseDto> getOrdersForUser(Long userId) {
        User user = authService.getById(userId);
        return orderRepository.findByUserOrderByCreatedAtDesc(user)
                .stream().map(o -> {
                    OrderResponseDto dto = new OrderResponseDto();
                    dto.setOrderId(o.getId());
                    dto.setTotalAmount(o.getTotalAmount());
                    dto.setAddress(o.getAddress());
                    dto.setPaymentMethod(o.getPaymentMethod());
                    dto.setCreatedAt(o.getCreatedAt());

                    List<CartItemDto> items = o.getItems().stream().map(oi -> {
                        CartItemDto ci = new CartItemDto();
                        ci.setProductId(oi.getProductId());
                        ci.setProductName(oi.getProductName());
                        ci.setPrice(oi.getPrice());
                        ci.setQuantity(oi.getQuantity());
                        ci.setImageUrl(oi.getImageUrl());
                        return ci;
                    }).collect(Collectors.toList());

                    dto.setItems(items);
                    return dto;
                }).collect(Collectors.toList());
    }
}
