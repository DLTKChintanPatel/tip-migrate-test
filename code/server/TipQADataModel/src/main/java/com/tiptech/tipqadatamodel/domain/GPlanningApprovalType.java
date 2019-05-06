// LINT_TAG 6A7BAC7941886F47C56D409787EB5288F03645D2F1A327FC675906E0E74A928C

package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class GPlanningApprovalType extends DomainBase {
    private long gPlanningApprovalTypePk;
    private String planningApprovalType;
    private String planningApprovalDesc;
    private String rStatus;
    private String businessUnit;
    private String whoModified;
    private Date dateModified;

    public GPlanningApprovalType() {
    }

    public GPlanningApprovalType(long gPlanningApprovalTypePk, String planningApprovalType, String planningApprovalDesc, String rStatus, String businessUnit, String whoModified, Date dateModified) {
        this.gPlanningApprovalTypePk = gPlanningApprovalTypePk;
        this.planningApprovalType = planningApprovalType;
        this.planningApprovalDesc = planningApprovalDesc;
        this.rStatus = rStatus;
        this.businessUnit = businessUnit;
        this.whoModified = whoModified;
        this.dateModified = dateModified;
    }

    public long getgPlanningApprovalTypePk() {
        return gPlanningApprovalTypePk;
    }

    public void setgPlanningApprovalTypePk(long gPlanningApprovalTypePk) {
        this.gPlanningApprovalTypePk = gPlanningApprovalTypePk;
    }

    public String getPlanningApprovalType() {
        return planningApprovalType;
    }

    public void setPlanningApprovalType(String planningApprovalType) {
        this.planningApprovalType = planningApprovalType;
    }

    public String getPlanningApprovalDesc() {
        return planningApprovalDesc;
    }

    public void setPlanningApprovalDesc(String planningApprovalDesc) {
        this.planningApprovalDesc = planningApprovalDesc;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }
}
