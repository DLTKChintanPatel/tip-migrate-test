// LINT_TAG SECURITY_REDIS_CONFIG_C9B8A7D6E5F4
package com.tiptech.tipqaweb.security.redis;

import com.tiptech.tipqaweb.security.EncryptionPassPhraseGenerator;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.connection.RedisStandaloneConfiguration;
import org.springframework.data.redis.connection.lettuce.LettuceConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.serializer.StringRedisSerializer;

import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.security.SecureRandom;
import java.util.Base64;

/**
 * Redis security configuration with encryption and access control for distributed record locking
 */
@Configuration
public class RedisSecurityConfig {
    
    private static final Logger logger = LogManager.getLogger(RedisSecurityConfig.class);
    
    @Value("${redis.host:localhost}")
    private String redisHost;
    
    @Value("${redis.port:6379}")
    private int redisPort;
    
    @Value("${redis.password:}")
    private String redisPassword;
    
    @Value("${redis.ssl.enabled:false}")
    private boolean redisSslEnabled;
    
    @Value("${redis.encryption.enabled:true}")
    private boolean encryptionEnabled;
    
    /**
     * Secure Redis connection factory with authentication and SSL
     */
    @Bean
    public RedisConnectionFactory redisConnectionFactory() {
        RedisStandaloneConfiguration config = new RedisStandaloneConfiguration();
        config.setHostName(redisHost);
        config.setPort(redisPort);
        
        if (redisPassword != null && !redisPassword.isEmpty()) {
            config.setPassword(redisPassword);
        }
        
        LettuceConnectionFactory factory = new LettuceConnectionFactory(config);
        
        // Enable SSL if configured
        if (redisSslEnabled) {
            factory.setUseSsl(true);
            factory.setVerifyPeer(true);
        }
        
        logger.info("Redis connection configured - Host: {}, Port: {}, SSL: {}", 
                   redisHost, redisPort, redisSslEnabled);
        
        return factory;
    }
    
    /**
     * Secure Redis template with encryption support
     */
    @Bean
    public RedisTemplate<String, Object> secureRedisTemplate(RedisConnectionFactory connectionFactory) {
        RedisTemplate<String, Object> template = new RedisTemplate<>();
        template.setConnectionFactory(connectionFactory);
        
        // Use secure serializers
        StringRedisSerializer stringSerializer = new StringRedisSerializer();
        template.setKeySerializer(stringSerializer);
        template.setHashKeySerializer(stringSerializer);
        
        // Use encrypted serializer for values if encryption is enabled
        if (encryptionEnabled) {
            RedisEncryptionSerializer encryptionSerializer = new RedisEncryptionSerializer();
            template.setValueSerializer(encryptionSerializer);
            template.setHashValueSerializer(encryptionSerializer);
        } else {
            template.setValueSerializer(stringSerializer);
            template.setHashValueSerializer(stringSerializer);
        }
        
        template.setEnableTransactionSupport(true);
        template.afterPropertiesSet();
        
        logger.info("Secure Redis template configured with encryption: {}", encryptionEnabled);
        
        return template;
    }
    
    /**
     * Redis access control manager
     */
    @Bean
    public RedisAccessController redisAccessController() {
        return new RedisAccessController();
    }
    
    /**
     * Redis encryption service for sensitive data
     */
    @Bean
    public RedisEncryptionService redisEncryptionService() {
        return new RedisEncryptionService();
    }
    
    /**
     * Redis distributed lock manager with security
     */
    @Bean
    public SecureRedisLockManager redisLockManager(RedisTemplate<String, Object> redisTemplate) {
        return new SecureRedisLockManager(redisTemplate);
    }
    
    /**
     * Redis pub/sub security manager
     */
    @Bean
    public RedisPubSubSecurityManager pubSubSecurityManager(RedisTemplate<String, Object> redisTemplate) {
        return new RedisPubSubSecurityManager(redisTemplate);
    }
    
    /**
     * Generate encryption key for Redis data
     */
    @Bean
    public SecretKey redisEncryptionKey() {
        try {
            // In production, this should be loaded from secure key management system
            String keyString = EncryptionPassPhraseGenerator.generatePassPhrase(32);
            byte[] key = keyString.getBytes();
            
            // Ensure key is 256 bits for AES
            if (key.length < 32) {
                byte[] paddedKey = new byte[32];
                System.arraycopy(key, 0, paddedKey, 0, key.length);
                key = paddedKey;
            } else if (key.length > 32) {
                byte[] truncatedKey = new byte[32];
                System.arraycopy(key, 0, truncatedKey, 0, 32);
                key = truncatedKey;
            }
            
            return new SecretKeySpec(key, "AES");
            
        } catch (Exception e) {
            logger.error("Failed to generate Redis encryption key", e);
            throw new RuntimeException("Redis encryption key generation failed", e);
        }
    }
}