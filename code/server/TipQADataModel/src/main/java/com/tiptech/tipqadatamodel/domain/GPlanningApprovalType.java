// LINT_TAG AA1869BC1D8B54D5A73D6D9E7BA4817A7A35F368786685C226700A81C1C8DFB6

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class GPlanningApprovalType extends DomainBase {
    private long gPlanningApprovalTypePk;
    private String planningApprovalType;
    private String planningApprovalDesc;
    private String rStatus;
    private String businessUnit;
    private String whoModified;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModified;
    private String requireCompleteCm;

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

    public String getRequireCompleteCm() {
        return requireCompleteCm;
    }

    public void setRequireCompleteCm(String requireCompleteCm) {
        this.requireCompleteCm = requireCompleteCm;
    }
}
