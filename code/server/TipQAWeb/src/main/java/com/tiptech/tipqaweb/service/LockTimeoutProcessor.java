package com.tiptech.tipqaweb.service;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import java.util.concurrent.TimeUnit;

@Service
public class LockTimeoutProcessor {
    
    private static final Logger logger = LogManager.getLogger(LockTimeoutProcessor.class);
    
    @Autowired
    private DistributedLockService distributedLockService;
    
    @Autowired
    private WebSocketConnectionHandler connectionHandler;
    
    @Value("${lock.timeout.cleanup.enabled:true}")
    private boolean cleanupEnabled;
    
    @Value("${lock.timeout.cleanup.interval.minutes:5}")
    private int cleanupIntervalMinutes;
    
    @PostConstruct
    public void init() {
        logger.info("Lock Timeout Processor initialized - Cleanup enabled: {}, Interval: {} minutes", 
            cleanupEnabled, cleanupIntervalMinutes);
    }
    
    @Scheduled(fixedRateString = "${lock.timeout.cleanup.interval.minutes:5}000", 
               timeUnit = TimeUnit.MINUTES)
    public void processExpiredLocks() {
        if (!cleanupEnabled) {
            return;
        }
        
        try {
            logger.debug("Starting expired lock cleanup process");
            
            distributedLockService.cleanupExpiredLocks();
            
            int activeConnections = connectionHandler.getActiveSessionCount();
            logger.debug("Expired lock cleanup completed. Active WebSocket connections: {}", activeConnections);
            
        } catch (Exception e) {
            logger.error("Error during expired lock cleanup process", e);
        }
    }
    
    @Scheduled(fixedRate = 30, timeUnit = TimeUnit.MINUTES)
    public void logSystemStatus() {
        try {
            int activeSessions = connectionHandler.getActiveSessionCount();
            logger.info("System Status - Active WebSocket sessions: {}", activeSessions);
            
            if (logger.isDebugEnabled()) {
                connectionHandler.getActiveSessions().forEach((sessionId, sessionInfo) -> {
                    long sessionDuration = System.currentTimeMillis() - sessionInfo.getConnectTime();
                    logger.debug("Active session - ID: {}, LoginId: {}, Duration: {} minutes", 
                        sessionId, sessionInfo.getLoginId(), TimeUnit.MILLISECONDS.toMinutes(sessionDuration));
                });
            }
            
        } catch (Exception e) {
            logger.error("Error logging system status", e);
        }
    }
    
    public void forceCleanupExpiredLocks() {
        logger.info("Force cleanup of expired locks requested");
        processExpiredLocks();
    }
}