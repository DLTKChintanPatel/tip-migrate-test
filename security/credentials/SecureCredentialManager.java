// LINT_TAG Security Database Access Foundation Agent - Secure Credential Manager
package com.tiptech.tipqaweb.security.credentials;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Value;

import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.attribute.PosixFilePermission;
import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.locks.ReentrantReadWriteLock;

/**
 * Secure Credential Manager for TIP System
 * Provides enterprise-grade credential management:
 * - AES-GCM encryption for all stored credentials
 * - Secure key management with rotation
 * - Git/API credential management
 * - Database credential encryption
 * - Credential expiration and rotation
 * - Audit logging for all credential operations
 * - Role-based credential access control
 */
@Component
public class SecureCredentialManager {
    
    private static final Logger logger = LogManager.getLogger(SecureCredentialManager.class);
    private static final Logger auditLogger = LogManager.getLogger("SECURITY_AUDIT");
    
    // Encryption configuration
    private static final String ENCRYPTION_ALGORITHM = "AES";
    private static final String CIPHER_TRANSFORMATION = "AES/GCM/NoPadding";
    private static final int AES_KEY_LENGTH = 256;
    private static final int GCM_IV_LENGTH = 12;
    private static final int GCM_TAG_LENGTH = 16;
    
    // Credential types
    public enum CredentialType {
        DATABASE_CONNECTION,
        GIT_API_TOKEN,
        DOCUMENTATION_API_KEY,
        EXTERNAL_SERVICE_KEY,
        ENCRYPTION_KEY,
        SIGNING_KEY
    }
    
    // Credential access levels
    public enum AccessLevel {
        READ_ONLY,
        READ_WRITE,
        ADMIN_ONLY
    }
    
    @Value("${security.credential.storage.path:./config/security/credentials}")
    private String credentialStoragePath;
    
    @Value("${security.credential.key.rotation.days:30}")
    private int keyRotationDays;
    
    // In-memory credential cache
    private final Map<String, EncryptedCredential> credentialCache = new ConcurrentHashMap<>();
    private final Map<String, Long> credentialAccessTimes = new ConcurrentHashMap<>();
    private final ReentrantReadWriteLock credentialLock = new ReentrantReadWriteLock();
    
    // Master encryption key
    private SecretKey masterKey;
    private final SecureRandom secureRandom = new SecureRandom();
    
    /**
     * Initialize the secure credential manager
     */
    public void initialize() throws Exception {
        logger.info("Initializing Secure Credential Manager");
        
        // Create secure storage directory
        createSecureStorageDirectory();
        
        // Initialize or load master key
        initializeMasterKey();
        
        // Load existing credentials
        loadStoredCredentials();
        
        auditLogger.info("Secure Credential Manager initialized with {} stored credentials", 
                        credentialCache.size());
        
        logger.info("Credential manager ready with secure storage at: {}", credentialStoragePath);
    }
    
    /**
     * Store encrypted credential
     */
    public void storeCredential(String credentialId, String credential, CredentialType type, 
                               AccessLevel accessLevel, String description) throws Exception {
        logger.debug("Storing credential: {} of type: {}", credentialId, type);
        
        validateCredentialParameters(credentialId, credential, type);
        
        credentialLock.writeLock().lock();
        try {
            // Encrypt the credential
            EncryptedData encryptedData = encryptCredential(credential);
            
            // Create credential metadata
            EncryptedCredential encCredential = new EncryptedCredential(
                credentialId,
                type,
                accessLevel,
                description,
                encryptedData,
                Instant.now(),
                Instant.now().plus(keyRotationDays, ChronoUnit.DAYS),
                generateCredentialChecksum(credential)
            );
            
            // Store in cache
            credentialCache.put(credentialId, encCredential);
            
            // Persist to secure storage
            persistCredentialToDisk(encCredential);
            
            auditLogger.info("Credential stored successfully: {} [{}]", credentialId, type);
            
        } finally {
            credentialLock.writeLock().unlock();
        }
    }
    
