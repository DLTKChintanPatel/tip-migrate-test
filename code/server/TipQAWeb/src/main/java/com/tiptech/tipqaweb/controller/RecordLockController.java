package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.service.RedisLockMessageService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.messaging.simp.annotation.SubscribeMapping;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.ResponseBody;

import java.security.Principal;
import java.util.HashMap;
import java.util.Map;

@Controller
public class RecordLockController {

    private static final Logger logger = LogManager.getLogger(RecordLockController.class);

    @Autowired
    private RedisLockMessageService redisLockMessageService;

    @MessageMapping("/lock-record")
    public void lockRecord(@Payload LockRequest lockRequest, SimpMessageHeaderAccessor headerAccessor, Principal principal) {
        try {
            String userId = getUserId(principal);
            String sessionId = headerAccessor.getSessionId();
            
            logger.info("Lock request received for record {} by user {} in session {}", 
                       lockRequest.getRecordId(), userId, sessionId);

            if (lockRequest.getAction().equals("LOCK")) {
                redisLockMessageService.publishLockAcquired(lockRequest.getRecordId(), userId, sessionId);
            } else if (lockRequest.getAction().equals("UNLOCK")) {
                redisLockMessageService.publishLockReleased(lockRequest.getRecordId(), userId, sessionId);
            } else if (lockRequest.getAction().equals("REFRESH")) {
                redisLockMessageService.publishLockRefresh(lockRequest.getRecordId(), userId, sessionId);
            }
        } catch (Exception e) {
            logger.error("Error processing lock request", e);
        }
    }

    @SubscribeMapping("/topics/record-locks")
    public Map<String, Object> subscribeToRecordLocks(Principal principal) {
        String userId = getUserId(principal);
        logger.info("User {} subscribed to record locks", userId);
        
        Map<String, Object> response = new HashMap<>();
        response.put("type", "SUBSCRIPTION_CONFIRMED");
        response.put("userId", userId);
        response.put("currentLocks", redisLockMessageService.getAllLocks());
        
        return response;
    }

    @GetMapping("/api/record-locks/{recordId}")
    @ResponseBody
    public Map<String, Object> getRecordLockStatus(@PathVariable String recordId) {
        Map<String, Object> response = new HashMap<>();
        response.put("recordId", recordId);
        response.put("locked", redisLockMessageService.isRecordLocked(recordId));
        response.put("lockedBy", redisLockMessageService.getRecordLocker(recordId));
        
        return response;
    }

    @GetMapping("/api/record-locks")
    @ResponseBody
    public Map<String, Object> getAllRecordLocks() {
        Map<String, Object> response = new HashMap<>();
        response.put("locks", redisLockMessageService.getAllLocks());
        
        return response;
    }

    private String getUserId(Principal principal) {
        if (principal != null) {
            return principal.getName();
        }
        return "anonymous-user";
    }

    public static class LockRequest {
        private String action;
        private String recordId;
        private String recordType;

        public String getAction() {
            return action;
        }

        public void setAction(String action) {
            this.action = action;
        }

        public String getRecordId() {
            return recordId;
        }

        public void setRecordId(String recordId) {
            this.recordId = recordId;
        }

        public String getRecordType() {
            return recordType;
        }

        public void setRecordType(String recordType) {
            this.recordType = recordType;
        }
    }
}