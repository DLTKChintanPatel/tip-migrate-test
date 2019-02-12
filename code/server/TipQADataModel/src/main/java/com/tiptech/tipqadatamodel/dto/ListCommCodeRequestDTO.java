// LINT_TAG 6C550312489292C307AD1BA82720AE707C1C6F7AD6E54D884F244DBED932886F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author rs
 */
public class ListCommCodeRequestDTO extends BaseRequestDTO {

    private String commRefNum;
    private String commDesc;
    @JsonProperty("RStatus")
    private String RStatus;
    private Long opportunityCount;
    private String loginId;
    private String clauseCode;

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getCommDesc() {
        return commDesc;
    }

    public void setCommDesc(String commDesc) {
        this.commDesc = commDesc;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public Long getOpportunityCount() {
        return opportunityCount;
    }

    public void setOpportunityCount(Long opportunityCount) {
        this.opportunityCount = opportunityCount;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getClauseCode() {
        return clauseCode;
    }

    public void setClauseCode(String clauseCode) {
        this.clauseCode = clauseCode;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Find Form Factory Code request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "ListCommCodeRequestDTO{" + "commRefNum=" + commRefNum + ", commDesc=" + commDesc + ", RStatus=" + RStatus + ", opportunityCount=" + opportunityCount + ", loginId=" + loginId + ", clauseCode=" + clauseCode + '}';
    }
    

}
