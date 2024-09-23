// LINT_TAG 93F9CB28B0BE0F4292C9A1BCDC9C13BF007D7661BB2B7ADE0D1FAB5DA2304382

package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.DataSegmentTypeReportDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

public class MfgOperationCodeForReportDTO {
    private String operationCode;
    private String operationDesc;
    private String passFail;
    private String warnOfOpenNc;
    private String allowProWOpennc;
    private Long operationOrder;
    private String appliesToIp;
    private String appliesToRouting;
    private String appliesToNc;
    private String appliesToSpc;
    private String businessUnit;
    private String useAsDevhistRec;
    private String preventIfPriorIncomplete;
    private String whoModified;
    private Date dateModified;
    private String routeCode;
    private String reqToolUsage;
    private Long minToolsRequired;
    private String limitConfigAccess;
    private String launchExternalType;
    private String opControlFromHost;
    private String opControlInspection;
    private String opControlManufacturing;
    private String opControlOsp;
    private long revision;
    private String reworkStep;
    private String useForFaiProcessing;
    private String reqSfeWitness; // default "N"
    private long planNumber;
    private String allowProcessPreReleaseTcm;
    private String planApprovalStatus;
    private String dataCaptureWhoModified;
    private long dataCaptureAuditRevision;
    private Date dataCaptureDateModified;
    private String approvalWhoModified;
    private Date approvalDateModified;
    private List<MfgOperationSkillDefectForReportDTO> skillLevelRelationData;
    private List<MfgOperationSkillDefectForReportDTO> defectCodeRelationData;
    private String allowModsByUsr;
    private BigDecimal operationOffset;
    private String RStatus;
    private long defectPopupSn;
    private String snPopupType;
    private long attachmentGrpTemplate;
    private String hostMrpType;
    private String hostOrganization;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date hostLastImportDate;
    private Long customPopupRevision;

    //extension table parameters

    private long planRevision;
    private String commonOperation;
    private Long approvalMtsn;
    private Long attachGrpAppr;
    private String allowGroupOpCompletion;
    private String appliesToMfg;
    private String appliesToTc;
    private String cloneAssociatedSpecInst;
    private String approvalGroup;

    /// Non Db field for isWas Report identification
    private String isWas;
    private boolean deleted;

    private List<DataSegmentTypeReportDTO> dataSegmentTypeReportDTOList;

    public List<DataSegmentTypeReportDTO> getDataSegmentTypeReportDTOList() {
        return dataSegmentTypeReportDTOList;
    }