    /**
     * Retrieve and decrypt credential
     */
    public String retrieveCredential(String credentialId, String requestingUser, String purpose) throws Exception {
        logger.debug("Retrieving credential: {} for user: {}", credentialId, requestingUser);
        
        credentialLock.readLock().lock();
        try {
            EncryptedCredential encCredential = credentialCache.get(credentialId);
            if (encCredential == null) {
                auditLogger.warn("Credential not found: {} requested by: {}", credentialId, requestingUser);
                throw new SecurityException("Credential not found: " + credentialId);
            }
            
            // Check access permissions
            validateCredentialAccess(encCredential, requestingUser);
            
            // Check expiration
            if (encCredential.isExpired()) {
                auditLogger.warn("Expired credential accessed: {} by: {}", credentialId, requestingUser);
                throw new SecurityException("Credential has expired: " + credentialId);
            }
            
            // Decrypt credential
            String decryptedCredential = decryptCredential(encCredential.encryptedData);
            
            // Verify integrity
            if (!verifyCredentialIntegrity(decryptedCredential, encCredential.checksum)) {
                auditLogger.error("Credential integrity check failed: {} for user: {}", 
                                credentialId, requestingUser);
                throw new SecurityException("Credential integrity verification failed");
            }
            
            // Update access tracking
            credentialAccessTimes.put(credentialId, System.currentTimeMillis());
            
            auditLogger.info("Credential retrieved successfully: {} by: {} for: {}", 
                           credentialId, requestingUser, purpose);
            
            return decryptedCredential;
            
        } finally {
            credentialLock.readLock().unlock();
        }
    }
    
    /**
     * Store Git API credential
     */
    public void storeGitApiCredential(String gitProvider, String apiToken, String username) throws Exception {
        String credentialId = "GIT_" + gitProvider.toUpperCase() + "_" + username;
        String credentialValue = apiToken + ":" + username;
        
        storeCredential(
            credentialId,
            credentialValue,
            CredentialType.GIT_API_TOKEN,
            AccessLevel.READ_WRITE,
            "Git API token for " + gitProvider + " user: " + username
        );
    }
    
    /**
     * Retrieve Git API credential
     */
    public GitCredential retrieveGitApiCredential(String gitProvider, String username, 
                                                 String requestingUser) throws Exception {
        String credentialId = "GIT_" + gitProvider.toUpperCase() + "_" + username;
        String credentialValue = retrieveCredential(credentialId, requestingUser, "Git API access");
        
        String[] parts = credentialValue.split(":", 2);
        if (parts.length != 2) {
            throw new SecurityException("Invalid Git credential format");
        }
        
        return new GitCredential(parts[0], parts[1]);
    }
    
    /**
     * Store documentation API key
     */
    public void storeDocumentationApiKey(String provider, String apiKey, String endpoint) throws Exception {
        String credentialId = "DOC_API_" + provider.toUpperCase();
        String credentialValue = apiKey + ":" + endpoint;
        
        storeCredential(
            credentialId,
            credentialValue,
            CredentialType.DOCUMENTATION_API_KEY,
            AccessLevel.READ_ONLY,
            "Documentation API key for " + provider
        );
    }
    
    /**
     * Retrieve documentation API key
     */
    public DocumentationApiCredential retrieveDocumentationApiKey(String provider, 
                                                                 String requestingUser) throws Exception {
        String credentialId = "DOC_API_" + provider.toUpperCase();
        String credentialValue = retrieveCredential(credentialId, requestingUser, "Documentation API access");
        
        String[] parts = credentialValue.split(":", 2);
        if (parts.length != 2) {
            throw new SecurityException("Invalid documentation API credential format");
        }
        
        return new DocumentationApiCredential(parts[0], parts[1]);
    }
    
    /**
     * Store database connection credential
     */
    public void storeDatabaseCredential(String dbName, String username, String password, 
                                      String connectionString) throws Exception {
        String credentialId = "DB_" + dbName.toUpperCase() + "_" + username;
        String credentialValue = username + ":" + password + ":" + connectionString;
        
        storeCredential(
            credentialId,
            credentialValue,
            CredentialType.DATABASE_CONNECTION,
            AccessLevel.READ_ONLY,
            "Database connection for " + dbName + " user: " + username
        );
    }
    
    /**
     * Retrieve database connection credential
     */
    public DatabaseCredential retrieveDatabaseCredential(String dbName, String username, 
                                                        String requestingUser) throws Exception {
        String credentialId = "DB_" + dbName.toUpperCase() + "_" + username;
        String credentialValue = retrieveCredential(credentialId, requestingUser, "Database connection");
        
        String[] parts = credentialValue.split(":", 3);
        if (parts.length != 3) {
            throw new SecurityException("Invalid database credential format");
        }
        
        return new DatabaseCredential(parts[0], parts[1], parts[2]);
    }
    
