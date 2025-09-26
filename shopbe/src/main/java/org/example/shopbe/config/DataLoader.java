package org.example.shopbe.config;

import lombok.RequiredArgsConstructor;
import org.example.shopbe.entity.Category;
import org.example.shopbe.entity.Product;
import org.example.shopbe.enums.ProductStatus;
import org.example.shopbe.repository.CategoryRepository;
import org.example.shopbe.repository.ProductRepository;
import org.example.shopbe.util.SlugUtil;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {
    
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    
    @Override
    public void run(String... args) throws Exception {
        if (categoryRepository.count() == 0) {
            loadSampleData();
        }
    }
    
    private void loadSampleData() {
        // Tạo categories
        Category fashion = new Category();
        fashion.setName("Thời trang");
        fashion.setDescription("Quần áo, giày dép");
        categoryRepository.save(fashion);
        
        Category electronics = new Category();
        electronics.setName("Điện tử");
        electronics.setDescription("Điện thoại, laptop");
        categoryRepository.save(electronics);
        
        // Tạo products
        createProduct("iPhone 15 Pro", "Điện thoại thông minh cao cấp", 
                     new BigDecimal("29990000"), 50, 
                     "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500", 
                     electronics);
                     
        createProduct("Áo thun nam", "Áo thun cotton thoáng mát", 
                     new BigDecimal("199000"), 100, 
                     "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500", 
                     fashion);
                     
        createProduct("MacBook Air M3", "Laptop siêu mỏng nhẹ", 
                     new BigDecimal("27990000"), 20, 
                     "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500", 
                     electronics);
                     
        createProduct("Quần jeans", "Quần jeans nam cao cấp", 
                     new BigDecimal("599000"), 80, 
                     "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500", 
                     fashion);
                     
        createProduct("Samsung Galaxy S24", "Điện thoại Android flagship", 
                     new BigDecimal("22990000"), 30, 
                     "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500", 
                     electronics);
    }
    
    private void createProduct(String name, String description, BigDecimal price, 
                              Integer quantity, String imageUrl, Category category) {
        Product product = new Product();
        product.setName(name);
        product.setSlug(SlugUtil.createSlug(name));
        product.setDescription(description);
        product.setPrice(price);
        product.setQuantity(quantity);
        product.setImageUrl(imageUrl);
        product.setStatus(ProductStatus.ACTIVE);
        product.setCategory(category);
        productRepository.save(product);
    }
}