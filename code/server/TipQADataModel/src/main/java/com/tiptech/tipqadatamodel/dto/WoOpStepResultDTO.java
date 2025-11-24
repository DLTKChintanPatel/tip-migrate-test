// LINT_TAG 49520381C9031E9207D52736138DF08FA8AC7FA9EFEF822A80E4B82F9094F70E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Anand
 */
public class WoOpStepResultDTO {

    //GWorkOrderOperationSteps
    private String workOrder;
    private long stepSn;
    private long groupId;
    private long auditTrailRevision;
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
    @JsonProperty("RStatus")
    private String RStatus;
    private String whoModifiedStep;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModifiedStep;
    private String hostMrpType;
    private String hostOrganization;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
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
    private long planNumber;
    private long planRevision;
    private String planApprovalStatus;
    private long changeEventNum;
    private Long alternateGrp;
    //GOperationHist
    private String operationDesc;
    private String preventIfPriorIncomplete;
    private String commonOperation;
    private String cloneAssociatedSpecInst;
    private String operator;
    private Long GOperationHistPk;
    private BigDecimal stepQty;
    private String reqSfeWitness;
    private String allowGroupOpCompletion;

    private BigDecimal totalRunHours;
    private Long mfgPercentageCmplt;

    public WoOpStepResultDTO () {
        super();
    }
    
    public WoOpStepResultDTO ( Object[] element , Boolean setSfeWitnessAndGrpOpCompletion) {
        
        this.workOrder = (String) element[0];
        this.stepSn = ( element[1] != null ) ? ( (BigDecimal) element[1] ).longValue() : 0;
        this.groupId = ( element[2] != null ) ? ( (BigDecimal) element[2] ).longValue() : 0;
        this.auditTrailRevision = ( element[3] != null ) ? ( (BigDecimal) element[3] ).longValue() : 0;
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
        this.changeEventNum = element[43] == null ? 0L : ((BigDecimal) element[43]).longValue();
        this.alternateGrp = element[44] == null ? null : ((BigDecimal) element[44]).longValue();
        this.operationDesc = (String) element[45];
        this.preventIfPriorIncomplete = ((element[46] != null) ? ((String)element[46]) : "F");
        this.GOperationHistPk = element[47] == null ? null : ((BigDecimal) element[47]).longValue();
        //not seeing this set anywhere
        this.operator = (String) element[48];
        this.totalRunHours = (BigDecimal) element[49];
        this.mfgPercentageCmplt = element[50] == null ? Long.valueOf(0L) : ((BigDecimal) element[50]).longValue();
	    this.stepQty = (BigDecimal) element[51];
        if (setSfeWitnessAndGrpOpCompletion) {
            this.reqSfeWitness = (String) element[52];
            this.allowGroupOpCompletion = ((element[53] != null) ? ((String)element[53]) : "F");
        }
    }

    public long getGWorkOrderOperStepsPk() {
        return GWorkOrderOperStepsPk;
    }

