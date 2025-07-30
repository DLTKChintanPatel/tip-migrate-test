// LINT_TAG GENERATED_BY_AGENT_7_LOCK_CLEANUP_SERVICE
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.LockCleanupReportDTO;
import com.tiptech.tipqaservices.dto.LockHealthMetricsDTO;
import com.tiptech.tipqaservices.dto.LockStatisticsDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.service.LockCleanupService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpSession;
import java.util.Date;
import java.util.Map;

/**
 * REST Controller for lock cleanup and maintenance operations
 */
@RestController
@RequestMapping("/api/lock-cleanup")
public class LockCleanupController {

    private static final Logger logger = LogManager.getLogger(LockCleanupController.class);

    @Autowired
    private LockCleanupService lockCleanupService;

    @Autowired
    private HttpSession httpSession;

    /**
     * Trigger manual orphaned lock cleanup
     */
    @RequestMapping(value = "/orphaned-cleanup", method = RequestMethod.POST)
    public LockCleanupReportDTO performOrphanedCleanup() {
        LockCleanupReportDTO response = new LockCleanupReportDTO();
        
        try {
            // Check admin access
            if (!hasAdminAccess()) {
                response.setSuccess(false);
                response.setErrorMessage("Unauthorized: Admin access required");
                return response;
            }

            logger.info("Manual orphaned lock cleanup triggered");
            response = lockCleanupService.performOrphanedLockCleanup();
            
        } catch (Exception e) {
            logger.error("Error in manual orphaned lock cleanup", e);
            response.setSuccess(false);
            response.setErrorMessage("Error performing cleanup: " + e.getMessage());
        }
        
        return response;
    }

    /**
     * Trigger manual session timeout cleanup
     */
    @RequestMapping(value = "/session-timeout-cleanup", method = RequestMethod.POST)
    public LockCleanupReportDTO performSessionTimeoutCleanup() {
        LockCleanupReportDTO response = new LockCleanupReportDTO();
        
        try {
            // Check admin access
            if (!hasAdminAccess()) {
                response.setSuccess(false);
                response.setErrorMessage("Unauthorized: Admin access required");
                return response;
            }

            logger.info("Manual session timeout cleanup triggered");
            response = lockCleanupService.performSessionTimeoutCleanup();
            
        } catch (Exception e) {
            logger.error("Error in manual session timeout cleanup", e);
            response.setSuccess(false);
            response.setErrorMessage("Error performing cleanup: " + e.getMessage());
        }
        
        return response;
    }

    /**
     * Trigger manual Redis cleanup
     */
    @RequestMapping(value = "/redis-cleanup", method = RequestMethod.POST)
    public LockCleanupReportDTO performRedisCleanup() {
        LockCleanupReportDTO response = new LockCleanupReportDTO();
        
        try {
            // Check admin access
            if (!hasAdminAccess()) {
                response.setSuccess(false);
                response.setErrorMessage("Unauthorized: Admin access required");
                return response;
            }

            logger.info("Manual Redis cleanup triggered");
            response = lockCleanupService.performRedisLockCleanup();
            
        } catch (Exception e) {
            logger.error("Error in manual Redis cleanup", e);
            response.setSuccess(false);
            response.setErrorMessage("Error performing cleanup: " + e.getMessage());
        }
        
        return response;
    }

    /**
     * Force unlock a specific record (admin override)
     */
    @RequestMapping(value = "/force-unlock", method = RequestMethod.POST)
    public SuccessDTO forceUnlockRecord(
            @RequestParam Long lockSn,
            @RequestParam String moduleCode,
            @RequestParam String businessUnit,
            @RequestParam(required = false) String reason) {
        
        SuccessDTO response = new SuccessDTO();
        
        try {
            // Check admin access
            if (!hasAdminAccess()) {
                response.setSuccess(false);
                response.setMessage("Unauthorized: Admin access required");
                return response;
            }

            String adminUserId = (String) httpSession.getAttribute("loginId");
            String unlockReason = reason != null ? reason : "No reason provided";
            
            logger.warn("Admin force unlock requested by {} for record {} module {} BU {}", 
                       adminUserId, lockSn, moduleCode, businessUnit);
            
            response = lockCleanupService.forceUnlockRecord(lockSn, moduleCode, businessUnit, adminUserId, unlockReason);
            
        } catch (Exception e) {
            logger.error("Error in force unlock", e);
            response.setSuccess(false);
            response.setMessage("Error performing force unlock: " + e.getMessage());
        }
        
        return response;
    }

