package com.tiptech.dela.util;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.util.Base64;

/**
 * DelaEncryptionUtil - AES-256-GCM Encryption Utility
 *
 * Provides secure encryption/decryption for sensitive data including:
 * - Customer API keys (BYOK)
 * - Vector store data
 * - Document content (if required)
 *
 * Uses AES-256-GCM (Galois/Counter Mode) for authenticated encryption.
 *
 * @author Ramesh
 * @version 1.0.0
 */
public class DelaEncryptionUtil {

    private static final Logger logger = LogManager.getLogger(DelaEncryptionUtil.class);

    private static final String ALGORITHM = "AES";
    private static final String TRANSFORMATION = "AES/GCM/NoPadding";
    private static final int GCM_TAG_LENGTH = 128; // bits
    private static final int GCM_IV_LENGTH = 12; // bytes
    private static final int AES_KEY_SIZE = 256; // bits

    /**
     * Generate a new AES-256 encryption key
     *
     * @return Base64-encoded encryption key
     */
    public static String generateKey() {
        try {
            KeyGenerator keyGenerator = KeyGenerator.getInstance(ALGORITHM);
            keyGenerator.init(AES_KEY_SIZE, new SecureRandom());
            SecretKey secretKey = keyGenerator.generateKey();
            return Base64.getEncoder().encodeToString(secretKey.getEncoded());
        } catch (Exception e) {
            logger.error("Failed to generate encryption key", e);
            throw new RuntimeException("Failed to generate encryption key", e);
        }
    }

    /**
     * Encrypt data using AES-256-GCM
     *
     * @param plainText Data to encrypt
     * @param base64Key Base64-encoded encryption key
     * @return Base64-encoded encrypted data (IV + ciphertext + tag)
     */
    public static String encrypt(String plainText, String base64Key) {
        if (plainText == null || plainText.isEmpty()) {
            return plainText;
        }

        if (base64Key == null || base64Key.isEmpty()) {
            throw new IllegalArgumentException("Encryption key cannot be null or empty");
        }

        try {
            // Decode the key
            byte[] keyBytes = Base64.getDecoder().decode(base64Key);
            SecretKey secretKey = new SecretKeySpec(keyBytes, ALGORITHM);

            // Generate random IV
            byte[] iv = new byte[GCM_IV_LENGTH];
            new SecureRandom().nextBytes(iv);

            // Initialize cipher
            Cipher cipher = Cipher.getInstance(TRANSFORMATION);
            GCMParameterSpec parameterSpec = new GCMParameterSpec(GCM_TAG_LENGTH, iv);
            cipher.init(Cipher.ENCRYPT_MODE, secretKey, parameterSpec);

            // Encrypt
            byte[] plainTextBytes = plainText.getBytes(StandardCharsets.UTF_8);
            byte[] cipherText = cipher.doFinal(plainTextBytes);

            // Combine IV + ciphertext for storage
            ByteBuffer byteBuffer = ByteBuffer.allocate(iv.length + cipherText.length);
            byteBuffer.put(iv);
            byteBuffer.put(cipherText);

            // Encode to Base64 for storage
            return Base64.getEncoder().encodeToString(byteBuffer.array());

        } catch (Exception e) {
            logger.error("Encryption failed", e);
            throw new RuntimeException("Encryption failed", e);
        }
    }

    /**
     * Decrypt data using AES-256-GCM
     *
     * @param base64CipherText Base64-encoded encrypted data
     * @param base64Key Base64-encoded encryption key
     * @return Decrypted plaintext
     */
    public static String decrypt(String base64CipherText, String base64Key) {
        if (base64CipherText == null || base64CipherText.isEmpty()) {
            return base64CipherText;
        }

        if (base64Key == null || base64Key.isEmpty()) {
            throw new IllegalArgumentException("Encryption key cannot be null or empty");
        }

        try {
            // Decode the key
            byte[] keyBytes = Base64.getDecoder().decode(base64Key);
            SecretKey secretKey = new SecretKeySpec(keyBytes, ALGORITHM);

            // Decode the encrypted data
            byte[] encryptedData = Base64.getDecoder().decode(base64CipherText);

            // Extract IV and ciphertext
            ByteBuffer byteBuffer = ByteBuffer.wrap(encryptedData);
            byte[] iv = new byte[GCM_IV_LENGTH];
            byteBuffer.get(iv);
            byte[] cipherText = new byte[byteBuffer.remaining()];
            byteBuffer.get(cipherText);

            // Initialize cipher for decryption
            Cipher cipher = Cipher.getInstance(TRANSFORMATION);
            GCMParameterSpec parameterSpec = new GCMParameterSpec(GCM_TAG_LENGTH, iv);
            cipher.init(Cipher.DECRYPT_MODE, secretKey, parameterSpec);

            // Decrypt
            byte[] plainTextBytes = cipher.doFinal(cipherText);
            return new String(plainTextBytes, StandardCharsets.UTF_8);

        } catch (Exception e) {
            logger.error("Decryption failed", e);
            throw new RuntimeException("Decryption failed", e);
        }
    }

