package com.soap;

import com.soap.gen.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.ws.server.endpoint.annotation.Endpoint;
import org.springframework.ws.server.endpoint.annotation.PayloadRoot;
import org.springframework.ws.server.endpoint.annotation.RequestPayload;
import org.springframework.ws.server.endpoint.annotation.ResponsePayload;

@Endpoint
public class InvoiceEndpoint {

    private static final String NAMESPACE_URI = "http://soap.com/invoice";
    private static final double TVA_RATE = 0.19; // 19% TVA

    @Autowired
    private ProduitRepository produitRepository;

    /**
     * Calculate invoice: totalHT = price * quantity, TVA = 19%, totalTTC = totalHT + TVA
     */
    @PayloadRoot(namespace = NAMESPACE_URI, localPart = "calculateInvoiceRequest")
    @ResponsePayload
    public CalculateInvoiceResponse calculateInvoice(@RequestPayload CalculateInvoiceRequest request) {
        Produit produit = produitRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found with ID: " + request.getProductId()));

        double totalHT = produit.getPrixht() * request.getQuantity();
        double tva = totalHT * TVA_RATE;
        double totalTTC = totalHT + tva;

        CalculateInvoiceResponse response = new CalculateInvoiceResponse();
        response.setProductDesignation(produit.getDesignation());
        response.setUnitPrice(produit.getPrixht());
        response.setQuantity(request.getQuantity());
        response.setTotalHT(Math.round(totalHT * 100.0) / 100.0);
        response.setTva(Math.round(tva * 100.0) / 100.0);
        response.setTotalTTC(Math.round(totalTTC * 100.0) / 100.0);
        return response;
    }

    /**
     * Get product price by ID
     */
    @PayloadRoot(namespace = NAMESPACE_URI, localPart = "getProductPriceRequest")
    @ResponsePayload
    public GetProductPriceResponse getProductPrice(@RequestPayload GetProductPriceRequest request) {
        Produit produit = produitRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found with ID: " + request.getProductId()));

        GetProductPriceResponse response = new GetProductPriceResponse();
        response.setProductId(produit.getId());
        response.setDesignation(produit.getDesignation());
        response.setPrice(produit.getPrixht());
        return response;
    }

    /**
     * Check stock availability for a product
     */
    @PayloadRoot(namespace = NAMESPACE_URI, localPart = "checkStockRequest")
    @ResponsePayload
    public CheckStockResponse checkStock(@RequestPayload CheckStockRequest request) {
        Produit produit = produitRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found with ID: " + request.getProductId()));

        CheckStockResponse response = new CheckStockResponse();
        response.setProductId(produit.getId());
        response.setDesignation(produit.getDesignation());
        response.setStockDisponible(produit.getStockdisponible());
        response.setAvailable(produit.getStockdisponible() > 0);
        return response;
    }
}
