package com.sujanthan.jobportal.dto;

import com.sujanthan.jobportal.model.Role;

public class AuthDtos {

    public record RegisterRequest(
            String name,
            String email,
            String password,
            Role role,
            String companyName) {
    }

    public record LoginRequest(
            String email,
            String password) {
    }

    public record AuthResponse(String token, String name, String email, String role) {
    }
}
