// LINT_TAG 7A60D31AE8A477FA0F3537CFB55A1650B9A48DF43ADF234404906444D26778AB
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
 * @author Paul
 */
public class SFEWorkOrderDTO extends WorkOrderOperationsResponseDTO{
    private String workOrder;
    private String partNumber;
    private String partRevision;
    private String workOrderStatus;
    private String priority;
    private String snPattern;
    @JsonSerialize( using = UTCDateSerializer.class )
    @JsonDeserialize( using = UTCDateDeserializer.class )
    private Date adddate;
    @JsonSerialize( using = JsonDateSerializer.class )
    @JsonDeserialize( using = JsonDateDeserializer.class )
    private Date jobdate;
    private String project;
    private String contract;
    private BigDecimal orderQty;
    @JsonSerialize( using = JsonDateSerializer.class )
    @JsonDeserialize( using = JsonDateDeserializer.class )
    private Date schCompleteDate;
    private String planner;
    private String subjobNum;
    private String customerId;
    private BigDecimal woOffset;
    private BigDecimal partStdCost;
    private BigDecimal actualCost;
    private BigDecimal totalIncurredCost;
    private String workOrderType;
    private String acctClassCode;
    @JsonSerialize( using = JsonDateSerializer.class )
    @JsonDeserialize( using = JsonDateDeserializer.class )
    private Date configEffDate;
    private String bomConfigId;
    private String productGroup;
    private String productSubgroup;
    private String fracasIdentifier;
    private String workSupervisor;
    private String templateRouterCodeUsed;
    private Long templateRouteRevUsed;
    private Long templateRouteNumberUsed;
    private String woRoutingTemplate;
    private Long woRoutingTemplateRev;
    private long routeRev;
    private String whoModifiedRouting;
    @JsonSerialize( using = UTCDateSerializer.class )
    @JsonDeserialize( using = UTCDateDeserializer.class )
    private Date dateModifiedRouting;
    private String routingFromHost;
    private String mrpRouteRev;
    private String repairNumber;
    private String hostOrganization;
    private String businessUnit;
    private String routeType;
    private String routeReleased;
    private String partIsOnHold;
    private String partDesc;
    private Long workOrderNoteMtsn;
    private Long templateRoutingSeqIdUsed;
    private Long woPriority;
    private String rStatus;
    private String traceBySerialNumber;
    private Long woSerialCount;
    private String warehouse;
    private String factoryCode;
    private String drawingNumber;
    private String unitOfMeasure;
    private String partCriticalityCode;
    private String moistureSensitivityLevel;
    private String modelNumber;
    private String commodityCode;
    private String partBuyer;
    private String partFamily;
    private String priorityRating;
    private Long planNumber;
    private Long planRevision;
    private long attachmentGrp;
    private long routeNumber;
    
    private String planApprovalStatus;
    private String manufacturingPlanRequired;
    
    private Long projectId;
    private Long taskId;
    private String planningGroup;
    private String task;
    private String alternate;
    private String lotCode;
    private String projectPriorityRating;
    private Long prioritySequence;
    private Long hostWorkOrderPriority;
    private long changeEventNum;
    private Long holdStepOrder;
    private Long holdStepOrderSub;
    private Long shopFloorHeaderMtsn;
    private long shopFloorHeaderAttachGrp;
    private String shopFloorHeaderEnable;
    private String projectDesc;
    private String lastOperation;
    private String nextOperation;
    private Long lastStepOrder;
    private Long nextStepOrder;
    private Long lastSubStepOrder;
    private Long nextSubStepOrder;
    private Long stepOrderPlanNumber;
    private Long stepOrderPlanRevision;
    private boolean dataCapture;
    private Long changeCommentsMtsn;
    private Long attachGrpChangeComments;

    private String nextWorkCenter;
    private String enableCustomDataCapture;  // Position 128 - from G_UI_CUSTOM_RECORDS to avoid N+1
    private Date dateAdded; // G_WORK_ORDER_CALL_BOARD
    private Long totalCount;

    private String dynamicKey;
    
    public String getPlanApprovalStatus() {
        return planApprovalStatus;
    }

