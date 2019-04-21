/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;


public class MdPwadmin extends DomainBase {
    private String securityGroup;
    private String businessUnit;
    private String alwEditMfgPlan;
    private String alwPriorRlsPlan;
    private String alwRmvHold;
    private String alwAssocMfgPlan;
    private String alwAddRequirement;
    private String allowApprovalOverride;
    private long mdPwadminPk;
    
    public MdPwadmin() {
        super();
    }

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAlwEditMfgPlan() {
        return alwEditMfgPlan;
    }

    public void setAlwEditMfgPlan(String alwEditMfgPlan) {
        this.alwEditMfgPlan = alwEditMfgPlan;
    }

    public String getAlwPriorRlsPlan() {
        return alwPriorRlsPlan;
    }

    public void setAlwPriorRlsPlan(String alwPriorRlsPlan) {
        this.alwPriorRlsPlan = alwPriorRlsPlan;
    }

    public String getAlwRmvHold() {
        return alwRmvHold;
    }

    public void setAlwRmvHold(String alwRmvHold) {
        this.alwRmvHold = alwRmvHold;
    }

    public String getAlwAssocMfgPlan() {
        return alwAssocMfgPlan;
    }

    public void setAlwAssocMfgPlan(String alwAssocMfgPlan) {
        this.alwAssocMfgPlan = alwAssocMfgPlan;
    }

    public String getAlwAddRequirement() {
        return alwAddRequirement;
    }

    public void setAlwAddRequirement(String alwAddRequirement) {
        this.alwAddRequirement = alwAddRequirement;
    }

    public String getAllowApprovalOverride() {
        return allowApprovalOverride;
    }

    public void setAllowApprovalOverride(String allowApprovalOverride) {
        this.allowApprovalOverride = allowApprovalOverride;
    }

    public long getMdPwadminPk() {
        return mdPwadminPk;
    }

    public void setMdPwadminPk(long mdPwadminPk) {
        this.mdPwadminPk = mdPwadminPk;
    }

    @Override
    public String toString() {
        return "MdPwadmin{" + "securityGroup=" + securityGroup + ", businessUnit=" + businessUnit + ", alwEditMfgPlan=" + alwEditMfgPlan + ", alwPriorRlsPlan=" + alwPriorRlsPlan + ", alwRmvHold=" + alwRmvHold + ", alwAssocMfgPlan=" + alwAssocMfgPlan + ", alwAddRequirement=" + alwAddRequirement + ", allowApprovalOverride=" + allowApprovalOverride + ", mdPwadminPk=" + mdPwadminPk + '}';
    }
    
    
}
