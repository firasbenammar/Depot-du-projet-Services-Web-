package com.graphql;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.MutationMapping;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.stereotype.Controller;

import java.util.List;

@Controller
public class CommandeController {

    @Autowired
    private CommandeRepository commandeRepository;

    @QueryMapping
    public List<Commande> getAllCommandes() {
        return commandeRepository.findAll();
    }

    @QueryMapping
    public Commande getCommandeById(@Argument Long id) {
        return commandeRepository.findById(id).orElse(null);
    }

    @MutationMapping
    public Commande createCommande(@Argument String clientName,
                                    @Argument String clientTel,
                                    @Argument String clientAddress,
                                    @Argument Long productId) {
        Commande commande = new Commande();
        commande.setClientName(clientName);
        commande.setClientTel(clientTel);
        commande.setClientAddress(clientAddress);
        commande.setProductId(productId);
        return commandeRepository.save(commande);
    }
}
