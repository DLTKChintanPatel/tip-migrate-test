// LINT_TAG BBAA3EF4AFB87622CEF3394A56E11ED55E5AA179ED0E0EE4BF916E48A94A3B38
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

//import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
//import com.fasterxml.jackson.databind.annotation.JsonSerialize;
//import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
//import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.Map;

import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
public class WorkOrderOperationsResponseDTO {
    private long GWorkOrderPk;
    private String workOrder;
    private long stepSn;
    private long groupId;
    private long routeRev;
    private String operationCode;
    private long stepOrder;
    private String altOperation;
    private BigDecimal operationHours;
    private String businessUnit;
    private String workCenter;
    private String operationStatus;
    private String deptCode;
    private String reworkType;
    private String processCode;
    private String toolNum;
    private String priorityOverrideType;
    private String skillLevel;
    private String launchExternalType;
    private String stepOrderDesc;
    private String RStatus;
    private String whoModifiedStep;
//    @JsonSerialize(using=JsonDateSerializer.class)
//    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModifiedStep;
    private String hostMrpType;
    private String hostOrganization;
//    @JsonSerialize(using=JsonDateSerializer.class)
//    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date hostLastImportDate;
    private long hostItemid;
    private long stepOrderSub;
    private String fromHost;
    private String reworkStep;
    private long stepOrderMtsn;
    private long stepOrderAttachmentGrp;
    private String opControlInspection;
    private String opControlManufacturing;
    private String opControlOsp;
    private BigDecimal qtyAccepted;
    private BigDecimal qtyScrap;
    private BigDecimal qtyNcr;
    private BigDecimal qtyMfg;
    private long GWorkOrderOperStepsPk;
    private long opcodeRevision;
    private Long planNumber;
    private Long planRevision;
    private String operationDesc;
    private BigDecimal workOrderQty;
    private BigDecimal ipCompletedQty;
    private BigDecimal prevFailedCount;
    private BigDecimal openNcCount;
    private BigDecimal closedNcCount;
    private BigDecimal openFailchainNcCount;
    private Long ncFlagCount;
    private Long ncClosedFlagCount;
    private String reqSfeWitness;
    private long GOperationPk;
    private Map<String, OperationCustomElement> customDataSegments;
    private long minStepSn;
    private String preventIfPriorIncomplete;
    private String reqToolUsage;
    private Long minToolsRequired;
    private String planApprovalStatus;
    private String allowProcessPreReleaseTcm;
    private String allowGroupOpCompletion;
    private BigDecimal availableQuantity;
    private boolean associatedToGroup;
    private Long alternateGrp;
    private String commonOperation;
    private String cloneAssociatedSpecInst;
    private long changeEventNum;
    private Long GOperationHistPk;
    private String operator;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date coolerExpirationDate;
    private Long remainingCoolerMinutes;
    private String inventoryItemNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date shelfLifeExpirationDate;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date shelfLifeWipExpirationDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date roomTemperatureExpirationDate;
    private Long imMaterialAllocationPk;
    private String isStepReversedFromComplete;

    private BigDecimal totalRunHours;
    private Long mfgPercentageCmplt;
    private BigDecimal stepQty;
    private Long totalAssignedQty;
    private String nextWorkCenter;


    //non DB field

    private String dataCapture;
    private Long totalCount;
    private String compositeKey;
    private String batchNumber;

    public WorkOrderOperationsResponseDTO () {

    }

