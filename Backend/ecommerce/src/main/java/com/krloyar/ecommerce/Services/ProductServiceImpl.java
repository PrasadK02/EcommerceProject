package com.krloyar.ecommerce.Services;

import com.krloyar.ecommerce.Dao.ProductDao;
import com.krloyar.ecommerce.Entity.Product;
import jakarta.persistence.EntityManager;
import jakarta.persistence.TypedQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class ProductServiceImpl implements ProductService{
    ProductDao pdo;

    @Autowired
    public ProductServiceImpl(ProductDao pdo) {
        this.pdo = pdo;
    }

    @Override
    public List<Product> getProducts() {
        return pdo.getProducts();
    }
}
