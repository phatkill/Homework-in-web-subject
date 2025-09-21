package org.example.shopbe.controller;

import org.example.shopbe.dto.ProductDTO;
import org.example.shopbe.model.entity.Category;
import org.example.shopbe.model.entity.Product;
import org.springframework.web.bind.annotation.*;
import org.example.shopbe.repository.CategoryRepostiory;
import org.example.shopbe.repository.ProductRepository;

import java.util.List;

@RestController
@RequestMapping("api/products")
public class ProductController {
    private final ProductRepository productRepository;
    private final CategoryRepostiory categoryRepostiory;
    public ProductController(ProductRepository productRepository, CategoryRepostiory categoryRepostiory) {
        this.productRepository = productRepository;
        this.categoryRepostiory = categoryRepostiory;
    }

    @GetMapping
    public List<Product> list(@RequestParam(required = false) Long categoryId){
        if (categoryId != null) return  productRepository.findByCategoryId(categoryId);
        return productRepository.findAll();
    }

    @PostMapping
    public Product create(@RequestBody ProductDTO dto){
        Category category =  categoryRepostiory.findById(dto.categoryId()).orElseThrow(() -> new IllegalArgumentException("Category not found"));
        Product product = new Product();
        product.setName(dto.name());
        product.setPrice(dto.price());
        product.setQuantity(dto.quantity());
        product.setCategory(category);
        return productRepository.save(product);
    }
}
