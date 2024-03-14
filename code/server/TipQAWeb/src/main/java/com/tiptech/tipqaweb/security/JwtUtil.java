// LINT_TAG 11C52F176560312DF30F25F0E39CBB9D42D5D05C7E4FC810DA3BF1149C5FB3DD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaweb.security;

import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqaweb.security.model.JwtUser;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.SignatureException;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Component;

@Component(value = "JwtUtil")
public class JwtUtil {
    
    final static Logger logger = LogManager.getLogger(JwtUtil.class);
    
    /**
     * Tries to parse specified String as a JWT token. If successful, returns User object with username, id and role prefilled (extracted from token).
     * If unsuccessful (token is invalid or not containing all required user properties), simply returns null.
     * 
     * @param token the JWT token to parse
     * @return the User object extracted from specified token or null if a token is invalid.
     */
    public JwtUser parseToken(String token) {
        try {
            Claims body = Jwts.parser()
                    .setSigningKey(PropertyUtil.getSystemPropertiesValue("JWT_SECRET")).build()
                    .parseClaimsJws(token)
                    .getBody();

            JwtUser u = new JwtUser();
            u.setLoginId(body.getSubject());
            u.setExpirationDate(body.getExpiration());
//            u.setId(Long.parseLong((String) body.get("userId")));
//            u.setRole((String) body.get("role"));
            logger.info("Token verified for login id: " + body.getSubject());
            return u;

        } catch (JwtException | ClassCastException e) {
            logger.error("Exception Occured while parsing JWT token: " + e.getMessage(), e);
            return null;
        } 
    }

    /**
     * Generates a JWT token containing username as subject, and userId and role as additional claims. These properties are taken from the specified
     * User object. Tokens validity is infinite.
     * 
     * @param u the user for which the token will be generated
     * @return the JWT token
     */
    public String generateToken(JwtUser u) {
          Claims claims =  Jwts.claims().subject(u.getLoginId()).build();
//        claims.setExpiration(new Date());
//        claims.put("userId", u.getId() + "");
//        claims.put("role", u.getRole());

        String jwt = Jwts.builder()
                .setClaims(claims)
                .setExpiration(u.getExpirationDate())
                .signWith(SignatureAlgorithm.HS256, PropertyUtil.getSystemPropertiesValue("JWT_SECRET"))
                .compact();


        return jwt;
    }
}
