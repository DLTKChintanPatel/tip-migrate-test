package com.tiptech.tipqaweb.config;

import com.tiptech.tipqaweb.monitoring.WebSocketMetrics;
import com.tiptech.tipqaweb.monitoring.LockMetricsService;
import com.tiptech.tipqaweb.monitoring.RedisMetricsCollector;
import io.micrometer.core.instrument.MeterRegistry;
import io.micrometer.core.instrument.composite.CompositeMeterRegistry;
import io.micrometer.core.instrument.simple.SimpleMeterRegistry;
import io.micrometer.prometheus.PrometheusConfig;
import io.micrometer.prometheus.PrometheusMeterRegistry;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.actuator.autoconfigure.metrics.MeterRegistryCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

/**
 * Configuration for comprehensive metrics collection and monitoring
 * in the TIP application, focusing on WebSocket connections, record locking,
 * and Redis pub/sub performance.
 */
@Configuration
public class MetricsConfig {

    @Value("${tip.monitoring.application.name:tipqa}")
    private String applicationName;

    @Value("${tip.monitoring.environment:production}")
    private String environment;

    @Value("${tip.monitoring.instance.id:${server.port:8080}}")
    private String instanceId;

    /**
     * Creates a composite meter registry that can handle multiple backends
     * simultaneously (Prometheus, Simple, etc.)
     */
    @Bean
    public MeterRegistry meterRegistry() {
        CompositeMeterRegistry composite = new CompositeMeterRegistry();
        
        // Add Prometheus registry for production monitoring
        composite.add(new PrometheusMeterRegistry(PrometheusConfig.DEFAULT));
        
        // Add simple registry for development and testing
        composite.add(new SimpleMeterRegistry());
        
        return composite;
    }

    /**
     * Customizes the meter registry with common tags for this TIP instance
     */
    @Bean
    public MeterRegistryCustomizer<MeterRegistry> metricsCommonTags() {
        return registry -> registry.config()
            .commonTags(
                "application", applicationName,
                "environment", environment,
                "instance", instanceId
            );
    }

    /**
     * WebSocket metrics collector for connection and message monitoring
     */
    @Bean
    public WebSocketMetrics webSocketMetrics(MeterRegistry meterRegistry) {
        return new WebSocketMetrics(meterRegistry);
    }

    /**
     * Record lock metrics service for tracking lock operations and performance
     */
    @Bean
    public LockMetricsService lockMetricsService(MeterRegistry meterRegistry) {
        return new LockMetricsService(meterRegistry);
    }

    /**
     * Redis pub/sub metrics collector for distributed messaging performance
     */
    @Bean
    public RedisMetricsCollector redisMetricsCollector(MeterRegistry meterRegistry) {
        return new RedisMetricsCollector(meterRegistry);
    }

    /**
     * Production-specific configuration with enhanced monitoring
     */
    @Configuration
    @Profile("production")
    static class ProductionMetricsConfig {
        
        /**
         * Additional production-specific meters and health indicators
         */
        @Bean
        public MeterRegistryCustomizer<MeterRegistry> productionMetricsCustomizer() {
            return registry -> {
                // Production-specific common tags
                registry.config().commonTags(
                    "monitoring.level", "detailed",
                    "alerting.enabled", "true"
                );
            };
        }
    }

    /**
     * Development-specific configuration with minimal overhead
     */
    @Configuration
    @Profile({"development", "test"})
    static class DevelopmentMetricsConfig {
        
        @Bean
        public MeterRegistryCustomizer<MeterRegistry> developmentMetricsCustomizer() {
            return registry -> {
                // Development-specific configuration
                registry.config().commonTags(
                    "monitoring.level", "basic",
                    "alerting.enabled", "false"
                );
            };
        }
    }
}