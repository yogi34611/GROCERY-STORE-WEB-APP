package com.grocery.dto;

import lombok.Data;

@Data
public class UserLoginDto {
    private String email;
    private String password;

    // getters & setters
    public String getEmail() {return email;}
    public void setEmail(String email) {this.email = email;}

    public String getPassword() {return password;}
    public void setPassword(String password) {this.password = password;}
}