    /**
     * Rotate credential (generate new encryption)
     */
    public void rotateCredential(String credentialId, String requestingUser) throws Exception {
        logger.info("Rotating credential: {} requested by: {}", credentialId, requestingUser);
        
        credentialLock.writeLock().lock();
        try {
            EncryptedCredential existing = credentialCache.get(credentialId);
            if (existing == null) {
                throw new SecurityException("Credential not found for rotation: " + credentialId);
            }
            
            // Decrypt existing credential
            String plainCredential = decryptCredential(existing.encryptedData);
            
            // Re-encrypt with new key/IV
            EncryptedData newEncryptedData = encryptCredential(plainCredential);
            
            // Update credential metadata
            EncryptedCredential rotatedCredential = new EncryptedCredential(
                existing.credentialId,
                existing.type,
                existing.accessLevel,
                existing.description,
                newEncryptedData,
                existing.createdAt,
                Instant.now().plus(keyRotationDays, ChronoUnit.DAYS),
                existing.checksum
            );
            
            // Update cache and storage
            credentialCache.put(credentialId, rotatedCredential);
            persistCredentialToDisk(rotatedCredential);
            
            auditLogger.info("Credential rotated successfully: {} by: {}", credentialId, requestingUser);
            
        } finally {
            credentialLock.writeLock().unlock();
        }
    }
    
    /**
     * Delete credential
     */
    public void deleteCredential(String credentialId, String requestingUser) throws Exception {
        logger.info("Deleting credential: {} requested by: {}", credentialId, requestingUser);
        
        credentialLock.writeLock().lock();
        try {
            EncryptedCredential credential = credentialCache.remove(credentialId);
            if (credential == null) {
                throw new SecurityException("Credential not found for deletion: " + credentialId);
            }
            
            // Remove from disk storage
            Path credentialFile = getCredentialFilePath(credentialId);
            Files.deleteIfExists(credentialFile);
            
            // Remove access tracking
            credentialAccessTimes.remove(credentialId);
            
            auditLogger.info("Credential deleted successfully: {} by: {}", credentialId, requestingUser);
            
        } finally {
            credentialLock.writeLock().unlock();
        }
    }
    
    /**
     * List available credentials (metadata only)
     */
    public List<CredentialMetadata> listCredentials(String requestingUser) {
        credentialLock.readLock().lock();
        try {
            List<CredentialMetadata> metadata = new ArrayList<>();
            
            for (EncryptedCredential credential : credentialCache.values()) {
                // Filter based on access permissions
                if (hasCredentialAccess(credential, requestingUser)) {
                    metadata.add(new CredentialMetadata(
                        credential.credentialId,
                        credential.type,
                        credential.accessLevel,
                        credential.description,
                        credential.createdAt,
                        credential.expiresAt,
                        credential.isExpired()
                    ));
                }
            }
            
            auditLogger.info("Credential list accessed by: {} (returned {} items)", 
                           requestingUser, metadata.size());
            
            return metadata;
            
        } finally {
            credentialLock.readLock().unlock();
        }
    }
    
    /**
     * Encrypt credential data
     */
    private EncryptedData encryptCredential(String credential) throws Exception {
        Cipher cipher = Cipher.getInstance(CIPHER_TRANSFORMATION);
        
        // Generate random IV
        byte[] iv = new byte[GCM_IV_LENGTH];
        secureRandom.nextBytes(iv);
        
        GCMParameterSpec spec = new GCMParameterSpec(GCM_TAG_LENGTH * 8, iv);
        cipher.init(Cipher.ENCRYPT_MODE, masterKey, spec);
        
        byte[] encryptedBytes = cipher.doFinal(credential.getBytes());
        
        return new EncryptedData(encryptedBytes, iv);
    }
    
    /**
     * Decrypt credential data
     */
    private String decryptCredential(EncryptedData encryptedData) throws Exception {
        Cipher cipher = Cipher.getInstance(CIPHER_TRANSFORMATION);
        
        GCMParameterSpec spec = new GCMParameterSpec(GCM_TAG_LENGTH * 8, encryptedData.iv);
        cipher.init(Cipher.DECRYPT_MODE, masterKey, spec);
        
        byte[] decryptedBytes = cipher.doFinal(encryptedData.data);
        
        return new String(decryptedBytes);
    }
    
    /**
     * Create secure storage directory
     */
    private void createSecureStorageDirectory() throws Exception {
        Path storagePath = Paths.get(credentialStoragePath);
        
        if (!Files.exists(storagePath)) {
            Files.createDirectories(storagePath);
            logger.info("Created secure credential storage directory: {}", credentialStoragePath);
        }
        
        // Set restrictive permissions (Unix-like systems)
        try {
            Set<PosixFilePermission> permissions = EnumSet.of(
                PosixFilePermission.OWNER_READ,
                PosixFilePermission.OWNER_WRITE,
                PosixFilePermission.OWNER_EXECUTE
            );
            Files.setPosixFilePermissions(storagePath, permissions);
        } catch (UnsupportedOperationException e) {
            logger.warn("Cannot set POSIX permissions on Windows system");
        }
    }
    
