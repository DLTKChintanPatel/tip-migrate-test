// LINT_TAG 30D1A7C88104EFF42377B2E39DB6B0C6526DFDD67FF6243EC5B313D45BF5D0AE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;
import java.util.Map;

/**
 *
 * @author Anand
 */
public class WorkOrderQueryRequestDTO extends BaseDTO{

    private String businessUnit;
    @JsonProperty("RStatus")
    private String RStatus;
    private String workOrder;
    private List<String> workOrderStatus;
    private String workOrderType;
    private String partNumber;
    private String partRevision;
    private String snPattern;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date adddateFrom;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date adddateTo;
    private String subjobNum;
    private String customerId;
    private BigDecimal orderQty;
    // date released
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateReleasedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateReleasedTo;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date schCompleteDateFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date schCompleteDateTo;
    private String contract;
    private Long woPriority;
    private BigDecimal woOffset;
    private String planner;
    private String project;
    private String bomConfigId;
    private String productGroup;
    private String productSubgroup;
    private String acctClassCode;
    private String repairNumber;
    private String workSupervisor;
    private String fracasIdentifier;
    private String warehouse;
    //Serial Number
    //Current SN Assigment only
    private BigDecimal partStdCost;
    private BigDecimal actualCost;
    private BigDecimal totalIncurredCost;
    private String templateRouteCodeUsed;
    private Long templateRouteRevUsed;
    private long templateRouteNumberUsed;
    // private String mrpRouteRev;
    private String routingRevision;  // TFS-2506375: Renamed from mrpRouteRev
    private String routeReleased;
    private String routingFromHost;
    private String workOrderTemplateUsed;  // TFS-2506375: Renamed from woRoutingTemplate
    private Long woRoutingTemplateRev;
    private String routeType;
    private String selectedWorkOrderSteps;
    private List<Long> selectedWorkOrderStepsSnList;
     // Work Order related variables for report
    private String serialNmber;
    private String workCenter;
    private List<String> workOrderList;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date jobDate;
    @Getter
    @Setter
    private long planNumber;
    @Getter
    @Setter
    private long planRevision;
    @Getter
    @Setter
    private String alternate;
    private boolean isFromDashboard;
    private String dashboradSelectedBU;
    private String dashboardSelectedGroup;
    private boolean printOneReportForEachSerial;
    private boolean ignoreWildCard;
    private String priority;
    private String taskName;
    private String planningGroup;
    private Long changeEventNum;
    private String lotCode;
    private String projectPriorityRating;
    private Long prioritySequence;
    private Long hostWorkOrderPriority;
    private int allStepCount;
    private String groupNumber;
    private String changeEventParent;

    private boolean includeBatchData;
    private boolean includeInstructions;
    private boolean includeTimeCharges;
    private String defaultBuildTo;
    private String subassembly;
    private String rawMaterial;
    private String commonStock;
    private String projAbbrev;
    private String currentSNAssignment;
    private boolean printRelatedAttachments;
    private boolean printRelatedAttachmentsAndLinkedDm;

    private Map<String, String> loadOptions;

    private Boolean exportingData;

    public WorkOrderQueryRequestDTO() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    @JsonProperty("RStatus")
    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public List<String> getWorkOrderStatus() {
        return workOrderStatus;
    }

    public void setWorkOrderStatus(List<String> workOrderStatus) {
        this.workOrderStatus = workOrderStatus;
    }

    public String getWorkOrderType() {
        return workOrderType;
    }

