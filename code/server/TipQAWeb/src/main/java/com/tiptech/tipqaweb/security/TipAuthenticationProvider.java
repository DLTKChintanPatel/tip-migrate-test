/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.security;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginResponseDTO;
import com.tiptech.tipqaservices.service.UserService;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.logging.Level;
import java.util.logging.Logger;
import javax.servlet.ServletContext;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.AuthenticationServiceException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.stereotype.Component;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

@Component
public class TipAuthenticationProvider implements AuthenticationProvider { 
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private ServletContext context;
    
    @Override
    public Authentication authenticate(Authentication a) throws AuthenticationException {
        final String name = a.getPrincipal().toString();
        final String password = a.getCredentials().toString();
        
        System.out.println("In tip authentication provider");
//        ShaPasswordEncoder passwordEncoder = new ShaPasswordEncoder(256);
//        final String hashedPassword = passwordEncoder.encodePassword(name + password, "").toUpperCase();
        System.out.println("name :"+a.getPrincipal().toString());
        System.out.println("password :"+a.getCredentials().toString());

        UserLoginRequestDTO login = new UserLoginRequestDTO();
        System.out.println("login :"+login.toString());
        login.setLoginId(name);
        login.setPassword(password);
//        login.setBusinessUnit("ORA");
        UserLoginResponseDTO response = null;
        try {
            response = userService.login(login, false, "SFS",context.getRealPath(""));
        } catch (Exception e) {
            e.printStackTrace();
            throw new AuthenticationServiceException(e.getMessage());
        }
               
        if (Objects.nonNull(response) && response.isIsAuthenticated()) {
            final List<GrantedAuthority> grantedAuths = new ArrayList<>();
            grantedAuths.add(new SimpleGrantedAuthority("ROLE_USER"));
            final UserDetails principal = new User(name, password, grantedAuths);
            final Authentication auth = new UsernamePasswordAuthenticationToken(principal, password, grantedAuths);
            return auth;
        } else {
            String message = "An unspecified error occured while logging in.";
            if (Objects.nonNull(response)) {
                message = response.getMessage();
            }
            throw new UsernameNotFoundException(message);
        }
    }

    @Override
    public boolean supports(Class<?> type) {
        return type.equals(UsernamePasswordAuthenticationToken.class);
    }
    
}

