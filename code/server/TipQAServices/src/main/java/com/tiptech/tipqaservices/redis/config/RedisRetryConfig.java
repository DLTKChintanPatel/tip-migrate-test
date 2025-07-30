package com.tiptech.tipqaservices.redis.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.retry.RetryCallback;
import org.springframework.retry.RetryContext;
import org.springframework.retry.RetryListener;
import org.springframework.retry.annotation.EnableRetry;
import org.springframework.retry.backoff.ExponentialBackOffPolicy;
import org.springframework.retry.policy.SimpleRetryPolicy;
import org.springframework.retry.support.RetryTemplate;

import java.util.HashMap;
import java.util.Map;

@Configuration
@EnableRetry
public class RedisRetryConfig {
    
    @Bean
    public RetryTemplate redisRetryTemplate() {
        RetryTemplate retryTemplate = new RetryTemplate();
        
        // Configure retry policy
        Map<Class<? extends Throwable>, Boolean> retryableExceptions = new HashMap<>();
        retryableExceptions.put(org.springframework.dao.DataAccessResourceFailureException.class, true);
        retryableExceptions.put(org.springframework.data.redis.RedisConnectionFailureException.class, true);
        retryableExceptions.put(java.net.ConnectException.class, true);
        retryableExceptions.put(java.net.SocketTimeoutException.class, true);
        retryableExceptions.put(java.io.IOException.class, true);
        
        SimpleRetryPolicy retryPolicy = new SimpleRetryPolicy(3, retryableExceptions);
        retryTemplate.setRetryPolicy(retryPolicy);
        
        // Configure exponential backoff
        ExponentialBackOffPolicy backOffPolicy = new ExponentialBackOffPolicy();
        backOffPolicy.setInitialInterval(1000L); // 1 second
        backOffPolicy.setMultiplier(2.0); // Double each time
        backOffPolicy.setMaxInterval(10000L); // Max 10 seconds
        retryTemplate.setBackOffPolicy(backOffPolicy);
        
        // Add retry listener for logging
        retryTemplate.setListeners(new RetryListener[] { new RedisRetryListener() });
        
        return retryTemplate;
    }
    
    private static class RedisRetryListener implements RetryListener {
        
        @Override
        public <T, E extends Throwable> boolean open(RetryContext context, RetryCallback<T, E> callback) {
            // Called before the first retry attempt
            return true;
        }
        
        @Override
        public <T, E extends Throwable> void close(RetryContext context, RetryCallback<T, E> callback, Throwable throwable) {
            if (context.getRetryCount() > 0) {
                String operation = context.getAttribute("operation") != null ? 
                    context.getAttribute("operation").toString() : "unknown";
                    
                if (throwable == null) {
                    System.out.println("Redis operation '" + operation + "' succeeded after " + 
                                     context.getRetryCount() + " retry attempts");
                } else {
                    System.err.println("Redis operation '" + operation + "' failed after " + 
                                     context.getRetryCount() + " retry attempts: " + throwable.getMessage());
                }
            }
        }
        
        @Override
        public <T, E extends Throwable> void onError(RetryContext context, RetryCallback<T, E> callback, Throwable throwable) {
            String operation = context.getAttribute("operation") != null ? 
                context.getAttribute("operation").toString() : "unknown";
                
            System.out.println("Redis operation '" + operation + "' failed on attempt " + 
                             (context.getRetryCount() + 1) + ": " + throwable.getMessage());
        }
    }
}