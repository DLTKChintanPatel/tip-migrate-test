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

            String privateKeyPEMString = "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";
            // Base64 decode the result
            byte[] pkcs8EncodedBytes = Base64.getDecoder().decode(privateKeyPEMString); //pkcs8Pem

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
