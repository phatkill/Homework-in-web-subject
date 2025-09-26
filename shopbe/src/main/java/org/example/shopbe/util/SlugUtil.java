package org.example.shopbe.util;

import java.text.Normalizer;

public class SlugUtil {
    
    public static String createSlug(String text) {
        if (text == null) return "";
        
        // Chuyển về lowercase và loại bỏ dấu
        String slug = Normalizer.normalize(text, Normalizer.Form.NFD)
                .replaceAll("[^\\p{ASCII}]", "")
                .toLowerCase()
                .replaceAll("[^a-z0-9\\s-]", "")
                .replaceAll("\\s+", "-")
                .replaceAll("-+", "-")
                .replaceAll("^-|-$", "");
        
        return slug;
    }
}