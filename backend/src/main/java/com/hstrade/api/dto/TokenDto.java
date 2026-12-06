package com.hstrade.api.dto;

public record TokenDto(String token, long expiresIn, String username, String role) {}
