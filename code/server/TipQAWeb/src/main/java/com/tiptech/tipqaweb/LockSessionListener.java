package com.tiptech.tipqaweb;

import com.tiptech.tipqaservices.LockManagementService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import javax.servlet.http.HttpSessionEvent;
import javax.servlet.http.HttpSessionListener;

/**
 * HTTP Session listener for lock management.
 * Automatically releases all locks when a user session expires or is invalidated.
 * Prevents orphaned locks that could block other users indefinitely.
 * 
 * @author Agent 3 - Server-Side Lock Management Implementation
 * @version 10.19
 * @issue 2224393
 */
@Component
public class LockSessionListener implements HttpSessionListener {
    
    private static final Logger logger = LoggerFactory.getLogger(LockSessionListener.class);
    
    @Autowired
    private LockManagementService lockManagementService;
    
    @Override
    public void sessionCreated(HttpSessionEvent event) {
        String sessionId = event.getSession().getId();
        logger.debug("Session created: {}", sessionId);
        
        // Set session timeout to 30 minutes (matches default lock timeout)
        event.getSession().setMaxInactiveInterval(30 * 60); // 30 minutes in seconds
    }
    
    @Override
    public void sessionDestroyed(HttpSessionEvent event) {
        String sessionId = event.getSession().getId();
        logger.info("Session destroyed: {}, releasing associated locks", sessionId);
        
        try {
            // Get user info from session before it's destroyed
            Object userObj = event.getSession().getAttribute("loginId");
            String loginId = userObj != null ? userObj.toString() : "unknown";
            
            // Get business unit from session
            Object businessUnitObj = event.getSession().getAttribute("businessUnit");
            String businessUnit = businessUnitObj != null ? businessUnitObj.toString() : "PRD"; // Default to PRD
            
            // Release all locks for this session
            int releasedCount = lockManagementService.releaseAllSessionLocks(
                sessionId, 
                businessUnit, 
                "Session expired or invalidated"
            );
            
            if (releasedCount > 0) {
                logger.info("Released {} locks for expired session: {} (user: {})", 
                    releasedCount, sessionId, loginId);
            }
            
        } catch (Exception e) {
            logger.error("Error releasing locks for expired session: {}", sessionId, e);
        }
    }
}