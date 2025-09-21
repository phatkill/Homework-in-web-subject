package org.example.shopbe.controller;

import org.example.shopbe.dto.CategoryDTO;
import org.example.shopbe.model.entity.Category;
import org.springframework.web.bind.annotation.*;
import org.example.shopbe.repository.CategoryRepostiory;

import java.util.List;

@RestController
@RequestMapping("api/categories")
public class CategoryController {
    private final CategoryRepostiory categoryRepostiory;

    public CategoryController(CategoryRepostiory categoryRepostiory) {
        this.categoryRepostiory = categoryRepostiory;
    }

    @PostMapping
    public Category create(@RequestBody CategoryDTO dto) {
        Category category = new Category();
        category.setName(dto.name());
        return categoryRepostiory.save(category);
    }

    @GetMapping
    public List<Category> list(){
        return categoryRepostiory.findAll();
    }
}