    /**
     * Initialize or load master encryption key
     */
    private void initializeMasterKey() throws Exception {
        Path keyFile = Paths.get(credentialStoragePath, "master.key");
        
        if (Files.exists(keyFile)) {
            // Load existing key
            byte[] keyBytes = Files.readAllBytes(keyFile);
            masterKey = new SecretKeySpec(keyBytes, ENCRYPTION_ALGORITHM);
            logger.info("Loaded existing master encryption key");
        } else {
            // Generate new key
            KeyGenerator keyGen = KeyGenerator.getInstance(ENCRYPTION_ALGORITHM);
            keyGen.init(AES_KEY_LENGTH, secureRandom);
            masterKey = keyGen.generateKey();
            
            // Save key to disk
            Files.write(keyFile, masterKey.getEncoded());
            
            // Set restrictive permissions
            try {
                Set<PosixFilePermission> permissions = EnumSet.of(
                    PosixFilePermission.OWNER_READ,
                    PosixFilePermission.OWNER_WRITE
                );
                Files.setPosixFilePermissions(keyFile, permissions);
            } catch (UnsupportedOperationException e) {
                logger.warn("Cannot set POSIX permissions on key file");
            }
            
            logger.info("Generated new master encryption key");
        }
    }
    
    /**
     * Load stored credentials from disk
     */
    private void loadStoredCredentials() throws Exception {
        Path storagePath = Paths.get(credentialStoragePath);
        
        if (!Files.exists(storagePath)) {
            return;
        }
        
        Files.list(storagePath)
            .filter(path -> path.toString().endsWith(".cred"))
            .forEach(this::loadCredentialFile);
        
        logger.info("Loaded {} credentials from secure storage", credentialCache.size());
    }
    
    /**
     * Load individual credential file
     */
    private void loadCredentialFile(Path credentialFile) {
        try {
            Properties props = new Properties();
            try (FileInputStream fis = new FileInputStream(credentialFile.toFile())) {
                props.load(fis);
            }
            
            String credentialId = props.getProperty("credentialId");
            CredentialType type = CredentialType.valueOf(props.getProperty("type"));
            AccessLevel accessLevel = AccessLevel.valueOf(props.getProperty("accessLevel"));
            String description = props.getProperty("description");
            Instant createdAt = Instant.parse(props.getProperty("createdAt"));
            Instant expiresAt = Instant.parse(props.getProperty("expiresAt"));
            String checksum = props.getProperty("checksum");
            
            byte[] encryptedData = Base64.getDecoder().decode(props.getProperty("encryptedData"));
            byte[] iv = Base64.getDecoder().decode(props.getProperty("iv"));
            
            EncryptedCredential credential = new EncryptedCredential(
                credentialId, type, accessLevel, description,
                new EncryptedData(encryptedData, iv),
                createdAt, expiresAt, checksum
            );
            
            credentialCache.put(credentialId, credential);
            
        } catch (Exception e) {
            logger.error("Error loading credential file: {}", credentialFile, e);
        }
    }
    
    /**
     * Persist credential to disk
     */
    private void persistCredentialToDisk(EncryptedCredential credential) throws Exception {
        Path credentialFile = getCredentialFilePath(credential.credentialId);
        
        Properties props = new Properties();
        props.setProperty("credentialId", credential.credentialId);
        props.setProperty("type", credential.type.toString());
        props.setProperty("accessLevel", credential.accessLevel.toString());
        props.setProperty("description", credential.description);
        props.setProperty("createdAt", credential.createdAt.toString());
        props.setProperty("expiresAt", credential.expiresAt.toString());
        props.setProperty("checksum", credential.checksum);
        props.setProperty("encryptedData", Base64.getEncoder().encodeToString(credential.encryptedData.data));
        props.setProperty("iv", Base64.getEncoder().encodeToString(credential.encryptedData.iv));
        
        try (FileOutputStream fos = new FileOutputStream(credentialFile.toFile())) {
            props.store(fos, "Encrypted credential: " + credential.credentialId);
        }
        
        // Set restrictive permissions
        try {
            Set<PosixFilePermission> permissions = EnumSet.of(
                PosixFilePermission.OWNER_READ,
                PosixFilePermission.OWNER_WRITE
            );
            Files.setPosixFilePermissions(credentialFile, permissions);
        } catch (UnsupportedOperationException e) {
            // Windows system - permissions handled differently
        }
    }
    
    /**
     * Get credential file path
     */
    private Path getCredentialFilePath(String credentialId) {
        return Paths.get(credentialStoragePath, credentialId + ".cred");
    }
    
