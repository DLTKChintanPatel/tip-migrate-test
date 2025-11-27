// LINT_TAG 45366C2F88181AE54EB7991E2B5BF497211C9CAC55B263FF2CB3C31103BB4EB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Anand
 */
public class WorkOrderQueryResult extends BaseDTO{
    
    //GWorkOrders
    private long GWorkOrdersPk;
    private String workOrder;
    private String partNumber;
    private String subjobNum;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date adddate;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date jobdate;
    private String project;
    private BigDecimal orderQty;
    private String partRevision;
    private String planner;
    private String RStatus;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date schCompleteDate;
    private String templateRouteCodeUsed;
    private Long templateRouteRevUsed;
    private String customerId;
    private Long woPriority;
    private BigDecimal woOffset;
    private String snPattern;
    private String businessUnit;
    private BigDecimal partStdCost;
    private String workOrderType;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date configEffDate;
    private String bomConfigId;
    private String productGroup;
    private String productSubgroup;
    private String fracasIdentifier;
    private BigDecimal actualCost;
    private String workSupervisor;
    // private String mrpRouteRev;
    private String routingRevision;  // TFS-2506375: Renamed from mrpRouteRev
    private String workOrderTemplateUsed;  // TFS-2506375: Renamed from woRoutingTemplate
    private Long woRoutingTemplateRev;
    private String whoModifiedRouting;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateModifiedRouting;
    private Long auditTrailRevision;
    private String routingFromHost;
    private String acctClassCode;
    private BigDecimal totalIncurredCost;
    private String repairNumber;
    private String hostMrpType;
    private String hostOrganization;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date hostLastImportDate;
    private long workOrderNoteMtsn;
    private long attachmentGrp;
    private String workOrderStatus;
    private String routeType;
    private String routeReleased;
    private long templateRouteNumberUsed;
    private String contract;
    private String factoryCode;
    private Long templateRoutingSeqIdUsed;
    private String warehouse;
    private String taskName;
    private String planningGroup;
    private Long changeEventNum;
    private Long hostWorkOrderPriority;
    private Long planNumber;
    private Long planRevision;
    private String alternate;
    private String manufacturingPlanRequired;
    private String planApprovalStatus;
    private String planningApprovalType;
    private String woPlanningApprovalType;
    private Long workOrderRevision;
    private String changeEventParentWorkOrder;
    private Long holdStepOrder;
    private Long holdStepOrderSub;
    private String bldInvtAbbrv;
    private String bldProjAbbvr;
    private String sasyInvtAbbrv;
    private String rmInvtAbbrv;
    private String csInvtAbbrv;
    private Long approvalMtsn;
    private Long attachGrpAppr;
    private long routeNumber;

    //GItemMaster
    private String proprietary;
    private String countryCode;
    private String partDesc;
    private String partCriticalityCode;
    private String lotCode;
    private String traceByInventoryItemNumber;
    //SfePriority
    private String priority;

    //sfeWorkOrderPriority
    private Long prioritySequence;

    //GProject
    private String projectPriorityRating;
    private String changeCommentsText;
    private Long changeCommentsMtsn;
    private Long attachGrpChangeComments;

    public long getGWorkOrdersPk() {
        return GWorkOrdersPk;
    }

