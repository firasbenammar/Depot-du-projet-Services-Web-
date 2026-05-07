package com.soap.gen;

import jakarta.xml.bind.annotation.XmlAccessType;
import jakarta.xml.bind.annotation.XmlAccessorType;
import jakarta.xml.bind.annotation.XmlElement;
import jakarta.xml.bind.annotation.XmlRootElement;
import jakarta.xml.bind.annotation.XmlType;

@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "", propOrder = {"productId", "designation", "stockDisponible", "available"})
@XmlRootElement(name = "checkStockResponse", namespace = "http://soap.com/invoice")
public class CheckStockResponse {

    @XmlElement(namespace = "http://soap.com/invoice")
    private long productId;

    @XmlElement(namespace = "http://soap.com/invoice", required = true)
    private String designation;

    @XmlElement(namespace = "http://soap.com/invoice")
    private int stockDisponible;

    @XmlElement(namespace = "http://soap.com/invoice")
    private boolean available;

    public long getProductId() {
        return productId;
    }

    public void setProductId(long productId) {
        this.productId = productId;
    }

    public String getDesignation() {
        return designation;
    }

    public void setDesignation(String designation) {
        this.designation = designation;
    }

    public int getStockDisponible() {
        return stockDisponible;
    }

    public void setStockDisponible(int stockDisponible) {
        this.stockDisponible = stockDisponible;
    }

    public boolean isAvailable() {
        return available;
    }

    public void setAvailable(boolean available) {
        this.available = available;
    }
}
