// LINT_TAG 35B5CBBAB0CC0C851C18EA66437B9D31683CF2E38792E64DE8F089084E6023A1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Dhaivat
 */
public class GetAuditCommonCriteriaListRequestDTO extends BaseRequestDTO{
    private String commonCritCode;
    private String description;
    private String businessUnit;
    private String parentBusinessUnit;
    private String allowQueryLbuCodeMaint;
    private boolean usingChildren;
    private String querActiveInactive;

    public String getCommonCritCode() {
        return commonCritCode;
    }

    public void setCommonCritCode(String commonCritCode) {
        this.commonCritCode = commonCritCode;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getParentBusinessUnit() {
        return parentBusinessUnit;
    }

    public void setParentBusinessUnit(String parentBusinessUnit) {
        this.parentBusinessUnit = parentBusinessUnit;
    }

    public String getAllowQueryLbuCodeMaint() {
        return allowQueryLbuCodeMaint;
    }

    public void setAllowQueryLbuCodeMaint(String allowQueryLbuCodeMaint) {
        this.allowQueryLbuCodeMaint = allowQueryLbuCodeMaint;
    }

    public boolean isUsingChildren() {
        return usingChildren;
    }

    public String getQuerActiveInactive() {
        return querActiveInactive;
    }

    public void setQuerActiveInactive(String querActiveInactive) {
        this.querActiveInactive = querActiveInactive;
    }

    public void setUsingChildren(boolean usingChildren) {
        this.usingChildren = usingChildren;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Get Audit Common Criteria List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}
