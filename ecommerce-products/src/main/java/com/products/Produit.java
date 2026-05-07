package com.products;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name="produit")
public class Produit {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private long id;


    private String designation;

    private float prixht;

    private int stockdisponible;

    // getters & setters
    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getDesignation() {
        return designation;
    }

    public void setDesignation(String designation) {
        this.designation = designation;
    }

    public float getPrixht() {
        return prixht;
    }

    public void setPrixht(float prixht) {
        this.prixht = prixht;
    }

    public int getStockdisponible() {
        return stockdisponible;
    }

    public void setStockdisponible(int stockdisponible) {
        this.stockdisponible = stockdisponible;
    }
}

