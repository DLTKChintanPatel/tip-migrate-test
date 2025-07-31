// LINT_TAG SECURITY_REDIS_ENCRYPTION_D8C7B6A5E4F3
package com.tiptech.tipqaweb.security.redis;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.crypto.Cipher;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;
import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.util.Base64;

/**
 * Redis encryption service providing AES-GCM encryption for sensitive data stored in Redis
 */
@Service
public class RedisEncryptionService {
    
    private static final Logger logger = LogManager.getLogger(RedisEncryptionService.class);
    
    private static final String ALGORITHM = "AES";
    private static final String TRANSFORMATION = "AES/GCM/NoPadding";
    private static final int GCM_IV_LENGTH = 12;
    private static final int GCM_TAG_LENGTH = 16;
    
    @Autowired
    private SecretKey redisEncryptionKey;
    
    private final SecureRandom secureRandom = new SecureRandom();
    
    /**
     * Encrypts sensitive data before storing in Redis
     */
    public String encrypt(String plaintext) {
        if (plaintext == null || plaintext.isEmpty()) {
            return plaintext;
        }
        
        try {
            // Generate random IV
            byte[] iv = new byte[GCM_IV_LENGTH];
            secureRandom.nextBytes(iv);
            
            // Initialize cipher
            Cipher cipher = Cipher.getInstance(TRANSFORMATION);
            GCMParameterSpec parameterSpec = new GCMParameterSpec(GCM_TAG_LENGTH * 8, iv);
            cipher.init(Cipher.ENCRYPT_MODE, redisEncryptionKey, parameterSpec);
            
            // Encrypt the data
            byte[] encryptedData = cipher.doFinal(plaintext.getBytes(StandardCharsets.UTF_8));
            
            // Combine IV and encrypted data
            byte[] encryptedWithIv = new byte[iv.length + encryptedData.length];
            System.arraycopy(iv, 0, encryptedWithIv, 0, iv.length);
            System.arraycopy(encryptedData, 0, encryptedWithIv, iv.length, encryptedData.length);
            
            // Return Base64 encoded result
            return Base64.getEncoder().encodeToString(encryptedWithIv);
            
        } catch (Exception e) {
            logger.error("Failed to encrypt data for Redis storage", e);
            throw new RuntimeException("Redis encryption failed", e);
        }
    }
    
    /**
     * Decrypts sensitive data retrieved from Redis
     */
    public String decrypt(String encryptedData) {
        if (encryptedData == null || encryptedData.isEmpty()) {
            return encryptedData;
        }
        
        try {
            // Decode Base64
            byte[] encryptedWithIv = Base64.getDecoder().decode(encryptedData);
            
            // Extract IV and encrypted data
            byte[] iv = new byte[GCM_IV_LENGTH];
            byte[] encrypted = new byte[encryptedWithIv.length - GCM_IV_LENGTH];
            System.arraycopy(encryptedWithIv, 0, iv, 0, iv.length);
            System.arraycopy(encryptedWithIv, iv.length, encrypted, 0, encrypted.length);
            
            // Initialize cipher for decryption
            Cipher cipher = Cipher.getInstance(TRANSFORMATION);
            GCMParameterSpec parameterSpec = new GCMParameterSpec(GCM_TAG_LENGTH * 8, iv);
            cipher.init(Cipher.DECRYPT_MODE, redisEncryptionKey, parameterSpec);
            
            // Decrypt the data
            byte[] decryptedData = cipher.doFinal(encrypted);
            
            return new String(decryptedData, StandardCharsets.UTF_8);
            
        } catch (Exception e) {
            logger.error("Failed to decrypt data from Redis storage", e);
            throw new RuntimeException("Redis decryption failed", e);
        }
    }
    
    /**
     * Encrypts object to JSON string then encrypts the JSON
     */
    public String encryptObject(Object obj) {
        if (obj == null) {
            return null;
        }
        
        try {
            // Convert object to JSON (simplified - would use Jackson in real implementation)
            String json = obj.toString(); // Placeholder - should use proper JSON serialization
            return encrypt(json);
        } catch (Exception e) {
            logger.error("Failed to encrypt object for Redis storage", e);
            throw new RuntimeException("Redis object encryption failed", e);
        }
    }
    
    /**
     * Decrypts JSON string then deserializes to object
     */
    public String decryptToJson(String encryptedJson) {
        if (encryptedJson == null) {
            return null;
        }
        
        try {
            return decrypt(encryptedJson);
        } catch (Exception e) {
            logger.error("Failed to decrypt JSON from Redis storage", e);
            throw new RuntimeException("Redis JSON decryption failed", e);
        }
    }
    
    /**
     * Validates if data appears to be encrypted
     */
    public boolean isEncrypted(String data) {
        if (data == null || data.length() < 16) {
            return false;
        }
        
        try {
            Base64.getDecoder().decode(data);
            return true;
        } catch (IllegalArgumentException e) {
            return false;
        }
    }
    
    /**
     * Securely wipes sensitive data from memory
     */
    public void wipeMemory(byte[] data) {
        if (data != null) {
            java.util.Arrays.fill(data, (byte) 0);
        }
    }
}