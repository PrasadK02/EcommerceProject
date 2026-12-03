package com.krloyar.ecommerce.Dao;

import com.krloyar.ecommerce.Entity.Product;

import java.util.List;

public interface ProductDao {

//    Product findById(int id);
    List<Product> getProducts();
}