    /**
     * Encrypt data using AES-256-GCM (byte array version)
     *
     * @param data Data to encrypt
     * @param base64Key Base64-encoded encryption key
     * @return Encrypted data (IV + ciphertext + tag)
     */
    public static byte[] encryptBytes(byte[] data, String base64Key) {
        if (data == null || data.length == 0) {
            return data;
        }

        if (base64Key == null || base64Key.isEmpty()) {
            throw new IllegalArgumentException("Encryption key cannot be null or empty");
        }

        try {
            byte[] keyBytes = Base64.getDecoder().decode(base64Key);
            SecretKey secretKey = new SecretKeySpec(keyBytes, ALGORITHM);

            byte[] iv = new byte[GCM_IV_LENGTH];
            new SecureRandom().nextBytes(iv);

            Cipher cipher = Cipher.getInstance(TRANSFORMATION);
            GCMParameterSpec parameterSpec = new GCMParameterSpec(GCM_TAG_LENGTH, iv);
            cipher.init(Cipher.ENCRYPT_MODE, secretKey, parameterSpec);

            byte[] cipherText = cipher.doFinal(data);

            ByteBuffer byteBuffer = ByteBuffer.allocate(iv.length + cipherText.length);
            byteBuffer.put(iv);
            byteBuffer.put(cipherText);

            return byteBuffer.array();

        } catch (Exception e) {
            logger.error("Byte encryption failed", e);
            throw new RuntimeException("Byte encryption failed", e);
        }
    }

    /**
     * Decrypt data using AES-256-GCM (byte array version)
     *
     * @param encryptedData Encrypted data
     * @param base64Key Base64-encoded encryption key
     * @return Decrypted data
     */
    public static byte[] decryptBytes(byte[] encryptedData, String base64Key) {
        if (encryptedData == null || encryptedData.length == 0) {
            return encryptedData;
        }

        if (base64Key == null || base64Key.isEmpty()) {
            throw new IllegalArgumentException("Encryption key cannot be null or empty");
        }

        try {
            byte[] keyBytes = Base64.getDecoder().decode(base64Key);
            SecretKey secretKey = new SecretKeySpec(keyBytes, ALGORITHM);

            ByteBuffer byteBuffer = ByteBuffer.wrap(encryptedData);
            byte[] iv = new byte[GCM_IV_LENGTH];
            byteBuffer.get(iv);
            byte[] cipherText = new byte[byteBuffer.remaining()];
            byteBuffer.get(cipherText);

            Cipher cipher = Cipher.getInstance(TRANSFORMATION);
            GCMParameterSpec parameterSpec = new GCMParameterSpec(GCM_TAG_LENGTH, iv);
            cipher.init(Cipher.DECRYPT_MODE, secretKey, parameterSpec);

            return cipher.doFinal(cipherText);

        } catch (Exception e) {
            logger.error("Byte decryption failed", e);
            throw new RuntimeException("Byte decryption failed", e);
        }
    }

    /**
     * Validate that a key is properly formatted
     *
     * @param base64Key Base64-encoded key to validate
     * @return true if valid, false otherwise
     */
    public static boolean validateKey(String base64Key) {
        if (base64Key == null || base64Key.isEmpty()) {
            return false;
        }

        try {
            byte[] keyBytes = Base64.getDecoder().decode(base64Key);
            return keyBytes.length == (AES_KEY_SIZE / 8); // 32 bytes for AES-256
        } catch (IllegalArgumentException e) {
            logger.warn("Invalid Base64 key format");
            return false;
        }
    }
}
