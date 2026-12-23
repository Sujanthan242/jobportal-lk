package com.sujanthan.jobportal.security;

import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

import static org.junit.jupiter.api.Assertions.*;

class JwtUtilTest {

    @Test
    void generatedTokenCanBeValidated() {
        JwtUtil jwtUtil = new JwtUtil();
        ReflectionTestUtils.setField(jwtUtil, "secret", "test-secret-for-unit-test-only-123456");
        ReflectionTestUtils.setField(jwtUtil, "expiryHours", 24L);

        String token = jwtUtil.generateToken("sujay@example.com", "CANDIDATE");

        assertEquals("sujay@example.com", jwtUtil.validateAndGetEmail(token));
        assertNull(jwtUtil.validateAndGetEmail(token + "tampered"));
    }
}
