package com.tiptech.api.lock;

import com.tiptech.tipqadatamodel.dto.*;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.RecordLockService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

@RestController(value = "RecordLockControllerAPI")
@RequestMapping("/api/lock")
public class RecordLockController {

    private static final Logger logger = LogManager.getLogger(RecordLockController.class);

    @Autowired
    private RecordLockService recordLockService;

    @RequestMapping(value = "/acquire", method = RequestMethod.POST)
    @ResponseBody
    public LockResponseDTO acquireLock(@RequestBody LockRequestDTO request, HttpServletRequest httpRequest) {
        LockResponseDTO response = null;
        
        try {
            if (request != null) {
                // Set client information from HTTP request
                if (isNullorEmpty(request.getClientIp())) {
                    request.setClientIp(getClientIpAddress(httpRequest));
                }
                if (isNullorEmpty(request.getUserAgent())) {
                    request.setUserAgent(httpRequest.getHeader("User-Agent"));
                }
                
                response = recordLockService.acquireLock(request);
            } else {
                response = new LockResponseDTO(false);
                response.setMessage("Lock request is required");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
            
        } catch (Exception e) {
            logger.error("Exception in acquireLock: " + e.getMessage(), e);
            response = new LockResponseDTO(false);
            response.setMessage("Failed to acquire lock: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

    @RequestMapping(value = "/release", method = RequestMethod.POST)
    @ResponseBody
    public BaseDTO releaseLock(@RequestBody LockReleaseRequestDTO request) {
        BaseDTO response = null;
        
        try {
            if (request != null && !isNullorEmpty(request.getRecordType()) && !isNullorEmpty(request.getRecordId())) {
                response = recordLockService.releaseLock(
                    request.getRecordType(), 
                    request.getRecordId(), 
                    request.getSessionId()
                );
            } else {
                response = new BaseDTO();
                response.setMessage("Record type and ID are required");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
            
        } catch (Exception e) {
            logger.error("Exception in releaseLock: " + e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage("Failed to release lock: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

    @RequestMapping(value = "/release/{lockId}", method = RequestMethod.DELETE)
    @ResponseBody
    public BaseDTO releaseLockById(@PathVariable Long lockId) {
        BaseDTO response = null;
        
        try {
            if (lockId != null) {
                response = recordLockService.releaseLockById(lockId);
            } else {
                response = new BaseDTO();
                response.setMessage("Lock ID is required");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
            
        } catch (Exception e) {
            logger.error("Exception in releaseLockById: " + e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage("Failed to release lock: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

    @RequestMapping(value = "/heartbeat", method = RequestMethod.POST)
    @ResponseBody
    public BaseDTO updateLockActivity(@RequestBody LockHeartbeatRequestDTO request) {
        BaseDTO response = null;
        
        try {
            if (request != null && !isNullorEmpty(request.getRecordType()) && !isNullorEmpty(request.getRecordId())) {
                response = recordLockService.updateLockActivity(
                    request.getRecordType(), 
                    request.getRecordId(), 
                    request.getSessionId()
                );
            } else {
                response = new BaseDTO();
                response.setMessage("Record type and ID are required");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
            
        } catch (Exception e) {
            logger.error("Exception in updateLockActivity: " + e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage("Failed to update lock activity: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

    @RequestMapping(value = "/status", method = RequestMethod.GET)
    @ResponseBody
    public LockStatusDTO getLockStatus(@RequestParam String recordType, @RequestParam String recordId) {
        LockStatusDTO response = null;
        
        try {
            if (!isNullorEmpty(recordType) && !isNullorEmpty(recordId)) {
                response = recordLockService.getLockStatus(recordType, recordId);
            } else {
                response = new LockStatusDTO();
                response.setMessage("Record type and ID are required");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
            
        } catch (Exception e) {
            logger.error("Exception in getLockStatus: " + e.getMessage(), e);
            response = new LockStatusDTO();
            response.setMessage("Failed to get lock status: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

    @RequestMapping(value = "/validate", method = RequestMethod.POST)
    @ResponseBody
    public LockValidationResponseDTO validateLockBeforeSave(@RequestBody LockValidationRequestDTO request) {
        LockValidationResponseDTO response = new LockValidationResponseDTO();
        
        try {
            if (request != null && !isNullorEmpty(request.getRecordType()) && !isNullorEmpty(request.getRecordId())) {
                response = recordLockService.validateLockBeforeSave(request);
            } else {
                response.setCanSave(false);
                response.setMessage("Record type and ID are required");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
            
        } catch (Exception e) {
            logger.error("Exception in validateLockBeforeSave: " + e.getMessage(), e);
            response.setCanSave(false);
            response.setMessage("Failed to validate lock: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

    @RequestMapping(value = "/force-release/{lockId}", method = RequestMethod.DELETE)
    @ResponseBody
    public BaseDTO forceReleaseLock(@PathVariable Long lockId, @RequestBody ForceReleaseLockRequestDTO request) {
        BaseDTO response = null;
        
        try {
            if (lockId != null) {
                String reason = (request != null) ? request.getReason() : "Administrative action";
                response = recordLockService.forceReleaseLock(lockId, reason);
            } else {
                response = new BaseDTO();
                response.setMessage("Lock ID is required");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
            
        } catch (Exception e) {
            logger.error("Exception in forceReleaseLock: " + e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage("Failed to force release lock: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

    @RequestMapping(value = "/user-locks", method = RequestMethod.GET)
    @ResponseBody
    public UserLocksResponseDTO getUserLocks(@RequestParam(required = false) String sessionId) {
        UserLocksResponseDTO response = new UserLocksResponseDTO();
        
        try {
            response = recordLockService.getUserLocks(sessionId);
            
        } catch (Exception e) {
            logger.error("Exception in getUserLocks: " + e.getMessage(), e);
            response.setMessage("Failed to get user locks: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

    @RequestMapping(value = "/cleanup-expired", method = RequestMethod.POST)
    @ResponseBody
    public BaseDTO cleanupExpiredLocks() {
        BaseDTO response = new BaseDTO();
        
        try {
            int cleanedCount = recordLockService.cleanupExpiredLocks();
            response.setMessage("Cleaned up " + cleanedCount + " expired locks");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.SUCCESS);
            
        } catch (Exception e) {
            logger.error("Exception in cleanupExpiredLocks: " + e.getMessage(), e);
            response.setMessage("Failed to cleanup expired locks: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

    @RequestMapping(value = "/upgrade", method = RequestMethod.POST)
    @ResponseBody
    public LockResponseDTO upgradeLock(@RequestBody LockUpgradeRequestDTO request) {
        LockResponseDTO response = null;
        
        try {
            if (request != null && !isNullorEmpty(request.getRecordType()) && 
                !isNullorEmpty(request.getRecordId()) && !isNullorEmpty(request.getNewLockType())) {
                response = recordLockService.upgradeLock(request);
            } else {
                response = new LockResponseDTO(false);
                response.setMessage("Record type, ID, and new lock type are required");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
            
        } catch (Exception e) {
            logger.error("Exception in upgradeLock: " + e.getMessage(), e);
            response = new LockResponseDTO(false);
            response.setMessage("Failed to upgrade lock: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

    @RequestMapping(value = "/monitoring/stats", method = RequestMethod.GET)
    @ResponseBody
    public LockMonitoringStatsDTO getLockMonitoringStats() {
        LockMonitoringStatsDTO response = null;
        
        try {
            response = recordLockService.getLockMonitoringStats();
            
        } catch (Exception e) {
            logger.error("Exception in getLockMonitoringStats: " + e.getMessage(), e);
            response = new LockMonitoringStatsDTO();
            response.setMessage("Failed to get lock monitoring stats: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

    @RequestMapping(value = "/deadlock/detect", method = RequestMethod.POST)
    @ResponseBody
    public DeadlockDetectionResponseDTO detectDeadlocks() {
        DeadlockDetectionResponseDTO response = null;
        
        try {
            response = recordLockService.detectAndResolveDeadlocks();
            
        } catch (Exception e) {
            logger.error("Exception in detectDeadlocks: " + e.getMessage(), e);
            response = new DeadlockDetectionResponseDTO();
            response.setMessage("Failed to detect deadlocks: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

    private String getClientIpAddress(HttpServletRequest request) {
        String xForwardedFor = request.getHeader("X-Forwarded-For");
        if (xForwardedFor != null && !xForwardedFor.isEmpty() && !"unknown".equalsIgnoreCase(xForwardedFor)) {
            return xForwardedFor.split(",")[0];
        }
        
        String xRealIp = request.getHeader("X-Real-IP");
        if (xRealIp != null && !xRealIp.isEmpty() && !"unknown".equalsIgnoreCase(xRealIp)) {
            return xRealIp;
        }
        
        return request.getRemoteAddr();
    }
}