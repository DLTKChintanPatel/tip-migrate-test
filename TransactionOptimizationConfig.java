// Spring configuration for optimized transaction handling
package com.tiptech.tipqadatamodel.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.EnableAspectJAutoProxy;
import org.springframework.retry.annotation.EnableRetry;
import org.springframework.retry.backoff.ExponentialBackOffPolicy;
import org.springframework.retry.policy.SimpleRetryPolicy;
import org.springframework.retry.support.RetryTemplate;
import org.springframework.transaction.annotation.EnableTransactionManagement;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.concurrent.ThreadPoolTaskExecutor;

import org.hibernate.exception.LockAcquisitionException;
import org.springframework.dao.DeadlockLoserDataAccessException;
import org.springframework.dao.TransientDataAccessException;

import javax.persistence.PessimisticLockException;
import java.sql.SQLException;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.Executor;

/**
 * Configuration class for optimized database transaction handling
 * Provides retry templates, async execution, and proper transaction management
 */
@Configuration
@EnableTransactionManagement
@EnableRetry
@EnableAsync
@EnableAspectJAutoProxy
public class TransactionOptimizationConfig {

    /**
     * Retry template for database operations with deadlock handling
     */
    @Bean
    public RetryTemplate databaseRetryTemplate() {
        RetryTemplate retryTemplate = new RetryTemplate();
        
        // Configure retry policy
        Map<Class<? extends Throwable>, Boolean> retryableExceptions = new HashMap<>();
        retryableExceptions.put(LockAcquisitionException.class, true);
        retryableExceptions.put(PessimisticLockException.class, true);
        retryableExceptions.put(DeadlockLoserDataAccessException.class, true);
        retryableExceptions.put(TransientDataAccessException.class, true);
        retryableExceptions.put(SQLException.class, true);
        
        SimpleRetryPolicy retryPolicy = new SimpleRetryPolicy(3, retryableExceptions);
        retryTemplate.setRetryPolicy(retryPolicy);
        
        // Configure backoff policy
        ExponentialBackOffPolicy backOffPolicy = new ExponentialBackOffPolicy();
        backOffPolicy.setInitialInterval(1000L); // 1 second
        backOffPolicy.setMultiplier(2.0);
        backOffPolicy.setMaxInterval(10000L); // 10 seconds max
        retryTemplate.setBackOffPolicy(backOffPolicy);
        
        return retryTemplate;
    }

    /**
     * Async executor for concurrent database operations
     */
    @Bean(name = "databaseTaskExecutor")
    public Executor databaseTaskExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(5);
        executor.setMaxPoolSize(20);
        executor.setQueueCapacity(50);
        executor.setThreadNamePrefix("DbTx-");
        executor.setWaitForTasksToCompleteOnShutdown(true);
        executor.setAwaitTerminationSeconds(30);
        executor.initialize();
        return executor;
    }

    /**
     * Transaction timeout configuration
     */
    @Bean
    public TransactionTimeoutConfiguration transactionTimeoutConfig() {
        return new TransactionTimeoutConfiguration();
    }

    /**
     * Transaction monitoring bean
     */
    @Bean
    public TransactionMonitor transactionMonitor() {
        return new TransactionMonitor();
    }

    // Helper configuration classes
    
    public static class TransactionTimeoutConfiguration {
        private final int defaultTimeout = 30; // 30 seconds
        private final int batchTimeout = 120; // 2 minutes
        private final int complexOperationTimeout = 180; // 3 minutes
        
        public int getDefaultTimeout() { return defaultTimeout; }
        public int getBatchTimeout() { return batchTimeout; }
        public int getComplexOperationTimeout() { return complexOperationTimeout; }
    }

    public static class TransactionMonitor {
        private long totalTransactions = 0;
        private long successfulTransactions = 0;
        private long failedTransactions = 0;
        private long retriedTransactions = 0;
        
        public synchronized void recordSuccess() {
            totalTransactions++;
            successfulTransactions++;
        }
        
        public synchronized void recordFailure() {
            totalTransactions++;
            failedTransactions++;
        }
        
        public synchronized void recordRetry() {
            retriedTransactions++;
        }
        
        public synchronized TransactionStats getStats() {
            return new TransactionStats(totalTransactions, successfulTransactions, 
                                       failedTransactions, retriedTransactions);
        }
    }

    public static class TransactionStats {
        private final long total;
        private final long successful;
        private final long failed;
        private final long retried;
        
        public TransactionStats(long total, long successful, long failed, long retried) {
            this.total = total;
            this.successful = successful;
            this.failed = failed;
            this.retried = retried;
        }
        
        public long getTotal() { return total; }
        public long getSuccessful() { return successful; }
        public long getFailed() { return failed; }
        public long getRetried() { return retried; }
        public double getSuccessRate() { 
            return total > 0 ? (double) successful / total * 100 : 0; 
        }
    }
}