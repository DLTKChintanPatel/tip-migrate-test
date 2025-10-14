// LINT_TAG 7449174035E0AB24D23E9828EDF2A2C3FE53E8D87F59E8D0D180C1E4EE7F8D6B
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.SfeBatchToSerialNums;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

//Name should be OperationStepGroupDTO and current name is provided as per initial implementation.
//If we change the name then need to huge refactor that's why keeping the name.

public class OperationStepBatchDTO {

    //Operation step related fields
    private long stepSn;
    private long minStepSn;
    private String operationStatus;
    private long stepOrder;
    private long stepOrderSub;
    private String stepOrderDesc;
    private String operationCode;
    private String operationDesc;
    private BigDecimal qtyMfg;
    private long gOperationPk;
    private long opcodeRevision;
    private String businessUnit;
    private long auditTrailRevision;
    private String opControlManufacturing;
    private String launchExternalType;
    private String allowProcessPreReleaseTcm; //op
    private String preventIfPriorIncomplete;
    private String reqSfeWitness;
    private String warnOfOpenNc;
    private String allowProWOpennc;
    private Long minToolsRequired;
    private String reqToolUsage;
    private BigDecimal openNcCount;
    private BigDecimal closedNcCount;
    private BigDecimal openFailchainNcCount;
    private String manufacturingPlanRequired;
    private String operator;
    private long stepOrderAttachmentGrp;
    private String reworkStep;
    private long gworkOrderOperStepsPk;
    private Long GOperationHistPk;
    private String workCenter;
    private String deptCode;
    private String fromHost;
    private String opCodeBusinessUnit;

    //Group related fields
    private long sfeWorkOrderGroupsPk;
    private String groupNumber;
    private Long groupQuantity;
    private String groupStatus;
    private long revision;
    private String startLoginId;
    private String stopLoginId;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date startDateTime;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date stopDateTime;
    private long groupNoteMtsn;
    private long groupNoteAttachGrp;
    private String groupNoteText;
    private String serialNum;

    //work order related fields
    private String workOrder;
    private BigDecimal workOrderQty;
    private String partNumber;
    private String partDesc;
    private long planNumber;
    private long planRevision;
    private String partRevision;
    private String templateRouterCodeUsed;
    private Long templateRouteRevUsed;
    private Long templateRouteNumberUsed;
    private String hostOrganization;



    //Batches
    private long sfeBatchRecordsPk;
    private String batchNumber;
    private long batchRevision;
    private Long quantity;
    private String status;
    private List<SfeBatchToSerialNums> serialNumbersAssociatedToBatch;

    private Long availableQtyForStep;
    private String lastCreatedBatchNumber;
    private List<Long> consumedSerialPks;


    public long getStepSn() {
        return stepSn;
    }

    public void setStepSn(long stepSn) {
        this.stepSn = stepSn;
    }

    public long getMinStepSn() {
        return minStepSn;
    }

