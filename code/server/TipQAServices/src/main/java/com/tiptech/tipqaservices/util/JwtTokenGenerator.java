package com.tiptech.tipqaservices.util;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Service;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;

import java.nio.charset.StandardCharsets;
import java.security.KeyFactory;
import java.security.NoSuchAlgorithmException;
import java.security.PrivateKey;
import java.security.spec.InvalidKeySpecException;
import java.security.spec.PKCS8EncodedKeySpec;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Base64;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@Service(value = "JwtTokenGenerator")
public class JwtTokenGenerator {

    final static Logger logger = LogManager.getLogger(JwtTokenGenerator.class);

    public String generateToken(String issuer, String aud, String sub, String privateKey) {
        // Base64 decode the result
        byte[] pkcs8EncodedBytes = Base64.getDecoder().decode(privateKey); //pkcs8Pem
        PKCS8EncodedKeySpec keySpec = new PKCS8EncodedKeySpec(pkcs8EncodedBytes);

        try {

            KeyFactory kf = KeyFactory.getInstance("RSA");
            PrivateKey privKey = kf.generatePrivate(keySpec);
            Map<String, Object> header = new HashMap<>();
            header.put("alg", "RS256");
            header.put("kid", "k1");
            header.put("typ", "JWT");

            Instant now = Instant.now();
            String jwt = Jwts.builder()
                    .setHeader(header)
                    .setAudience(aud) //deltek hostname
                    .setIssuedAt(Date.from(now))
                    .setNotBefore(Date.from(now))
                    .setExpiration(Date.from(now.plus(30L, ChronoUnit.MINUTES)))
                    .setIssuer(issuer) //company name
                    .setSubject(sub) //CP User
                    .setId(UUID.randomUUID().toString())
                    .signWith(privKey, SignatureAlgorithm.RS256)
                    .compact();

            return jwt;
        } catch (NoSuchAlgorithmException e) {
            e.printStackTrace();
        } catch (InvalidKeySpecException e) {
            e.printStackTrace();
        }
        return null;
    }
}
