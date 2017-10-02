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
    
}