    public void setDataSegmentTypeReportDTOList(List<DataSegmentTypeReportDTO> dataSegmentTypeReportDTOList) {
        this.dataSegmentTypeReportDTOList = dataSegmentTypeReportDTOList;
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

    public String getPassFail() {
        return passFail;
    }

    public void setPassFail(String passFail) {
        this.passFail = passFail;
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

    public Long getOperationOrder() {
        return operationOrder;
    }

    public void setOperationOrder(Long operationOrder) {
        this.operationOrder = operationOrder;
    }

    public String getAppliesToIp() {
        return appliesToIp;
    }

    public void setAppliesToIp(String appliesToIp) {
        this.appliesToIp = appliesToIp;
    }

    public String getAppliesToRouting() {
        return appliesToRouting;
    }

    public void setAppliesToRouting(String appliesToRouting) {
        this.appliesToRouting = appliesToRouting;
    }

    public String getAppliesToNc() {
        return appliesToNc;
    }

    public void setAppliesToNc(String appliesToNc) {
        this.appliesToNc = appliesToNc;
    }

    public String getAppliesToSpc() {
        return appliesToSpc;
    }

    public void setAppliesToSpc(String appliesToSpc) {
        this.appliesToSpc = appliesToSpc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getUseAsDevhistRec() {
        return useAsDevhistRec;
    }

    public void setUseAsDevhistRec(String useAsDevhistRec) {
        this.useAsDevhistRec = useAsDevhistRec;
    }

    public String getPreventIfPriorIncomplete() {
        return preventIfPriorIncomplete;
    }

    public void setPreventIfPriorIncomplete(String preventIfPriorIncomplete) {
        this.preventIfPriorIncomplete = preventIfPriorIncomplete;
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

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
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

    public String getLimitConfigAccess() {
        return limitConfigAccess;
    }

    public void setLimitConfigAccess(String limitConfigAccess) {
        this.limitConfigAccess = limitConfigAccess;
    }

    public String getLaunchExternalType() {
        return launchExternalType;
    }

    public void setLaunchExternalType(String launchExternalType) {
        this.launchExternalType = launchExternalType;
    }

    public String getOpControlFromHost() {
        return opControlFromHost;
    }

    public void setOpControlFromHost(String opControlFromHost) {
        this.opControlFromHost = opControlFromHost;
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

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getReworkStep() {
        return reworkStep;
    }

    public void setReworkStep(String reworkStep) {
        this.reworkStep = reworkStep;
    }

    public String getUseForFaiProcessing() {
        return useForFaiProcessing;
    }

    public void setUseForFaiProcessing(String useForFaiProcessing) {
        this.useForFaiProcessing = useForFaiProcessing;
    }

    public String getReqSfeWitness() {
        return reqSfeWitness;
    }

    public void setReqSfeWitness(String reqSfeWitness) {
        this.reqSfeWitness = reqSfeWitness;
    }

    public long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(long planNumber) {
        this.planNumber = planNumber;
    }

    public String getAllowProcessPreReleaseTcm() {
        return allowProcessPreReleaseTcm;
    }

    public void setAllowProcessPreReleaseTcm(String allowProcessPreReleaseTcm) {
        this.allowProcessPreReleaseTcm = allowProcessPreReleaseTcm;
    }

    public String getPlanApprovalStatus() {
        return planApprovalStatus;
    }

    public void setPlanApprovalStatus(String planApprovalStatus) {
        this.planApprovalStatus = planApprovalStatus;
    }

    public String getDataCaptureWhoModified() {
        return dataCaptureWhoModified;
    }

    public void setDataCaptureWhoModified(String dataCaptureWhoModified) {
        this.dataCaptureWhoModified = dataCaptureWhoModified;
    }

    public long getDataCaptureAuditRevision() {
        return dataCaptureAuditRevision;
    }

    public void setDataCaptureAuditRevision(long dataCaptureAuditRevision) {
        this.dataCaptureAuditRevision = dataCaptureAuditRevision;
    }

    public Date getDataCaptureDateModified() {
        return dataCaptureDateModified;
    }

    public void setDataCaptureDateModified(Date dataCaptureDateModified) {
        this.dataCaptureDateModified = dataCaptureDateModified;
    }

    public String getApprovalWhoModified() {
        return approvalWhoModified;
    }

    public void setApprovalWhoModified(String approvalWhoModified) {
        this.approvalWhoModified = approvalWhoModified;
    }

    public Date getApprovalDateModified() {
        return approvalDateModified;
    }

    public void setApprovalDateModified(Date approvalDateModified) {
        this.approvalDateModified = approvalDateModified;
    }

    public List<MfgOperationSkillDefectForReportDTO> getSkillLevelRelationData() {
        return skillLevelRelationData;
    }

    public void setSkillLevelRelationData(List<MfgOperationSkillDefectForReportDTO> skillLevelRelationData) {
        this.skillLevelRelationData = skillLevelRelationData;
    }

    public List<MfgOperationSkillDefectForReportDTO> getDefectCodeRelationData() {
        return defectCodeRelationData;
    }

    public void setDefectCodeRelationData(List<MfgOperationSkillDefectForReportDTO> defectCodeRelationData) {
        this.defectCodeRelationData = defectCodeRelationData;
    }

    public String getAllowModsByUsr() {
        return allowModsByUsr;
    }

    public void setAllowModsByUsr(String allowModsByUsr) {
        this.allowModsByUsr = allowModsByUsr;
    }

    public BigDecimal getOperationOffset() {
        return operationOffset;
    }

    public void setOperationOffset(BigDecimal operationOffset) {
        this.operationOffset = operationOffset;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public long getDefectPopupSn() {
        return defectPopupSn;
    }

    public void setDefectPopupSn(long defectPopupSn) {
        this.defectPopupSn = defectPopupSn;
    }

    public String getSnPopupType() {
        return snPopupType;
    }

    public void setSnPopupType(String snPopupType) {
        this.snPopupType = snPopupType;
    }

    public long getAttachmentGrpTemplate() {
        return attachmentGrpTemplate;
    }

    public void setAttachmentGrpTemplate(long attachmentGrpTemplate) {
        this.attachmentGrpTemplate = attachmentGrpTemplate;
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

    public Long getCustomPopupRevision() {
        return customPopupRevision;
    }

    public void setCustomPopupRevision(Long customPopupRevision) {
        this.customPopupRevision = customPopupRevision;
    }

    public long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
    }

    public String getCommonOperation() {
        return commonOperation;
    }

    public void setCommonOperation(String commonOperation) {
        this.commonOperation = commonOperation;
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

    public String getAllowGroupOpCompletion() {
        return allowGroupOpCompletion;
    }

    public void setAllowGroupOpCompletion(String allowGroupOpCompletion) {
        this.allowGroupOpCompletion = allowGroupOpCompletion;
    }

    public String getAppliesToMfg() {
        return appliesToMfg;
    }

    public void setAppliesToMfg(String appliesToMfg) {
        this.appliesToMfg = appliesToMfg;
    }

    public String getAppliesToTc() {
        return appliesToTc;
    }

    public void setAppliesToTc(String appliesToTc) {
        this.appliesToTc = appliesToTc;
    }

    public String getCloneAssociatedSpecInst() {
        return cloneAssociatedSpecInst;
    }

    public void setCloneAssociatedSpecInst(String cloneAssociatedSpecInst) {
        this.cloneAssociatedSpecInst = cloneAssociatedSpecInst;
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public String getIsWas() {
        return isWas;
    }

    public void setIsWas(String isWas) {
        this.isWas = isWas;
    }

    public boolean isDeleted() {
        return deleted;
    }

    public void setDeleted(boolean deleted) {
        this.deleted = deleted;
    }

    /**
     * This function converts the Operation Method key to its appropriate values.
     * Used to get the values directly in Operation Method field.
     */
    public void convertOperationMethodKeyToValue() {
        switch(this.launchExternalType) {
            case "I":
                this.launchExternalType = "In-Process Inspection";
                break;
            case "S":
                this.launchExternalType = "Simple Test/Inspection";
                break;
            case "N":
                this.launchExternalType = "Normal Manufacturing";
                break;
            default:
                this.launchExternalType = this.launchExternalType;
                break;
        }
    }
}
