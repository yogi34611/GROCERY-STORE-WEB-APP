package com.grocery.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.grocery.entity.CartItem;
import com.grocery.entity.User;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    List<CartItem> findByUser(User user);
    void deleteByUser(User user);
}
