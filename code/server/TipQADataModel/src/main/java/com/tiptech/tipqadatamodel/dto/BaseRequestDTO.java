// LINT_TAG 5E0BABA62C63EDE666947171E71D5B5B6587845B0ABEAFD1EAC120A6ED6A2B43
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.io.Serializable;
import java.util.Map;
import java.util.Set;

/**
 *
 * @author mob
 */
public class BaseRequestDTO extends BaseDTO implements Serializable {

    private String businessUnit;
    private String rStatus;    
    private String allowQueryLbu;
    // need to refactor the string object into boolean
    private Boolean queryLbu = false;
    private Map<String, Set<String>> supplierSiteCodeMap;
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getAllowQueryLbu() {
        return allowQueryLbu;
    }

    public void setAllowQueryLbu(String allowQueryLbu) {
        this.allowQueryLbu = allowQueryLbu;
    }

    public Boolean getQueryLbu() {
        return queryLbu;
    }

    public void setQueryLbu(Boolean queryLbu) {
        this.queryLbu = queryLbu;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