    public void setPlanApprovalStatus(String planApprovalStatus) {
        this.planApprovalStatus = planApprovalStatus;
    }

    public SFEWorkOrderDTO () {
        super();
    }

    /**
     * Constructor for pagination query with work order columns.
     * Maps both operation step data (via super) and work order specific fields.
     * WO columns are at fixed positions 71-142 in the query result.
     *
     * @param element Query result array
     */
    public SFEWorkOrderDTO(Object[] element) {
        super(element);

        if (element.length > 71) {
            // WO columns start at fixed position 71 (positions 71-127) - only frontend-visible columns
            int pos = 71;

            // Map WO columns in the order they appear in the query
            if (pos < element.length) this.partNumber = (String) element[pos++];  // 71
            if (pos < element.length) this.partRevision = (String) element[pos++];
            if (pos < element.length) this.workOrderStatus = (String) element[pos++];
            if (pos < element.length) this.priority = (String) element[pos++];
            if (pos < element.length) this.snPattern = (String) element[pos++];
            if (pos < element.length) this.adddate = (Date) element[pos++];
            if (pos < element.length) this.jobdate = (Date) element[pos++];
            if (pos < element.length) this.project = (String) element[pos++];
            if (pos < element.length) this.contract = (String) element[pos++];
            if (pos < element.length) this.orderQty = element[pos] != null ? (BigDecimal) element[pos] : BigDecimal.ZERO; pos++;  // 80
            if (pos < element.length) this.schCompleteDate = (Date) element[pos++];
            if (pos < element.length) this.planner = (String) element[pos++];
            if (pos < element.length) this.subjobNum = (String) element[pos++];
            if (pos < element.length) this.customerId = (String) element[pos++];
            if (pos < element.length) this.woOffset = element[pos] != null ? (BigDecimal) element[pos] : BigDecimal.ZERO; pos++;
            if (pos < element.length) this.partStdCost = element[pos] != null ? (BigDecimal) element[pos] : BigDecimal.ZERO; pos++;
            if (pos < element.length) this.actualCost = element[pos] != null ? (BigDecimal) element[pos] : BigDecimal.ZERO; pos++;
            if (pos < element.length) this.totalIncurredCost = element[pos] != null ? (BigDecimal) element[pos] : BigDecimal.ZERO; pos++;
            if (pos < element.length) this.workOrderType = (String) element[pos++];
            if (pos < element.length) this.acctClassCode = (String) element[pos++];  // 90
            if (pos < element.length) this.configEffDate = (Date) element[pos++];
            if (pos < element.length) this.bomConfigId = (String) element[pos++];
            if (pos < element.length) this.productGroup = (String) element[pos++];
            if (pos < element.length) this.productSubgroup = (String) element[pos++];
            if (pos < element.length) this.fracasIdentifier = (String) element[pos++];
            if (pos < element.length) this.workSupervisor = (String) element[pos++];
            if (pos < element.length) this.templateRouterCodeUsed = (String) element[pos++];
            if (pos < element.length) this.templateRouteRevUsed = element[pos] != null ? ((BigDecimal) element[pos]).longValue() : null; pos++;
            if (pos < element.length) this.templateRouteNumberUsed = element[pos] != null ? ((BigDecimal) element[pos]).longValue() : null; pos++;
            if (pos < element.length) this.woRoutingTemplate = (String) element[pos++];  // 100
            if (pos < element.length) this.woRoutingTemplateRev = element[pos] != null ? ((BigDecimal) element[pos]).longValue() : null; pos++;
            if (pos < element.length) this.routeRev = element[pos] != null ? ((BigDecimal) element[pos]).longValue() : 0L; pos++;
            if (pos < element.length) this.whoModifiedRouting = (String) element[pos++];
            if (pos < element.length) this.dateModifiedRouting = (Date) element[pos++];
            if (pos < element.length) this.routingFromHost = (String) element[pos++];
            if (pos < element.length) this.mrpRouteRev = (String) element[pos++];
            if (pos < element.length) this.repairNumber = (String) element[pos++];
            if (pos < element.length) this.hostOrganization = (String) element[pos++];
            if (pos < element.length) this.businessUnit = (String) element[pos++];
            if (pos < element.length) this.routeType = (String) element[pos++];  // 110
            if (pos < element.length) this.routeReleased = (String) element[pos++];
            if (pos < element.length) this.partDesc = (String) element[pos++];
            if (pos < element.length) this.planNumber = element[pos] != null ? ((BigDecimal) element[pos]).longValue() : null; pos++;
            if (pos < element.length) this.planRevision = element[pos] != null ? ((BigDecimal) element[pos]).longValue() : null; pos++;
            if (pos < element.length) this.lotCode = (String) element[pos++];
            if (pos < element.length) this.projectPriorityRating = (String) element[pos++];
            if (pos < element.length) this.prioritySequence = element[pos] != null ? ((BigDecimal) element[pos]).longValue() : null; pos++;
            if (pos < element.length) this.hostWorkOrderPriority = element[pos] != null ? ((BigDecimal) element[pos]).longValue() : null; pos++;
            if (pos < element.length) this.projectDesc = (String) element[pos++];
            if (pos < element.length) this.nextOperation = (String) element[pos++];  // 120
            if (pos < element.length) this.lastOperation = (String) element[pos++];
            if (pos < element.length) this.lastStepOrder = element[pos] != null ? ((BigDecimal) element[pos]).longValue() : null; pos++;
            if (pos < element.length) this.lastSubStepOrder = element[pos] != null ? ((BigDecimal) element[pos]).longValue() : null; pos++;
            if (pos < element.length) this.nextStepOrder = element[pos] != null ? ((BigDecimal) element[pos]).longValue() : null; pos++;
            if (pos < element.length) this.nextSubStepOrder = element[pos] != null ? ((BigDecimal) element[pos]).longValue() : null; pos++;
            pos++;  // Skip OPEN_NC_COUNT (position 126) - no matching field in DTO
            if (pos < element.length) this.nextWorkCenter = (String) element[pos++];  // 127
            if (pos < element.length) this.enableCustomDataCapture = (String) element[pos++];  // 128
        }
    }

