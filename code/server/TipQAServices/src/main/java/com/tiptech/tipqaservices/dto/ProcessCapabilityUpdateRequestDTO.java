// LINT_TAG 6CCB474FC5083782158C2C19B87EC4AE50937B5B8F6B90A9EBC4BD5CE8371D3A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ProcessCapabilityDTO;
import java.util.List;


public class ProcessCapabilityUpdateRequestDTO{
    
    private String loginId;
    private String businessUnit;
    private String supplierNumber;
    private String siteCode;
    private List<ProcessCapabilityDTO> processCapabilities;

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<ProcessCapabilityDTO> getProcessCapabilities() {
        return processCapabilities;
    }

    public void setProcessCapabilities(List<ProcessCapabilityDTO> processCapabilities) {
        this.processCapabilities = processCapabilities;
    }   
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getSiteCode() == null || this.getSupplierNumber() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nSite Code : " + getSiteCode()
                    + ":\nSupplier Number : " + getSupplierNumber();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "ProcessCapabilityUpdateRequestDTO{" + "loginId=" + loginId + ", businessUnit=" + businessUnit + ", supplierNumber=" + supplierNumber + ", siteCode=" + siteCode + ", processCapabilities=" + processCapabilities + '}';
    }
    
    
}
