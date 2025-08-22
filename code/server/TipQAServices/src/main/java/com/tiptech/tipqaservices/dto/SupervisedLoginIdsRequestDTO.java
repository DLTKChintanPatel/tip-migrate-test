// LINT_TAG 54CB57CA117F1F04C52E298182C2C53C61FBE9EA082121C89EC3C9B537AF0C89
/*
 * DTO for requesting supervised login IDs for TWJ-6015 functionality
 */
package com.tiptech.tipqaservices.dto;

/**
 * Request DTO for getting supervised login IDs
 * @author System Generated
 */
public class SupervisedLoginIdsRequestDTO {
    private String supervisorLoginId;
    private String businessUnit;
    
    public SupervisedLoginIdsRequestDTO() {
    }
    
    public SupervisedLoginIdsRequestDTO(String supervisorLoginId, String businessUnit) {
        this.supervisorLoginId = supervisorLoginId;
        this.businessUnit = businessUnit;
    }
    
    public String getSupervisorLoginId() {
        return supervisorLoginId;
    }
    
    public void setSupervisorLoginId(String supervisorLoginId) {
        this.supervisorLoginId = supervisorLoginId;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public boolean validate() {
        return supervisorLoginId != null && !supervisorLoginId.trim().isEmpty();
    }
}