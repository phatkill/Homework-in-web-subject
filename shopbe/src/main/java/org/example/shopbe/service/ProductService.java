package org.example.shopbe.service;

import lombok.RequiredArgsConstructor;
import org.example.shopbe.entity.Product;
import org.example.shopbe.enums.ProductStatus;
import org.example.shopbe.repository.ProductRepository;
import org.example.shopbe.util.SlugUtil;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ProductService {
    
    private final ProductRepository productRepository;
    
    public List<Product> getAllProducts() {
        return productRepository.findByStatus(ProductStatus.ACTIVE);
    }
    
    public Optional<Product> getProductBySlug(String slug) {
        return productRepository.findBySlug(slug);
    }
    
    public List<Product> searchProducts(String keyword) {
        return productRepository.searchByName(keyword, ProductStatus.ACTIVE);
    }
    
    public Product saveProduct(Product product) {
        if (product.getSlug() == null || product.getSlug().isEmpty()) {
            product.setSlug(SlugUtil.createSlug(product.getName()));
        }
        return productRepository.save(product);
    }
}