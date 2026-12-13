package com.codingshuttle.youtube.hospitalManagement.entity.type;

/**
 * Tracks how a user account was created.
 * EMAIL means they registered with username/password via /auth/signup.
 * The others are OAuth2 providers where the provider authenticates the user
 * and we create a local User record linked to their provider identity.
 */
public enum AuthProviderType {
    GOOGLE,
    GITHUB,
    LINKEDIN,
    FACEBOOK,
    TWITTER,
    EMAIL
}
