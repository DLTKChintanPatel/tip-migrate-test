package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.service.UserService;
import java.io.IOException;
import java.security.Principal;
import java.util.Collections;
import java.util.Map;
import javax.servlet.Filter;
import javax.servlet.FilterChain;
import javax.servlet.ServletException;
import javax.servlet.http.Cookie;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.ObjectPostProcessor;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityConfigurerAdapter;
import org.springframework.security.web.csrf.CsrfFilter;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.security.web.csrf.CsrfTokenRepository;
import org.springframework.security.web.csrf.HttpSessionCsrfTokenRepository;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.SessionAttributes;
import org.springframework.web.filter.OncePerRequestFilter;
import org.springframework.web.util.WebUtils;

@RestController
@SessionAttributes
public class LoginController {
    
    @Autowired
    UserService userService;
    
   
    public LoginController() {
        userService = new UserService();
    }

    /*
    // Split this out into SecurityConfig.java?
    @Configuration
    //@Order(SecurityProperties.ACCESS_OVERRIDE_ORDER) //Spring security uses this, but this isn't working properly, likely due to some changes required in the pom.xml
    protected static class SecurityConfiguration extends WebSecurityConfigurerAdapter {

            @Override
            protected void configure(HttpSecurity http) throws Exception {
                http.httpBasic().and().logout().and().authorizeRequests()
                    .antMatchers("/index.html", "/home.html", "/login.html", "/").permitAll().anyRequest() //If it's one of these, permit any request; this will need to be changed
                    .authenticated().and().csrf() //all other requests need to be authenticates and have CSRF
                    .csrfTokenRepository(csrfTokenRepository()).and()
                    .addFilterAfter(csrfHeaderFilter(), CsrfFilter.class);
            }

            private Filter csrfHeaderFilter() {
                return new OncePerRequestFilter() {
                    @Override
                    protected void doFilterInternal(HttpServletRequest request,
                                HttpServletResponse response, FilterChain filterChain)
                                throws ServletException, IOException {
                        CsrfToken csrf = (CsrfToken) request.getAttribute(CsrfToken.class
                                        .getName());
                        if (csrf != null) {
                                Cookie cookie = WebUtils.getCookie(request, "XSRF-TOKEN");
                                String token = csrf.getToken();
                                if (cookie == null || token != null
                                                && !token.equals(cookie.getValue())) {
                                        cookie = new Cookie("XSRF-TOKEN", token);
                                        cookie.setPath("/");
                                        response.addCookie(cookie);
                                }
                        }
                        filterChain.doFilter(request, response);
                    }
                };
            }

            private CsrfTokenRepository csrfTokenRepository() {
                    HttpSessionCsrfTokenRepository repository = new HttpSessionCsrfTokenRepository();
                    repository.setHeaderName("X-XSRF-TOKEN");
                    return repository;
            }

    }
*/
    //This is used for simple checks of whether the user is authentificated
    @RequestMapping("/user")
    public Principal user(Principal user) {
            return user;
    }

    //Go grab our session token
    @RequestMapping("/token")
    @ResponseBody
    public Map<String,String> token(HttpSession session) {
            return Collections.singletonMap("token", session.getId());
    }
    
    @RequestMapping(value="/login", method={RequestMethod.POST, RequestMethod.GET})
    public Map<String,Object> login(Login login)
    {
        Map info = userService.login(login.username, login.password);
        //
        return info;
    }
    
    public class Login {
        public String username;
        public String password;
    }

}