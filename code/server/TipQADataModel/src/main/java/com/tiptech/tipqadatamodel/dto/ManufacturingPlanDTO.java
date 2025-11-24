// LINT_TAG F86C3C27009FC7693651DEB561839185572A6AFFA08328A3CC82511BB1B18452
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import org.springframework.beans.BeanUtils;

import java.math.BigDecimal;
import java.util.Date;


public class ManufacturingPlanDTO {
    //G_MANUFACTURING_PLAN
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
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModified;
    private String alternate;
    private long latestPlanRevision;
    // TFS-2506384: Commented out old property - replaced by routingRevision
    // private String mrpRouteRev;
    private String routingRevision;  // TFS-2506384: New property name (renamed from mrpRouteRev)
    private Long cmRecordPk;
    private Long shopFloorHeaderMtsn;
    private long shopFloorHeaderAttachGrp;
    private String shopFloorHeaderEnable;
    private long routeNumber;

    //G_ITEM_MASTER
    private String partDesc;
    private String partPlanner;
    private String partGroup;
    private String prodGroup;
    private String modelNumber;
    private String commRefNum;
    private String msdsNumber;
    private long attachGrpAppr;
    private long approvalMtsn;

    //G_ROUTE_CODE
    private String routeCode;
    private long routeNumberOfRouteCode;

    //CM_RECORD
    private String cmNumber;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date cmDateCreated;
    private String cmStatus;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date cmDateClosed;


    public ManufacturingPlanDTO() {

    }
    
    public ManufacturingPlanDTO(GManufacturingPlan plan) {
        BeanUtils.copyProperties(plan, this);
    }

    public ManufacturingPlanDTO(Object[] element) {
        int i = 0;
        this.gManufacturingPlanPk = ((BigDecimal)element[i++]).longValue();
        this.planNumber = element[i] == null ? 0 : ((BigDecimal)element[i]).longValue();
        i++;
        this.planRevision = element[i] == null ? 0 : ((BigDecimal)element[i]).longValue();
        i++;
        this.partNumber = (String)element[i++];
        this.partRevision = (String)element[i++];
        this.priorPlanOnHold = (String)element[i++];
        this.auditRevision = element[i] == null ? 0 : ((BigDecimal)element[i]).longValue();
        i++;
        this.rStatus = element[i] != null ? String.valueOf(element[i]) : "";
        i++;
        this.changeCommentsMtsn = element[i] == null ? 0 : ((BigDecimal)element[i]).longValue();
        i++;
        this.changeCommentsAttachmentGrp = element[i] == null ? 0 : ((BigDecimal)element[i]).longValue();
        i++;
        this.planCommentsMtsn = element[i] == null ? 0 : ((BigDecimal)element[i]).longValue();
        i++;
        this.planCommentsAttachmentGrp = element[i] == null ? 0 : ((BigDecimal)element[i]).longValue();
        i++;
        this.businessUnit = (String)element[i++];
        this.planApprovalStatus = (String)element[i++];
        this.planningApprovalType = (String)element[i++];
        this.planningType = (String)element[i++];
        this.whoModified = (String)element[i++];
        this.dateModified = (Date)element[i++];
        this.alternate = (String)element[i++];
        this.routingRevision = (String)element[i++];  // TFS-2506384: Changed from mrpRouteRev
        this.latestPlanRevision =  element[i] == null ? 0 : ((BigDecimal)element[i]).longValue();
        i++;
        this.partDesc = (String)element[i++];
        this.partPlanner = (String)element[i++];
        this.partGroup = (String)element[i++];
        this.prodGroup = (String)element[i++];
        this.modelNumber = (String)element[i++];
        this.commRefNum = (String)element[i++];
        this.msdsNumber = (String)element[i++];
        this.routeCode = (String)element[i++];
        this.routeNumberOfRouteCode = element[i] == null ? 0 : ((BigDecimal)element[i]).longValue();
        i++;
        this.cmRecordPk = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.cmNumber = (String) element[i++];
        this.cmDateCreated = (Date)element[i++];
        this.cmStatus = (String) element[i++];
        this.cmDateClosed = (Date)element[i++];
        this.shopFloorHeaderMtsn = element[i] == null ? 0 : ((BigDecimal)element[i]).longValue();
        i++;
        this.shopFloorHeaderAttachGrp = element[i] == null ? 0 : ((BigDecimal)element[i]).longValue();
        i++;
        this.shopFloorHeaderEnable =  StringHelper.getStringValueFromQueryResult(element[i++]);
        this.routeNumber = element[i] == null ? 0 : ((BigDecimal)element[i]).longValue();
        i++;
        this.attachGrpAppr = element[i] == null ? 0 : ((BigDecimal)element[i]).longValue();
        i++;
        this.approvalMtsn = element[i] == null ? 0 : ((BigDecimal)element[i]).longValue();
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

    public void setLatestPlanRevision(long latestPlanRevision) {
        this.latestPlanRevision = latestPlanRevision;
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

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public void setPartPlanner(String partPlanner) {
        this.partPlanner = partPlanner;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public void setProdGroup(String prodGroup) {
        this.prodGroup = prodGroup;
    }

    public void setModelNumber(String modelNumber) {
        this.modelNumber = modelNumber;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public void setMsdsNumber(String msdsNumber) {
        this.msdsNumber = msdsNumber;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public void setRouteNumber(long routeNumber) {
        this.routeNumber = routeNumber;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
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

    public long getLatestPlanRevision() {
        return latestPlanRevision;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public String getPartPlanner() {
        return partPlanner;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public String getProdGroup() {
        return prodGroup;
    }

    public String getModelNumber() {
        return modelNumber;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public String getMsdsNumber() {
        return msdsNumber;
    }

    public String getRouteCode() {
        return routeCode;
    }

    public long getRouteNumber() {
        return routeNumber;
    }

    public String getAlternate() {
        return alternate;
    }

    public Long getCmRecordPk() {
        return cmRecordPk;
    }

    public void setCmRecordPk(Long cmRecordPk) {
        this.cmRecordPk = cmRecordPk;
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

    public long getRouteNumberOfRouteCode() {
        return routeNumberOfRouteCode;
    }

    public void setRouteNumberOfRouteCode(long routeNumberOfRouteCode) {
        this.routeNumberOfRouteCode = routeNumberOfRouteCode;
    }

    public long getAttachGrpAppr() {
        return attachGrpAppr;
    }

    public void setAttachGrpAppr(long attachGrpAppr) {
        this.attachGrpAppr = attachGrpAppr;
    }

    public long getApprovalMtsn() {
        return approvalMtsn;
    }

    public void setApprovalMtsn(long approvalMtsn) {
        this.approvalMtsn = approvalMtsn;
    }
}
