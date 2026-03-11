package com.ecommerce.service;

import com.ecommerce.dto.ProductRequest;
import com.ecommerce.dto.ProductResponse;
import java.util.List;

public interface ProductService {
    ProductResponse create(ProductRequest request);
    ProductResponse getById(Long id);
    List<ProductResponse> getAll();
    List<ProductResponse> getByCategory(Long categoryId);
    List<ProductResponse> search(String name);
    ProductResponse update(Long id, ProductRequest request);
    void delete(Long id);
}
