/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.Map;

import static java.util.Objects.isNull;

/**
 *
 * @author rs
 */
public class AmDeleteScheduledAuditRequestDTO extends BaseDTO{
    private long amsn;
    private String businessUnit;
    private String queryType;
    private String conditions;
    private String loginID;
    private Map<String, String> loadOptions;

    public String getLoginID() {
        return loginID;
    }

    public void setLoginID(String loginID) {
        this.loginID = loginID;
    }

    public String getQueryType() {
        return queryType;
    }

    public void setQueryType(String queryType) {
        this.queryType = queryType;
    }

    public String getConditions() {
        return conditions;
    }

    public void setConditions(String conditions) {
        this.conditions = conditions;
    }
    
    

    public long getAmsn() {
        return amsn;
    }

    public void setAmsn(long amsn) {
        this.amsn = amsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public Map<String, String> getLoadOptions() {
        return loadOptions;
    }

    public void setLoadOptions(Map<String, String> loadOptions) {
        this.loadOptions = loadOptions;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getLoginID() == null || this.getAmsn() == 0 || isNull(this.getAmsn())) {
            String message = "Audit Identification request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nLogin ID : " + getLoginID()
                    + ":\nAmsn : " + getAmsn();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}
