// LINT_TAG 81B510EFC969EA7BD849B00FD6458A9E56A019CBA52FB3D1ECD96E6523E4D528
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;


public class GManufacturingPlan extends DomainBase{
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
    // TFS-2506384: Commented out old property - replaced by routingRevision
    // private String mrpRouteRev;
    private String routingRevision;  // TFS-2506384: New property name (renamed from mrpRouteRev)
    private Long cmRecordPk;
    private String cmNumber;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date cmDateCreated;
    private String cmStatus;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date cmDateClosed;
    private Long shopFloorHeaderMtsn;
    private long shopFloorHeaderAttachGrp;
    private String shopFloorHeaderEnable;
    private long routeNumber;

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

    // TFS-2506384: Commented out old getter/setter - replaced by getRoutingRevision/setRoutingRevision
    // public String getMrpRouteRev() {
    //     return mrpRouteRev;
    // }
    //
    // public void setMrpRouteRev(String mrpRouteRev) {
    //     this.mrpRouteRev = mrpRouteRev;
    // }

    // TFS-2506384: New getter for routingRevision property
    public String getRoutingRevision() {
        return routingRevision;
    }

    // TFS-2506384: New setter for routingRevision property
    public void setRoutingRevision(String routingRevision) {
        this.routingRevision = routingRevision;
    }

    public String getCmNumber() {
        return cmNumber;
    }

    public void setCmNumber(String cmNumber) {
        this.cmNumber = cmNumber;
    }

    public Date getCmDateCreated() {
        return cmDateCreated;
    }

    public void setCmDateCreated(Date cmDateCreated) {
        this.cmDateCreated = cmDateCreated;
    }

    public String getCmStatus() {
        return cmStatus;
    }

    public void setCmStatus(String cmStatus) {
        this.cmStatus = cmStatus;
    }

    public Date getCmDateClosed() {
        return cmDateClosed;
    }

    public void setCmDateClosed(Date cmDateClosed) {
        this.cmDateClosed = cmDateClosed;
    }

    public Long getCmRecordPk() {
        return cmRecordPk;
    }

    public void setCmRecordPk(Long cmRecordPk) {
        this.cmRecordPk = cmRecordPk;
    }

    public Long getShopFloorHeaderMtsn() {
        return shopFloorHeaderMtsn;
    }

    public void setShopFloorHeaderMtsn(Long shopFloorHeaderMtsn) {
        this.shopFloorHeaderMtsn = shopFloorHeaderMtsn;
    }

    public long getShopFloorHeaderAttachGrp() {
        return shopFloorHeaderAttachGrp;
    }

    public void setShopFloorHeaderAttachGrp(long shopFloorHeaderAttachGrp) {
        this.shopFloorHeaderAttachGrp = shopFloorHeaderAttachGrp;
    }

    public String getShopFloorHeaderEnable() {
        return shopFloorHeaderEnable;
    }

    public void setShopFloorHeaderEnable(String shopFloorHeaderEnable) {
        this.shopFloorHeaderEnable = shopFloorHeaderEnable;
    }

    public long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(long routeNumber) {
        this.routeNumber = routeNumber;
    }

    @Override
    public String toString() {
        return "GManufacturingPlan{" +
                "gManufacturingPlanPk=" + gManufacturingPlanPk +
                ", planNumber=" + planNumber +
                ", planRevision=" + planRevision +
                ", partNumber='" + partNumber + '\'' +
                ", partRevision='" + partRevision + '\'' +
                ", priorPlanOnHold='" + priorPlanOnHold + '\'' +
                ", auditRevision=" + auditRevision +
                ", rStatus='" + rStatus + '\'' +
                ", changeCommentsMtsn=" + changeCommentsMtsn +
                ", changeCommentsAttachmentGrp=" + changeCommentsAttachmentGrp +
                ", planCommentsMtsn=" + planCommentsMtsn +
                ", planCommentsAttachmentGrp=" + planCommentsAttachmentGrp +
                ", businessUnit='" + businessUnit + '\'' +
                ", planApprovalStatus='" + planApprovalStatus + '\'' +
                ", planningApprovalType='" + planningApprovalType + '\'' +
                ", planningType='" + planningType + '\'' +
                ", whoModified='" + whoModified + '\'' +
                ", alternate='" + alternate + '\'' +
                ", dateModified=" + dateModified +
                ", approvalMtsn=" + approvalMtsn +
                ", attachGrpAppr=" + attachGrpAppr +
                // TFS-2506384: Commented out old field - replaced by routingRevision
                // ", mrpRouteRev='" + mrpRouteRev + '\'' +
                ", routingRevision='" + routingRevision + '\'' +  // TFS-2506384: New field (renamed from mrpRouteRev)
                '}';
    }
}
