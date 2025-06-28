// LINT_TAG 67CDAD3BA47B0B2789D9CEEAAEBE175F9A9FA8F447216E33E650479F8301023B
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

import java.util.Date;

/**
 *
 * @author rs
 */
public class SnTransactionsDTO {
    
     private long snTransHistPk;
     private String serialnum;
     private String partNumber;
     private String operation;
     @JsonSerialize(using = UTCDateSerializer.class)
     @JsonDeserialize(using = UTCDateDeserializer.class)
     private Date opdatetime;
     private String operator;
     private String defectnum;
     private String component;
     private String designate;
     private String compvend;
     private Long transHistMtsn;
     private String operresp;
     private Long queTimeHrs;
     private String retestInsp;
     private Long defectQty;
     private Long ncsn;
     private long snsn;
     private Long failureSn;
     private Long failureGrouping;
     private Long failureParent;
     private Long essSetNumber;
     private Long essSetPosition;
     private Long essOccuranceNum;
     private Long essSessionSn;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date essTestdate;
     private String dpmCounted;
     private long attachmentGrp;
     private long defectPopupSn;
     private String businessUnit;
     private String partRev;
     private String RStatus;
     private String workOrder;
     private String prevWorkOrder;
     private String ncnumber;
     private String ncLetter;
     private Long lineQty;
     private String workCenter;
     private String dateCode;
     private String accepted;
     private Long dateCodeQuantity;
     private String lotCode;
     private long revision;
     private String whoModified;
     @JsonSerialize(using = UTCDateSerializer.class)
     @JsonDeserialize(using= UTCDateDeserializer.class)
     private Date dateModified;
     private String isTextRevised;
     private String isAttachmentRevised;
     private String snPopupType;
     private Long customPopRevision;
     private String storedUid;
     private String rawUid;
     private String concatenatedUid;
     private Long stepOrder;
     private String heatCode;
     private String siteCode;
     private String fromHost;
     private String hostMrpType;
     private String hostOrganization;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date hostLastImportDate;
     private String traceCode;
     private Long nextOperationStepOrder;
     private String locateCode;
     private String factoryCode;
     private String nextOperation;
     private String inspectPartRevision;
     private Long stepOrderSub;
     private Long nextOperationStepOrderSub;
     private String reworkStep;
     private String uidConfirmed;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date dateUidConfirmed;
     private String whoUidConfirmed;
     private String opControlInspection;
     private String opControlManufacturing;
     private String opControlOsp;
     private long opcodeRevision;
     private Long overrideAttachmentGrp;
     private String overrideBy;
     private Long overrideMtsn;
     private String project;
     private String templateRouteCodeUsed;
     private long templateRouteRevUsed;
     private String planner;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date jobDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date schCompleteDate;
     private String workOrderStatus;
     private String itemType;
     private String genNcNumber;
     private String priority;
     private String workShift;
    private String batchNumber;
    private String groupNumber;
    private Long mfgPercentageCmplt;
    private String nextWorkCenter;

    public String getWorkShift() {
        return workShift;
    }

    public void setWorkShift(String workShift) {
        this.workShift = workShift;
    }

    public long getSnTransHistPk() {
        return snTransHistPk;
    }

    public void setSnTransHistPk(long snTransHistPk) {
        this.snTransHistPk = snTransHistPk;
    }

    public String getSerialnum() {
        return serialnum;
    }

    public void setSerialnum(String serialnum) {
        this.serialnum = serialnum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
    }

    public Date getOpdatetime() {
        return opdatetime;
    }

    public void setOpdatetime(Date opdatetime) {
        this.opdatetime = opdatetime;
    }

    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public String getDefectnum() {
        return defectnum;
    }

    public void setDefectnum(String defectnum) {
        this.defectnum = defectnum;
    }

    public String getComponent() {
        return component;
    }

    public void setComponent(String component) {
        this.component = component;
    }

    public String getDesignate() {
        return designate;
    }

    public void setDesignate(String designate) {
        this.designate = designate;
    }

    public String getCompvend() {
        return compvend;
    }

    public void setCompvend(String compvend) {
        this.compvend = compvend;
    }

    public Long getTransHistMtsn() {
        return transHistMtsn;
    }

    public void setTransHistMtsn(Long transHistMtsn) {
        this.transHistMtsn = transHistMtsn;
    }

    public String getOperresp() {
        return operresp;
    }

    public void setOperresp(String operresp) {
        this.operresp = operresp;
    }

    public Long getQueTimeHrs() {
        return queTimeHrs;
    }

