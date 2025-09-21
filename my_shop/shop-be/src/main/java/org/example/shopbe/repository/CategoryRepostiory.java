package org.example.shopbe.repository;

import org.example.shopbe.model.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepostiory extends JpaRepository<Category, Long> {
}
