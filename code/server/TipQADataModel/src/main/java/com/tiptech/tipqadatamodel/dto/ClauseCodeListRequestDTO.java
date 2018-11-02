// LINT_TAG E0EA5E1CE3B231F10B4D4EFBD9CD94BEAE90EFEBB4FB30263B67943232B74D09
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
public class ClauseCodeListRequestDTO extends BaseRequestDTO {

    private String clauseCode;
    private String clauseDesc;
    @JsonProperty("RStatus")
    private String RStatus;

    public String getClauseCode() {
        return clauseCode;
    }

    public void setClauseCode(String clauseCode) {
        this.clauseCode = clauseCode;
    }

    public String getClauseDesc() {
        return clauseDesc;
    }

    public void setClauseDesc(String clauseDesc) {
        this.clauseDesc = clauseDesc;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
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
        return "FindFormClauseCodeRequestDTO{" + "clauseCode=" + clauseCode + ", description=" + clauseDesc + '}';
    }
    
}
