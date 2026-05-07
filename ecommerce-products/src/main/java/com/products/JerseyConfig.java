package com.products;

import org.glassfish.jersey.server.ResourceConfig;
import org.springframework.stereotype.Component;

@Component
public class JerseyConfig extends ResourceConfig {
    public JerseyConfig() {
        // Register the Resources class where your @POST methods are defined
        register(Resources.class);
    }
}
