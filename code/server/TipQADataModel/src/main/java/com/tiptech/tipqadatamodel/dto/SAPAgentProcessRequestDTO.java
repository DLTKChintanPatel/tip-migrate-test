// LINT_TAG D8440EDBBF4892EEDDD8BBF313034EE630CD6F3AE9E679A99829889CC475061F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author mob
 */
public class SAPAgentProcessRequestDTO extends BaseDTO {
    private String mrpType;
    private String agentType;
    private String commRefNum;
    private String commRefDesc;

    public SAPAgentProcessRequestDTO() {
    }

    public SAPAgentProcessRequestDTO(String mrpType, String agentType, String commRefNum, String commRefDesc) {
        this.mrpType = mrpType;
        this.agentType = agentType;
        this.commRefNum = commRefNum;
        this.commRefDesc = commRefDesc;
    }

    public String getMrpType() {
        return mrpType;
    }

    public void setMrpType(String mrpType) {
        this.mrpType = mrpType;
    }

    public String getAgentType() {
        return agentType;
    }

    public void setAgentType(String agentType) {
        this.agentType = agentType;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getCommRefDesc() {
        return commRefDesc;
    }

    public void setCommRefDesc(String commRefDesc) {
        this.commRefDesc = commRefDesc;
    }

    
    public String getKey() {
        return getMrpType() + getAgentType() + getCommRefNum();
    }

    @Override
    public String toString() {
        return "SAPAgentProcessRequestDTO{" + "mrpType=" + mrpType + ", agentType=" + agentType + ", commRefNum=" + commRefNum + ", commRefDesc=" + commRefDesc + '}';
    }

}
