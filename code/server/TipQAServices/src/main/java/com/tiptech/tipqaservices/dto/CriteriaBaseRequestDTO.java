// LINT_TAG DFA910ADD591BED542B07C831B7D543D38D019E6FA13C6D4EC0F66CB0C486E8A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class CriteriaBaseRequestDTO {
    private String businessUnit;
    private String critCode;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getCritCode() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()+"\nCriteria Code : " + this.getCritCode();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
    
}
