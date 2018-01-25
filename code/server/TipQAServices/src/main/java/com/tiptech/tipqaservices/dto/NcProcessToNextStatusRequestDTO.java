/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class NcProcessToNextStatusRequestDTO extends NcBaseDTO{
    private String nextState;
    private String currentState;
//    private String caType;
//    private String locateCode;
//    private Boolean enableApprovalByLocateCode;
//    private Boolean isCreateApprovalGroup;
    private String groupId;
//    private String caWhoResp;
    private String NA;
//    private long caApprPk;
//    Boolean isInternalUser;
    private Long asmntOrder;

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

}
