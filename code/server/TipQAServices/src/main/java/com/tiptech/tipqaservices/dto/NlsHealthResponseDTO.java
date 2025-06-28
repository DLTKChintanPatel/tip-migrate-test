// LINT_TAG B0977963F240C51F313946E58225A6A1F252D448D32ACB1F0B103C256E634EA4
/*
 * Natural Language Search Health Response DTO
 * 
 * DTO for health check responses
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.MESSAGE_TYPE;

import java.time.LocalDateTime;
import java.util.Map;

/**
 * Response DTO for NLS health check endpoint.
 * Provides service status and diagnostic information.
 * 
 * @author Agent 4 - REST API Agent
 */
public class NlsHealthResponseDTO extends BaseDTO {
    
    private String status;
    private LocalDateTime timestamp;
    private String service;
    private String version;
    private Map<String, Object> checks;
    
    /**
     * Default constructor
     */
    public NlsHealthResponseDTO() {
        super();
        this.timestamp = LocalDateTime.now();
        this.service = "Natural Language Search";
        this.setMessageType(MESSAGE_TYPE.SUCCESS);
    }
    
    /**
     * Static factory method for UP status
     */
    public static NlsHealthResponseDTO up() {
        NlsHealthResponseDTO response = new NlsHealthResponseDTO();
        response.setStatus("UP");
        response.setMessage("Service is healthy");
        response.setMessageType(MESSAGE_TYPE.SUCCESS);
        return response;
    }
    
    /**
     * Static factory method for DOWN status
     */
    public static NlsHealthResponseDTO down(String reason) {
        NlsHealthResponseDTO response = new NlsHealthResponseDTO();
        response.setStatus("DOWN");
        response.setMessage("Service is unhealthy: " + reason);
        response.setMessageType(MESSAGE_TYPE.ERROR);
        return response;
    }
    
    /**
     * Static factory method for DEGRADED status
     */
    public static NlsHealthResponseDTO degraded(String reason) {
        NlsHealthResponseDTO response = new NlsHealthResponseDTO();
        response.setStatus("DEGRADED");
        response.setMessage("Service is degraded: " + reason);
        response.setMessageType(MESSAGE_TYPE.WARNING);
        return response;
    }
    
    // Getters and Setters
    
    public String getStatus() {
        return status;
    }
    
    public void setStatus(String status) {
        this.status = status;
    }
    
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")
    public LocalDateTime getTimestamp() {
        return timestamp;
    }
    
    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
    
    public String getService() {
        return service;
    }
    
    public void setService(String service) {
        this.service = service;
    }
    
    public String getVersion() {
        return version;
    }
    
    public void setVersion(String version) {
        this.version = version;
    }
    
    public Map<String, Object> getChecks() {
        return checks;
    }
    
    public void setChecks(Map<String, Object> checks) {
        this.checks = checks;
    }
    
    /**
     * Convenience method to check if service is healthy
     */
    public boolean isHealthy() {
        return "UP".equals(status);
    }
    
    /**
     * Convenience method to add a health check result
     */
    public void addCheck(String name, String status, String message) {
        if (checks == null) {
            checks = new java.util.HashMap<>();
        }
        
        Map<String, String> check = new java.util.HashMap<>();
        check.put("status", status);
        check.put("message", message);
        checks.put(name, check);
    }
    
    @Override
    public String toString() {
        return "NlsHealthResponseDTO{" +
                "status='" + status + '\'' +
                ", timestamp=" + timestamp +
                ", service='" + service + '\'' +
                ", version='" + version + '\'' +
                ", checksCount=" + (checks != null ? checks.size() : 0) +
                ", message='" + getMessage() + '\'' +
                ", messageType=" + getMessageType() +
                '}';
    }
}