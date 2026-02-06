package com.tiptech.dela.config;

import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.domain.GSetup;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.concurrent.atomic.AtomicLong;
import java.util.concurrent.atomic.AtomicReference;

/**
 * BYOK (Bring Your Own Key) Configuration Service
 *
 * Provides cached access to BYOK configuration from G_SETUP table.
 *
 * Features:
 * - In-memory caching with configurable TTL (default: 5 minutes)
 * - Thread-safe concurrent access using AtomicReference
 * - Automatic refresh on cache expiry
 * - Manual refresh via refreshConfig() method
 * - Audit logging for all config reads
 * - Fail-safe fallback to dela.properties if G_SETUP unavailable
 *
 * Performance:
 * - First request: 1 DB query (~10-50ms)
 * - Subsequent requests: 0 DB queries (in-memory cache)
 * - After TTL expiry: Auto-refresh on next request
 *
 * @author Ramesh Kumar S
 * @version 1.0.0
 */
@Service("byokConfigurationService")
public class BYOKConfigurationService {

    private static final Logger logger = LoggerFactory.getLogger(BYOKConfigurationService.class);
    private static final Logger auditLogger = LoggerFactory.getLogger("DELA_AUDIT");

    // Cache TTL: 5 minutes (300,000 ms)
    private static final long CACHE_TTL_MS = 5 * 60 * 1000;

    // Menu heading for G_SETUP query
    private static final String GSETUP_MENU_HEADING = "WEB";

    private GSetupDAO gSetupDAO;
    private DelaConfiguration delaConfiguration;

    // Thread-safe cache using AtomicReference
    private final AtomicReference<CachedConfig> cachedConfigRef = new AtomicReference<>();

    // Audit statistics
    private final AtomicLong cacheHits = new AtomicLong(0);
    private final AtomicLong cacheMisses = new AtomicLong(0);
    private final AtomicLong dbReads = new AtomicLong(0);

    /**
     * Cache entry wrapper with timestamp
     */
    private static class CachedConfig {
        final GSetup gSetup;
        final long timestamp;

        CachedConfig(GSetup gSetup, long timestamp) {
            this.gSetup = gSetup;
            this.timestamp = timestamp;
        }

        boolean isExpired(long ttlMs) {
            return (System.currentTimeMillis() - timestamp) > ttlMs;
        }
    }

    // Setter methods for Spring XML injection
    public void setGSetupDAO(GSetupDAO gSetupDAO) {
        this.gSetupDAO = gSetupDAO;
    }

    public void setDelaConfiguration(DelaConfiguration delaConfiguration) {
        this.delaConfiguration = delaConfiguration;
    }

    /**
     * Initialization method called by Spring after bean construction
     * Pre-loads configuration from G_SETUP on application startup
     */
    public void init() {
        logger.info("BYOKConfigurationService: Initializing - loading config from G_SETUP...");
        try {
            GSetup gSetup = refreshConfigInternal();
            if (gSetup != null) {
                logger.info("BYOKConfigurationService: Initialization successful - Config loaded from G_SETUP SN={}",
                    gSetup.getGsetupSn());
            } else {
                logger.warn("BYOKConfigurationService: Initialization completed with fallback config (G_SETUP unavailable)");
            }
        } catch (Exception e) {
            logger.error("BYOKConfigurationService: Initialization failed - {}", e.getMessage(), e);
            logger.warn("BYOKConfigurationService: Providers will use dela.properties fallback configuration");
        }
    }

    /**
     * Get the latest G_SETUP configuration (cached)
     *
     * @return Latest G_SETUP record, or null if unavailable
     */
    public GSetup getLatestGSetup() {
        CachedConfig cached = cachedConfigRef.get();

        // Check if cache is valid
        if (cached != null && !cached.isExpired(CACHE_TTL_MS)) {
            cacheHits.incrementAndGet();
            logger.debug("BYOK Config: Cache HIT (age: {}ms)",
                System.currentTimeMillis() - cached.timestamp);

            // Audit log (sampling: only log every 100th hit to reduce overhead)
            if (cacheHits.get() % 100 == 0) {
                auditLogger.info("BYOK Config Cache Stats - Hits: {}, Misses: {}, DB Reads: {}",
                    cacheHits.get(), cacheMisses.get(), dbReads.get());
            }

            return cached.gSetup;
        }

        // Cache miss - refresh from database
        cacheMisses.incrementAndGet();
        logger.debug("BYOK Config: Cache MISS (expired or empty)");

        return refreshConfigInternal();
    }