    public void setQueTimeHrs(Long queTimeHrs) {
        this.queTimeHrs = queTimeHrs;
    }

    public String getRetestInsp() {
        return retestInsp;
    }

    public void setRetestInsp(String retestInsp) {
        this.retestInsp = retestInsp;
    }

    public Long getDefectQty() {
        return defectQty;
    }

    public void setDefectQty(Long defectQty) {
        this.defectQty = defectQty;
    }

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    public long getSnsn() {
        return snsn;
    }

    public void setSnsn(long snsn) {
        this.snsn = snsn;
    }

    public Long getFailureSn() {
        return failureSn;
    }

    public void setFailureSn(Long failureSn) {
        this.failureSn = failureSn;
    }

    public Long getFailureGrouping() {
        return failureGrouping;
    }

    public void setFailureGrouping(Long failureGrouping) {
        this.failureGrouping = failureGrouping;
    }

    public Long getFailureParent() {
        return failureParent;
    }

    public void setFailureParent(Long failureParent) {
        this.failureParent = failureParent;
    }

    public Long getEssSetNumber() {
        return essSetNumber;
    }

    public void setEssSetNumber(Long essSetNumber) {
        this.essSetNumber = essSetNumber;
    }

    public Long getEssSetPosition() {
        return essSetPosition;
    }

    public void setEssSetPosition(Long essSetPosition) {
        this.essSetPosition = essSetPosition;
    }

    public Long getEssOccuranceNum() {
        return essOccuranceNum;
    }

    public void setEssOccuranceNum(Long essOccuranceNum) {
        this.essOccuranceNum = essOccuranceNum;
    }

    public Long getEssSessionSn() {
        return essSessionSn;
    }

    public void setEssSessionSn(Long essSessionSn) {
        this.essSessionSn = essSessionSn;
    }

    public Date getEssTestdate() {
        return essTestdate;
    }

    public void setEssTestdate(Date essTestdate) {
        this.essTestdate = essTestdate;
    }

    public String getDpmCounted() {
        return dpmCounted;
    }

