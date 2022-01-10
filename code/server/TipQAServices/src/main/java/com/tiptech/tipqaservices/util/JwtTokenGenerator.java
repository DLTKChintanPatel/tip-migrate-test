package com.tiptech.tipqaservices.util;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Service;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;

import java.io.File;
import java.io.IOException;
import java.nio.charset.Charset;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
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

        //privateKey = "MIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQCl/sKRh1nbHpfZAyYEL0qT1jleYSfDUbvnX/g3tx+1FtrH78lepPCgsWn7GvBg2omN0IydH8XA/+VVuP0fNp2rFuZv3ID/BVsdHI1Y4iLljMgNy670tspmncRrla0VTLSNOG6PWLQEn5N/ASW7zE/DqnfTYn6bDN/9xbU3oYgcYDFWpJ279l5AI5M0PfcD73wLSS72q2X7A1AwSo6apL4HnejqkOGST7nlRqjcws9LjVoNxUyf/jNGWMaNCga3X6qqDUAfZOFCgfO74oo5DA3ntQ++OD8abYKgZDdsfjfXKIYqveWSRbDwFniJXDa/QTvd0iWJFwI3oK3DJlHTaJOPAgMBAAECggEADU69PnmBZKWxOr6b354C9pMoCj7ztx7oV4ZEGgNeUWBBreG1XRcQC3HtsynXt4wNlwbvHvGbIvvg4Nxxvnzcawjs9G7TEJ7XTSAq3MNUVN7ScvivUAMPeuaPBqj7NUfu+ZtakbdkxzIb2wS2h7W7d05FSPcOe1Ou6WNeQdV7WfrjDq+82iY6sM/Zzqi2jaeZ3/uyiMNWUTNZfMT8U48NB3EqFuzG10Pjv9QudRrlVGuBc80/UFaD5w+fj+8DsZ8EfDO7UnxOZ+SBLDtygwelvYFfCwDiurqYRqqETxSGtuz1sce8nsSk9vbxGs8PC73ebkV1KiujLjCdjo5Ub2C3kQKBgQDgGAVR0oLHjq1WifrlfyOtjanc+A+12e5vua0mW0ibcKNFmldVAynfiiRccvyXuXExt6Y6LxFcPcL2eNML4vv/mPnPY2qumHHiUTH4Z/oWtT/GzZOa1xUEphNw8qrucY7G6XjVMjn1/+AapY7u6OeTuxkDEx+pHuB4zuyswMzTvQKBgQC9oRrikw760hTB2pJVU2G0+qvExIjT3fR9cuOEezlqF/4rQExeRMIc1I87r8ZLGA/7ixmPfTZOIzZIKI26Ym+mO3S33KQbREfzwZWjI7McEwZ1QuTfueCUhk/ZymAcf9STj76QZjiR7l2JwRoT9IPYEvEZH68rZrhsWIGcm9vTOwKBgQCNxsS+0peJF7yU7rD8t2ZkLCdWtN6DqACRUQC6LrCOH0I9C/vKvjikw+pjTyB+AYYa9VzGnPa3zB9n/mNPtujF+gu6aOSa17ndfI9H4Mi5yywxY+jJ4t/aVBQitnTsbI3vTND02VUQTTWExk/a2SGCNrIJXvT985oC9K+KUGSGZQKBgQChhmlwNfO8ktY7igK7y5qenidSJFaooZdwhDxozM3LIUTPcqWaZtcx151qKf+uV4DFs2bCYtWvGS9Tp7eR2+deoaZ6NudSkob3ix37KJ2YfFwz5hcuuxYhbYb27PuRSxG33+li9q+ZHoFupZ2hAdaMZxYXYHXFcmoFYB6HV/uXoQKBgGPCoUPoulzhD2FjS9HisqKHt5u6ocIuarB+Xd1Wka8K8zLqUo0uwOOFAmVv2+1MoxQULRwQD2+ZsGQiENztwP4bcSXLyPgK/YAT5E+zL54WOSgRvKMI0TdOhStgkkRCWM1FU9RHCs44Mzu254scTS4WdQ9nzqb0z2HEc36XtrMh";


        try {

            //File pemFile = new File("C:/test/cp_key.txt");
            File pemFile = new File("C:/test/ba/private.pem");
            String key = new String(Files.readAllBytes(pemFile.toPath()), Charset.defaultCharset());

            String privateKeyPEM = key
                    .replace("-----BEGIN PRIVATE KEY-----", "")
                    .replaceAll(System.lineSeparator(), "")
                    .replace("-----END PRIVATE KEY-----", "");

            // Base64 decode the result
            byte[] pkcs8EncodedBytes = Base64.getDecoder().decode(privateKeyPEM); //pkcs8Pem

            PKCS8EncodedKeySpec keySpec = new PKCS8EncodedKeySpec(pkcs8EncodedBytes);

            KeyFactory kf = KeyFactory.getInstance("RSA");
            PrivateKey privKey = kf.generatePrivate(keySpec);
            Map<String, Object> header = new HashMap<>();
            header.put("alg", "RS256");
            header.put("kid", "k1");
            header.put("typ", "JWT");

            Instant now = Instant.now();
            String jwt = Jwts.builder()
                    .setHeader(header)
                    //.setAudience(aud) //deltek hostname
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
        } catch (IOException e) {
            e.printStackTrace();
        }
        return null;
    }
}