    public String getWorkOrder () {
        return workOrder;
    }

    public void setWorkOrder ( String workOrder ) {
        this.workOrder = workOrder;
    }

    public String getPartNumber () {
        return partNumber;
    }

    public void setPartNumber ( String partNumber ) {
        this.partNumber = partNumber;
    }

    public String getPartRevision () {
        return partRevision;
    }

    public void setPartRevision ( String partRevision ) {
        this.partRevision = partRevision;
    }

    public String getWorkOrderStatus () {
        return workOrderStatus;
    }

    public void setWorkOrderStatus ( String workOrderStatus ) {
        this.workOrderStatus = workOrderStatus;
    }

    public String getPriority () {
        return priority;
    }

    public void setPriority ( String priority ) {
        this.priority = priority;
    }

    public String getSnPattern () {
        return snPattern;
    }

    public void setSnPattern ( String snPattern ) {
        this.snPattern = snPattern;
    }

    public Date getAdddate () {
        return adddate;
    }

    public void setAdddate ( Date adddate ) {
        this.adddate = adddate;
    }

    public Date getJobdate () {
        return jobdate;
    }

    public void setJobdate ( Date jobdate ) {
        this.jobdate = jobdate;
    }

    public String getProject () {
        return project;
    }

    public void setProject ( String project ) {
        this.project = project;
    }

    public String getContract () {
        return contract;
    }

    public void setContract ( String contract ) {
        this.contract = contract;
    }

    public BigDecimal getOrderQty () {
        return orderQty;
    }

    public void setOrderQty ( BigDecimal orderQty ) {
        this.orderQty = orderQty;
    }

    public Date getSchCompleteDate () {
        return schCompleteDate;
    }

    public void setSchCompleteDate ( Date schCompleteDate ) {
        this.schCompleteDate = schCompleteDate;
    }

    public String getPlanner () {
        return planner;
    }

    public void setPlanner ( String planner ) {
        this.planner = planner;
    }

    public String getSubjobNum () {
        return subjobNum;
    }

