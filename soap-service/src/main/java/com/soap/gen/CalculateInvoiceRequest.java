package com.soap.gen;

import jakarta.xml.bind.annotation.XmlAccessType;
import jakarta.xml.bind.annotation.XmlAccessorType;
import jakarta.xml.bind.annotation.XmlElement;
import jakarta.xml.bind.annotation.XmlRootElement;
import jakarta.xml.bind.annotation.XmlType;

@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "", propOrder = {"productId", "quantity"})
@XmlRootElement(name = "calculateInvoiceRequest", namespace = "http://soap.com/invoice")
public class CalculateInvoiceRequest {

    @XmlElement(namespace = "http://soap.com/invoice", required = true)
    private long productId;

    @XmlElement(namespace = "http://soap.com/invoice", required = true)
    private int quantity;

    public long getProductId() {
        return productId;
    }

    public void setProductId(long productId) {
        this.productId = productId;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }
}
