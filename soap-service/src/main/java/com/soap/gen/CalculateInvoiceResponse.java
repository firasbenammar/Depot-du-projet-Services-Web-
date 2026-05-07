package com.soap.gen;

import jakarta.xml.bind.annotation.XmlAccessType;
import jakarta.xml.bind.annotation.XmlAccessorType;
import jakarta.xml.bind.annotation.XmlElement;
import jakarta.xml.bind.annotation.XmlRootElement;
import jakarta.xml.bind.annotation.XmlType;

@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "", propOrder = {"productDesignation", "unitPrice", "quantity", "totalHT", "tva", "totalTTC"})
@XmlRootElement(name = "calculateInvoiceResponse", namespace = "http://soap.com/invoice")
public class CalculateInvoiceResponse {

    @XmlElement(namespace = "http://soap.com/invoice", required = true)
    private String productDesignation;

    @XmlElement(namespace = "http://soap.com/invoice")
    private double unitPrice;

    @XmlElement(namespace = "http://soap.com/invoice")
    private int quantity;

    @XmlElement(namespace = "http://soap.com/invoice")
    private double totalHT;

    @XmlElement(namespace = "http://soap.com/invoice")
    private double tva;

    @XmlElement(namespace = "http://soap.com/invoice")
    private double totalTTC;

    public String getProductDesignation() {
        return productDesignation;
    }

    public void setProductDesignation(String productDesignation) {
        this.productDesignation = productDesignation;
    }

    public double getUnitPrice() {
        return unitPrice;
    }

    public void setUnitPrice(double unitPrice) {
        this.unitPrice = unitPrice;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public double getTotalHT() {
        return totalHT;
    }

    public void setTotalHT(double totalHT) {
        this.totalHT = totalHT;
    }

    public double getTva() {
        return tva;
    }

    public void setTva(double tva) {
        this.tva = tva;
    }

    public double getTotalTTC() {
        return totalTTC;
    }

    public void setTotalTTC(double totalTTC) {
        this.totalTTC = totalTTC;
    }
}