    public void setSubjobNum ( String subjobNum ) {
        this.subjobNum = subjobNum;
    }

    public String getCustomerId () {
        return customerId;
    }

    public void setCustomerId ( String customerId ) {
        this.customerId = customerId;
    }

    public BigDecimal getWoOffset () {
        return woOffset;
    }

    public void setWoOffset ( BigDecimal woOffset ) {
        this.woOffset = woOffset;
    }

    public BigDecimal getPartStdCost () {
        return partStdCost;
    }

    public void setPartStdCost ( BigDecimal partStdCost ) {
        this.partStdCost = partStdCost;
    }

    public BigDecimal getActualCost () {
        return actualCost;
    }

    public void setActualCost ( BigDecimal actualCost ) {
        this.actualCost = actualCost;
    }

    public BigDecimal getTotalIncurredCost () {
        return totalIncurredCost;
    }

    public void setTotalIncurredCost ( BigDecimal totalIncurredCost ) {
        this.totalIncurredCost = totalIncurredCost;
    }

    public String getWorkOrderType () {
        return workOrderType;
    }

    public void setWorkOrderType ( String workOrderType ) {
        this.workOrderType = workOrderType;
    }

    public String getAcctClassCode () {
        return acctClassCode;
    }

    public void setAcctClassCode ( String acctClassCode ) {
        this.acctClassCode = acctClassCode;
    }

    public Date getConfigEffDate () {
        return configEffDate;
    }

    public void setConfigEffDate ( Date configEffDate ) {
        this.configEffDate = configEffDate;
    }

    public String getBomConfigId () {
        return bomConfigId;
    }

    public void setBomConfigId ( String bomConfigId ) {
        this.bomConfigId = bomConfigId;
    }

    public String getProductGroup () {
        return productGroup;
    }

    public void setProductGroup ( String productGroup ) {
        this.productGroup = productGroup;
    }

    public String getProductSubgroup () {
        return productSubgroup;
    }

    public void setProductSubgroup ( String productSubgroup ) {
        this.productSubgroup = productSubgroup;
    }

    public String getFracasIdentifier () {
        return fracasIdentifier;
    }

    public void setFracasIdentifier ( String fracasIdentifier ) {
        this.fracasIdentifier = fracasIdentifier;
    }

    public String getWorkSupervisor () {
        return workSupervisor;
    }

    public void setWorkSupervisor ( String workSupervisor ) {
        this.workSupervisor = workSupervisor;
    }

    public String getTemplateRouterCodeUsed () {
        return templateRouterCodeUsed;
    }

    public void setTemplateRouterCodeUsed ( String templateRouterCodeUsed ) {
        this.templateRouterCodeUsed = templateRouterCodeUsed;
    }

    public Long getTemplateRouteRevUsed () {
        return templateRouteRevUsed;
    }

    public void setTemplateRouteRevUsed ( Long templateRouteRevUsed ) {
        this.templateRouteRevUsed = templateRouteRevUsed;
    }

    public Long getTemplateRouteNumberUsed () {
        return templateRouteNumberUsed;
    }

    public void setTemplateRouteNumberUsed ( Long templateRouteNumberUsed ) {
        this.templateRouteNumberUsed = templateRouteNumberUsed;
    }

    public String getWoRoutingTemplate () {
        return woRoutingTemplate;
    }

    public void setWoRoutingTemplate ( String woRoutingTemplate ) {
        this.woRoutingTemplate = woRoutingTemplate;
    }

    public Long getWoRoutingTemplateRev () {
        return woRoutingTemplateRev;
    }

    public void setWoRoutingTemplateRev ( Long woRoutingTemplateRev ) {
        this.woRoutingTemplateRev = woRoutingTemplateRev;
    }

    public long getRouteRev () {
        return routeRev;
    }

    public void setRouteRev ( long routeRev ) {
        this.routeRev = routeRev;
    }

    public String getWhoModifiedRouting () {
        return whoModifiedRouting;
    }

    public void setWhoModifiedRouting ( String whoModifiedRouting ) {
        this.whoModifiedRouting = whoModifiedRouting;
    }

