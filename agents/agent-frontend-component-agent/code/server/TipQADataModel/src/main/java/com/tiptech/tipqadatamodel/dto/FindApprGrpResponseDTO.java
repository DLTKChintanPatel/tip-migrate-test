//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

public class FindApprGrpResponseDTO{
    
    private String approvalGroup;
    private String description;
//    private String loginId;
    private String businessUnit;
    private String forceLoginIdUse;

    public FindApprGrpResponseDTO(Object[] queryResult){
        this.approvalGroup = (String)queryResult[0];
        this.description = (String)queryResult[1];
//        this.loginId = (String)queryResult[2];
        this.businessUnit = (String)queryResult[3];
        this.forceLoginIdUse = (String)queryResult[4];
    }
    
    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

//    public String getLoginId() {
//        return loginId;
//    }
//
//    public void setLoginId(String loginId) {
//        this.loginId = loginId;
//    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
        public String getForceLoginIdUse() {
        return forceLoginIdUse;
    }

    public void setForceLoginIdUse(String forceLoginIdUse) {
        this.forceLoginIdUse = forceLoginIdUse;
    }
}
