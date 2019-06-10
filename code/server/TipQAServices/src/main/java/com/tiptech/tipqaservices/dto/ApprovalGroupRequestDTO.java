// LINT_TAG 96BDF68A3C55ADE8D027F417333E5BE593C3A332AEC37C636393C4C7689D2FDF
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
public class ApprovalGroupRequestDTO extends NcBaseDTO {

    private String approvalGroup;
    private String module;

    public ApprovalGroupRequestDTO() {
    }

    public ApprovalGroupRequestDTO(String approvalGroup, String module, String businessUnit) {
        this.approvalGroup = approvalGroup;
        this.module = module;
        this.setBusinessUnit(businessUnit);
    }

    public String getModule() {
        return module;
    }

    public void setModule(String module) {
        this.module = module;
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getApprovalGroup() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nApproval Group : " + getApprovalGroup();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "ApprovalGroupRequestDTO{" + "approvalGroup=" + approvalGroup + '}';
    }

}
