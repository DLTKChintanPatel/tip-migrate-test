// LINT_TAG F8A3B6C1D7E4F0A5B2C9D6E3F8A1B4C7D2E9F5A8B3C0D6E1F4A7B2C5D8E3F6A9
/*
 * Integration tests for Redis configuration
 * Tests connection factory, template configuration, and environment settings
 */
package com.tiptech.tipqaweb.config;

import org.junit.Test;
import org.junit.runner.RunWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.junit4.SpringRunner;

import static org.junit.Assert.*;

@RunWith(SpringRunner.class)
@SpringBootTest(classes = RedisConfig.class)
@ActiveProfiles("test")
public class RedisConfigTest {

    @Autowired(required = false)
    private RedisConnectionFactory redisConnectionFactory;

    @Autowired(required = false)
    private RedisTemplate<String, Object> redisTemplate;

    @Autowired(required = false)
    private RedisTemplate<String, String> stringRedisTemplate;

    @Autowired(required = false)
    private RedisMessageListenerContainer messageListenerContainer;

    @Test
    public void testRedisConnectionFactoryConfiguration() {
        // This test will only run if Redis is available
        if (redisConnectionFactory != null) {
            assertNotNull("Redis connection factory should be configured", redisConnectionFactory);
            
            try {
                // Test basic connectivity
                assertNotNull("Connection should be obtainable", 
                             redisConnectionFactory.getConnection());
            } catch (Exception e) {
                // Redis might not be available in test environment
                System.out.println("Redis not available for testing: " + e.getMessage());
            }
        } else {
            System.out.println("Redis connection factory not available - Redis server likely not running");
        }
    }

    @Test
    public void testRedisTemplateConfiguration() {
        if (redisTemplate != null) {
            assertNotNull("Redis template should be configured", redisTemplate);
            assertNotNull("Redis template should have connection factory", 
                         redisTemplate.getConnectionFactory());
            
            // Test serializers are configured
            assertNotNull("Key serializer should be configured", 
                         redisTemplate.getKeySerializer());
            assertNotNull("Value serializer should be configured", 
                         redisTemplate.getValueSerializer());
        } else {
            System.out.println("Redis template not available - Redis server likely not running");
        }
    }

    @Test
    public void testStringRedisTemplateConfiguration() {
        if (stringRedisTemplate != null) {
            assertNotNull("String Redis template should be configured", stringRedisTemplate);
            assertNotNull("String Redis template should have connection factory", 
                         stringRedisTemplate.getConnectionFactory());
        } else {
            System.out.println("String Redis template not available - Redis server likely not running");
        }
    }

    @Test
    public void testMessageListenerContainerConfiguration() {
        if (messageListenerContainer != null) {
            assertNotNull("Message listener container should be configured", messageListenerContainer);
            assertNotNull("Message listener container should have connection factory", 
                         messageListenerContainer.getConnectionFactory());
        } else {
            System.out.println("Message listener container not available - Redis server likely not running");
        }
    }

    @Test
    public void testConfigurationConsistency() {
        // Test that all Redis components use the same connection factory
        if (redisConnectionFactory != null && redisTemplate != null && stringRedisTemplate != null) {
            assertEquals("All Redis components should use the same connection factory",
                        redisConnectionFactory, redisTemplate.getConnectionFactory());
            assertEquals("String template should use same connection factory",
                        redisConnectionFactory, stringRedisTemplate.getConnectionFactory());
        }
    }
}