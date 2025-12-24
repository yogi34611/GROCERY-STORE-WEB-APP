package com.grocery.config;

import com.grocery.entity.Product;
import com.grocery.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(ProductRepository productRepository) {
        return args -> {
            // Only initialize if database is empty
            if (productRepository.count() == 0) {
                // Fruits & Veggies
                productRepository.save(createProduct("Fresh Apples", 180, "fruits-veggies", "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400", 4.5, 50, "2 hours"));
                productRepository.save(createProduct("Fresh Bananas", 50, "fruits-veggies", "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400", 4.4, 100, "2 hours"));
                productRepository.save(createProduct("Fresh Tomatoes", 60, "fruits-veggies", "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400", 4.3, 75, "2 hours"));
                productRepository.save(createProduct("Fresh Carrots", 40, "fruits-veggies", "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400", 4.6, 80, "2 hours"));
                productRepository.save(createProduct("Fresh Broccoli", 70, "fruits-veggies", "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400", 4.5, 60, "2 hours"));
                productRepository.save(createProduct("Fresh Strawberries", 200, "fruits-veggies", "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400", 4.8, 40, "2 hours"));

                // Dairy Products
                productRepository.save(createProduct("Organic Milk", 65, "dairy", "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400", 4.8, 150, "1 hour"));
                productRepository.save(createProduct("Greek Yogurt", 80, "dairy", "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400", 4.9, 100, "1 hour"));
                productRepository.save(createProduct("Cheese Slices", 150, "dairy", "https://images.unsplash.com/photo-1452195100486-9cc805987862?w=400", 4.7, 80, "1 hour"));
                productRepository.save(createProduct("Fresh Butter", 120, "dairy", "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400", 4.6, 70, "1 hour"));
                productRepository.save(createProduct("Cream Cheese", 110, "dairy", "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400", 4.7, 90, "1 hour"));

                // Snacks & Drinks
                productRepository.save(createProduct("Fresh Bread", 40, "snacks-drinks", "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400", 4.6, 120, "1 hour"));
                productRepository.save(createProduct("Orange Juice", 120, "snacks-drinks", "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400", 4.7, 85, "1 hour"));
                productRepository.save(createProduct("Chocolate Cookies", 90, "snacks-drinks", "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400", 4.8, 100, "2 hours"));
                productRepository.save(createProduct("Potato Chips", 70, "snacks-drinks", "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400", 4.5, 150, "2 hours"));
                productRepository.save(createProduct("Coffee Beans", 450, "snacks-drinks", "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400", 4.9, 50, "2 hours"));

                // Electronics
                productRepository.save(createProduct("Wireless Earbuds", 2499, "electronics", "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400", 4.6, 30, "1 day"));
                productRepository.save(createProduct("Smart Watch", 8999, "electronics", "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400", 4.7, 25, "1 day"));
                productRepository.save(createProduct("Bluetooth Speaker", 3999, "electronics", "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400", 4.8, 35, "1 day"));
                productRepository.save(createProduct("Phone Charger", 799, "electronics", "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400", 4.5, 100, "1 day"));

                // Fashion & Selfcare
                productRepository.save(createProduct("Face Cream", 899, "fashion-selfcare", "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400", 4.7, 60, "2 hours"));
                productRepository.save(createProduct("Shampoo", 350, "fashion-selfcare", "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=400", 4.6, 80, "2 hours"));
                productRepository.save(createProduct("Perfume", 1999, "fashion-selfcare", "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400", 4.8, 40, "2 hours"));
                productRepository.save(createProduct("Sunglasses", 1299, "fashion-selfcare", "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400", 4.5, 45, "2 hours"));

                // Household Essentials
                productRepository.save(createProduct("Laundry Detergent", 499, "household", "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400", 4.7, 70, "2 hours"));
                productRepository.save(createProduct("Paper Towels", 299, "household", "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=400", 4.6, 90, "2 hours"));
                productRepository.save(createProduct("Dish Soap", 199, "household", "https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?w=400", 4.8, 100, "2 hours"));
                productRepository.save(createProduct("Trash Bags", 399, "household", "https://images.unsplash.com/photo-1621891334295-c14abaa4e102?w=400", 4.5, 85, "2 hours"));

                // Kids
                productRepository.save(createProduct("Baby Diapers", 1299, "kids", "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400", 4.8, 50, "2 hours"));
                productRepository.save(createProduct("Kids Snacks", 150, "kids", "https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=400", 4.6, 120, "2 hours"));
                productRepository.save(createProduct("Coloring Books", 249, "kids", "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400", 4.7, 60, "2 hours"));
                productRepository.save(createProduct("Baby Wipes", 299, "kids", "https://images.unsplash.com/photo-1584866595418-360e6361da5b?w=400", 4.9, 80, "2 hours"));

                // Trending
                productRepository.save(createProduct("Avocado", 120, "trending", "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400", 4.9, 70, "2 hours"));
                productRepository.save(createProduct("Protein Bar", 80, "trending", "https://images.unsplash.com/photo-1611270629569-8b357cb88da9?w=400", 4.7, 100, "2 hours"));
                productRepository.save(createProduct("Green Tea", 350, "trending", "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400", 4.8, 90, "2 hours"));
                productRepository.save(createProduct("Kombucha", 180, "trending", "https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=400", 4.6, 60, "2 hours"));

                System.out.println("✅ Database initialized with " + productRepository.count() + " products");
            } else {
                System.out.println("ℹ️ Database already contains " + productRepository.count() + " products");
            }
        };
    }

    private Product createProduct(String name, double price, String category, String imageUrl, double rating, int stock, String deliveryTime) {
        Product product = new Product();
        product.setName(name);
        product.setPrice(price);
        product.setCategory(category);
        product.setImageUrl(imageUrl);
        product.setRating(rating);
        product.setStock(stock);
        product.setDeliveryTime(deliveryTime);
        product.setDiscount("0%");
        return product;
    }
}
