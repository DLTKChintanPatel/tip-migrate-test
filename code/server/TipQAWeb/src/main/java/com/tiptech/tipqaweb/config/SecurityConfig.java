/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityConfigurerAdapter;
import org.springframework.security.config.annotation.web.servlet.configuration.EnableWebMvcSecurity;

@Configuration
@EnableWebMvcSecurity
public class SecurityConfig extends WebSecurityConfigurerAdapter {
    private static final String USER = "vps";
    private static final String PASSWORD = "vps";

    /**
     * 
     * @param auth
     *            AuthenticationManagerBuilder
     * @throws Exception
     *             per Spring-Security framework.
     */
    @Autowired
    public void configureGlobal(AuthenticationManagerBuilder auth)
            throws Exception {
        auth.inMemoryAuthentication().withUser(USER).password(PASSWORD)
                .roles("USER");
    }

    /**
     * @param http
     *            HttpSecurity
     * @throws Exception
     *             per Spring-Security framework.
     */
    
    protected void configure(HttpSecurity http) throws Exception {
        http.authorizeRequests()
                .antMatchers("/resources/**", "/").permitAll().anyRequest()
                .access("hasRole('ROLE_USER')").anyRequest().authenticated()
                .and().httpBasic();
                
    }
}