    public Date getDateModifiedRouting () {
        return dateModifiedRouting;
    }

    public void setDateModifiedRouting ( Date dateModifiedRouting ) {
        this.dateModifiedRouting = dateModifiedRouting;
    }

    public String getRoutingFromHost () {
        return routingFromHost;
    }

    public void setRoutingFromHost ( String routingFromHost ) {
        this.routingFromHost = routingFromHost;
    }

    public String getMrpRouteRev () {
        return mrpRouteRev;
    }

    public void setMrpRouteRev ( String mrpRouteRev ) {
        this.mrpRouteRev = mrpRouteRev;
    }

    public String getRepairNumber () {
        return repairNumber;
    }

    public void setRepairNumber ( String repairNumber ) {
        this.repairNumber = repairNumber;
    }

    public String getHostOrganization () {
        return hostOrganization;
    }

    public void setHostOrganization ( String hostOrganization ) {
        this.hostOrganization = hostOrganization;
    }

    public String getBusinessUnit () {
        return businessUnit;
    }

    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
    }

    public String getRouteType () {
        return routeType;
    }

    public void setRouteType ( String routeType ) {
        this.routeType = routeType;
    }

    public String getRouteReleased () {
        return routeReleased;
    }

    public void setRouteReleased ( String routeReleased ) {
        this.routeReleased = routeReleased;
    }

    public String getPartIsOnHold () {
        return partIsOnHold;
    }

    public void setPartIsOnHold ( String partIsOnHold ) {
        this.partIsOnHold = partIsOnHold;
    }

    public String getPartDesc () {
        return partDesc;
    }

    public void setPartDesc ( String partDesc ) {
        this.partDesc = partDesc;
    }

    public Long getWorkOrderNoteMtsn () {
        return workOrderNoteMtsn;
    }

    public void setWorkOrderNoteMtsn ( Long workOrderNoteMtsn ) {
        this.workOrderNoteMtsn = workOrderNoteMtsn;
    }

    public Long getTemplateRoutingSeqIdUsed () {
        return templateRoutingSeqIdUsed;
    }

    public void setTemplateRoutingSeqIdUsed ( Long templateRoutingSeqIdUsed ) {
        this.templateRoutingSeqIdUsed = templateRoutingSeqIdUsed;
    }

    public Long getWoPriority () {
        return woPriority;
    }

    public void setWoPriority ( Long woPriority ) {
        this.woPriority = woPriority;
    }

    public String getRStatus () {
        return this.rStatus;
    }

    public void setRStatus ( String rStatus ) {
        this.rStatus = rStatus;
    }

    public String getTraceBySerialNumber() {
        return traceBySerialNumber;
    }

    public void setTraceBySerialNumber(String traceBySerialNumber) {
        this.traceBySerialNumber = traceBySerialNumber;
    }

    public Long getWoSerialCount () {
        return woSerialCount;
    }

    public void setWoSerialCount ( Long woSerialCount ) {
        this.woSerialCount = woSerialCount;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getDrawingNumber() {
        return drawingNumber;
    }

    public void setDrawingNumber(String drawingNumber) {
        this.drawingNumber = drawingNumber;
    }

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public String getMoistureSensitivityLevel() {
        return moistureSensitivityLevel;
    }

    public void setMoistureSensitivityLevel(String moistureSensitivityLevel) {
        this.moistureSensitivityLevel = moistureSensitivityLevel;
    }

    public String getModelNumber() {
        return modelNumber;
    }

    public void setModelNumber(String modelNumber) {
        this.modelNumber = modelNumber;
    }

    public String getCommodityCode() {
        return commodityCode;
    }

    public void setCommodityCode(String commodityCode) {
        this.commodityCode = commodityCode;
    }

    public String getPartBuyer() {
        return partBuyer;
    }

    public void setPartBuyer(String partBuyer) {
        this.partBuyer = partBuyer;
    }

    public String getPartFamily() {
        return partFamily;
    }

    public void setPartFamily(String partFamily) {
        this.partFamily = partFamily;
    }

    public String getPriorityRating() {
        return priorityRating;
    }

    public void setPriorityRating(String priorityRating) {
        this.priorityRating = priorityRating;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getManufacturingPlanRequired() {
        return manufacturingPlanRequired;
    }

    public void setManufacturingPlanRequired(String manufacturingPlanRequired) {
        this.manufacturingPlanRequired = manufacturingPlanRequired;
    }

    public String getTask() {
        return task;
    }

    public Long getProjectId() {
        return projectId;
    }

    public Long getTaskId() {
        return taskId;
    }

    public void setTask(String task) {
        this.task = task;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public void setTaskId(Long taskId) {
        this.taskId = taskId;
    }

    public String getPlanningGroup() {
        return planningGroup;
    }

    public void setPlanningGroup(String planningGroup) {
        this.planningGroup = planningGroup;
    }
    
    public Long getPlanNumber() {
        return (planNumber != null ? planNumber : 0L);
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = (planNumber != null ? planNumber : 0L);
    }

    public Long getPlanRevision() {
        return (planRevision != null ? planRevision : 0L);
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = (planRevision != null ? planRevision : 0L);
    }

    public String getAlternate() {
        return alternate;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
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

    public long getChangeEventNum() {
        return changeEventNum;
    }

    public void setChangeEventNum(long changeEventNum) {
        this.changeEventNum = changeEventNum;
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

    public String getProjectDesc() {
        return projectDesc;
    }

    public void setProjectDesc(String projectDesc) {
        this.projectDesc = projectDesc;
    }

    public String getLastOperation() {
        return lastOperation;
    }

    public void setLastOperation(String lastOperation) {
        this.lastOperation = lastOperation;
    }

    public String getNextOperation() {
        return nextOperation;
    }

    public void setNextOperation(String nextOperation) {
        this.nextOperation = nextOperation;
    }

    public Long getLastStepOrder() {
        return lastStepOrder;
    }

    public void setLastStepOrder(Long lastStepOrder) {
        this.lastStepOrder = lastStepOrder;
    }

    public Long getNextStepOrder() {
        return nextStepOrder;
    }

    public void setNextStepOrder(Long nextStepOrder) {
        this.nextStepOrder = nextStepOrder;
    }

    public Long getLastSubStepOrder() {
        return lastSubStepOrder;
    }

    public void setLastSubStepOrder(Long lastSubStepOrder) {
        this.lastSubStepOrder = lastSubStepOrder;
    }

    public Long getNextSubStepOrder() {
        return nextSubStepOrder;
    }

    public void setNextSubStepOrder(Long nextSubStepOrder) {
        this.nextSubStepOrder = nextSubStepOrder;
    }

    public Long getStepOrderPlanNumber() {
        return stepOrderPlanNumber;
    }

    public void setStepOrderPlanNumber(Long stepOrderPlanNumber) {
        this.stepOrderPlanNumber = stepOrderPlanNumber;
    }

    public Long getStepOrderPlanRevision() {
        return stepOrderPlanRevision;
    }

    public void setStepOrderPlanRevision(Long stepOrderPlanRevision) {
        this.stepOrderPlanRevision = stepOrderPlanRevision;
    }

    public boolean isDataCapture() {
        return dataCapture;
    }

    public void setDataCapture(boolean dataCapture) {
        this.dataCapture = dataCapture;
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

    public String getNextWorkCenter() {
        return nextWorkCenter;
    }

    public void setNextWorkCenter(String nextWorkCenter) {
        this.nextWorkCenter = nextWorkCenter;
    }

    public String getEnableCustomDataCapture() {
        return enableCustomDataCapture;
    }

    public void setEnableCustomDataCapture(String enableCustomDataCapture) {
        this.enableCustomDataCapture = enableCustomDataCapture;
    }

    public Date getDateAdded() {
        return dateAdded;
    }

    public void setDateAdded(Date dateAdded) {
        this.dateAdded = dateAdded;
    }

    public Long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Long totalCount) {
        this.totalCount = totalCount;
    }

    public String getDynamicKey() {
        return dynamicKey;
    }

    public void setDynamicKey(String dynamicKey) {
        this.dynamicKey = dynamicKey;
    }
}
