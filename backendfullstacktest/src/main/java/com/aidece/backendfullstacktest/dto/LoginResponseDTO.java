package com.aidece.backendfullstacktest.dto;

public class LoginResponseDTO {
    
    private String token;
    private String type = "Bearer";
    
    public LoginResponseDTO() {
    }
    
    public LoginResponseDTO(String token) {
        this.token = token;
    }
    
    public String getToken() {
        return token;
    }
    
    public void setToken(String token) {
        this.token = token;
    }
    
    public String getType() {
        return type;
    }
    
    public void setType(String type) {
        this.type = type;
    }
}

