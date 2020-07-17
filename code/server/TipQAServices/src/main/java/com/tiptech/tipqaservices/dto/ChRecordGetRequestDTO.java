// LINT_TAG 4ED11A1A16DFCC9576C33C748C595789C646E4C64FC1F5673F664CA4470CFEDB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ChRecordGetRequestDTO extends BaseDTO {

    private long chsn;
    private String chnumber;
    private Long chTypeRev;
    private String loginId;
    private String businessUnit;
    private boolean isChViewOnly;
    private String customerNumber;
    private List<String> securityGroups;

    public long getChsn() {
        return chsn;
    }

    public void setChsn(long chsn) {
        this.chsn = chsn;
    }

    public String getChnumber() {
        return chnumber;
    }

    public void setChnumber(String chNumber) {
        this.chnumber = chNumber;
    }

    public Long getChTypeRev() {
        return chTypeRev;
    }

    public void setChTypeRev(Long chTypeRev) {
        this.chTypeRev = chTypeRev;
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

    public boolean isIsChViewOnly() {
        return isChViewOnly;
    }

    public void setIsChViewOnly(boolean isChViewOnly) {
        this.isChViewOnly = isChViewOnly;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public List<String> getSecurityGroups() {
        return securityGroups;
    }

    public void setSecurityGroups(List<String> securityGroups) {
        this.securityGroups = securityGroups;
    }
    
}