    public void setMinStepSn(long minStepSn) {
        this.minStepSn = minStepSn;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operatinoStatus) {
        this.operationStatus = operatinoStatus;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getStepOrderDesc() {
        return stepOrderDesc;
    }

    public void setStepOrderDesc(String stepOrderDesc) {
        this.stepOrderDesc = stepOrderDesc;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getOperationDesc() {
        return operationDesc;
    }

    public void setOperationDesc(String operationDesc) {
        this.operationDesc = operationDesc;
    }

    public BigDecimal getQtyMfg() {
        return qtyMfg;
    }

    public void setQtyMfg(BigDecimal qtyMfg) {
        this.qtyMfg = qtyMfg;
    }

    public long getgOperationPk() {
        return gOperationPk;
    }

    public void setgOperationPk(long gOperationPk) {
        this.gOperationPk = gOperationPk;
    }

    public long getOpcodeRevision() {
        return opcodeRevision;
    }

    public void setOpcodeRevision(long opcodeRevision) {
        this.opcodeRevision = opcodeRevision;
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

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public BigDecimal getWorkOrderQty() {
        return workOrderQty;
    }

    public void setWorkOrderQty(BigDecimal workOrderQty) {
        this.workOrderQty = workOrderQty;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getAuditTrailRevision() {
        return auditTrailRevision;
    }

    public void setAuditTrailRevision(long auditTrailRevision) {
        this.auditTrailRevision = auditTrailRevision;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getOpControlManufacturing() {
        return opControlManufacturing;
    }

    public void setOpControlManufacturing(String opControlManufacturing) {
        this.opControlManufacturing = opControlManufacturing;
    }


    public String getStartLoginId() {
        return startLoginId;
    }

    public void setStartLoginId(String startLoginId) {
        this.startLoginId = startLoginId;
    }

    public String getStopLoginId() {
        return stopLoginId;
    }

    public void setStopLoginId(String stopLoginId) {
        this.stopLoginId = stopLoginId;
    }

    public Date getStartDateTime() {
        return startDateTime;
    }

    public void setStartDateTime(Date startDateTime) {
        this.startDateTime = startDateTime;
    }

    public Date getStopDateTime() {
        return stopDateTime;
    }

    public void setStopDateTime(Date stopDateTime) {
        this.stopDateTime = stopDateTime;
    }


    public long getSfeWorkOrderGroupsPk() {
        return sfeWorkOrderGroupsPk;
    }

    public void setSfeWorkOrderGroupsPk(long sfeWorkOrderGroupsPk) {
        this.sfeWorkOrderGroupsPk = sfeWorkOrderGroupsPk;
    }

    public String getGroupNumber() {
        return groupNumber;
    }

    public void setGroupNumber(String groupNumber) {
        this.groupNumber = groupNumber;
    }

    public Long getGroupQuantity() {
        return groupQuantity;
    }

    public void setGroupQuantity(Long groupQuantity) {
        this.groupQuantity = groupQuantity;
    }

    public String getGroupStatus() {
        return groupStatus;
    }

    public void setGroupStatus(String groupStatus) {
        this.groupStatus = groupStatus;
    }

    public long getSfeBatchRecordsPk() {
        return sfeBatchRecordsPk;
    }

    public void setSfeBatchRecordsPk(long sfeBatchRecordsPk) {
        this.sfeBatchRecordsPk = sfeBatchRecordsPk;
    }

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    public long getBatchRevision() {
        return batchRevision;
    }

    public void setBatchRevision(long batchRevision) {
        this.batchRevision = batchRevision;
    }

    public Long getQuantity() {
        return quantity;
    }

    public void setQuantity(Long quantity) {
        this.quantity = quantity;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public List<SfeBatchToSerialNums> getSerialNumbersAssociatedToBatch() {
        return serialNumbersAssociatedToBatch;
    }

    public void setSerialNumbersAssociatedToBatch(List<SfeBatchToSerialNums> serialNumbersAssociatedToBatch) {
        this.serialNumbersAssociatedToBatch = serialNumbersAssociatedToBatch;
    }


    public Long getAvailableQtyForStep() {
        return availableQtyForStep;
    }

    public void setAvailableQtyForStep(Long availableQtyForStep) {
        this.availableQtyForStep = availableQtyForStep;
    }

    public String getLastCreatedBatchNumber() {
        return lastCreatedBatchNumber;
    }

    public void setLastCreatedBatchNumber(String lastCreatedBatchNumber) {
        this.lastCreatedBatchNumber = lastCreatedBatchNumber;
    }


    public String getLaunchExternalType() {
        return launchExternalType;
    }

    public void setLaunchExternalType(String launchExternalType) {
        this.launchExternalType = launchExternalType;
    }

    public String getAllowProcessPreReleaseTcm() {
        return allowProcessPreReleaseTcm;
    }

    public void setAllowProcessPreReleaseTcm(String allowProcessPreReleaseTcm) {
        this.allowProcessPreReleaseTcm = allowProcessPreReleaseTcm;
    }

    public String getPreventIfPriorIncomplete() {
        return preventIfPriorIncomplete;
    }

    public void setPreventIfPriorIncomplete(String preventIfPriorIncomplete) {
        this.preventIfPriorIncomplete = preventIfPriorIncomplete;
    }

    public String getReqSfeWitness() {
        return reqSfeWitness;
    }

    public void setReqSfeWitness(String reqSfeWitness) {
        this.reqSfeWitness = reqSfeWitness;
    }

    public String getWarnOfOpenNc() {
        return warnOfOpenNc;
    }

    public void setWarnOfOpenNc(String warnOfOpenNc) {
        this.warnOfOpenNc = warnOfOpenNc;
    }

    public String getAllowProWOpennc() {
        return allowProWOpennc;
    }

    public void setAllowProWOpennc(String allowProWOpennc) {
        this.allowProWOpennc = allowProWOpennc;
    }

    public Long getMinToolsRequired() {
        return minToolsRequired;
    }

    public void setMinToolsRequired(Long minToolsRequired) {
        this.minToolsRequired = minToolsRequired;
    }

    public String getReqToolUsage() {
        return reqToolUsage;
    }

    public void setReqToolUsage(String reqToolUsage) {
        this.reqToolUsage = reqToolUsage;
    }

    public long getGworkOrderOperStepsPk() {
        return gworkOrderOperStepsPk;
    }

    public void setGworkOrderOperStepsPk(long gworkOrderOperStepsPk) {
        this.gworkOrderOperStepsPk = gworkOrderOperStepsPk;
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

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public List<Long> getConsumedSerialPks() {
        return consumedSerialPks;
    }

    public void setConsumedSerialPks(List<Long> consumedSerialPks) {
        this.consumedSerialPks = consumedSerialPks;
    }

    public String getTemplateRouterCodeUsed() {
        return templateRouterCodeUsed;
    }

    public void setTemplateRouterCodeUsed(String templateRouterCodeUsed) {
        this.templateRouterCodeUsed = templateRouterCodeUsed;
    }

    public Long getTemplateRouteRevUsed() {
        return templateRouteRevUsed;
    }

    public void setTemplateRouteRevUsed(Long templateRouteRevUsed) {
        this.templateRouteRevUsed = templateRouteRevUsed;
    }

    public Long getTemplateRouteNumberUsed() {
        return templateRouteNumberUsed;
    }

    public void setTemplateRouteNumberUsed(Long templateRouteNumberUsed) {
        this.templateRouteNumberUsed = templateRouteNumberUsed;
    }


    public BigDecimal getOpenNcCount() {
        return openNcCount;
    }

    public void setOpenNcCount(BigDecimal openNcCount) {
        this.openNcCount = openNcCount;
    }

    public BigDecimal getClosedNcCount() {
        return closedNcCount;
    }

    public void setClosedNcCount(BigDecimal closedNcCount) {
        this.closedNcCount = closedNcCount;
    }

    public BigDecimal getOpenFailchainNcCount() {
        return openFailchainNcCount;
    }

    public void setOpenFailchainNcCount(BigDecimal openFailchainNcCount) {
        this.openFailchainNcCount = openFailchainNcCount;
    }

    public String getManufacturingPlanRequired() {
        return manufacturingPlanRequired;
    }

    public void setManufacturingPlanRequired(String manufacturingPlanRequired) {
        this.manufacturingPlanRequired = manufacturingPlanRequired;
    }

    public long getGroupNoteMtsn() {
        return groupNoteMtsn;
    }

    public void setGroupNoteMtsn(long groupNoteMtsn) {
        this.groupNoteMtsn = groupNoteMtsn;
    }

    public long getGroupNoteAttachGrp() {
        return groupNoteAttachGrp;
    }

    public void setGroupNoteAttachGrp(long groupNoteAttachGrp) {
        this.groupNoteAttachGrp = groupNoteAttachGrp;
    }

    public String getGroupNoteText() {
        return groupNoteText;
    }

    public void setGroupNoteText(String groupNoteText) {
        this.groupNoteText = groupNoteText;
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public long getStepOrderAttachmentGrp() {
        return stepOrderAttachmentGrp;
    }

    public void setStepOrderAttachmentGrp(long stepOrderAttachmentGrp) {
        this.stepOrderAttachmentGrp = stepOrderAttachmentGrp;
    }

    public String getReworkStep() {
        return reworkStep;
    }

    public void setReworkStep(String reworkStep) {
        this.reworkStep = reworkStep;
    }


    public Long getGOperationHistPk() {
        return GOperationHistPk;
    }

    public void setGOperationHistPk(Long GOperationHistPk) {
        this.GOperationHistPk = GOperationHistPk;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getDeptCode() {
        return deptCode;
    }

    public void setDeptCode(String deptCode) {
        this.deptCode = deptCode;
    }

    public String getFromHost() {
        return fromHost;
    }

    public void setFromHost(String fromHost) {
        this.fromHost = fromHost;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public String getOpCodeBusinessUnit() {
        return opCodeBusinessUnit;
    }

    public void setOpCodeBusinessUnit(String opCodeBusinessUnit) {
        this.opCodeBusinessUnit = opCodeBusinessUnit;
    }
}
