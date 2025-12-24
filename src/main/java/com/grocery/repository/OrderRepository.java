package com.grocery.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.grocery.entity.Order;
import com.grocery.entity.User;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUserOrderByCreatedAtDesc(User user);
}

