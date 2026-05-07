package com.products;

import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;

@Path("/produits")  // Base path for the resource
@Produces(MediaType.APPLICATION_JSON)  // Specifies response will be in JSON
@Consumes(MediaType.APPLICATION_JSON)  // Specifies request body should be JSON
public class Resources {

    @Autowired
    private ProduitRepository produitRepository;

    // POST method to create a product
    @POST
    public Response createProduit(Produit produit) {
        Produit savedProduit = produitRepository.save(produit);
        return Response.status(201).entity(savedProduit).build();
    }

    // GET method to retrieve a product by its ID
    @GET
    @Path("/{id}")
    public Response getProduit(@PathParam("id") long id) {
        Produit produit = produitRepository.findById(id).orElse(null); // Find the product by ID
        if (produit == null) {
            return Response.status(Response.Status.NOT_FOUND).build(); // Return 404 if not found
        }
        return Response.ok(produit).build(); // Return the product with status 200
    }

    // GET method to retrieve all products
    @GET
    public Response getAllProduits() {
        List<Produit> produits = produitRepository.findAll(); // Retrieve all products from the database
        return Response.ok(produits).build(); // Return all products with status 200
    }

    // PUT method to update an existing product
    @PUT
    @Path("/{id}")  // The URL should include the product ID to update the correct product
    public Response updateProduit(@PathParam("id") long id, Produit updatedProduit) {
        // Check if the product exists
        Produit existingProduit = produitRepository.findById(id).orElse(null);
        if (existingProduit == null) {
            return Response.status(Response.Status.NOT_FOUND).build(); // Return 404 if the product does not exist
        }

        // Update the fields of the existing product
        existingProduit.setDesignation(updatedProduit.getDesignation());
        existingProduit.setPrixht(updatedProduit.getPrixht());
        existingProduit.setStockdisponible(updatedProduit.getStockdisponible());

        // Save the updated product
        Produit savedProduit = produitRepository.save(existingProduit);
        
        // Return the updated product
        return Response.ok(savedProduit).build(); // Return the updated product with status 200
    }

    // DELETE method to delete a product by its ID
    @DELETE
    @Path("/{id}")  // The URL should include the product ID to delete the correct product
    public Response deleteProduit(@PathParam("id") long id) {
        // Check if the product exists
        Produit existingProduit = produitRepository.findById(id).orElse(null);
        if (existingProduit == null) {
            return Response.status(Response.Status.NOT_FOUND).build(); // Return 404 if the product does not exist
        }

        // Delete the product
        produitRepository.delete(existingProduit);
        
        // Return a response indicating the product was deleted
        return Response.status(Response.Status.NO_CONTENT).build(); // Return 204 No Content to indicate successful deletion
    }
}
