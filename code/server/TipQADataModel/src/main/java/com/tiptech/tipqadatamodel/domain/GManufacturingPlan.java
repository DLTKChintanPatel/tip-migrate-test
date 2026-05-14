// LINT_TAG 81B510EFC969EA7BD849B00FD6458A9E56A019CBA52FB3D1ECD96E6523E4D528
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
@Table(name = "G_MANUFACTURING_PLAN")
public class GManufacturingPlan extends DomainBase{
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_MANUFACTURING_PLAN_PK")
    private long gManufacturingPlanPk;
    @Column(name = "PLAN_NUMBER", nullable = false)
    private long planNumber;
    @Column(name = "PLAN_REVISION", nullable = false)
    private long planRevision;
    @Column(name = "PART_NUMBER", nullable = false, length = 50)
    private String partNumber;
    @Column(name = "PART_REVISION", nullable = false, length = 20)
    private String partRevision;
    @Column(name = "PRIOR_PLAN_ON_HOLD", nullable = false, length = 1)
    private String priorPlanOnHold;
    @Column(name = "AUDIT_REVISION", nullable = false)
    private long auditRevision;
    @JsonProperty("rStatus")
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String rStatus;
    @Column(name = "CHANGE_COMMENTS_MTSN")
    private long changeCommentsMtsn;
    @Column(name = "CHANGE_COMMENTS_ATTACHMENT_GRP", nullable = false)
    private long changeCommentsAttachmentGrp;
    @Column(name = "PLAN_COMMENTS_MTSN")
    private long planCommentsMtsn;
    @Column(name = "PLAN_COMMENTS_ATTACHMENT_GRP", nullable = false)
    private long planCommentsAttachmentGrp;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "PLAN_APPROVAL_STATUS", nullable = false, length = 8)
    private String planApprovalStatus;
    @Column(name = "PLANNING_APPROVAL_TYPE", nullable = false, length = 50)
    private String planningApprovalType;
    @Column(name = "PLANNING_TYPE", length = 20)
    private String planningType;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @Column(name = "ALTERNATE", length = 60)
    private String alternate;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "APPROVAL_MTSN")
    private Long approvalMtsn;
    @Column(name = "ATTACH_GRP_APPR")
    private Long attachGrpAppr;
    // TFS-2506384: Commented out old property - replaced by routingRevision
    // private String mrpRouteRev;
    private String routingRevision;  // TFS-2506384: New property name (renamed from mrpRouteRev)
    @Column(name = "CM_RECORD_PK")
    private Long cmRecordPk;
    @Transient
    private String cmNumber;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Transient
    private Date cmDateCreated;
    @Transient
    private String cmStatus;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Transient
    private Date cmDateClosed;
    @Column(name = "SHOP_FLOOR_HEADER_MTSN")
    private Long shopFloorHeaderMtsn;
    @Column(name = "SHOP_FLOOR_HEADER_ATTACH_GRP", nullable = false)
    private long shopFloorHeaderAttachGrp;
    @Column(name = "SHOP_FLOOR_HEADER_ENABLE", length = 1)
    private String shopFloorHeaderEnable;
    @Column(name = "ROUTE_NUMBER", nullable = false)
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