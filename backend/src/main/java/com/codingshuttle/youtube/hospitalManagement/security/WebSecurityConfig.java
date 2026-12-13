package com.codingshuttle.youtube.hospitalManagement.security;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.List;

/**
 * The central Spring Security configuration for MediCore.
 *
 * Key design decisions:
 *
 * 1. STATELESS sessions for JWT API calls:
 *    Each REST API request carries its own JWT in the Authorization header.
 *    Spring Security does not maintain a server-side HTTP session between requests.
 *    This makes the backend horizontally scalable and React-friendly.
 *
 * 2. Session ALLOWED for OAuth2 redirect flow:
 *    OAuth2 login requires a brief session to store the "state" parameter
 *    (a random nonce that prevents CSRF during the OAuth2 redirect).
 *    Without this, the OAuth2 callback (e.g. /login/oauth2/code/google) fails
 *    with "authorization request not found" because the state was stored in
 *    a session that was immediately discarded.
 *    Solution: Use IF_REQUIRED — sessions are created only when needed (OAuth2 flow),
 *    not for ordinary JWT API requests.
 *
 * 3. CORS:
 *    Configured to allow the React dev server (http://localhost:5173) to call
 *    this backend. Without this, browsers block cross-origin API requests.
 *
 * 4. CSRF disabled:
 *    Safe for a stateless JWT API. CSRF attacks target session cookies; JWT
 *    in the Authorization header is not automatically sent by the browser,
 *    so CSRF is not a threat here.
 *
 * 5. Method-level security (@Secured, @PreAuthorize) is enabled via
 *    @EnableMethodSecurity(securedEnabled = true).
 */
@Configuration
@EnableWebSecurity
@EnableMethodSecurity(securedEnabled = true)
@RequiredArgsConstructor
public class WebSecurityConfig {

    private final JwtAuthFilter jwtAuthFilter;
    private final OAuth2SuccessHandler oAuth2SuccessHandler;

    @Value("${cors.allowedOrigins:http://localhost:5173,http://localhost:3000}")
    private String allowedOrigins;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .csrf(AbstractHttpConfigurer::disable)
                // IF_REQUIRED: no session for normal JWT requests, but Spring creates
                // one temporarily during the OAuth2 redirect handshake (state param storage)
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.IF_REQUIRED))
                .authorizeHttpRequests(auth -> auth
                        // Public endpoints: anyone can call these without a token
                        .requestMatchers("/auth/**", "/public/**", "/error").permitAll()
                        // OAuth2 login paths must also be public (Spring handles auth internally)
                        .requestMatchers("/login/oauth2/**", "/oauth2/**").permitAll()
                        // Role-protected endpoints: enforced here AND by @Secured on controllers
                        .requestMatchers("/admin/**").hasRole("ADMIN")
                        .requestMatchers("/doctors/**").hasAnyRole("DOCTOR", "ADMIN")
                        .requestMatchers("/patients/**").hasAnyRole("PATIENT", "ADMIN")
                        // Any other request requires at least a valid JWT (any role)
                        .anyRequest().authenticated()
                )
                .oauth2Login(oauth2 -> oauth2
                        .successHandler(oAuth2SuccessHandler)
                )
                // JWT filter runs before Spring's built-in username/password filter
                .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        List<String> origins = Arrays.asList(allowedOrigins.split(","));
        configuration.setAllowedOrigins(origins);
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(Arrays.asList("Authorization", "Content-Type", "X-Requested-With", "Accept"));
        configuration.setAllowCredentials(true);
        configuration.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}
