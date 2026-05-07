package com.graphql;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.MutationMapping;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.stereotype.Controller;

import java.util.List;

@Controller
public class ProductController {

    @Autowired
    private ProduitRepository produitRepository;

    @QueryMapping
    public List<Produit> getAllProducts() {
        return produitRepository.findAll();
    }

    @QueryMapping
    public Produit getProductById(@Argument Long id) {
        return produitRepository.findById(id).orElse(null);
    }

    @QueryMapping
    public List<Produit> searchProducts(@Argument String designation) {
        return produitRepository.findByDesignationContainingIgnoreCase(designation);
    }

    @QueryMapping
    public List<Produit> getProductsByMaxPrice(@Argument Float maxPrice) {
        return produitRepository.findByPrixhtLessThanEqual(maxPrice);
    }

    @MutationMapping
    public Produit createProduct(@Argument String designation,
                                 @Argument Float prixht,
                                 @Argument Integer stockdisponible) {
        Produit produit = new Produit();
        produit.setDesignation(designation);
        produit.setPrixht(prixht);
        produit.setStockdisponible(stockdisponible);
        return produitRepository.save(produit);
    }

    @MutationMapping
    public Produit updateProduct(@Argument Long id,
                                 @Argument String designation,
                                 @Argument Float prixht,
                                 @Argument Integer stockdisponible) {
        Produit produit = produitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with ID: " + id));

        if (designation != null) produit.setDesignation(designation);
        if (prixht != null) produit.setPrixht(prixht);
        if (stockdisponible != null) produit.setStockdisponible(stockdisponible);

        return produitRepository.save(produit);
    }

    @MutationMapping
    public Boolean deleteProduct(@Argument Long id) {
        if (produitRepository.existsById(id)) {
            produitRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
