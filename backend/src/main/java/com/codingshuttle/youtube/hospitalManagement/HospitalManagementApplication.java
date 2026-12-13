package com.codingshuttle.youtube.hospitalManagement;

import com.codingshuttle.youtube.hospitalManagement.entity.User;
import com.codingshuttle.youtube.hospitalManagement.entity.type.AuthProviderType;
import com.codingshuttle.youtube.hospitalManagement.entity.type.RoleType;
import com.codingshuttle.youtube.hospitalManagement.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Set;

@SpringBootApplication
public class HospitalManagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(HospitalManagementApplication.class, args);
    }

    /**
     * Seeds a single admin user on first startup only.
     *
     * WHY: The system needs at least one Admin to onboard doctors and manage
     * the hospital. This is the minimum viable seed — no fake patients,
     * no fake doctors, no demonstration data.
     *
     * HOW IT STAYS SAFE: existsByUsername() checks before inserting,
     * so this never runs twice or overwrites an existing admin account.
     *
     * HOW TO DISABLE: To run with a completely empty database, simply
     * comment out or delete this @Bean method, then create the first
     * admin account manually via POST /api/v1/auth/signup with role ADMIN.
     */
    @Bean
    public CommandLineRunner seedAdminUser(UserRepository userRepository,
                                           PasswordEncoder passwordEncoder) {
        return args -> {
            if (!userRepository.existsByUsername("admin@medicore.com")) {
                User admin = User.builder()
                        .username("admin@medicore.com")
                        .password(passwordEncoder.encode("Admin@123"))
                        .roles(Set.of(RoleType.ADMIN))
                        .provider(AuthProviderType.EMAIL)
                        .build();
                userRepository.save(admin);
                System.out.println("✅ Admin user created: admin@medicore.com (change password after first login)");
            }
        };
    }
}
