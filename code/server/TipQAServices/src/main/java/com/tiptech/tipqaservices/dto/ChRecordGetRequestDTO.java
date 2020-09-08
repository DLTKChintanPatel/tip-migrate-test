// LINT_TAG B69FDBE1898E92529CB4BB51B2605A080EE349E29C723EA4C27CA28FA3AD65D7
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
    private boolean forReport;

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
        return isChViewOnly();
    }

    public void setIsChViewOnly(boolean isChViewOnly) {
        this.setChViewOnly(isChViewOnly);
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

    public boolean isChViewOnly() {
        return isChViewOnly;
    }

    public void setChViewOnly(boolean chViewOnly) {
        isChViewOnly = chViewOnly;
    }

    public boolean isForReport() {
        return forReport;
    }

    public void setForReport(boolean forReport) {
        this.forReport = forReport;
    }
}
