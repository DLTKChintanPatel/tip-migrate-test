package com.tiptech.integrationtest.config;

import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Primary;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.connection.lettuce.LettuceConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.serializer.StringRedisSerializer;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;

import javax.sql.DataSource;
import org.springframework.boot.jdbc.DataSourceBuilder;

/**
 * Test configuration for integration testing framework
 * Provides mock services and test-specific configurations for multi-user concurrency testing
 */
@TestConfiguration
@ActiveProfiles("integration-test")
@EnableWebSocketMessageBroker
public class IntegrationTestConfiguration {

    /**
     * Test database configuration for integration testing
     */
    @Bean
    @Primary
    public DataSource testDataSource() {
        return DataSourceBuilder.create()
                .driverClassName("org.h2.Driver")
                .url("jdbc:h2:mem:testdb;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE")
                .username("sa")
                .password("")
                .build();
    }

    /**
     * Redis connection factory for testing lock synchronization
     */
    @Bean
    @Primary
    public RedisConnectionFactory testRedisConnectionFactory() {
        LettuceConnectionFactory factory = new LettuceConnectionFactory("localhost", 6379);
        factory.setDatabase(1); // Use separate test database
        return factory;
    }

    /**
     * Redis template for testing pub/sub messaging
     */
    @Bean
    @Primary
    public RedisTemplate<String, String> testRedisTemplate(RedisConnectionFactory connectionFactory) {
        RedisTemplate<String, String> template = new RedisTemplate<>();
        template.setConnectionFactory(connectionFactory);
        template.setKeySerializer(new StringRedisSerializer());
        template.setValueSerializer(new StringRedisSerializer());
        template.setHashKeySerializer(new StringRedisSerializer());
        template.setHashValueSerializer(new StringRedisSerializer());
        template.afterPropertiesSet();
        return template;
    }

    /**
     * Mock WebSocket messaging template for testing real-time communication
     */
    @MockBean
    public SimpMessagingTemplate mockMessagingTemplate;

    /**
     * Test configuration properties
     */
    public static class TestProperties {
        public static final int MAX_CONCURRENT_USERS = 50;
        public static final int TEST_DURATION_MINUTES = 10;
        public static final int LOCK_TIMEOUT_SECONDS = 30;
        public static final String LOCK_CHANNEL = "test_lock_record";
        public static final String[] TEST_NC_IDS = {"NC-1001", "NC-1002", "NC-1003", "NC-1004", "NC-1005"};
        public static final String[] TEST_USER_IDS = {"test_user_1", "test_user_2", "test_user_3", "test_user_4", "test_user_5"};
        
        // Load testing thresholds
        public static final int TARGET_RPS = 100;
        public static final int MAX_RESPONSE_TIME_MS = 2000;
        public static final double ERROR_THRESHOLD = 0.01; // 1% error rate
    }
}