package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Anand
 */
public class CaApprovalsListRequestDTO {
    
    private Long casn;
    private String businessUnit;

    public Long getCasn() {
        return casn;
    }

    public void setCasn(Long casn) {
        this.casn = casn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    
}
