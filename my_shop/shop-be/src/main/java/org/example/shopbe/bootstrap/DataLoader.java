package org.example.shopbe.bootstrap;

import org.example.shopbe.model.entity.Category;
import org.example.shopbe.model.entity.Product;
import org.example.shopbe.model.entity.User;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCrypt;
import org.springframework.stereotype.Component;
import org.example.shopbe.repository.CategoryRepostiory;
import org.example.shopbe.repository.ProductRepository;
import org.example.shopbe.repository.UserRepository;

import java.math.BigDecimal;

@Component
public class DataLoader implements CommandLineRunner {
    private final CategoryRepostiory categoryRepo;
    private final ProductRepository productRepo;
    private final UserRepository userRepo;

    public DataLoader(CategoryRepostiory categoryRepo,
                      ProductRepository productRepo,
                      UserRepository userRepo) {
        this.categoryRepo = categoryRepo;
        this.productRepo = productRepo;
        this.userRepo = userRepo;
    }

    @Override
    public void run(String... args) {
        // Seed Users
        if (userRepo.count() == 0) {
            String pw1 = BCrypt.hashpw("123456", BCrypt.gensalt());
            String pw2 = BCrypt.hashpw("admin123", BCrypt.gensalt());

            userRepo.save(new User(null, "alice", pw1));
            userRepo.save(new User(null, "admin", pw2));
        }

        // Seed Categories + Products
        if (categoryRepo.count() == 0 && productRepo.count() == 0) {
            Category phone = categoryRepo.save(new Category(null, "Điện thoại"));
            Category laptop = categoryRepo.save(new Category(null, "Laptop"));
            Category accessory = categoryRepo.save(new Category(null, "Phụ kiện"));

            productRepo.save(new Product(null, "iPhone 15", new BigDecimal("24000000"), 5, phone));
            productRepo.save(new Product(null, "Galaxy S24", new BigDecimal("21000000"), 8, phone));
            productRepo.save(new Product(null, "MacBook Air M2", new BigDecimal("29000000"), 3, laptop));
            productRepo.save(new Product(null, "Chuột không dây", new BigDecimal("250000"), 50, accessory));
        }
    }
}
