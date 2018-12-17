// LINT_TAG 23D3D4D9DB67D7742911DC8D49A1569916886F73017E0824D4D06327EAA37968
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

    public void setChnumber(String chnumber) {
        this.chnumber = chnumber;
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