    public void setDpmCounted(String dpmCounted) {
        this.dpmCounted = dpmCounted;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public long getDefectPopupSn() {
        return defectPopupSn;
    }

    public void setDefectPopupSn(long defectPopupSn) {
        this.defectPopupSn = defectPopupSn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPartRev() {
        return partRev;
    }

    public void setPartRev(String partRev) {
        this.partRev = partRev;
    }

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

    public String getPrevWorkOrder() {
        return prevWorkOrder;
    }

    public void setPrevWorkOrder(String prevWorkOrder) {
        this.prevWorkOrder = prevWorkOrder;
    }

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public Long getLineQty() {
        return lineQty;
    }

    public void setLineQty(Long lineQty) {
        this.lineQty = lineQty;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getAccepted() {
        return accepted;
    }

    public void setAccepted(String accepted) {
        this.accepted = accepted;
    }

    public Long getDateCodeQuantity() {
        return dateCodeQuantity;
    }

    public void setDateCodeQuantity(Long dateCodeQuantity) {
        this.dateCodeQuantity = dateCodeQuantity;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getIsTextRevised() {
        return isTextRevised;
    }

    public void setIsTextRevised(String isTextRevised) {
        this.isTextRevised = isTextRevised;
    }

    public String getIsAttachmentRevised() {
        return isAttachmentRevised;
    }

    public void setIsAttachmentRevised(String isAttachmentRevised) {
        this.isAttachmentRevised = isAttachmentRevised;
    }

    public String getSnPopupType() {
        return snPopupType;
    }

    public void setSnPopupType(String snPopupType) {
        this.snPopupType = snPopupType;
    }

    public Long getCustomPopRevision() {
        return customPopRevision;
    }

    public void setCustomPopRevision(Long customPopRevision) {
        this.customPopRevision = customPopRevision;
    }

    public String getStoredUid() {
        return storedUid;
    }

    public void setStoredUid(String storedUid) {
        this.storedUid = storedUid;
    }

    public String getRawUid() {
        return rawUid;
    }

    public void setRawUid(String rawUid) {
        this.rawUid = rawUid;
    }

    public String getConcatenatedUid() {
        return concatenatedUid;
    }

    public void setConcatenatedUid(String concatenatedUid) {
        this.concatenatedUid = concatenatedUid;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getFromHost() {
        return fromHost;
    }

    public void setFromHost(String fromHost) {
        this.fromHost = fromHost;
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

    public String getTraceCode() {
        return traceCode;
    }

    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
    }

    public Long getNextOperationStepOrder() {
        return nextOperationStepOrder;
    }

    public void setNextOperationStepOrder(Long nextOperationStepOrder) {
        this.nextOperationStepOrder = nextOperationStepOrder;
    }

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getNextOperation() {
        return nextOperation;
    }

    public void setNextOperation(String nextOperation) {
        this.nextOperation = nextOperation;
    }

    public String getInspectPartRevision() {
        return inspectPartRevision;
    }

    public void setInspectPartRevision(String inspectPartRevision) {
        this.inspectPartRevision = inspectPartRevision;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public Long getNextOperationStepOrderSub() {
        return nextOperationStepOrderSub;
    }

    public void setNextOperationStepOrderSub(Long nextOperationStepOrderSub) {
        this.nextOperationStepOrderSub = nextOperationStepOrderSub;
    }

    public String getReworkStep() {
        return reworkStep;
    }

    public void setReworkStep(String reworkStep) {
        this.reworkStep = reworkStep;
    }

    public String getUidConfirmed() {
        return uidConfirmed;
    }

    public void setUidConfirmed(String uidConfirmed) {
        this.uidConfirmed = uidConfirmed;
    }

    public Date getDateUidConfirmed() {
        return dateUidConfirmed;
    }

    public void setDateUidConfirmed(Date dateUidConfirmed) {
        this.dateUidConfirmed = dateUidConfirmed;
    }

    public String getWhoUidConfirmed() {
        return whoUidConfirmed;
    }

    public void setWhoUidConfirmed(String whoUidConfirmed) {
        this.whoUidConfirmed = whoUidConfirmed;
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

    public long getOpcodeRevision() {
        return opcodeRevision;
    }

    public void setOpcodeRevision(long opcodeRevision) {
        this.opcodeRevision = opcodeRevision;
    }

    public Long getOverrideAttachmentGrp() {
        return overrideAttachmentGrp;
    }

    public void setOverrideAttachmentGrp(Long overrideAttachmentGrp) {
        this.overrideAttachmentGrp = overrideAttachmentGrp;
    }

    public String getOverrideBy() {
        return overrideBy;
    }

    public void setOverrideBy(String overrideBy) {
        this.overrideBy = overrideBy;
    }

    public Long getOverrideMtsn() {
        return overrideMtsn;
    }

    public void setOverrideMtsn(Long overrideMtsn) {
        this.overrideMtsn = overrideMtsn;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getTemplateRouteCodeUsed() {
        return templateRouteCodeUsed;
    }

    public void setTemplateRouteCodeUsed(String templateRouteCodeUsed) {
        this.templateRouteCodeUsed = templateRouteCodeUsed;
    }

    public long getTemplateRouteRevUsed() {
        return templateRouteRevUsed;
    }

    public void setTemplateRouteRevUsed(long templateRouteRevUsed) {
        this.templateRouteRevUsed = templateRouteRevUsed;
    }

    public String getPlanner() {
        return planner;
    }

    public void setPlanner(String planner) {
        this.planner = planner;
    }

    public Date getJobDate() {
        return jobDate;
    }

    public void setJobDate(Date jobDate) {
        this.jobDate = jobDate;
    }

    public Date getSchCompleteDate() {
        return schCompleteDate;
    }

    public void setSchCompleteDate(Date schCompleteDate) {
        this.schCompleteDate = schCompleteDate;
    }

    public String getWorkOrderStatus() {
        return workOrderStatus;
    }

    public void setWorkOrderStatus(String workOrderStatus) {
        this.workOrderStatus = workOrderStatus;
    }

    public String getItemType() {
        return itemType;
    }

    public void setItemType(String itemType) {
        this.itemType = itemType;
    }

    public String getGenNcNumber() {
        return genNcNumber;
    }

    public void setGenNcNumber(String genNcNumber) {
        this.genNcNumber = genNcNumber;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    public String getGroupNumber() {
        return groupNumber;
    }

    public void setGroupNumber(String groupNumber) {
        this.groupNumber = groupNumber;
    }

    public Long getMfgPercentageCmplt() {
        return mfgPercentageCmplt;
    }

    public String getNextWorkCenter() {
        return nextWorkCenter;
    }

    public void setNextWorkCenter(String nextWorkCenter) {
        this.nextWorkCenter = nextWorkCenter;
    }

    public void setMfgPercentageCmplt(Long mfgPercentageCmplt) {
        this.mfgPercentageCmplt = mfgPercentageCmplt;
    }
}
