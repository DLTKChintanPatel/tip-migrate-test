// LINT_TAG D4AD5D4B4615CE015B87ABBF656DE18B1B5419CA4BC44AD3EDE222109A350296
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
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
    private String planningType;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    
    //G_ITEM_MASTER
    private String partDesc;
    private String partPlanner;
    private String partGroup;
    private String prodGroup;
    private String modelNumber;
    private String commRefNum;
    private String msdsNumber;
    
    //G_ITEM_MASTER_EXT
    private String planningApprovalType;
    
    //G_ROUTE_CODE
    private String routeCode;
    private long routeNumber;
    private String alternate;
    
    
    public ManufacturingPlanDTO() {
        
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
        this.rStatus = (String)element[i++];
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
        this.planningType = (String)element[i++];
        this.whoModified = (String)element[i++];
        this.dateModified = (Date)element[i++];
        this.partDesc = (String)element[i++];
        this.partPlanner = (String)element[i++];
        this.partGroup = (String)element[i++];
        this.prodGroup = (String)element[i++];
        this.modelNumber = (String)element[i++];
        this.commRefNum = (String)element[i++];
        this.msdsNumber = (String)element[i++];
        this.planningApprovalType = (String)element[i++];
        this.routeCode = (String)element[i++];
        this.routeNumber = element[i] == null ? 0 : ((BigDecimal)element[i]).longValue();
        i++;
        this.alternate = (String)element[i++];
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

    public void setPlanningType(String planningType) {
        this.planningType = planningType;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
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

    public void setPlanningApprovalType(String planningApprovalType) {
        this.planningApprovalType = planningApprovalType;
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

    public String getPlanningType() {
        return planningType;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public Date getDateModified() {
        return dateModified;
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

    public String getPlanningApprovalType() {
        return planningApprovalType;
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
}