    public WorkOrderOperationsResponseDTO ( Object[] element ) {
        this.workOrder = (String) element[0];
        this.stepSn = ( element[1] != null ) ? ( (BigDecimal) element[1] ).longValue() : 0;
        this.groupId = ( element[2] != null ) ? ( (BigDecimal) element[2] ).longValue() : 0;
        this.routeRev = ( element[3] != null ) ? ( (BigDecimal) element[3] ).longValue() : 0;
        this.operationCode = (String) element[4];
        this.stepOrder = ( element[5] != null ) ? ( (BigDecimal) element[5] ).longValue() : 0;
        this.altOperation = (String) element[6];
        this.operationHours = ( element[7] != null ) ? (BigDecimal) element[7] : BigDecimal.ZERO;
        this.businessUnit = (String) element[8];
        this.workCenter = (String) element[9];
        this.operationStatus = (String) element[10];
        this.deptCode = (String) element[11];
        this.reworkType = (String) element[12];
        this.processCode = (String) element[13];
        this.toolNum = (String) element[14];
        this.priorityOverrideType = (String) element[15];
        this.skillLevel = (String) element[16];
        this.launchExternalType = (String) element[17];
        this.stepOrderDesc = (String) element[18];
        this.RStatus = (String) element[19];
        this.whoModifiedStep = (String) element[20];
        this.dateModifiedStep = ( element[21] != null ) ? (Date) element[21] : null;
        this.hostMrpType = (String) element[22];
        this.hostOrganization = (String) element[23];
        this.hostLastImportDate = ( element[24] != null ) ? (Date) element[24] : null;
        this.hostItemid = ( element[25] != null ) ? ( (BigDecimal) element[25] ).longValue() : 0;
        this.stepOrderSub = ( element[26] != null ) ? ( (BigDecimal) element[26] ).longValue() : 0;
        this.fromHost = (String) element[27];
        this.reworkStep = (String) element[28];
        this.stepOrderMtsn = ( element[29] != null ) ? ( (BigDecimal) element[29] ).longValue() : 0;
        this.stepOrderAttachmentGrp = ( element[30] != null ) ? ( (BigDecimal) element[30] ).longValue() : 0;
        this.opControlInspection = (String) element[31];
        this.opControlManufacturing = (String) element[32];
        this.opControlOsp = (String) element[33];
        this.qtyAccepted = ( element[34] != null ) ? (BigDecimal) element[34] : BigDecimal.ZERO;
        this.qtyScrap = ( element[35] != null ) ? (BigDecimal) element[35] : BigDecimal.ZERO;
        this.qtyNcr = ( element[36] != null ) ? (BigDecimal) element[36] : BigDecimal.ZERO;
        this.qtyMfg = ( element[37] != null ) ? (BigDecimal) element[37] : BigDecimal.ZERO;
        this.GWorkOrderOperStepsPk = ( element[38] != null ) ? ( (BigDecimal) element[38] ).longValue() : 0;
        this.opcodeRevision = ( element[39] != null ) ? ( (BigDecimal) element[39] ).longValue() : 0;
        this.planNumber = element[40] == null ? 0L : ((BigDecimal) element[40]).longValue();
        this.planRevision = element[41] == null ? 0L : ((BigDecimal) element[41]).longValue();
        this.planApprovalStatus = (String) element[42];
        this.operationDesc = (String) element[43];
        this.workOrderQty = (element[44] != null) ? new BigDecimal(((Number)element[44]).toString()) : BigDecimal.ZERO;
        this.ipCompletedQty = ( element[45] != null ) ? (BigDecimal) element[45] : BigDecimal.ZERO;
        this.prevFailedCount = ( element[46] != null ) ? new BigDecimal( ( (Number) element[46] ).toString() ) : BigDecimal.ZERO;
        this.openNcCount = ( element[47] != null ) ? new BigDecimal( ( (Number) element[47] ).toString() ) : BigDecimal.ZERO;
        this.closedNcCount = ( element[48] != null ) ? new BigDecimal( ( (Number) element[48] ).toString() ) : BigDecimal.ZERO;
        this.openFailchainNcCount = ( element[49] != null ) ? new BigDecimal( ( (Number) element[49] ).toString() ) : BigDecimal.ZERO;
        this.reqSfeWitness = ( element[50] == null ) ? "N" : (String) element[50];
        this.GOperationPk = ( element[51] != null ) ? ( (BigDecimal) element[51] ).longValue() : 0;
        this.preventIfPriorIncomplete = ((element[52] != null) ? ((String)element[52]) : "F");
        this.reqToolUsage = ((element[53] != null) ? ((String)element[53]) : "F");
        this.minToolsRequired = ( element[54] != null ) ? ( (BigDecimal) element[54] ).longValue() : 0;
        this.allowProcessPreReleaseTcm = (String) element[55];
        this.minStepSn = ( element[56] != null ) ? ( (BigDecimal) element[56] ).longValue() : 0;
        this.allowGroupOpCompletion = (String) element[57];
        this.alternateGrp = (element[58] != null) ? ( (BigDecimal) element[58]).longValue() : null;
        this.changeEventNum = ( element[59] != null ) ? ( (BigDecimal) element[59] ).longValue() : 0;
        this.GOperationHistPk = ( element[60] == null ) ? null : ((BigDecimal) element[60]).longValue();
        this.operator = (String) element[61];
        this.isStepReversedFromComplete = (String) element[62];
        this.totalRunHours = (BigDecimal) element[63];
        this.mfgPercentageCmplt = ( element[64] == null ) ? Long.valueOf(0L) : ((BigDecimal) element[64]).longValue();
        this.stepQty = (BigDecimal) element[65];
        this.nextWorkCenter = (String) element[67];
    }

