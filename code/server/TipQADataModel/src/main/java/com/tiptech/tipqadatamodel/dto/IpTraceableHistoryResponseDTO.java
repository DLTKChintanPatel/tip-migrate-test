// LINT_TAG 56ADCB3A67D05A43888F17B47A623BEA554E37980A7F5FBF3C7870634553DB2E

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;


public class IpTraceableHistoryResponseDTO{
    //SN Trans Hist
     private long snTransHistPk;
     private String serialnum;
     private String partNumber;
     private String operation;
     @JsonSerialize(using=JsonDateSerializer.class)
     @JsonDeserialize(using=JsonDateDeserializer.class)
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
     @JsonSerialize(using=JsonDateDetailedSerializer.class)
     @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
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
     @JsonSerialize(using=JsonDateDetailedSerializer.class)
     @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
     private Date dateUidConfirmed;
     private String whoUidConfirmed;
     private String opControlInspection;
     private String opControlManufacturing;
     private String opControlOsp;
     private long opcodeRevision;
     private Long overrideAttachmentGrp;
     private String overrideBy;
     private Long overrideMtsn;
     
     //IP Record
     private long ipsn;
              
     //NCLINE D
     private String referenceDesignator;
     
     //IP TIME
     private Long duration;

    public IpTraceableHistoryResponseDTO() {
    }
    
    public IpTraceableHistoryResponseDTO(Object[] element) {
        int i = 0;
        this.concatenatedUid = (String) element[i++];
        this.dateCode = (String) element[i++];
        this.heatCode = (String) element[i++];
        this.lotCode = (String) element[i++];
        this.operator = (String) element[i++];
        this.partNumber = (String) element[i++];
        this.revision = element[i] == null ? 0 : ((Number) element[i]).longValue();
        i++;
        this.stepOrder = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.storedUid = (String) element[i++];
        this.workCenter = (String) element[i++];
        this.workOrder = (String) element[i++];
        this.ncnumber = (String) element[i++];
        this.operation = (String) element[i++];
        this.partRev = (String) element[i++];
        this.defectnum = (String) element[i++];
        this.stepOrderSub = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.whoModified = (String) element[i++];
        this.dateModified = (Date) element[i++];
        this.opdatetime = (Date) element[i++];
        this.component = (String) element[i++];
        this.compvend = (String) element[i++];
        this.defectQty = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.serialnum = (String) element[i++];
        this.isTextRevised = (String) element[i++];
        this.retestInsp = (String) element[i++];
        this.prevWorkOrder = (String) element[i++];
        this.operresp = (String) element[i++];
        this.isAttachmentRevised = (String) element[i++];
        this.snTransHistPk = element[i] == null ? 0 : ((Number) element[i]).longValue();
        i++;
        this.transHistMtsn = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.attachmentGrp = element[i] == null ? 0 : ((Number) element[i]).longValue();
        i++;
        this.ncsn = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.businessUnit = (String) element[i++];
        this.ipsn = element[i] == null ? 0 : ((Number) element[i]).longValue();
        i++;
        this.referenceDesignator = (String) element[i++];
        this.duration = element[i] == null ? null : ((Number) element[i]).longValue();
    }

    public void setSnTransHistPk(long snTransHistPk) {
        this.snTransHistPk = snTransHistPk;
    }

