package com.krloyar.ecommerce.Dao;

import com.krloyar.ecommerce.Entity.Product;
import com.krloyar.ecommerce.Services.ProductService;
import jakarta.persistence.EntityManager;
import jakarta.persistence.TypedQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.List;


@Repository
public class ProductDaoImpl implements ProductDao{
    EntityManager em;
    @Autowired
    public ProductDaoImpl(EntityManager em) {
        this.em = em;
    }
//    @Override
//    public Product findById(int id) {
//        return null;
//    }


    @Override
    public List<Product> getProducts() {
        TypedQuery<Product> q = em.createQuery("from Product", Product.class);
        return q.getResultList();
    }
}
