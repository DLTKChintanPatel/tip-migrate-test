// LINT_TAG 5E2A06FBBC1A1F9D880C49C6012C18EEFEA6A6FFF272E79D90918A82280986C9

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_PLANNING_APPROVAL_TYPE")
public class GPlanningApprovalType extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_PLANNING_APPROVAL_TYPE_PK")
    private long gPlanningApprovalTypePk;
    @Column(name = "PLANNING_APPROVAL_TYPE", nullable = false, length = 50)
    private String planningApprovalType;
    @Column(name = "PLANNING_APPROVAL_DESC", length = 240)
    private String planningApprovalDesc;
    @JsonProperty("rStatus")
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 8)
    private Date dateModified;
    @Column(name = "REQUIRE_COMPLETE_CM", nullable = false, length = 1)
    private String requireCompleteCm;
    @Column(name = "SEND_EMAIL_AT_STATUS_WAITING", nullable = false, length = 1)
    private String sendEmailAtStatusWaiting;
    @Column(name = "ACTIVATE_PARALLEL_EMAIL", nullable = false, length = 1)
    private String activateParallelEmail;
    @Column(name = "MFG_PLAN_NOTI_TEMPLT", length = 100)
    private String mfgPlanNotiTemplt;
    @Column(name = "WORK_ORDER_NOTI_TEMPLT", length = 100)
    private String workOrderNotiTemplt;

    public GPlanningApprovalType() {
    }

    public GPlanningApprovalType(long gPlanningApprovalTypePk, String planningApprovalType, String planningApprovalDesc, String rStatus, String businessUnit, String whoModified, Date dateModified) {
        this.gPlanningApprovalTypePk = gPlanningApprovalTypePk;
        this.planningApprovalType = planningApprovalType;
        this.planningApprovalDesc = planningApprovalDesc;
        this.RStatus = rStatus;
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

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String rStatus) {
        this.RStatus = rStatus;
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

    public String getSendEmailAtStatusWaiting() {
        return sendEmailAtStatusWaiting;
    }

    public void setSendEmailAtStatusWaiting(String sendEmailAtStatusWaiting) {
        this.sendEmailAtStatusWaiting = sendEmailAtStatusWaiting;
    }

    public String getActivateParallelEmail() {
        return activateParallelEmail;
    }

    public void setActivateParallelEmail(String activateParallelEmail) {
        this.activateParallelEmail = activateParallelEmail;
    }

    public String getMfgPlanNotiTemplt() {
        return mfgPlanNotiTemplt;
    }

    public void setMfgPlanNotiTemplt(String mfgPlanNotiTemplt) {
        this.mfgPlanNotiTemplt = mfgPlanNotiTemplt;
    }

    public String getWorkOrderNotiTemplt() {
        return workOrderNotiTemplt;
    }

    public void setWorkOrderNotiTemplt(String workOrderNotiTemplt) {
        this.workOrderNotiTemplt = workOrderNotiTemplt;
    }
}