    public void setSerialnum(String serialnum) {
        this.serialnum = serialnum;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public void setOperation(String operation) {
        this.operation = operation;
    }

    public void setOpdatetime(Date opdatetime) {
        this.opdatetime = opdatetime;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public void setDefectnum(String defectnum) {
        this.defectnum = defectnum;
    }

    public void setComponent(String component) {
        this.component = component;
    }

    public void setDesignate(String designate) {
        this.designate = designate;
    }

    public void setCompvend(String compvend) {
        this.compvend = compvend;
    }

    public void setTransHistMtsn(Long transHistMtsn) {
        this.transHistMtsn = transHistMtsn;
    }

    public void setOperresp(String operresp) {
        this.operresp = operresp;
    }

    public void setQueTimeHrs(Long queTimeHrs) {
        this.queTimeHrs = queTimeHrs;
    }

    public void setRetestInsp(String retestInsp) {
        this.retestInsp = retestInsp;
    }

    public void setDefectQty(Long defectQty) {
        this.defectQty = defectQty;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    public void setSnsn(long snsn) {
        this.snsn = snsn;
    }

    public void setFailureSn(Long failureSn) {
        this.failureSn = failureSn;
    }

    public void setFailureGrouping(Long failureGrouping) {
        this.failureGrouping = failureGrouping;
    }

    public void setFailureParent(Long failureParent) {
        this.failureParent = failureParent;
    }

    public void setEssSetNumber(Long essSetNumber) {
        this.essSetNumber = essSetNumber;
    }

    public void setEssSetPosition(Long essSetPosition) {
        this.essSetPosition = essSetPosition;
    }

    public void setEssOccuranceNum(Long essOccuranceNum) {
        this.essOccuranceNum = essOccuranceNum;
    }

    public void setEssSessionSn(Long essSessionSn) {
        this.essSessionSn = essSessionSn;
    }

    public void setEssTestdate(Date essTestdate) {
        this.essTestdate = essTestdate;
    }

    public void setDpmCounted(String dpmCounted) {
        this.dpmCounted = dpmCounted;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public void setDefectPopupSn(long defectPopupSn) {
        this.defectPopupSn = defectPopupSn;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setPartRev(String partRev) {
        this.partRev = partRev;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public void setPrevWorkOrder(String prevWorkOrder) {
        this.prevWorkOrder = prevWorkOrder;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public void setLineQty(Long lineQty) {
        this.lineQty = lineQty;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public void setAccepted(String accepted) {
        this.accepted = accepted;
    }

    public void setDateCodeQuantity(Long dateCodeQuantity) {
        this.dateCodeQuantity = dateCodeQuantity;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public void setIsTextRevised(String isTextRevised) {
        this.isTextRevised = isTextRevised;
    }

    public void setIsAttachmentRevised(String isAttachmentRevised) {
        this.isAttachmentRevised = isAttachmentRevised;
    }

    public void setSnPopupType(String snPopupType) {
        this.snPopupType = snPopupType;
    }

    public void setCustomPopRevision(Long customPopRevision) {
        this.customPopRevision = customPopRevision;
    }

    public void setStoredUid(String storedUid) {
        this.storedUid = storedUid;
    }

    public void setRawUid(String rawUid) {
        this.rawUid = rawUid;
    }

    public void setConcatenatedUid(String concatenatedUid) {
        this.concatenatedUid = concatenatedUid;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public void setFromHost(String fromHost) {
        this.fromHost = fromHost;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
    }

    public void setNextOperationStepOrder(Long nextOperationStepOrder) {
        this.nextOperationStepOrder = nextOperationStepOrder;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public void setNextOperation(String nextOperation) {
        this.nextOperation = nextOperation;
    }

    public void setInspectPartRevision(String inspectPartRevision) {
        this.inspectPartRevision = inspectPartRevision;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public void setNextOperationStepOrderSub(Long nextOperationStepOrderSub) {
        this.nextOperationStepOrderSub = nextOperationStepOrderSub;
    }

    public void setReworkStep(String reworkStep) {
        this.reworkStep = reworkStep;
    }

    public void setUidConfirmed(String uidConfirmed) {
        this.uidConfirmed = uidConfirmed;
    }

    public void setDateUidConfirmed(Date dateUidConfirmed) {
        this.dateUidConfirmed = dateUidConfirmed;
    }

    public void setWhoUidConfirmed(String whoUidConfirmed) {
        this.whoUidConfirmed = whoUidConfirmed;
    }

    public void setOpControlInspection(String opControlInspection) {
        this.opControlInspection = opControlInspection;
    }

    public void setOpControlManufacturing(String opControlManufacturing) {
        this.opControlManufacturing = opControlManufacturing;
    }

    public void setOpControlOsp(String opControlOsp) {
        this.opControlOsp = opControlOsp;
    }

    public void setOpcodeRevision(long opcodeRevision) {
        this.opcodeRevision = opcodeRevision;
    }

    public void setOverrideAttachmentGrp(Long overrideAttachmentGrp) {
        this.overrideAttachmentGrp = overrideAttachmentGrp;
    }

    public void setOverrideBy(String overrideBy) {
        this.overrideBy = overrideBy;
    }

    public void setOverrideMtsn(Long overrideMtsn) {
        this.overrideMtsn = overrideMtsn;
    }

    public void setIpsn(long ipsn) {
        this.ipsn = ipsn;
    }

    public void setReferenceDesignator(String referenceDesignator) {
        this.referenceDesignator = referenceDesignator;
    }

    public void setDuration(Long duration) {
        this.duration = duration;
    }

    public long getSnTransHistPk() {
        return snTransHistPk;
    }

    public String getSerialnum() {
        return serialnum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public String getOperation() {
        return operation;
    }

    public Date getOpdatetime() {
        return opdatetime;
    }

    public String getOperator() {
        return operator;
    }

    public String getDefectnum() {
        return defectnum;
    }

    public String getComponent() {
        return component;
    }

    public String getDesignate() {
        return designate;
    }

    public String getCompvend() {
        return compvend;
    }

    public Long getTransHistMtsn() {
        return transHistMtsn;
    }

    public String getOperresp() {
        return operresp;
    }

    public Long getQueTimeHrs() {
        return queTimeHrs;
    }

    public String getRetestInsp() {
        return retestInsp;
    }

    public Long getDefectQty() {
        return defectQty;
    }

    public Long getNcsn() {
        return ncsn;
    }

    public long getSnsn() {
        return snsn;
    }

    public Long getFailureSn() {
        return failureSn;
    }

    public Long getFailureGrouping() {
        return failureGrouping;
    }

    public Long getFailureParent() {
        return failureParent;
    }

    public Long getEssSetNumber() {
        return essSetNumber;
    }

    public Long getEssSetPosition() {
        return essSetPosition;
    }

    public Long getEssOccuranceNum() {
        return essOccuranceNum;
    }

    public Long getEssSessionSn() {
        return essSessionSn;
    }

    public Date getEssTestdate() {
        return essTestdate;
    }

    public String getDpmCounted() {
        return dpmCounted;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public long getDefectPopupSn() {
        return defectPopupSn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public String getPartRev() {
        return partRev;
    }

    public String getRStatus() {
        return RStatus;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public String getPrevWorkOrder() {
        return prevWorkOrder;
    }

    public String getNcnumber() {
        return ncnumber;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public Long getLineQty() {
        return lineQty;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public String getDateCode() {
        return dateCode;
    }

    public String getAccepted() {
        return accepted;
    }

    public Long getDateCodeQuantity() {
        return dateCodeQuantity;
    }

    public String getLotCode() {
        return lotCode;
    }

    public long getRevision() {
        return revision;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public String getIsTextRevised() {
        return isTextRevised;
    }

    public String getIsAttachmentRevised() {
        return isAttachmentRevised;
    }

    public String getSnPopupType() {
        return snPopupType;
    }

    public Long getCustomPopRevision() {
        return customPopRevision;
    }

    public String getStoredUid() {
        return storedUid;
    }

    public String getRawUid() {
        return rawUid;
    }

    public String getConcatenatedUid() {
        return concatenatedUid;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public String getFromHost() {
        return fromHost;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public String getTraceCode() {
        return traceCode;
    }

    public Long getNextOperationStepOrder() {
        return nextOperationStepOrder;
    }

    public String getLocateCode() {
        return locateCode;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public String getNextOperation() {
        return nextOperation;
    }

    public String getInspectPartRevision() {
        return inspectPartRevision;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public Long getNextOperationStepOrderSub() {
        return nextOperationStepOrderSub;
    }

    public String getReworkStep() {
        return reworkStep;
    }

    public String getUidConfirmed() {
        return uidConfirmed;
    }

    public Date getDateUidConfirmed() {
        return dateUidConfirmed;
    }

    public String getWhoUidConfirmed() {
        return whoUidConfirmed;
    }

    public String getOpControlInspection() {
        return opControlInspection;
    }

    public String getOpControlManufacturing() {
        return opControlManufacturing;
    }

    public String getOpControlOsp() {
        return opControlOsp;
    }

    public long getOpcodeRevision() {
        return opcodeRevision;
    }

    public Long getOverrideAttachmentGrp() {
        return overrideAttachmentGrp;
    }

    public String getOverrideBy() {
        return overrideBy;
    }

    public Long getOverrideMtsn() {
        return overrideMtsn;
    }

    public long getIpsn() {
        return ipsn;
    }

    public String getReferenceDesignator() {
        return referenceDesignator;
    }

    public Long getDuration() {
        return duration;
    }
}
