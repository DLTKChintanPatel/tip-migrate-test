// LINT_TAG 205EF64C8DF444984E9FEFABF419F5A944C1AF49061E482F74F0CB45B2179C67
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
