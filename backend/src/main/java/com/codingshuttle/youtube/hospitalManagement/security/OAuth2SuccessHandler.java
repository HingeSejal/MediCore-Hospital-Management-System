package com.codingshuttle.youtube.hospitalManagement.security;

import com.codingshuttle.youtube.hospitalManagement.entity.Patient;
import com.codingshuttle.youtube.hospitalManagement.entity.User;
import com.codingshuttle.youtube.hospitalManagement.entity.type.AuthProviderType;
import com.codingshuttle.youtube.hospitalManagement.entity.type.RoleType;
import com.codingshuttle.youtube.hospitalManagement.repository.PatientRepository;
import com.codingshuttle.youtube.hospitalManagement.repository.UserRepository;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.util.Set;

/**
 * Called by Spring Security after a successful OAuth2 login (Google, GitHub, LinkedIn).
 *
 * What happens here:
 *   1. Extract the user's email from the OAuth2 provider response.
 *   2. Look up the email in our database.
 *      - If found: the user has logged in before — just issue a JWT.
 *      - If not found: create a new User AND a new Patient profile (first-time sign-in).
 *   3. Redirect the browser to the React frontend with the JWT as a query parameter.
 *      React reads the token from the URL and stores it in localStorage.
 *
 * Security note: New OAuth2 users always get PATIENT role.
 * Admins and Doctors can only be created via the Admin portal, never automatically.
 */
@Component
@RequiredArgsConstructor
public class OAuth2SuccessHandler extends SimpleUrlAuthenticationSuccessHandler {

    private final UserRepository userRepository;
    private final PatientRepository patientRepository;
    private final AuthUtil authUtil;

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request,
                                        HttpServletResponse response,
                                        Authentication authentication) throws IOException, ServletException {

        OAuth2AuthenticationToken oauthToken = (OAuth2AuthenticationToken) authentication;
        OAuth2User oauthUser = oauthToken.getPrincipal();

        // Get the provider name (e.g. "google", "github", "linkedin") and convert to our enum
        String registrationId = oauthToken.getAuthorizedClientRegistrationId();
        AuthProviderType authProviderType = AuthProviderType.valueOf(registrationId.toUpperCase());

        // OAuth2 providers return email in different attribute names.
        // Google uses "email". LinkedIn OpenID Connect also uses "email".
        // GitHub uses "email" but it can be null if the user's email is private.
        String email = oauthUser.getAttribute("email");
        if (email == null) {
            // Fallback: use the provider's unique user ID as the username
            email = registrationId + "_" + oauthUser.getName();
        }

        final String finalEmail = email;

        // Check if this user already exists in our database
        User user = userRepository.findByUsername(finalEmail)
                .orElseGet(() -> {
                    // First-time OAuth2 login: create both User and Patient records
                    User newUser = User.builder()
                            .username(finalEmail)
                            .roles(Set.of(RoleType.PATIENT))
                            .provider(authProviderType)
                            .providerId(oauthUser.getName())
                            .build();
                    User savedUser = userRepository.save(newUser);

                    // Create the Patient profile so GET /patients/profile works immediately
                    // Use the "name" attribute if the provider supplies it, otherwise use email
                    String displayName = oauthUser.getAttribute("name");
                    if (displayName == null || displayName.isBlank()) {
                        displayName = finalEmail;
                    }

                    Patient patient = Patient.builder()
                            .name(displayName)
                            .user(savedUser)
                            .build();
                    patientRepository.save(patient);

                    return savedUser;
                });

        // Generate a JWT for this user
        String jwt = authUtil.generateAccessToken(user);

        // Redirect to the React frontend's OAuth2 callback route with the JWT.
        // The React route /oauth2/redirect reads ?token= and stores it.
        String targetUrl = "http://localhost:5173/oauth2/redirect?token=" + jwt;
        getRedirectStrategy().sendRedirect(request, response, targetUrl);
    }
}
