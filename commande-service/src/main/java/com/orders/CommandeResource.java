package com.orders;

import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.springframework.beans.factory.annotation.Autowired;

@Path("/commandes")
public class CommandeResource {

    @Autowired
    private CommandeRepository commandeRepository;

    // POST: Create a new Commande
    @POST
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response createCommande(Commande commande) {
        Commande createdCommande = commandeRepository.save(commande);
        return Response.status(Response.Status.CREATED).entity(createdCommande).build();
    }

    // GET: Get all Commandes
    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response getAllCommandes() {
        return Response.ok(commandeRepository.findAll()).build();
    }

    // PUT: Update an existing Commande
    @PUT
    @Path("/{id}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response updateCommande(@PathParam("id") long id, Commande commande) {
        // Find the existing Commande by id
        Commande existingCommande = commandeRepository.findById(id).orElse(null);
        
        if (existingCommande == null) {
            return Response.status(Response.Status.NOT_FOUND).entity("Commande not found").build();
        }

        // Update the existing Commande with new values
        existingCommande.setClientName(commande.getClientName());
        existingCommande.setClientTel(commande.getClientTel());
        existingCommande.setClientAddress(commande.getClientAddress());
        existingCommande.setProductId(commande.getProductId());

        // Save the updated Commande
        Commande updatedCommande = commandeRepository.save(existingCommande);
        return Response.ok(updatedCommande).build();
    }

    // DELETE: Delete a Commande by id
    @DELETE
    @Path("/{id}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response deleteCommande(@PathParam("id") long id) {
        // Find the existing Commande by id
        Commande existingCommande = commandeRepository.findById(id).orElse(null);
        
        if (existingCommande == null) {
            return Response.status(Response.Status.NOT_FOUND).entity("Commande not found").build();
        }

        // Delete the Commande
        commandeRepository.delete(existingCommande);
        return Response.status(Response.Status.NO_CONTENT).build();
    }
}