    public void setWorkOrderType(String workOrderType) {
        this.workOrderType = workOrderType;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getSnPattern() {
        return snPattern;
    }

    public void setSnPattern(String snPattern) {
        this.snPattern = snPattern;
    }

    public String getSubjobNum() {
        return subjobNum;
    }

    public void setSubjobNum(String subjobNum) {
        this.subjobNum = subjobNum;
    }

    public String getCustomerId() {
        return customerId;
    }

    public void setCustomerId(String customerId) {
        this.customerId = customerId;
    }

    public BigDecimal getOrderQty() {
        return orderQty;
    }

    public void setOrderQty(BigDecimal orderQty) {
        this.orderQty = orderQty;
    }

    public Date getAdddateFrom() {
        return adddateFrom;
    }

    public void setAdddateFrom(Date adddateFrom) {
        this.adddateFrom = adddateFrom;
    }

    public Date getAdddateTo() {
        return adddateTo;
    }

    public void setAdddateTo(Date adddateTo) {
        this.adddateTo = adddateTo;
    }

    public Date getDateReleasedFrom() {
        return dateReleasedFrom;
    }

    public void setDateReleasedFrom(Date dateReleasedFrom) {
        this.dateReleasedFrom = dateReleasedFrom;
    }

    public Date getDateReleasedTo() {
        return dateReleasedTo;
    }

    public void setDateReleasedTo(Date dateReleasedTo) {
        this.dateReleasedTo = dateReleasedTo;
    }

    public Date getSchCompleteDateFrom() {
        return schCompleteDateFrom;
    }

    public void setSchCompleteDateFrom(Date schCompleteDateFrom) {
        this.schCompleteDateFrom = schCompleteDateFrom;
    }

    public Date getSchCompleteDateTo() {
        return schCompleteDateTo;
    }

    public void setSchCompleteDateTo(Date schCompleteDateTo) {
        this.schCompleteDateTo = schCompleteDateTo;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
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

    public String getPlanner() {
        return planner;
    }

    public void setPlanner(String planner) {
        this.planner = planner;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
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

    public String getAcctClassCode() {
        return acctClassCode;
    }

    public void setAcctClassCode(String acctClassCode) {
        this.acctClassCode = acctClassCode;
    }

    public String getRepairNumber() {
        return repairNumber;
    }

    public void setRepairNumber(String repairNumber) {
        this.repairNumber = repairNumber;
    }

    public String getWorkSupervisor() {
        return workSupervisor;
    }

    public void setWorkSupervisor(String workSupervisor) {
        this.workSupervisor = workSupervisor;
    }

    public String getFracasIdentifier() {
        return fracasIdentifier;
    }

    public void setFracasIdentifier(String fracasIdentifier) {
        this.fracasIdentifier = fracasIdentifier;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public BigDecimal getPartStdCost() {
        return partStdCost;
    }

    public void setPartStdCost(BigDecimal partStdCost) {
        this.partStdCost = partStdCost;
    }

    public BigDecimal getActualCost() {
        return actualCost;
    }

    public void setActualCost(BigDecimal actualCost) {
        this.actualCost = actualCost;
    }

    public BigDecimal getTotalIncurredCost() {
        return totalIncurredCost;
    }

    public void setTotalIncurredCost(BigDecimal totalIncurredCost) {
        this.totalIncurredCost = totalIncurredCost;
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

    public long getTemplateRouteNumberUsed() {
        return templateRouteNumberUsed;
    }

    public void setTemplateRouteNumberUsed(long templateRouteNumberUsed) {
        this.templateRouteNumberUsed = templateRouteNumberUsed;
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

    public String getRouteReleased() {
        return routeReleased;
    }

    public void setRouteReleased(String routeReleased) {
        this.routeReleased = routeReleased;
    }

    public String getRoutingFromHost() {
        return routingFromHost;
    }

    public void setRoutingFromHost(String routingFromHost) {
        this.routingFromHost = routingFromHost;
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

    public String getRouteType() {
        return routeType;
    }

    public void setRouteType(String routeType) {
        this.routeType = routeType;
    }

    public String getSerialNmber() {
        return serialNmber;
    }

    public void setSerialNmber(String serialNmber) {
        this.serialNmber = serialNmber;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public Date getJobDate() {
        return jobDate;
    }

    public void setJobDate(Date jobDate) {
        this.jobDate = jobDate;
    }

    public void setIsFromDashboard(boolean isFromDashboard) {
        this.isFromDashboard = isFromDashboard;
    }

    public boolean isIsFromDashboard() {
        return isFromDashboard;
    }

    public String getDashboradSelectedBU() {
        return dashboradSelectedBU;
    }

    public void setDashboradSelectedBU(String dashboradSelectedBU) {
        this.dashboradSelectedBU = dashboradSelectedBU;
    }

    public String getSelectedWorkOrderSteps() {
        return selectedWorkOrderSteps;
    }

    public void setSelectedWorkOrderSteps(String selectedWorkOrderSteps) {
        this.selectedWorkOrderSteps = selectedWorkOrderSteps;
    }

    public List<Long> getSelectedWorkOrderStepsSnList() {
        return selectedWorkOrderStepsSnList;
    }

    public void setSelectedWorkOrderStepsSnList(List<Long> selectedWorkOrderStepsSnList) {
        this.selectedWorkOrderStepsSnList = selectedWorkOrderStepsSnList;
    }

    public boolean isPrintOneReportForEachSerial() {
        return printOneReportForEachSerial;
    }

    public void setPrintOneReportForEachSerial(boolean printOneReportForEachSerial) {
        this.printOneReportForEachSerial = printOneReportForEachSerial;
    }

    public boolean isIgnoreWildCard() {
        return ignoreWildCard;
    }

    public void setIgnoreWildCard(boolean ignoreWildCard) {
        this.ignoreWildCard = ignoreWildCard;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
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

    public long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(long planNumber) {
        this.planNumber = planNumber;
    }

    public long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
    }

    public String getAlternate() {
        return alternate;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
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

    public boolean isFromDashboard() {
        return isFromDashboard;
    }

    public void setFromDashboard(boolean fromDashboard) {
        isFromDashboard = fromDashboard;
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

    public int getAllStepCount() {
        return allStepCount;
    }

    public void setAllStepCount(int allStepCount) {
        this.allStepCount = allStepCount;
    }

    public String getGroupNumber() {
        return groupNumber;
    }

    public void setGroupNumber(String groupNumber) {
        this.groupNumber = groupNumber;
    }

    public String getChangeEventParent() {
        return changeEventParent;
    }

    public void setChangeEventParent(String changeEventParent) {
        this.changeEventParent = changeEventParent;
    }

    public boolean isIncludeBatchData() {
        return includeBatchData;
    }

    public void setIncludeBatchData(boolean includeBatchData) {
        this.includeBatchData = includeBatchData;
    }

    public boolean isIncludeInstructions() {
        return includeInstructions;
    }

    public void setIncludeInstructions(boolean includeInstructions) {
        this.includeInstructions = includeInstructions;
    }

    public boolean isIncludeTimeCharges() {
        return includeTimeCharges;
    }

    public void setIncludeTimeCharges(boolean includeTimeCharges) {
        this.includeTimeCharges = includeTimeCharges;
    }

    public String getDashboardSelectedGroup() {
        return dashboardSelectedGroup;
    }

    public String getDefaultBuildTo() {
        return defaultBuildTo;
    }

    public void setDefaultBuildTo(String defaultBuildTo) {
        this.defaultBuildTo = defaultBuildTo;
    }

    public String getSubassembly() {
        return subassembly;
    }

    public void setSubassembly(String subassembly) {
        this.subassembly = subassembly;
    }

    public String getRawMaterial() {
        return rawMaterial;
    }

    public void setRawMaterial(String rawMaterial) {
        this.rawMaterial = rawMaterial;
    }

    public String getCommonStock() {
        return commonStock;
    }

    public void setCommonStock(String commonStock) {
        this.commonStock = commonStock;
    }

    public String getProjAbbrev() {
        return projAbbrev;
    }

    public void setProjAbbrev(String projAbbrev) {
        this.projAbbrev = projAbbrev;
    }

    public void setDashboardSelectedGroup(String dashboardSelectedGroup) {
        this.dashboardSelectedGroup = dashboardSelectedGroup;
    }

    public String getCurrentSNAssignment() {
        return currentSNAssignment;
    }

    public void setCurrentSNAssignment(String currentSNAssignment) {
        this.currentSNAssignment = currentSNAssignment;
    }

    public List<String> getWorkOrderList() {
        return workOrderList;
    }

    public void setWorkOrderList(List<String> workOrderList) {
        this.workOrderList = workOrderList;
    }

    public boolean isPrintRelatedAttachments() {
        return printRelatedAttachments;
    }

    public void setPrintRelatedAttachments(boolean printRelatedAttachments) {
        this.printRelatedAttachments = printRelatedAttachments;
    }

    public boolean isPrintRelatedAttachmentsAndLinkedDm() {
        return printRelatedAttachmentsAndLinkedDm;
    }

    public void setPrintRelatedAttachmentsAndLinkedDm(boolean printRelatedAttachmentsAndLinkedDm) {
        this.printRelatedAttachmentsAndLinkedDm = printRelatedAttachmentsAndLinkedDm;
    }

    @Override
    public String toString() {
        return "WorkOrderQueryRequestDTO{" +
                "businessUnit='" + businessUnit + '\'' +
                ", RStatus='" + RStatus + '\'' +
                ", workOrder='" + workOrder + '\'' +
                ", workOrderStatus=" + workOrderStatus +
                ", workOrderType='" + workOrderType + '\'' +
                ", partNumber='" + partNumber + '\'' +
                ", partRevision='" + partRevision + '\'' +
                ", snPattern='" + snPattern + '\'' +
                ", adddateFrom=" + adddateFrom +
                ", adddateTo=" + adddateTo +
                ", subjobNum='" + subjobNum + '\'' +
                ", customerId='" + customerId + '\'' +
                ", orderQty=" + orderQty +
                ", dateReleasedFrom=" + dateReleasedFrom +
                ", dateReleasedTo=" + dateReleasedTo +
                ", schCompleteDateFrom=" + schCompleteDateFrom +
                ", schCompleteDateTo=" + schCompleteDateTo +
                ", contract='" + contract + '\'' +
                ", woPriority=" + woPriority +
                ", woOffset=" + woOffset +
                ", planner='" + planner + '\'' +
                ", project='" + project + '\'' +
                ", bomConfigId='" + bomConfigId + '\'' +
                ", productGroup='" + productGroup + '\'' +
                ", productSubgroup='" + productSubgroup + '\'' +
                ", acctClassCode='" + acctClassCode + '\'' +
                ", repairNumber='" + repairNumber + '\'' +
                ", workSupervisor='" + workSupervisor + '\'' +
                ", fracasIdentifier='" + fracasIdentifier + '\'' +
                ", warehouse='" + warehouse + '\'' +
                ", partStdCost=" + partStdCost +
                ", actualCost=" + actualCost +
                ", totalIncurredCost=" + totalIncurredCost +
                ", templateRouteCodeUsed='" + templateRouteCodeUsed + '\'' +
                ", templateRouteRevUsed=" + templateRouteRevUsed +
                ", templateRouteNumberUsed=" + templateRouteNumberUsed +
                // ", mrpRouteRev='" + mrpRouteRev + '\'' +
                ", routingRevision='" + routingRevision + '\'' +  // TFS-2506375: Renamed from mrpRouteRev
                ", routeReleased='" + routeReleased + '\'' +
                ", routingFromHost='" + routingFromHost + '\'' +
                ", workOrderTemplateUsed='" + workOrderTemplateUsed + '\'' +  // TFS-2506375: Renamed from woRoutingTemplate
                ", woRoutingTemplateRev=" + woRoutingTemplateRev +
                ", routeType='" + routeType + '\'' +
                ", selectedWorkOrderSteps='" + selectedWorkOrderSteps + '\'' +
                ", selectedWorkOrderStepsSnList='" + selectedWorkOrderStepsSnList + '\'' +
                ", serialNmber='" + serialNmber + '\'' +
                ", workCenter='" + workCenter + '\'' +
                ", workOrderList=" + workOrderList +
                ", jobDate=" + jobDate +
                ", planNumber=" + planNumber +
                ", planRevision=" + planRevision +
                ", alternate='" + alternate + '\'' +
                ", isFromDashboard=" + isFromDashboard +
                ", dashboradSelectedBU='" + dashboradSelectedBU + '\'' +
                ", dashboardSelectedGroup='" + dashboardSelectedGroup + '\'' +
                ", printOneReportForEachSerial=" + printOneReportForEachSerial +
                ", ignoreWildCard=" + ignoreWildCard +
                ", priority='" + priority + '\'' +
                ", taskName='" + taskName + '\'' +
                ", planningGroup='" + planningGroup + '\'' +
                ", changeEventNum=" + changeEventNum +
                ", lotCode='" + lotCode + '\'' +
                ", projectPriorityRating='" + projectPriorityRating + '\'' +
                ", prioritySequence=" + prioritySequence +
                ", hostWorkOrderPriority=" + hostWorkOrderPriority +
                ", allStepCount=" + allStepCount +
                ", groupNumber='" + groupNumber + '\'' +
                ", changeEventParent='" + changeEventParent + '\'' +
                ", includeBatchData=" + includeBatchData +
                ", includeInstructions=" + includeInstructions +
                ", includeTimeCharges=" + includeTimeCharges +
                ", defaultBuildTo='" + defaultBuildTo + '\'' +
                ", subassembly='" + subassembly + '\'' +
                ", rawMaterial='" + rawMaterial + '\'' +
                ", commonStock='" + commonStock + '\'' +
                ", projAbbrev='" + projAbbrev + '\'' +
                ", currentSNAssignment='" + currentSNAssignment + '\'' +
                '}';
    }

    public Map<String, String> getLoadOptions() {
        return loadOptions;
    }

    public void setLoadOptions(Map<String, String> loadOptions) {
        this.loadOptions = loadOptions;
    }

    public Boolean getExportingData() {
        return exportingData;
    }

    public void setExportingData(Boolean exportingData) {
        this.exportingData = exportingData;
    }
}
