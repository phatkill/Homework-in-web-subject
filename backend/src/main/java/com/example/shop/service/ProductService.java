package com.example.shop.service;

import com.example.shop.entity.Product;
import com.example.shop.enums.ProductStatus;
import com.example.shop.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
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

    public List<Product> searchProducts(String q) {
        return productRepository.searchByName(q, ProductStatus.ACTIVE);
    }

    public List<Product> getProductsByCategory(Long categoryId) {
        return productRepository.findByCategoryIdAndStatus(categoryId, ProductStatus.ACTIVE);
    }

    public Product saveProduct(Product product) {
        String slug = product.getSlug();
        if (slug == null || slug.isEmpty()) {
            slug = product.getName().toLowerCase().replaceAll("[^a-z0-9]+", "-");
            int suffix = 1;
            while (productRepository.existsBySlug(slug)) {
                slug = slug + "-" + suffix++;
            }
            product.setSlug(slug);
        }
        product.setStatus(ProductStatus.ACTIVE);
        return productRepository.save(product);
    }

    public Optional<Product> updateProduct(String slug, Product newData) {
        return productRepository.findBySlug(slug).map(p -> {
            p.setName(newData.getName());
            p.setDescription(newData.getDescription());
            p.setPrice(newData.getPrice());
            p.setStock(newData.getStock());
            p.setImageUrl(newData.getImageUrl());
            p.setSlug(newData.getSlug());
            p.setCategory(newData.getCategory());
            return productRepository.save(p);
        });
    }

    public Boolean deleteProduct(String slug) {
        return productRepository.findBySlug(slug).map(p -> { // đỡ check null
            p.setStatus(ProductStatus.INACTIVE);
            productRepository.save(p);
            return true;
        }).orElse(false);
    }
}
