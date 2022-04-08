// LINT_TAG 65349BEC74DFF8C8A6FD9376F4D70D386264E405A2F088AA5AE40BAB9247F2A6
package com.tiptech.tipqadatamodel.util;

import org.springframework.stereotype.Component;

import javax.crypto.Cipher;
import javax.crypto.NoSuchPaddingException;
import javax.crypto.spec.SecretKeySpec;
import javax.persistence.AttributeConverter;
import java.security.Key;
import java.security.NoSuchAlgorithmException;
import java.util.Base64;

@Component(value="DataEncryptionAttributeConverter")
public class DataEncryptionAttributeConverter implements AttributeConverter<String, String> {
    
    //Custom converter to encrypt data on the go
    
    private static final String AES = "AES";
    private static final String SECRET = "secret-key-12345";

    private final Key key = new SecretKeySpec(SECRET.getBytes(), AES);
    private final Cipher cipher = Cipher.getInstance(AES);

    public DataEncryptionAttributeConverter() throws NoSuchPaddingException, NoSuchAlgorithmException {
    }

    @Override
    public String convertToDatabaseColumn(String attribute) {
        try {
            cipher.init(Cipher.ENCRYPT_MODE, key);
            return Base64.getEncoder().encodeToString(cipher.doFinal(attribute.getBytes()));
        } catch (Exception e) {
            throw new IllegalStateException(e);
        }
    }

    @Override
    public String convertToEntityAttribute(String dbData) {
        try {
            cipher.init(Cipher.DECRYPT_MODE, key);
            return new String(cipher.doFinal(Base64.getDecoder().decode(dbData)));
        } catch (Exception e) {
            throw new IllegalStateException(e);
        }
    }
}