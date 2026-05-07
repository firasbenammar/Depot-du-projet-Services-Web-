package com.soap.gen;

import jakarta.xml.bind.annotation.XmlAccessType;
import jakarta.xml.bind.annotation.XmlAccessorType;
import jakarta.xml.bind.annotation.XmlElement;
import jakarta.xml.bind.annotation.XmlRootElement;
import jakarta.xml.bind.annotation.XmlType;

@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "", propOrder = {"productId", "designation", "price"})
@XmlRootElement(name = "getProductPriceResponse", namespace = "http://soap.com/invoice")
public class GetProductPriceResponse {

    @XmlElement(namespace = "http://soap.com/invoice")
    private long productId;

    @XmlElement(namespace = "http://soap.com/invoice", required = true)
    private String designation;

    @XmlElement(namespace = "http://soap.com/invoice")
    private double price;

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

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }
}