    public WorkOrderOperationsResponseDTO(Object[] element, boolean isFromPaginationQuery) {
        this(element);
        if (isFromPaginationQuery) {
            if (69 < element.length && !isNull(element[69])) {
                this.compositeKey = (String) element[69];
            }
            // Extract BATCH_NUMBER from position 70
            if (70 < element.length && !isNull(element[70])) {
                this.batchNumber = (String) element[70];
            }
            this.totalCount = ((Number) element[element.length -1]).longValue();
        }
    }

    public long getGWorkOrderOperStepsPk () {
        return GWorkOrderOperStepsPk;
    }

    public void setGWorkOrderOperStepsPk ( long GWorkOrderOperStepsPk ) {
        this.GWorkOrderOperStepsPk = GWorkOrderOperStepsPk;
    }

    public String getWorkOrder () {
        return workOrder;
    }

    public void setWorkOrder ( String workOrder ) {
        this.workOrder = workOrder;
    }

    public long getStepSn () {
        return stepSn;
    }

    public void setStepSn ( long stepSn ) {
        this.stepSn = stepSn;
    }

    public long getGroupId () {
        return groupId;
    }

    public void setGroupId ( long groupId ) {
        this.groupId = groupId;
    }

    public long getRouteRev () {
        return routeRev;
    }

    public void setRouteRev ( long routeRev ) {
        this.routeRev = routeRev;
    }

    public String getOperationCode () {
        return operationCode;
    }

    public void setOperationCode ( String operationCode ) {
        this.operationCode = operationCode;
    }

    public long getStepOrder () {
        return stepOrder;
    }

    public void setStepOrder ( long stepOrder ) {
        this.stepOrder = stepOrder;
    }

    public String getAltOperation () {
        return altOperation;
    }

    public void setAltOperation ( String altOperation ) {
        this.altOperation = altOperation;
    }

    public BigDecimal getOperationHours () {
        return operationHours;
    }

    public void setOperationHours ( BigDecimal operationHours ) {
        this.operationHours = operationHours;
    }

