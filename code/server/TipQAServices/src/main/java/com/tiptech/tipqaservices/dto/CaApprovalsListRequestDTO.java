// LINT_TAG CA4A2A825D330EE35F9F661E5F0976E01476C0368F93672EC590D4B7FC95189B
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
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "CA Approvals List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "CaApprovalsListRequestDTO{" + "casn=" + casn + ", businessUnit=" + businessUnit + '}';
    }
    
    
    
}
