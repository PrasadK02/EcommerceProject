package com.krloyar.ecommerce.Controller;

import com.krloyar.ecommerce.Dao.ProductDao;
import com.krloyar.ecommerce.Entity.Product;
import com.krloyar.ecommerce.Services.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin("http://localhost:4200/")
public class ProductRestController {
    ProductService ps;
    @Autowired
    public ProductRestController(ProductService ps) {
        this.ps = ps;
    }

    @GetMapping("/products")
    public List<Product> getAll(){
        return ps.getProducts();
    }
}
