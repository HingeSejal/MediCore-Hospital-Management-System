package com.codingshuttle.youtube.hospitalManagement.security;

import com.codingshuttle.youtube.hospitalManagement.dto.LoginRequestDto;
import com.codingshuttle.youtube.hospitalManagement.dto.LoginResponseDto;
import com.codingshuttle.youtube.hospitalManagement.dto.SignUpRequestDto;
import com.codingshuttle.youtube.hospitalManagement.dto.SignupResponseDto;
import com.codingshuttle.youtube.hospitalManagement.entity.Patient;
import com.codingshuttle.youtube.hospitalManagement.entity.User;
import com.codingshuttle.youtube.hospitalManagement.entity.type.AuthProviderType;
import com.codingshuttle.youtube.hospitalManagement.entity.type.RoleType;
import com.codingshuttle.youtube.hospitalManagement.repository.PatientRepository;
import com.codingshuttle.youtube.hospitalManagement.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PatientRepository patientRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final AuthUtil authUtil;

    /**
     * Registers a new user.
     * If no roles are specified, PATIENT is assigned by default.
     * If the user is a PATIENT, a corresponding Patient profile row is also created.
     *
     * Why create a Patient row here?
     *   PatientService.getPatientProfile() looks up the Patient table by User ID.
     *   If there is no Patient row, the profile endpoint throws "Patient not found".
     *   Creating it here during signup ensures the profile always exists.
     */
    @Transactional
    public SignupResponseDto signup(SignUpRequestDto signUpRequestDto) {
        if (userRepository.existsByUsername(signUpRequestDto.getUsername())) {
            throw new IllegalArgumentException("User with username " + signUpRequestDto.getUsername() + " already exists.");
        }

        Set<RoleType> roles = signUpRequestDto.getRoles();
        if (roles == null || roles.isEmpty()) {
            roles = new HashSet<>();
            roles.add(RoleType.PATIENT);
        }

        User user = User.builder()
                .username(signUpRequestDto.getUsername())
                .password(passwordEncoder.encode(signUpRequestDto.getPassword()))
                .roles(roles)
                .provider(AuthProviderType.EMAIL)
                .build();

        User savedUser = userRepository.save(user);

        // Create the Patient profile row so the patient profile endpoint works immediately
        if (roles.contains(RoleType.PATIENT)) {
            Patient patient = Patient.builder()
                    .name(signUpRequestDto.getName() != null ? signUpRequestDto.getName() : signUpRequestDto.getUsername())
                    .user(savedUser)
                    .build();
            patientRepository.save(patient);
        }

        return SignupResponseDto.builder()
                .id(savedUser.getId())
                .username(savedUser.getUsername())
                .build();
    }

    /**
     * Authenticates a user with username/password.
     * Returns a JWT plus roles and username so the React frontend can
     * immediately redirect to the correct role-specific dashboard.
     *
     * How authentication works:
     *   1. AuthenticationManager calls CustomUserDetailsService.loadUserByUsername()
     *   2. Spring compares the BCrypt-encoded stored password with the supplied one
     *   3. On success, the User object is returned as the authentication principal
     *   4. We generate a JWT and return it with the user's role information
     */
    public LoginResponseDto login(LoginRequestDto loginRequestDto) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequestDto.getUsername(), loginRequestDto.getPassword())
        );

        User user = (User) authentication.getPrincipal();
        String token = authUtil.generateAccessToken(user);

        // Convert RoleType enum values to plain strings for the JSON response
        Set<String> roleNames = user.getRoles().stream()
                .map(RoleType::name)   // e.g. RoleType.ADMIN → "ADMIN"
                .collect(Collectors.toSet());

        return LoginResponseDto.builder()
                .jwt(token)
                .userId(user.getId())
                .username(user.getUsername())
                .roles(roleNames)
                .build();
    }
}
