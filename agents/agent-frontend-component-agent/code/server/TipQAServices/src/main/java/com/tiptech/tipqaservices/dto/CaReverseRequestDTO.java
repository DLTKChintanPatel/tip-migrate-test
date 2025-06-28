// LINT_TAG 186A1CEFE039AE0CEF835F032B12EF84166B52B481B1AD4F396B4C3F3EF4384C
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
public class CaReverseRequestDTO extends CaBaseDTO {

    private String newCaStatus;
    private String comments;

    private String currentState;
    private String caType;
    private String locateCode;
    private Boolean enableApprovalByLocateCode;
    private Boolean isCreateApprovalGroup;
    private String groupId;
    private String caWhoResp;
    Boolean isInternalUser;

    private String reassignTo;

    public String getNewCaStatus() {
        return newCaStatus;
    }

    public void setNewCaStatus(String newCaStatus) {
        this.newCaStatus = newCaStatus;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public String getCurrentState() {
        return currentState;
    }

    public void setCurrentState(String currentState) {
        this.currentState = currentState;
    }

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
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

    public Boolean getIsCreateApprovalGroup() {
        return isCreateApprovalGroup;
    }

    public void setIsCreateApprovalGroup(Boolean createApprovalGroup) {
        isCreateApprovalGroup = createApprovalGroup;
    }

    public String getGroupId() {
        return groupId;
    }

    public void setGroupId(String groupId) {
        this.groupId = groupId;
    }

    public String getCaWhoResp() {
        return caWhoResp;
    }

    public void setCaWhoResp(String caWhoResp) {
        this.caWhoResp = caWhoResp;
    }

    public Boolean getIsInternalUser() {
        return isInternalUser;
    }

    public void setIsInternalUser(Boolean internalUser) {
        isInternalUser = internalUser;
    }

    public String getReassignTo() {
        return reassignTo;
    }

    public void setReassignTo(String reassignTo) {
        this.reassignTo = reassignTo;
    }
}
