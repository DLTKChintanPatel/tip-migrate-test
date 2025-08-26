// LINT_TAG 54CB57CA117F1F04C52E298182C2C53C61FBE9EA082121C89EC3C9B537AF0C89
/*
 * DTO for returning supervised login IDs for TWJ-6015 functionality
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;

/**
 * Response DTO for getting supervised login IDs
 * @author System Generated
 */
public class SupervisedLoginIdsResponseDTO {
    private List<String> loginIds;
    private String message;
    private boolean success;
    
    public SupervisedLoginIdsResponseDTO() {
        this.success = true;
    }
    
    public SupervisedLoginIdsResponseDTO(List<String> loginIds) {
        this.loginIds = loginIds;
        this.success = true;
    }
    
    public List<String> getLoginIds() {
        return loginIds;
    }
    
    public void setLoginIds(List<String> loginIds) {
        this.loginIds = loginIds;
    }
    
    public String getMessage() {
        return message;
    }
    
    public void setMessage(String message) {
        this.message = message;
        this.success = false;
    }
    
    public boolean isSuccess() {
        return success;
    }
    
    public void setSuccess(boolean success) {
        this.success = success;
    }
}