    public String getBusinessUnit () {
        return businessUnit;
    }

    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
    }

    public String getWorkCenter () {
        return workCenter;
    }

    public void setWorkCenter ( String workCenter ) {
        this.workCenter = workCenter;
    }

    public String getOperationStatus () {
        return operationStatus;
    }

    public void setOperationStatus ( String operationStatus ) {
        this.operationStatus = operationStatus;
    }

    public String getDeptCode () {
        return deptCode;
    }

    public void setDeptCode ( String deptCode ) {
        this.deptCode = deptCode;
    }

    public String getReworkType () {
        return reworkType;
    }

    public void setReworkType ( String reworkType ) {
        this.reworkType = reworkType;
    }

    public String getProcessCode () {
        return processCode;
    }

    public void setProcessCode ( String processCode ) {
        this.processCode = processCode;
    }

    public String getToolNum () {
        return toolNum;
    }

    public void setToolNum ( String toolNum ) {
        this.toolNum = toolNum;
    }

    public String getPriorityOverrideType () {
        return priorityOverrideType;
    }

    public void setPriorityOverrideType ( String priorityOverrideType ) {
        this.priorityOverrideType = priorityOverrideType;
    }

    public String getSkillLevel () {
        return skillLevel;
    }

    public void setSkillLevel ( String skillLevel ) {
        this.skillLevel = skillLevel;
    }

    public String getLaunchExternalType () {
        return launchExternalType;
    }

    public void setLaunchExternalType ( String launchExternalType ) {
        this.launchExternalType = launchExternalType;
    }

    public String getStepOrderDesc () {
        return stepOrderDesc;
    }

    public void setStepOrderDesc ( String stepOrderDesc ) {
        this.stepOrderDesc = stepOrderDesc;
    }

    public String getRStatus () {
        return RStatus;
    }

    public void setRStatus ( String RStatus ) {
        this.RStatus = RStatus;
    }

    public String getWhoModifiedStep () {
        return whoModifiedStep;
    }

    public void setWhoModifiedStep ( String whoModifiedStep ) {
        this.whoModifiedStep = whoModifiedStep;
    }

    public Date getDateModifiedStep () {
        return dateModifiedStep;
    }

    public void setDateModifiedStep ( Date dateModifiedStep ) {
        this.dateModifiedStep = dateModifiedStep;
    }

    public String getHostMrpType () {
        return hostMrpType;
    }

    public void setHostMrpType ( String hostMrpType ) {
        this.hostMrpType = hostMrpType;
    }

    public String getHostOrganization () {
        return hostOrganization;
    }

    public void setHostOrganization ( String hostOrganization ) {
        this.hostOrganization = hostOrganization;
    }

    public Date getHostLastImportDate () {
        return hostLastImportDate;
    }

    public void setHostLastImportDate ( Date hostLastImportDate ) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public long getHostItemid () {
        return hostItemid;
    }

    public void setHostItemid ( long hostItemid ) {
        this.hostItemid = hostItemid;
    }

    public long getStepOrderSub () {
        return stepOrderSub;
    }

    public void setStepOrderSub ( long stepOrderSub ) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getFromHost () {
        return fromHost;
    }

    public void setFromHost ( String fromHost ) {
        this.fromHost = fromHost;
    }

    public String getReworkStep () {
        return reworkStep;
    }

    public void setReworkStep ( String reworkStep ) {
        this.reworkStep = reworkStep;
    }

    public long getStepOrderMtsn () {
        return stepOrderMtsn;
    }

    public void setStepOrderMtsn ( long stepOrderMtsn ) {
        this.stepOrderMtsn = stepOrderMtsn;
    }

    public long getStepOrderAttachmentGrp () {
        return stepOrderAttachmentGrp;
    }

    public void setStepOrderAttachmentGrp ( long stepOrderAttachmentGrp ) {
        this.stepOrderAttachmentGrp = stepOrderAttachmentGrp;
    }

    public String getOpControlInspection () {
        return opControlInspection;
    }

    public void setOpControlInspection ( String opControlInspection ) {
        this.opControlInspection = opControlInspection;
    }

    public String getOpControlManufacturing () {
        return opControlManufacturing;
    }

    public void setOpControlManufacturing ( String opControlManufacturing ) {
        this.opControlManufacturing = opControlManufacturing;
    }

    public String getOpControlOsp () {
        return opControlOsp;
    }

    public void setOpControlOsp ( String opControlOsp ) {
        this.opControlOsp = opControlOsp;
    }

    public BigDecimal getQtyAccepted () {
        return qtyAccepted;
    }

    public void setQtyAccepted ( BigDecimal qtyAccepted ) {
        this.qtyAccepted = qtyAccepted;
    }

    public BigDecimal getQtyScrap () {
        return qtyScrap;
    }

    public void setQtyScrap ( BigDecimal qtyScrap ) {
        this.qtyScrap = qtyScrap;
    }

    public BigDecimal getQtyNcr () {
        return qtyNcr;
    }

    public void setQtyNcr ( BigDecimal qtyNcr ) {
        this.qtyNcr = qtyNcr;
    }

    public BigDecimal getQtyMfg () {
        return qtyMfg;
    }

    public void setQtyMfg ( BigDecimal qtyMfg ) {
        this.qtyMfg = qtyMfg;
    }

    public long getOpcodeRevision () {
        return opcodeRevision;
    }

    public void setOpcodeRevision ( long opcodeRevision ) {
        this.opcodeRevision = opcodeRevision;
    }

    public String getOperationDesc () {
        return operationDesc;
    }

    public void setOperationDesc ( String operationDesc ) {
        this.operationDesc = operationDesc;
    }

    public BigDecimal getWorkOrderQty () {
        return workOrderQty;
    }

    public void setWorkOrderQty ( BigDecimal workOrderQty ) {
        this.workOrderQty = workOrderQty;
    }

    public BigDecimal getIpCompletedQty () {
        return ipCompletedQty;
    }

    public void setIpCompletedQty ( BigDecimal ipCompletedQty ) {
        this.ipCompletedQty = ipCompletedQty;
    }

    public BigDecimal getPrevFailedCount () {
        return prevFailedCount;
    }

    public void setPrevFailedCount ( BigDecimal prevFailedCount ) {
        this.prevFailedCount = prevFailedCount;
    }

    public BigDecimal getOpenNcCount () {
        return openNcCount;
    }

    public void setOpenNcCount ( BigDecimal openNcCount ) {
        this.openNcCount = openNcCount;
    }

    public BigDecimal getClosedNcCount () {
        return closedNcCount;
    }

    public void setClosedNcCount ( BigDecimal closedNcCount ) {
        this.closedNcCount = closedNcCount;
    }

    public BigDecimal getOpenFailchainNcCount () {
        return openFailchainNcCount;
    }

    public void setOpenFailchainNcCount ( BigDecimal openFailchainNcCount ) {
        this.openFailchainNcCount = openFailchainNcCount;
    }

    public Long getNcFlagCount () {
        return ncFlagCount;
    }

    public void setNcFlagCount ( Long ncFlagCount ) {
        this.ncFlagCount = ncFlagCount;
    }

    public Long getNcClosedFlagCount () {
        return ncClosedFlagCount;
    }

    public void setNcClosedFlagCount ( Long ncClosedFlagCount ) {
        this.ncClosedFlagCount = ncClosedFlagCount;
    }

    public String getReqSfeWitness () {
        return reqSfeWitness;
    }

    public void setReqSfeWitness ( String reqSfeWitness ) {
        this.reqSfeWitness = reqSfeWitness;
    }

    public long getGOperationPk() {
        return GOperationPk;
    }

    public void setGOperationPk(long GOperationPk) {
        this.GOperationPk = GOperationPk;
    }

    public Map<String, OperationCustomElement> getCustomDataSegments() {
        return customDataSegments;
    }

    public void setCustomDataSegments(Map<String, OperationCustomElement> customDataSegments) {
        this.customDataSegments = customDataSegments;
    }

    public long getMinStepSn() {
        return minStepSn;
    }

    public void setMinStepSn(long minStepSn) {
        this.minStepSn = minStepSn;
    }

    public String getPreventIfPriorIncomplete() {
        return preventIfPriorIncomplete;
    }

    public void setPreventIfPriorIncomplete(String preventIfPriorIncomplete) {
        this.preventIfPriorIncomplete = preventIfPriorIncomplete;
    }

    public String getReqToolUsage() {
        return reqToolUsage;
    }

    public void setReqToolUsage(String reqToolUsage) {
        this.reqToolUsage = reqToolUsage;
    }

    public Long getMinToolsRequired() {
        return minToolsRequired;
    }

    public void setMinToolsRequired(Long minToolsRequired) {
        this.minToolsRequired = minToolsRequired;
    }

    public Long getPlanNumber() {
        return planNumber == null ? 0L : planNumber;
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = (planNumber == null ? 0L : planNumber);
    }

    public Long getPlanRevision() {
        return planRevision == null ? 0L : planRevision;
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = (planRevision == null ? 0L : planRevision);
    }

    public String getPlanApprovalStatus() {
        return planApprovalStatus;
    }

    public void setPlanApprovalStatus(String planApprovalStatus) {
        this.planApprovalStatus = planApprovalStatus;
    }

    public String getAllowProcessPreReleaseTcm() {
        return allowProcessPreReleaseTcm;
    }

    public void setAllowProcessPreReleaseTcm(String allowProcessPreReleaseTcm) {
        this.allowProcessPreReleaseTcm = allowProcessPreReleaseTcm;
    }

    public String getAllowGroupOpCompletion() {
        return allowGroupOpCompletion;
    }

    public void setAllowGroupOpCompletion(String allowGroupOpCompletion) {
        this.allowGroupOpCompletion = allowGroupOpCompletion;
    }

    public BigDecimal getAvailableQuantity() {
        return availableQuantity;
    }

    public void setAvailableQuantity(BigDecimal availableQuantity) {
        this.availableQuantity = availableQuantity;
    }


    public boolean isAssociatedToGroup() {
        return associatedToGroup;
    }

    public void setAssociatedToGroup(boolean associatedToGroup) {
        this.associatedToGroup = associatedToGroup;
    }

    public Long getAlternateGrp() {
        return alternateGrp;
    }

    public void setAlternateGrp(Long alternateGrp) {
        this.alternateGrp = alternateGrp;
    }

    public String getCommonOperation() {
        return commonOperation;
    }

    public void setCommonOperation(String commonOperation) {
        this.commonOperation = commonOperation;
    }

    public String getCloneAssociatedSpecInst() {
        return cloneAssociatedSpecInst;
    }

    public void setCloneAssociatedSpecInst(String cloneAssociatedSpecInst) {
        this.cloneAssociatedSpecInst = cloneAssociatedSpecInst;
    }

    public long getChangeEventNum() {
        return changeEventNum;
    }

    public void setChangeEventNum(long changeEventNum) {
        this.changeEventNum = changeEventNum;
    }

    public Long getGOperationHistPk() {
        return GOperationHistPk;
    }

    public void setGOperationHistPk(Long GOperationHistPk) {
        this.GOperationHistPk = GOperationHistPk;
    }

    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public Date getCoolerExpirationDate () {
        return coolerExpirationDate;
    }

    public void setCoolerExpirationDate ( Date coolerExpirationDate ) {
        this.coolerExpirationDate = coolerExpirationDate;
    }

    public Long getRemainingCoolerMinutes() {
        return remainingCoolerMinutes;
    }

    public void setRemainingCoolerMinutes(Long remainingCoolerMinutes) {
        this.remainingCoolerMinutes = remainingCoolerMinutes;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public Date getShelfLifeExpirationDate () {
        return shelfLifeExpirationDate;
    }

    public void setShelfLifeExpirationDate ( Date shelfLifeExpirationDate ) {
        this.shelfLifeExpirationDate = shelfLifeExpirationDate;
    }

    public Date getShelfLifeWipExpirationDate () {
        return shelfLifeWipExpirationDate;
    }

    public void setShelfLifeWipExpirationDate ( Date shelfLifeWipExpirationDate ) {
        this.shelfLifeWipExpirationDate = shelfLifeWipExpirationDate;
    }

    public Date getRoomTemperatureExpirationDate () {
        return roomTemperatureExpirationDate;
    }

    public void setRoomTemperatureExpirationDate ( Date roomTemperatureExpirationDate ) {
        this.roomTemperatureExpirationDate = roomTemperatureExpirationDate;
    }
    
    public Long getImMaterialAllocationPk() {
        return imMaterialAllocationPk;
    }

    public void setImMaterialAllocationPk(Long imMaterialAllocationPk) {
        this.imMaterialAllocationPk = imMaterialAllocationPk;
    }
    
    public Long getGWorkOrderPk() {
        return GWorkOrderPk;
    }

    public void setGWorkOrderPk(Long GWorkOrderPk) {
        this.GWorkOrderPk = GWorkOrderPk;
    }

    public String getIsStepReversedFromComplete() {
        return isStepReversedFromComplete;
    }

    public void setIsStepReversedFromComplete(String isStepReversedFromComplete) {
        this.isStepReversedFromComplete = isStepReversedFromComplete;
    }

    public BigDecimal getTotalRunHours() {
        return totalRunHours;
    }

    public void setTotalRunHours(BigDecimal totalRunHours) {
        this.totalRunHours = totalRunHours;
    }

    public Long getMfgPercentageCmplt() {
        return mfgPercentageCmplt;
    }

    public void setMfgPercentageCmplt(Long mfgPercentageCmplt) {
        this.mfgPercentageCmplt = mfgPercentageCmplt;
    }

    public BigDecimal getStepQty() {
        return stepQty;
    }

    public void setStepQty(BigDecimal stepQty) {
        this.stepQty = stepQty;
    }

    public String getDataCapture() {
        return dataCapture;
    }

    public void setDataCapture(String dataCapture) {
        this.dataCapture = dataCapture;
    }

    public String getNextWorkCenter() {
        return nextWorkCenter;
    }

    public void setNextWorkCenter(String nextWorkCenter) {
        this.nextWorkCenter = nextWorkCenter;
    }

    public Long getTotalAssignedQty() {
        return totalAssignedQty;
    }

    public void setTotalAssignedQty(Long totalAssignedQty) {
        this.totalAssignedQty = totalAssignedQty;
    }

    public Long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Long totalCount) {
        this.totalCount = totalCount;
    }

    public String getCompositeKey() {
        return compositeKey;
    }

    public void setCompositeKey(String compositeKey) {
        this.compositeKey = compositeKey;
    }

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }


    @Override
    public String toString() {
        return "WorkOrderOperationsResponseDTO{" +
                "GWorkOrderPk=" + GWorkOrderPk +
                ", workOrder='" + workOrder + '\'' +
                ", stepSn=" + stepSn +
                ", groupId=" + groupId +
                ", routeRev=" + routeRev +
                ", operationCode='" + operationCode + '\'' +
                ", stepOrder=" + stepOrder +
                ", altOperation='" + altOperation + '\'' +
                ", operationHours=" + operationHours +
                ", businessUnit='" + businessUnit + '\'' +
                ", workCenter='" + workCenter + '\'' +
                ", operationStatus='" + operationStatus + '\'' +
                ", deptCode='" + deptCode + '\'' +
                ", reworkType='" + reworkType + '\'' +
                ", processCode='" + processCode + '\'' +
                ", toolNum='" + toolNum + '\'' +
                ", priorityOverrideType='" + priorityOverrideType + '\'' +
                ", skillLevel='" + skillLevel + '\'' +
                ", launchExternalType='" + launchExternalType + '\'' +
                ", stepOrderDesc='" + stepOrderDesc + '\'' +
                ", RStatus='" + RStatus + '\'' +
                ", whoModifiedStep='" + whoModifiedStep + '\'' +
                ", dateModifiedStep=" + dateModifiedStep +
                ", hostMrpType='" + hostMrpType + '\'' +
                ", hostOrganization='" + hostOrganization + '\'' +
                ", hostLastImportDate=" + hostLastImportDate +
                ", hostItemid=" + hostItemid +
                ", stepOrderSub=" + stepOrderSub +
                ", fromHost='" + fromHost + '\'' +
                ", reworkStep='" + reworkStep + '\'' +
                ", stepOrderMtsn=" + stepOrderMtsn +
                ", stepOrderAttachmentGrp=" + stepOrderAttachmentGrp +
                ", opControlInspection='" + opControlInspection + '\'' +
                ", opControlManufacturing='" + opControlManufacturing + '\'' +
                ", opControlOsp='" + opControlOsp + '\'' +
                ", qtyAccepted=" + qtyAccepted +
                ", qtyScrap=" + qtyScrap +
                ", qtyNcr=" + qtyNcr +
                ", qtyMfg=" + qtyMfg +
                ", GWorkOrderOperStepsPk=" + GWorkOrderOperStepsPk +
                ", opcodeRevision=" + opcodeRevision +
                ", planNumber=" + planNumber +
                ", planRevision=" + planRevision +
                ", operationDesc='" + operationDesc + '\'' +
                ", workOrderQty=" + workOrderQty +
                ", ipCompletedQty=" + ipCompletedQty +
                ", prevFailedCount=" + prevFailedCount +
                ", openNcCount=" + openNcCount +
                ", closedNcCount=" + closedNcCount +
                ", openFailchainNcCount=" + openFailchainNcCount +
                ", ncFlagCount=" + ncFlagCount +
                ", ncClosedFlagCount=" + ncClosedFlagCount +
                ", reqSfeWitness='" + reqSfeWitness + '\'' +
                ", GOperationPk=" + GOperationPk +
                ", customDataSegments=" + customDataSegments +
                ", minStepSn=" + minStepSn +
                ", preventIfPriorIncomplete='" + preventIfPriorIncomplete + '\'' +
                ", reqToolUsage='" + reqToolUsage + '\'' +
                ", minToolsRequired=" + minToolsRequired +
                ", planApprovalStatus='" + planApprovalStatus + '\'' +
                ", allowProcessPreReleaseTcm='" + allowProcessPreReleaseTcm + '\'' +
                ", allowGroupOpCompletion='" + allowGroupOpCompletion + '\'' +
                ", availableQuantity=" + availableQuantity +
                ", associatedToGroup=" + associatedToGroup +
                ", alternateGrp=" + alternateGrp +
                ", commonOperation='" + commonOperation + '\'' +
                ", cloneAssociatedSpecInst='" + cloneAssociatedSpecInst + '\'' +
                ", changeEventNum=" + changeEventNum +
                ", GOperationHistPk=" + GOperationHistPk +
                ", operator='" + operator + '\'' +
                ", coolerExpirationDate=" + coolerExpirationDate +
                ", remainingCoolerMinutes=" + remainingCoolerMinutes +
                ", inventoryItemNumber='" + inventoryItemNumber + '\'' +
                ", shelfLifeExpirationDate=" + shelfLifeExpirationDate +
                ", shelfLifeWipExpirationDate=" + shelfLifeWipExpirationDate +
                ", roomTemperatureExpirationDate=" + roomTemperatureExpirationDate +
                ", imMaterialAllocationPk=" + imMaterialAllocationPk +
                ", isStepReversedFromComplete=" + isStepReversedFromComplete +
                '}';
    }
}
