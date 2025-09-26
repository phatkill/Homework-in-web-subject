package org.example.shopbe.repository;

import org.example.shopbe.entity.Product;
import org.example.shopbe.enums.ProductStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    
    // Tìm product theo slug (cho URL SEO)
    Optional<Product> findBySlug(String slug);
    
    // Tìm products theo status
    List<Product> findByStatus(ProductStatus status);
    
    // Tìm products theo category
    List<Product> findByCategoryId(Long categoryId);
    
    // Search products theo tên (cho tính năng tìm kiếm)
    @Query("SELECT p FROM Product p WHERE p.name LIKE %:keyword% AND p.status = :status")
    List<Product> searchByName(@Param("keyword") String keyword, @Param("status") ProductStatus status);
}