    public void setGWorkOrderOperStepsPk(long GWorkOrderOperStepsPk) {
        this.GWorkOrderOperStepsPk = GWorkOrderOperStepsPk;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public long getStepSn() {
        return stepSn;
    }

    public void setStepSn(long stepSn) {
        this.stepSn = stepSn;
    }

    public long getGroupId() {
        return groupId;
    }

    public void setGroupId(long groupId) {
        this.groupId = groupId;
    }

    public long getAuditTrailRevision() {
        return auditTrailRevision;
    }

    public void setAuditTrailRevision(long auditTrailRevision) {
        this.auditTrailRevision = auditTrailRevision;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getAltOperation() {
        return altOperation;
    }

    public void setAltOperation(String altOperation) {
        this.altOperation = altOperation;
    }

    public BigDecimal getOperationHours() {
        return operationHours;
    }

    public void setOperationHours(BigDecimal operationHours) {
        this.operationHours = operationHours;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public String getDeptCode() {
        return deptCode;
    }

    public void setDeptCode(String deptCode) {
        this.deptCode = deptCode;
    }

    public String getReworkType() {
        return reworkType;
    }

    public void setReworkType(String reworkType) {
        this.reworkType = reworkType;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getPriorityOverrideType() {
        return priorityOverrideType;
    }

    public void setPriorityOverrideType(String priorityOverrideType) {
        this.priorityOverrideType = priorityOverrideType;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getLaunchExternalType() {
        return launchExternalType;
    }

    public void setLaunchExternalType(String launchExternalType) {
        this.launchExternalType = launchExternalType;
    }

    public String getStepOrderDesc() {
        return stepOrderDesc;
    }

    public void setStepOrderDesc(String stepOrderDesc) {
        this.stepOrderDesc = stepOrderDesc;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getWhoModifiedStep() {
        return whoModifiedStep;
    }

    public void setWhoModifiedStep(String whoModifiedStep) {
        this.whoModifiedStep = whoModifiedStep;
    }

    public Date getDateModifiedStep() {
        return dateModifiedStep;
    }

    public void setDateModifiedStep(Date dateModifiedStep) {
        this.dateModifiedStep = dateModifiedStep;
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

    public long getHostItemid() {
        return hostItemid;
    }

    public void setHostItemid(long hostItemid) {
        this.hostItemid = hostItemid;
    }

    public long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getFromHost() {
        return fromHost;
    }

    public void setFromHost(String fromHost) {
        this.fromHost = fromHost;
    }

    public String getReworkStep() {
        return reworkStep;
    }

    public void setReworkStep(String reworkStep) {
        this.reworkStep = reworkStep;
    }

    public long getStepOrderMtsn() {
        return stepOrderMtsn;
    }

    public void setStepOrderMtsn(long stepOrderMtsn) {
        this.stepOrderMtsn = stepOrderMtsn;
    }

    public long getStepOrderAttachmentGrp() {
        return stepOrderAttachmentGrp;
    }

    public void setStepOrderAttachmentGrp(long stepOrderAttachmentGrp) {
        this.stepOrderAttachmentGrp = stepOrderAttachmentGrp;
    }

    public String getOpControlInspection() {
        return opControlInspection;
    }

    public void setOpControlInspection(String opControlInspection) {
        this.opControlInspection = opControlInspection;
    }

    public String getOpControlManufacturing() {
        return opControlManufacturing;
    }

    public void setOpControlManufacturing(String opControlManufacturing) {
        this.opControlManufacturing = opControlManufacturing;
    }

    public String getOpControlOsp() {
        return opControlOsp;
    }

    public void setOpControlOsp(String opControlOsp) {
        this.opControlOsp = opControlOsp;
    }

    public BigDecimal getQtyAccepted() {
        return qtyAccepted;
    }

    public void setQtyAccepted(BigDecimal qtyAccepted) {
        this.qtyAccepted = qtyAccepted;
    }

    public BigDecimal getQtyScrap() {
        return qtyScrap;
    }

    public void setQtyScrap(BigDecimal qtyScrap) {
        this.qtyScrap = qtyScrap;
    }

    public BigDecimal getQtyNcr() {
        return qtyNcr;
    }

    public void setQtyNcr(BigDecimal qtyNcr) {
        this.qtyNcr = qtyNcr;
    }

    public BigDecimal getQtyMfg() {
        return qtyMfg;
    }

    public void setQtyMfg(BigDecimal qtyMfg) {
        this.qtyMfg = qtyMfg;
    }

    public long getOpcodeRevision() {
        return opcodeRevision;
    }

    public void setOpcodeRevision(long opcodeRevision) {
        this.opcodeRevision = opcodeRevision;
    }

    public String getOperationDesc() {
        return operationDesc;
    }

    public void setOperationDesc(String operationDesc) {
        this.operationDesc = operationDesc;
    }

    public String getPreventIfPriorIncomplete() {
        return preventIfPriorIncomplete;
    }

    public void setPreventIfPriorIncomplete(String preventIfPriorIncomplete) {
        this.preventIfPriorIncomplete = preventIfPriorIncomplete;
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

    public String getPlanApprovalStatus() {
        return planApprovalStatus;
    }

    public void setPlanApprovalStatus(String planApprovalStatus) {
        this.planApprovalStatus = planApprovalStatus;
    }

    public long getChangeEventNum() {
        return changeEventNum;
    }

    public void setChangeEventNum(long changeEventNum) {
        this.changeEventNum = changeEventNum;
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

    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

	public Long getGOperationHistPk() {
        return GOperationHistPk;
    }

    public void setGOperationHistPk(Long GOperationHistPk) {
        this.GOperationHistPk = GOperationHistPk;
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

    public String getReqSfeWitness() { return reqSfeWitness; }

    public void setReqSfeWitness(String reqSfeWitness) { this.reqSfeWitness = reqSfeWitness; }

    public String getAllowGroupOpCompletion() { return allowGroupOpCompletion; }

    public void setAllowGroupOpCompletion(String allowGroupOpCompletion) { this.allowGroupOpCompletion = allowGroupOpCompletion; }


    @Override
    public String toString() {
        return "WoOpStepResultDTO{" + "workOrder=" + workOrder + ", stepSn=" + stepSn + ", groupId=" + groupId + ", auditTrailRevision=" + auditTrailRevision + ", operationCode=" + operationCode + ", stepOrder=" + stepOrder + ", altOperation=" + altOperation + ", operationHours=" + operationHours + ", businessUnit=" + businessUnit + ", workCenter=" + workCenter + ", operationStatus=" + operationStatus + ", deptCode=" + deptCode + ", reworkType=" + reworkType + ", processCode=" + processCode + ", toolNum=" + toolNum + ", priorityOverrideType=" + priorityOverrideType + ", skillLevel=" + skillLevel + ", launchExternalType=" + launchExternalType + ", stepOrderDesc=" + stepOrderDesc + ", RStatus=" + RStatus + ", whoModifiedStep=" + whoModifiedStep + ", dateModifiedStep=" + dateModifiedStep + ", hostMrpType=" + hostMrpType + ", hostOrganization=" + hostOrganization + ", hostLastImportDate=" + hostLastImportDate + ", hostItemid=" + hostItemid + ", stepOrderSub=" + stepOrderSub + ", fromHost=" + fromHost + ", reworkStep=" + reworkStep + ", stepOrderMtsn=" + stepOrderMtsn + ", stepOrderAttachmentGrp=" + stepOrderAttachmentGrp + ", opControlInspection=" + opControlInspection + ", opControlManufacturing=" + opControlManufacturing + ", opControlOsp=" + opControlOsp + ", qtyAccepted=" + qtyAccepted + ", qtyScrap=" + qtyScrap + ", qtyNcr=" + qtyNcr + ", qtyMfg=" + qtyMfg + ", GWorkOrderOperStepsPk=" + GWorkOrderOperStepsPk + ", opcodeRevision=" + opcodeRevision + ", preventIfPriorIncomplete=" + preventIfPriorIncomplete + ", operationDesc=" + operationDesc + ", planNumber=" + planNumber + ", planRevision=" + planRevision + ", planApprovalStatus=" + planApprovalStatus +  ", operator=" + operator +'}';
    }
    
    
}