    /**
     * Get lock health metrics
     */
    @RequestMapping(value = "/health-metrics", method = RequestMethod.GET)
    public LockHealthMetricsDTO getLockHealthMetrics() {
        LockHealthMetricsDTO response = new LockHealthMetricsDTO();
        
        try {
            // Check view access
            if (!hasViewAccess()) {
                response.setError("Unauthorized: View access required");
                return response;
            }

            response = lockCleanupService.getLockHealthMetrics();
            
        } catch (Exception e) {
            logger.error("Error getting lock health metrics", e);
            response.setError("Error getting health metrics: " + e.getMessage());
        }
        
        return response;
    }

    /**
     * Get lock usage statistics
     */
    @RequestMapping(value = "/statistics", method = RequestMethod.GET)
    public LockStatisticsDTO getLockStatistics(
            @RequestParam(required = false) @DateTimeFormat(pattern = "yyyy-MM-dd") Date fromDate,
            @RequestParam(required = false) @DateTimeFormat(pattern = "yyyy-MM-dd") Date toDate) {
        
        LockStatisticsDTO response = new LockStatisticsDTO();
        
        try {
            // Check view access
            if (!hasViewAccess()) {
                response.setError("Unauthorized: View access required");
                return response;
            }

            // Default to last 30 days if no dates provided
            if (fromDate == null || toDate == null) {
                Date now = new Date();
                toDate = now;
                fromDate = new Date(now.getTime() - (30L * 24 * 60 * 60 * 1000)); // 30 days ago
            }

            response = lockCleanupService.getLockStatistics(fromDate, toDate);
            
        } catch (Exception e) {
            logger.error("Error getting lock statistics", e);
            response.setError("Error getting statistics: " + e.getMessage());
        }
        
        return response;
    }

    /**
     * Perform disaster recovery cleanup
     */
    @RequestMapping(value = "/disaster-recovery", method = RequestMethod.POST)
    public SuccessDTO performDisasterRecovery(
            @RequestParam(required = false) String sessionId,
            @RequestParam(required = false) String userId,
            @RequestParam String businessUnit,
            @RequestParam String reason) {
        
        SuccessDTO response = new SuccessDTO();
        
        try {
            // Check admin access
            if (!hasAdminAccess()) {
                response.setSuccess(false);
                response.setMessage("Unauthorized: Admin access required");
                return response;
            }

            if (sessionId == null && userId == null) {
                response.setSuccess(false);
                response.setMessage("Either sessionId or userId must be provided");
                return response;
            }

            logger.warn("Disaster recovery requested for sessionId={}, userId={}, BU={}", 
                       sessionId, userId, businessUnit);
            
            response = lockCleanupService.performDisasterRecovery(sessionId, userId, businessUnit, reason);
            
        } catch (Exception e) {
            logger.error("Error in disaster recovery", e);
            response.setSuccess(false);
            response.setMessage("Error performing disaster recovery: " + e.getMessage());
        }
        
        return response;
    }

    // Helper methods for access control

    private boolean hasAdminAccess() {
        try {
            Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
            String[] adminMenus = {"ACfrmGLockFile326", "ACfrmSysMaintenance327"};
            return StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, adminMenus, menuAccessMap);
        } catch (Exception e) {
            logger.warn("Error checking admin access", e);
            return false;
        }
    }

    private boolean hasViewAccess() {
        try {
            Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
            String[] viewMenus = {"ACfrmGLockFile326", "ACfrmSysMaintenance327", "RPTfrmLockStatistics328"};
            return StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, viewMenus, menuAccessMap);
        } catch (Exception e) {
            logger.warn("Error checking view access", e);
            return false;
        }
    }
}