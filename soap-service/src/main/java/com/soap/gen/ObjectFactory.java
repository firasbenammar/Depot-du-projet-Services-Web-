package com.soap.gen;

import jakarta.xml.bind.annotation.XmlRegistry;

@XmlRegistry
public class ObjectFactory {

    public CalculateInvoiceRequest createCalculateInvoiceRequest() {
        return new CalculateInvoiceRequest();
    }

    public CalculateInvoiceResponse createCalculateInvoiceResponse() {
        return new CalculateInvoiceResponse();
    }

    public GetProductPriceRequest createGetProductPriceRequest() {
        return new GetProductPriceRequest();
    }

    public GetProductPriceResponse createGetProductPriceResponse() {
        return new GetProductPriceResponse();
    }

    public CheckStockRequest createCheckStockRequest() {
        return new CheckStockRequest();
    }

    public CheckStockResponse createCheckStockResponse() {
        return new CheckStockResponse();
    }
}