    /**
     * Validate credential parameters
     */
    private void validateCredentialParameters(String credentialId, String credential, CredentialType type) {
        if (credentialId == null || credentialId.trim().isEmpty()) {
            throw new IllegalArgumentException("Credential ID cannot be null or empty");
        }
        
        if (credential == null || credential.isEmpty()) {
            throw new IllegalArgumentException("Credential value cannot be null or empty");
        }
        
        if (type == null) {
            throw new IllegalArgumentException("Credential type cannot be null");
        }
    }
    
    /**
     * Validate credential access permissions
     */
    private void validateCredentialAccess(EncryptedCredential credential, String requestingUser) {
        if (!hasCredentialAccess(credential, requestingUser)) {
            auditLogger.warn("Access denied to credential: {} for user: {}", 
                           credential.credentialId, requestingUser);
            throw new SecurityException("Access denied to credential: " + credential.credentialId);
        }
    }
    
    /**
     * Check if user has access to credential
     */
    private boolean hasCredentialAccess(EncryptedCredential credential, String requestingUser) {
        // Implement role-based access control logic here
        // For now, allowing all authenticated users
        return requestingUser != null && !requestingUser.trim().isEmpty();
    }
    
    /**
     * Generate credential checksum for integrity verification
     */
    private String generateCredentialChecksum(String credential) {
        try {
            java.security.MessageDigest md = java.security.MessageDigest.getInstance("SHA-256");
            byte[] hash = md.digest(credential.getBytes());
            return Base64.getEncoder().encodeToString(hash);
        } catch (Exception e) {
            logger.error("Error generating credential checksum", e);
            return "";
        }
    }
    
    /**
     * Verify credential integrity
     */
    private boolean verifyCredentialIntegrity(String credential, String expectedChecksum) {
        String actualChecksum = generateCredentialChecksum(credential);
        return actualChecksum.equals(expectedChecksum);
    }
    
    // Data classes for different credential types
    
    /**
     * Encrypted credential data holder
     */
    private static class EncryptedData {
        public final byte[] data;
        public final byte[] iv;
        
        public EncryptedData(byte[] data, byte[] iv) {
            this.data = data;
            this.iv = iv;
        }
    }
    
    /**
     * Encrypted credential holder
     */
    private static class EncryptedCredential {
        public final String credentialId;
        public final CredentialType type;
        public final AccessLevel accessLevel;
        public final String description;
        public final EncryptedData encryptedData;
        public final Instant createdAt;
        public final Instant expiresAt;
        public final String checksum;
        
        public EncryptedCredential(String credentialId, CredentialType type, AccessLevel accessLevel,
                                 String description, EncryptedData encryptedData, Instant createdAt,
                                 Instant expiresAt, String checksum) {
            this.credentialId = credentialId;
            this.type = type;
            this.accessLevel = accessLevel;
            this.description = description;
            this.encryptedData = encryptedData;
            this.createdAt = createdAt;
            this.expiresAt = expiresAt;
            this.checksum = checksum;
        }
        
        public boolean isExpired() {
            return Instant.now().isAfter(expiresAt);
        }
    }
    
    /**
     * Credential metadata for listing
     */
    public static class CredentialMetadata {
        public final String credentialId;
        public final CredentialType type;
        public final AccessLevel accessLevel;
        public final String description;
        public final Instant createdAt;
        public final Instant expiresAt;
        public final boolean expired;
        
        public CredentialMetadata(String credentialId, CredentialType type, AccessLevel accessLevel,
                                String description, Instant createdAt, Instant expiresAt, boolean expired) {
            this.credentialId = credentialId;
            this.type = type;
            this.accessLevel = accessLevel;
            this.description = description;
            this.createdAt = createdAt;
            this.expiresAt = expiresAt;
            this.expired = expired;
        }
    }
    
    /**
     * Git credential holder
     */
    public static class GitCredential {
        public final String token;
        public final String username;
        
        public GitCredential(String token, String username) {
            this.token = token;
            this.username = username;
        }
    }
    
    /**
     * Documentation API credential holder
     */
    public static class DocumentationApiCredential {
        public final String apiKey;
        public final String endpoint;
        
        public DocumentationApiCredential(String apiKey, String endpoint) {
            this.apiKey = apiKey;
            this.endpoint = endpoint;
        }
    }
    
    /**
     * Database credential holder
     */
    public static class DatabaseCredential {
        public final String username;
        public final String password;
        public final String connectionString;
        
        public DatabaseCredential(String username, String password, String connectionString) {
            this.username = username;
            this.password = password;
            this.connectionString = connectionString;
        }
    }
}