package com.ecommerce.service;

import com.ecommerce.dto.OrderRequest;
import com.ecommerce.dto.OrderResponse;
import com.ecommerce.entity.Order;
import java.util.List;

public interface OrderService {
    OrderResponse create(OrderRequest request);
    OrderResponse getById(Long id);
    List<OrderResponse> getAll();
    List<OrderResponse> getByUser(Long userId);
    OrderResponse updateStatus(Long id, Order.OrderStatus status);
    void cancel(Long id);
}
