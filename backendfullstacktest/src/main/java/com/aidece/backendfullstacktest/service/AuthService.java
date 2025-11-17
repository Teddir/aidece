package com.aidece.backendfullstacktest.service;

import com.aidece.backendfullstacktest.dto.LoginRequestDTO;
import com.aidece.backendfullstacktest.dto.LoginResponseDTO;
import com.aidece.backendfullstacktest.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    
    private static final String HARDCODED_USERNAME = "admin";
    private static final String HARDCODED_PASSWORD = "admin123";
    
    @Autowired
    private JwtUtil jwtUtil;
    
    public LoginResponseDTO login(LoginRequestDTO loginRequest) {
        // Dummy authentication with hardcoded credentials
        if (HARDCODED_USERNAME.equals(loginRequest.getUsername()) && 
            HARDCODED_PASSWORD.equals(loginRequest.getPassword())) {
            
            String token = jwtUtil.generateToken(loginRequest.getUsername());
            return new LoginResponseDTO(token);
        } else {
            throw new RuntimeException("Invalid username or password");
        }
    }
}

