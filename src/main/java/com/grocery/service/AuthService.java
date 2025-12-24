package com.grocery.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.grocery.dto.UserSignupDto;
import com.grocery.dto.UserLoginDto;
import com.grocery.dto.UserDto;
import com.grocery.entity.User;
import com.grocery.repository.UserRepository;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    private UserDto toDto(User u) {
        UserDto dto = new UserDto();
        dto.setId(u.getId());
        dto.setFullName(u.getFullName());
        dto.setEmail(u.getEmail());
        dto.setPhone(u.getPhone());
        dto.setAddress(u.getAddress());
        return dto;
    }

    public UserDto signup(UserSignupDto dto) {
        if(userRepository.findByEmail(dto.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }
        User u = new User();
        u.setFullName(dto.getFullName());
        u.setEmail(dto.getEmail());
        u.setPassword(dto.getPassword()); // TODO: encode password in real app
        u.setPhone(dto.getPhone());
        u.setAddress(dto.getAddress());
        return toDto(userRepository.save(u));
    }

    public UserDto login(UserLoginDto dto) {
        User u = userRepository.findByEmail(dto.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email/password"));

        if(!u.getPassword().equals(dto.getPassword())) {
            throw new RuntimeException("Invalid email/password");
        }
        return toDto(u);
    }

    public User getById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}
