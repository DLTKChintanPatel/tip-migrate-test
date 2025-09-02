// LINT_TAG Source Control Integration Specialist - Spring Configuration
package com.tiptech.tipqaweb.sourcecontrol;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.EnableAspectJAutoProxy;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.concurrent.ThreadPoolTaskExecutor;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.util.concurrent.Executor;

/**
 * Source Control Integration Configuration
 * 
 * Provides Spring configuration for the source control integration system:
 * - Component scanning and bean configuration
 * - Async task execution setup
 * - CORS configuration for API endpoints
 * - Thread pool configuration
 * - Integration with TIP security framework
 */
@Configuration
@EnableAsync
@EnableScheduling
@EnableAspectJAutoProxy
public class SourceControlConfiguration implements WebMvcConfigurer {
    
    private static final Logger logger = LogManager.getLogger(SourceControlConfiguration.class);
    
    /**
     * Configure async task executor for repository operations
     */
    @Bean(name = "sourceControlTaskExecutor")
    public Executor taskExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(5);
        executor.setMaxPoolSize(20);
        executor.setQueueCapacity(100);
        executor.setThreadNamePrefix("SourceControl-");
        executor.setWaitForTasksToCompleteOnShutdown(true);
        executor.setAwaitTerminationSeconds(60);
        executor.initialize();
        
        logger.info("Configured source control task executor with core pool size: {}, max pool size: {}", 
                   executor.getCorePoolSize(), executor.getMaxPoolSize());
        
        return executor;
    }
    
    /**
     * Configure repository cache
     */
    @Bean
    public RepositoryCache repositoryCache() {
        RepositoryCache cache = new RepositoryCache();
        cache.initialize();
        return cache;
    }
    
    /**
     * Configure Git webhook manager
     */
    @Bean
    public GitWebhookManager gitWebhookManager() {
        GitWebhookManager webhookManager = new GitWebhookManager();
        webhookManager.initialize();
        return webhookManager;
    }
    
    /**
     * Configure repository health monitor
     */
    @Bean
    public RepositoryHealthMonitor repositoryHealthMonitor() {
        RepositoryHealthMonitor healthMonitor = new RepositoryHealthMonitor();
        healthMonitor.initialize();
        return healthMonitor;
    }
    
    /**
     * Configure repository security scanner
     */
    @Bean
    public RepositorySecurityScanner repositorySecurityScanner() {
        RepositorySecurityScanner securityScanner = new RepositorySecurityScanner();
        securityScanner.initialize();
        return securityScanner;
    }
    
    /**
     * Configure multi-repository coordinator
     */
    @Bean
    public MultiRepositoryCoordinator multiRepositoryCoordinator() {
        MultiRepositoryCoordinator coordinator = new MultiRepositoryCoordinator();
        coordinator.initialize();
        return coordinator;
    }
    
    /**
     * Configure Git repository service
     */
    @Bean
    public GitRepositoryService gitRepositoryService() {
        GitRepositoryService service = new GitRepositoryService();
        service.initialize();
        return service;
    }
    
    /**
     * Configure CORS for API endpoints
     */
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/sourcecontrol/**")
                .allowedOriginPatterns("*")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true)
                .maxAge(3600);
        
        registry.addMapping("/api/webhooks/**")
                .allowedOriginPatterns("*")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true)
                .maxAge(3600);
        
        logger.info("Configured CORS mappings for source control API endpoints");
    }
}