    /**
     * Force refresh configuration from G_SETUP table
     * Called by UI config screen after saving BYOK settings
     *
     * @return Updated G_SETUP record, or null if unavailable
     */
    public GSetup refreshConfig() {
        logger.info("BYOK Config: Manual refresh requested");
        auditLogger.info("BYOK Config: Manual refresh triggered by admin");
        return refreshConfigInternal();
    }

    /**
     * Internal method to refresh config from database
     */
    private GSetup refreshConfigInternal() {
        try {
            // Query latest G_SETUP record (ORDER BY gsetupSn DESC LIMIT 1)
            GSetup latestGSetup = gSetupDAO.getGSetup(GSETUP_MENU_HEADING);

            if (latestGSetup == null) {
                logger.warn("BYOK Config: No G_SETUP record found for menuHeading='{}'. " +
                    "Falling back to dela.properties", GSETUP_MENU_HEADING);
                auditLogger.warn("BYOK Config: G_SETUP query returned NULL - using fallback config");
                return null;
            }

            // Update cache
            cachedConfigRef.set(new CachedConfig(latestGSetup, System.currentTimeMillis()));
            dbReads.incrementAndGet();

            logger.info("BYOK Config: Loaded from DB - GSETUP_SN={}, Revision={}, RevisedBy={}",
                latestGSetup.getGsetupSn(),
                latestGSetup.getRevisionDate(),
                latestGSetup.getRevisedBy());

            auditLogger.info("BYOK Config: Loaded G_SETUP - SN={}, EnableAI={}, CompletionURL={}, EmbeddingURL={}",
                latestGSetup.getGsetupSn(),
                latestGSetup.getEnableAIAgent(),
                maskApiUrl(latestGSetup.getCompletionApiUrl()),
                maskApiUrl(latestGSetup.getEmbeddingApiUrl()));

            // Apply configuration to DelaConfiguration bean
            if (delaConfiguration != null) {
                applyGSetupToConfiguration(latestGSetup);
            }

            return latestGSetup;

        } catch (Exception e) {
            logger.error("BYOK Config: Failed to load from G_SETUP: {}", e.getMessage(), e);
            auditLogger.error("BYOK Config: Database read failed - {}", e.getMessage());
            return null;
        }
    }

    /**
     * Apply G_SETUP values to DelaConfiguration bean
     * This updates the configuration that providers use
     */
    private void applyGSetupToConfiguration(GSetup gSetup) {
        try {
            // Map G_SETUP fields to DelaConfiguration
            GSetupConfigMapper.mapGSetupToDelaConfiguration(gSetup, delaConfiguration);

            logger.info("BYOK Config: Applied to DelaConfiguration - Anthropic={}, Bedrock={}, OpenAI={}, Azure={}",
                delaConfiguration.getAnthropicEnabled(),
                delaConfiguration.getBedrockEnabled(),
                delaConfiguration.getOpenaiEnabled(),
                delaConfiguration.getAzureEnabled());

        } catch (Exception e) {
            logger.error("BYOK Config: Failed to apply configuration: {}", e.getMessage(), e);
        }
    }

    /**
     * Mask API URL for logging (show only domain, hide path/params)
     */
    private String maskApiUrl(String url) {
        if (url == null || url.isEmpty()) {
            return "NOT_SET";
        }
        try {
            java.net.URL parsedUrl = new java.net.URL(url);
            return parsedUrl.getProtocol() + "://" + parsedUrl.getHost() + "/***";
        } catch (Exception e) {
            return "INVALID_URL";
        }
    }

    /**
     * Get cache statistics (for monitoring/debugging)
     */
    public String getCacheStats() {
        CachedConfig cached = cachedConfigRef.get();
        long cacheAge = cached != null ? System.currentTimeMillis() - cached.timestamp : -1;

        return String.format("Cache Stats - Hits: %d, Misses: %d, DB Reads: %d, Cache Age: %dms, TTL: %dms",
            cacheHits.get(), cacheMisses.get(), dbReads.get(), cacheAge, CACHE_TTL_MS);
    }

    /**
     * Check if BYOK configuration is enabled in G_SETUP
     */
    public boolean isBYOKEnabled() {
        GSetup gSetup = getLatestGSetup();
        if (gSetup == null) {
            return false;
        }
        return "T".equalsIgnoreCase(gSetup.getEnableAIAgent());
    }

    /**
     * Clear cache (for testing purposes)
     */
    public void clearCache() {
        cachedConfigRef.set(null);
        logger.info("BYOK Config: Cache cleared");
    }
}