    public void setGWorkOrdersPk(long GWorkOrdersPk) {
        this.GWorkOrdersPk = GWorkOrdersPk;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getSubjobNum() {
        return subjobNum;
    }

    public void setSubjobNum(String subjobNum) {
        this.subjobNum = subjobNum;
    }

    public Date getAdddate() {
        return adddate;
    }

    public void setAdddate(Date adddate) {
        this.adddate = adddate;
    }

    public Date getJobdate() {
        return jobdate;
    }

    public void setJobdate(Date jobdate) {
        this.jobdate = jobdate;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public BigDecimal getOrderQty() {
        return orderQty;
    }

    public void setOrderQty(BigDecimal orderQty) {
        this.orderQty = orderQty;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getPlanner() {
        return planner;
    }

    public void setPlanner(String planner) {
        this.planner = planner;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public Date getSchCompleteDate() {
        return schCompleteDate;
    }

    public void setSchCompleteDate(Date schCompleteDate) {
        this.schCompleteDate = schCompleteDate;
    }

    public String getTemplateRouteCodeUsed() {
        return templateRouteCodeUsed;
    }

    public void setTemplateRouteCodeUsed(String templateRouteCodeUsed) {
        this.templateRouteCodeUsed = templateRouteCodeUsed;
    }

    public Long getTemplateRouteRevUsed() {
        return templateRouteRevUsed;
    }

    public void setTemplateRouteRevUsed(Long templateRouteRevUsed) {
        this.templateRouteRevUsed = templateRouteRevUsed;
    }

    public String getCustomerId() {
        return customerId;
    }

    public void setCustomerId(String customerId) {
        this.customerId = customerId;
    }

    public Long getWoPriority() {
        return woPriority;
    }

    public void setWoPriority(Long woPriority) {
        this.woPriority = woPriority;
    }

    public BigDecimal getWoOffset() {
        return woOffset;
    }

    public void setWoOffset(BigDecimal woOffset) {
        this.woOffset = woOffset;
    }

    public String getSnPattern() {
        return snPattern;
    }

    public void setSnPattern(String snPattern) {
        this.snPattern = snPattern;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public BigDecimal getPartStdCost() {
        return partStdCost;
    }

    public void setPartStdCost(BigDecimal partStdCost) {
        this.partStdCost = partStdCost;
    }

    public String getWorkOrderType() {
        return workOrderType;
    }

    public void setWorkOrderType(String workOrderType) {
        this.workOrderType = workOrderType;
    }

    public Date getConfigEffDate() {
        return configEffDate;
    }

    public void setConfigEffDate(Date configEffDate) {
        this.configEffDate = configEffDate;
    }

    public String getBomConfigId() {
        return bomConfigId;
    }

    public void setBomConfigId(String bomConfigId) {
        this.bomConfigId = bomConfigId;
    }

    public String getProductGroup() {
        return productGroup;
    }

    public void setProductGroup(String productGroup) {
        this.productGroup = productGroup;
    }

    public String getProductSubgroup() {
        return productSubgroup;
    }

    public void setProductSubgroup(String productSubgroup) {
        this.productSubgroup = productSubgroup;
    }

    public String getFracasIdentifier() {
        return fracasIdentifier;
    }

    public void setFracasIdentifier(String fracasIdentifier) {
        this.fracasIdentifier = fracasIdentifier;
    }

    public BigDecimal getActualCost() {
        return actualCost;
    }

    public void setActualCost(BigDecimal actualCost) {
        this.actualCost = actualCost;
    }

    public String getWorkSupervisor() {
        return workSupervisor;
    }

    public void setWorkSupervisor(String workSupervisor) {
        this.workSupervisor = workSupervisor;
    }

    // public String getMrpRouteRev() {
    //     return mrpRouteRev;
    // }

    // public void setMrpRouteRev(String mrpRouteRev) {
    //     this.mrpRouteRev = mrpRouteRev;
    // }

    // TFS-2506375: Renamed from getMrpRouteRev/setMrpRouteRev
    public String getRoutingRevision() {
        return routingRevision;
    }

    public void setRoutingRevision(String routingRevision) {
        this.routingRevision = routingRevision;
    }

    // TFS-2506375: Renamed from getWoRoutingTemplate
    public String getWorkOrderTemplateUsed() {
        return workOrderTemplateUsed;
    }

    // TFS-2506375: Renamed from setWoRoutingTemplate
    public void setWorkOrderTemplateUsed(String workOrderTemplateUsed) {
        this.workOrderTemplateUsed = workOrderTemplateUsed;
    }

    public Long getWoRoutingTemplateRev() {
        return woRoutingTemplateRev;
    }

    public void setWoRoutingTemplateRev(Long woRoutingTemplateRev) {
        this.woRoutingTemplateRev = woRoutingTemplateRev;
    }

    public String getWhoModifiedRouting() {
        return whoModifiedRouting;
    }

    public void setWhoModifiedRouting(String whoModifiedRouting) {
        this.whoModifiedRouting = whoModifiedRouting;
    }

    public Date getDateModifiedRouting() {
        return dateModifiedRouting;
    }

    public void setDateModifiedRouting(Date dateModifiedRouting) {
        this.dateModifiedRouting = dateModifiedRouting;
    }

    public Long getAuditTrailRevision() {
        return auditTrailRevision;
    }

    public void setAuditTrailRevision(Long auditTrailRevision) {
        this.auditTrailRevision = auditTrailRevision;
    }

    public String getRoutingFromHost() {
        return routingFromHost;
    }

    public void setRoutingFromHost(String routingFromHost) {
        this.routingFromHost = routingFromHost;
    }

    public String getAcctClassCode() {
        return acctClassCode;
    }

    public void setAcctClassCode(String acctClassCode) {
        this.acctClassCode = acctClassCode;
    }

    public BigDecimal getTotalIncurredCost() {
        return totalIncurredCost;
    }

    public void setTotalIncurredCost(BigDecimal totalIncurredCost) {
        this.totalIncurredCost = totalIncurredCost;
    }

    public String getRepairNumber() {
        return repairNumber;
    }

    public void setRepairNumber(String repairNumber) {
        this.repairNumber = repairNumber;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public long getWorkOrderNoteMtsn() {
        return workOrderNoteMtsn;
    }

    public void setWorkOrderNoteMtsn(long workOrderNoteMtsn) {
        this.workOrderNoteMtsn = workOrderNoteMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getWorkOrderStatus() {
        return workOrderStatus;
    }

    public void setWorkOrderStatus(String workOrderStatus) {
        this.workOrderStatus = workOrderStatus;
    }

    public String getRouteType() {
        return routeType;
    }

    public void setRouteType(String routeType) {
        this.routeType = routeType;
    }

    public String getRouteReleased() {
        return routeReleased;
    }

    public void setRouteReleased(String routeReleased) {
        this.routeReleased = routeReleased;
    }

    public long getTemplateRouteNumberUsed() {
        return templateRouteNumberUsed;
    }

    public void setTemplateRouteNumberUsed(long templateRouteNumberUsed) {
        this.templateRouteNumberUsed = templateRouteNumberUsed;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public Long getTemplateRoutingSeqIdUsed() {
        return templateRoutingSeqIdUsed;
    }

    public void setTemplateRoutingSeqIdUsed(Long templateRoutingSeqIdUsed) {
        this.templateRoutingSeqIdUsed = templateRoutingSeqIdUsed;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public String getProprietary() {
        return proprietary;
    }

    public void setProprietary(String proprietary) {
        this.proprietary = proprietary;
    }

    public String getCountryCode() {
        return countryCode;
    }

    public void setCountryCode(String countryCode) {
        this.countryCode = countryCode;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public String getTaskName() {
        return taskName;
    }
    public void setTaskName(String taskName) {
        this.taskName = taskName;
    }
    public String getPlanningGroup() {
        return planningGroup;
    }
    public void setPlanningGroup(String planningGroup) {
        this.planningGroup = planningGroup;
    }

    public Long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = planNumber;
    }

    public Long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = planRevision;
    }

    public String getAlternate() {
        return alternate;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
    }

    public String getManufacturingPlanRequired() {
        return manufacturingPlanRequired;
    }

    public void setManufacturingPlanRequired(String manufacturingPlanRequired) {
        this.manufacturingPlanRequired = manufacturingPlanRequired;
    }

    public String getPlanApprovalStatus() {
        return planApprovalStatus;
    }

    public void setPlanApprovalStatus(String planApprovalStatus) {
        this.planApprovalStatus = planApprovalStatus;
    }

    public String getPlanningApprovalType() {
        return planningApprovalType;
    }

    public void setPlanningApprovalType(String planningApprovalType) {
        this.planningApprovalType = planningApprovalType;
    }

    public String getWoPlanningApprovalType() {
        return woPlanningApprovalType;
    }

    public void setWoPlanningApprovalType(String woPlanningApprovalType) {
        this.woPlanningApprovalType = woPlanningApprovalType;
    }

	public Long getChangeEventNum() {
        return changeEventNum;
    }


    public void setChangeEventNum(Long changeEventNum) {
        this.changeEventNum = changeEventNum;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getProjectPriorityRating() {
        return projectPriorityRating;
    }

    public void setProjectPriorityRating(String projectPriorityRating) {
        this.projectPriorityRating = projectPriorityRating;
    }

    public Long getPrioritySequence() {
        return prioritySequence;
    }

    public void setPrioritySequence(Long prioritySequence) {
        this.prioritySequence = (prioritySequence == null) ? 0L : prioritySequence;
    }

    public Long getHostWorkOrderPriority() {
        return hostWorkOrderPriority;
    }

    public void setHostWorkOrderPriority(Long hostWorkOrderPriority) {
        this.hostWorkOrderPriority = hostWorkOrderPriority;
    }

    public Long getWorkOrderRevision() {
        return workOrderRevision;
    }

    public void setWorkOrderRevision(Long workOrderRevision) {
        this.workOrderRevision = workOrderRevision;
    }

    public String getChangeEventParentWorkOrder() {
        return changeEventParentWorkOrder;
    }

    public void setChangeEventParentWorkOrder(String changeEventParentWorkOrder) {
        this.changeEventParentWorkOrder = changeEventParentWorkOrder;
    }

    public Long getHoldStepOrder() {
        return holdStepOrder;
    }

    public void setHoldStepOrder(Long holdStepOrder) {
        this.holdStepOrder = holdStepOrder;
    }

    public Long getHoldStepOrderSub() {
        return holdStepOrderSub;
    }

    public void setHoldStepOrderSub(Long holdStepOrderSub) {
        this.holdStepOrderSub = holdStepOrderSub;
    }

    public String getBldInvtAbbrv() {
        return bldInvtAbbrv;
    }

    public void setBldInvtAbbrv(String bldInvtAbbrv) {
        this.bldInvtAbbrv = bldInvtAbbrv;
    }

    public String getBldProjAbbvr() {
        return bldProjAbbvr;
    }

    public void setBldProjAbbvr(String bldProjAbbvr) {
        this.bldProjAbbvr = bldProjAbbvr;
    }

    public String getSasyInvtAbbrv() {
        return sasyInvtAbbrv;
    }

    public void setSasyInvtAbbrv(String sasyInvtAbbrv) {
        this.sasyInvtAbbrv = sasyInvtAbbrv;
    }

    public String getRmInvtAbbrv() {
        return rmInvtAbbrv;
    }

    public void setRmInvtAbbrv(String rmInvtAbbrv) {
        this.rmInvtAbbrv = rmInvtAbbrv;
    }

    public String getCsInvtAbbrv() {
        return csInvtAbbrv;
    }

    public void setCsInvtAbbrv(String csInvtAbbrv) {
        this.csInvtAbbrv = csInvtAbbrv;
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

    public long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(long routeNumber) {
        this.routeNumber = routeNumber;
    }

    public String getTraceByInventoryItemNumber() {
        return traceByInventoryItemNumber;
    }

    public void setTraceByInventoryItemNumber(String traceByInventoryItemNumber) {
        this.traceByInventoryItemNumber = traceByInventoryItemNumber;
    }

    public String getChangeCommentsText() {
        return changeCommentsText;
    }

    public void setChangeCommentsText(String changeCommentsText) {
        this.changeCommentsText = changeCommentsText;
    }

    public Long getChangeCommentsMtsn() {
        return changeCommentsMtsn;
    }

    public void setChangeCommentsMtsn(Long changeCommentsMtsn) {
        this.changeCommentsMtsn = changeCommentsMtsn;
    }

    public Long getAttachGrpChangeComments() {
        return attachGrpChangeComments;
    }

    public void setAttachGrpChangeComments(Long attachGrpChangeComments) {
        this.attachGrpChangeComments = attachGrpChangeComments;
    }

    @Override
    public String toString() {
        return "WorkOrderQueryResult{" +
                "GWorkOrdersPk=" + GWorkOrdersPk +
                ", workOrder='" + workOrder + '\'' +
                ", partNumber='" + partNumber + '\'' +
                ", subjobNum='" + subjobNum + '\'' +
                ", adddate=" + adddate +
                ", jobdate=" + jobdate +
                ", project='" + project + '\'' +
                ", orderQty=" + orderQty +
                ", partRevision='" + partRevision + '\'' +
                ", planner='" + planner + '\'' +
                ", RStatus='" + RStatus + '\'' +
                ", schCompleteDate=" + schCompleteDate +
                ", templateRouteCodeUsed='" + templateRouteCodeUsed + '\'' +
                ", templateRouteRevUsed=" + templateRouteRevUsed +
                ", customerId='" + customerId + '\'' +
                ", woPriority=" + woPriority +
                ", woOffset=" + woOffset +
                ", snPattern='" + snPattern + '\'' +
                ", businessUnit='" + businessUnit + '\'' +
                ", partStdCost=" + partStdCost +
                ", workOrderType='" + workOrderType + '\'' +
                ", configEffDate=" + configEffDate +
                ", bomConfigId='" + bomConfigId + '\'' +
                ", productGroup='" + productGroup + '\'' +
                ", productSubgroup='" + productSubgroup + '\'' +
                ", fracasIdentifier='" + fracasIdentifier + '\'' +
                ", actualCost=" + actualCost +
                ", workSupervisor='" + workSupervisor + '\'' +
                // ", mrpRouteRev='" + mrpRouteRev + '\'' +
                ", routingRevision='" + routingRevision + '\'' +  // TFS-2506375: Renamed from mrpRouteRev
                ", workOrderTemplateUsed='" + workOrderTemplateUsed + '\'' +  // TFS-2506375: Renamed from woRoutingTemplate
                ", woRoutingTemplateRev=" + woRoutingTemplateRev +
                ", whoModifiedRouting='" + whoModifiedRouting + '\'' +
                ", dateModifiedRouting=" + dateModifiedRouting +
                ", auditTrailRevision=" + auditTrailRevision +
                ", routingFromHost='" + routingFromHost + '\'' +
                ", acctClassCode='" + acctClassCode + '\'' +
                ", totalIncurredCost=" + totalIncurredCost +
                ", repairNumber='" + repairNumber + '\'' +
                ", hostMrpType='" + hostMrpType + '\'' +
                ", hostOrganization='" + hostOrganization + '\'' +
                ", hostLastImportDate=" + hostLastImportDate +
                ", workOrderNoteMtsn=" + workOrderNoteMtsn +
                ", attachmentGrp=" + attachmentGrp +
                ", workOrderStatus='" + workOrderStatus + '\'' +
                ", routeType='" + routeType + '\'' +
                ", routeReleased='" + routeReleased + '\'' +
                ", templateRouteNumberUsed=" + templateRouteNumberUsed +
                ", contract='" + contract + '\'' +
                ", factoryCode='" + factoryCode + '\'' +
                ", templateRoutingSeqIdUsed=" + templateRoutingSeqIdUsed +
                ", warehouse='" + warehouse + '\'' +
                ", taskName='" + taskName + '\'' +
                ", planningGroup='" + planningGroup + '\'' +
                ", changeEventNum=" + changeEventNum +
                ", hostWorkOrderPriority=" + hostWorkOrderPriority +
                ", planNumber=" + planNumber +
                ", planRevision=" + planRevision +
                ", alternate='" + alternate + '\'' +
                ", manufacturingPlanRequired='" + manufacturingPlanRequired + '\'' +
                ", planApprovalStatus='" + planApprovalStatus + '\'' +
                ", planningApprovalType='" + planningApprovalType + '\'' +
                ", woPlanningApprovalType='" + woPlanningApprovalType + '\'' +
                ", workOrderRevision=" + workOrderRevision +
                ", changeEventParentWorkOrder='" + changeEventParentWorkOrder + '\'' +
                ", holdStepOrder=" + holdStepOrder +
                ", holdStepOrderSub=" + holdStepOrderSub +
                ", bldInvtAbbrv='" + bldInvtAbbrv + '\'' +
                ", bldProjAbbvr='" + bldProjAbbvr + '\'' +
                ", sasyInvtAbbrv='" + sasyInvtAbbrv + '\'' +
                ", rmInvtAbbrv='" + rmInvtAbbrv + '\'' +
                ", csInvtAbbrv='" + csInvtAbbrv + '\'' +
                ", approvalMtsn=" + approvalMtsn +
                ", attachGrpAppr=" + attachGrpAppr +
                ", routeNumber=" + routeNumber +
                ", proprietary='" + proprietary + '\'' +
                ", countryCode='" + countryCode + '\'' +
                ", partDesc='" + partDesc + '\'' +
                ", partCriticalityCode='" + partCriticalityCode + '\'' +
                ", lotCode='" + lotCode + '\'' +
                ", priority='" + priority + '\'' +
                ", prioritySequence=" + prioritySequence +
                ", projectPriorityRating='" + projectPriorityRating + '\'' +
                '}';
    }
}
