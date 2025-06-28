// LINT_TAG 90FDE108408BD52745C33D460A3C0C1F2D38F080015DDAECE00FB32160C3B9FC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class WorkOrderApprovalValidationResponseDTO extends BaseDTO{
    private String project;
    private String useProjMrbAppr;
    private Long buNumSigChar;
    private String activateAcControlByProjNum;

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getUseProjMrbAppr() {
        return useProjMrbAppr;
    }

    public void setUseProjMrbAppr(String useProjMrbAppr) {
        this.useProjMrbAppr = useProjMrbAppr;
    }

    public Long getBuNumSigChar() {
        return buNumSigChar;
    }

    public void setBuNumSigChar(Long buNumSigChar) {
        this.buNumSigChar = buNumSigChar;
    }

    public String getActivateAcControlByProjNum() {
        return activateAcControlByProjNum;
    }

    public void setActivateAcControlByProjNum(String activateAcControlByProjNum) {
        this.activateAcControlByProjNum = activateAcControlByProjNum;
    }
}
