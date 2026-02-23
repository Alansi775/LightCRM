package com.lightcrm;

import com.lightcrm.model.Role;
import com.lightcrm.model.User;
import com.lightcrm.service.UserService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    private final UserService userService;

    public DataInitializer(UserService userService) { this.userService = userService; }

    @Override
    public void run(String... args) {
        User existing = userService.findByUsername("Sadmin");
        if (existing == null) {
            // create super admin with password 123456 (hashed) and save first/last name
            userService.createUser("Sadmin", "123456", Role.SADMIN, "Super", "Admin");
            System.out.println("Created default Sadmin user (username=Sadmin, password=123456)");
        }
    }
}
