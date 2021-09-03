// LINT_TAG EAF7BBF568BD462ABDA155FD005471B3733946B6014F433D14001F39DD03F66D

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;



public class GManufacturingPlanAudit extends DomainBase {
    private long gManufacturingPlanAuditPk;
    private long gManufacturingPlanPk;
    private long planNumber;
    private long planRevision;
    private String partNumber;
    private String partRevision;
    private String priorPlanOnHold;
    private long auditRevision;
    @JsonProperty("rStatus")
    private String rStatus;
    private long changeCommentsMtsn;
    private long changeCommentsAttachmentGrp;
    private long planCommentsMtsn;
    private long planCommentsAttachmentGrp;
    private String businessUnit;
    private String planApprovalStatus;
    private String planningApprovalType;
    private String planningType;
    private String whoModified;
    private String alternate;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private Long approvalMtsn;
    private Long attachGrpAppr;
    private String mrpRouteRev;

    public void setgManufacturingPlanAuditPk(long gManufacturingPlanAuditPk) {
        this.gManufacturingPlanAuditPk = gManufacturingPlanAuditPk;
    }

    public void setgManufacturingPlanPk(long gManufacturingPlanPk) {
        this.gManufacturingPlanPk = gManufacturingPlanPk;
    }

    public void setPlanNumber(long planNumber) {
        this.planNumber = planNumber;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public void setPriorPlanOnHold(String priorPlanOnHold) {
        this.priorPlanOnHold = priorPlanOnHold;
    }

    public void setAuditRevision(long auditRevision) {
        this.auditRevision = auditRevision;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public void setChangeCommentsMtsn(long changeCommentsMtsn) {
        this.changeCommentsMtsn = changeCommentsMtsn;
    }

    public void setChangeCommentsAttachmentGrp(long changeCommentsAttachmentGrp) {
        this.changeCommentsAttachmentGrp = changeCommentsAttachmentGrp;
    }

    public void setPlanCommentsMtsn(long planCommentsMtsn) {
        this.planCommentsMtsn = planCommentsMtsn;
    }

    public void setPlanCommentsAttachmentGrp(long planCommentsAttachmentGrp) {
        this.planCommentsAttachmentGrp = planCommentsAttachmentGrp;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setPlanApprovalStatus(String planApprovalStatus) {
        this.planApprovalStatus = planApprovalStatus;
    }

    public void setPlanningApprovalType(String planningApprovalType) {
        this.planningApprovalType = planningApprovalType;
    }

    public void setPlanningType(String planningType) {
        this.planningType = planningType;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public long getgManufacturingPlanAuditPk() {
        return gManufacturingPlanAuditPk;
    }

    public long getgManufacturingPlanPk() {
        return gManufacturingPlanPk;
    }

    public long getPlanNumber() {
        return planNumber;
    }

    public long getPlanRevision() {
        return planRevision;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public String getPriorPlanOnHold() {
        return priorPlanOnHold;
    }

    public long getAuditRevision() {
        return auditRevision;
    }

    public String getrStatus() {
        return rStatus;
    }

    public long getChangeCommentsMtsn() {
        return changeCommentsMtsn;
    }

    public long getChangeCommentsAttachmentGrp() {
        return changeCommentsAttachmentGrp;
    }

    public long getPlanCommentsMtsn() {
        return planCommentsMtsn;
    }

    public long getPlanCommentsAttachmentGrp() {
        return planCommentsAttachmentGrp;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public String getPlanApprovalStatus() {
        return planApprovalStatus;
    }

    public String getPlanningApprovalType() {
        return planningApprovalType;
    }

    public String getPlanningType() {
        return planningType;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public String getAlternate() {
        return alternate;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
    }

    public Long getApprovalMtsn() {
        return approvalMtsn;
    }

    public void setApprovalMtsn(Long approvalMtsn) {
        this.approvalMtsn = approvalMtsn;
    }

    public Long getAttachGrpAppr() {
        return attachGrpAppr;
    }

    public void setAttachGrpAppr(Long attachGrpAppr) {
        this.attachGrpAppr = attachGrpAppr;
    }

    public String getMrpRouteRev() {
        return mrpRouteRev;
    }

    public void setMrpRouteRev(String mrpRouteRev) {
        this.mrpRouteRev = mrpRouteRev;
    }
    
}
