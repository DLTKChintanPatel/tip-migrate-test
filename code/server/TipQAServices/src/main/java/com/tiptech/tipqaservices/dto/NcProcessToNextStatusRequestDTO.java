/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
public class NcProcessToNextStatusRequestDTO extends NcBaseDTO{
    private String nextState;
    private String currentState;
    private Boolean isCreateApprovalGroup;
    private String locateCode;
    private Boolean enableApprovalByLocateCode;
    private String groupId;
    private String NA;
    private Long asmntOrder;
    private String ncType;
    private String ncWhoResp;
    private long ncApprPk;
    Boolean isInternalUser;
    private String revision;
    private String markNoNaAppr;

    public String getNextState() {
        return nextState;
    }

    public void setNextState(String nextState) {
        this.nextState = nextState;
    }

    public String getCurrentState() {
        return currentState;
    }

    public void setCurrentState(String currentState) {
        this.currentState = currentState;
    }

    public Boolean getIsCreateApprovalGroup() {
        return isCreateApprovalGroup;
    }

    public void setIsCreateApprovalGroup(Boolean isCreateApprovalGroup) {
        this.isCreateApprovalGroup = isCreateApprovalGroup;
    }

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public Boolean getEnableApprovalByLocateCode() {
        return enableApprovalByLocateCode;
    }

    public void setEnableApprovalByLocateCode(Boolean enableApprovalByLocateCode) {
        this.enableApprovalByLocateCode = enableApprovalByLocateCode;
    }

    public String getGroupId() {
        return groupId;
    }

    public void setGroupId(String groupId) {
        this.groupId = groupId;
    }

    public String getNA() {
        return NA;
    }

    public void setNA(String NA) {
        this.NA = NA;
    }

    public Long getAsmntOrder() {
        return asmntOrder;
    }

    public void setAsmntOrder(Long asmntOrder) {
        this.asmntOrder = asmntOrder;
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }

    public long getNcApprPk() {
        return ncApprPk;
    }

    public void setNcApprPk(long ncApprPk) {
        this.ncApprPk = ncApprPk;
    }

    public Boolean getIsInternalUser() {
        return isInternalUser;
    }

    public void setIsInternalUser(Boolean isInternalUser) {
        this.isInternalUser = isInternalUser;
    }

    public String getRevision() {
        return revision;
    }

    public void setRevision(String revision) {
        this.revision = revision;
    }

    public void setMarkNoNaAppr(String markNoNaAppr) {
        this.markNoNaAppr = markNoNaAppr;
    }

    public String getMarkNoNaAppr() {
        return markNoNaAppr;
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getNcType() == null || this.getNcsn() == 0 || isNull(this.getNcsn())) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nLogin ID : " + getLoginId()
                    + ":\nNC SN : " + getNcsn();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
   
}
