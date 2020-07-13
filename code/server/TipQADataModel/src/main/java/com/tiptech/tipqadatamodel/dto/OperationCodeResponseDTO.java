// LINT_TAG 5EC9BA19E0E8DDD861B9F51242653A3542AF1E8565854DA73AC46624CCF1D7F8
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GOperation;
import java.math.BigDecimal;
import java.util.Date;

public class OperationCodeResponseDTO extends BaseDTO {

    private Long GOperationPk;
    private String operationCode;
    private String operationDesc;
    private String passFail;
    private String warnOfOpenNc;
    private String allowProWOpennc;
    private String allowModsByUsr;
    private BigDecimal operationOffset;
    private Long operationOrder;
    private String RStatus;
    private Long defectPopupSn;
    private String appliesToIp;
    private String appliesToRouting;
    private String appliesToNc;
    private String appliesToSpc;
    private String appliesToTc;
    private String appliesToMfgPlan;
    private String businessUnit;
    private String useAsDevhistRec;
    private String preventIfPriorIncomplete;
    private String whoModified;
    private Date dateModified;
    private String snPopupType;
    private Long attachmentGrpTemplate;
    private String routeCode;
    private String reqToolUsage;
    private Long minToolsRequired;
    private String limitConfigAccess;
    private String hostMrpType;
    private String hostOrganization;
    private Date hostLastImportDate;
    private String launchExternalType;
    private String opControlFromHost;
    private String opControlInspection;
    private String opControlManufacturing;
    private String opControlOsp;
    private Long revision;
    private Long customPopupRevision;
    private String useForFaiProcessing;

    public OperationCodeResponseDTO () {

    }

    public OperationCodeResponseDTO ( GOperation gOp ) {
        GOperationPk = gOp.getGOperationPk();
        operationCode = gOp.getOperationCode();
        operationDesc = gOp.getOperationDesc();
        passFail = gOp.getPassFail();
        warnOfOpenNc = gOp.getWarnOfOpenNc();
        allowProWOpennc = gOp.getAllowProWOpennc();
        allowModsByUsr = gOp.getAllowModsByUsr();
        operationOffset = gOp.getOperationOffset();
        operationOrder = gOp.getOperationOrder();
        RStatus = gOp.getRStatus();
        defectPopupSn = gOp.getDefectPopupSn();
        appliesToIp = gOp.getAppliesToIp();
        appliesToRouting = gOp.getAppliesToRouting();
        appliesToNc = gOp.getAppliesToNc();
        appliesToSpc = gOp.getAppliesToSpc();
        appliesToTc = gOp.getAppliesToTc();
        appliesToMfgPlan = gOp.getAppliesToMfgPlan();
        businessUnit = gOp.getBusinessUnit();
        useAsDevhistRec = gOp.getUseAsDevhistRec();
        preventIfPriorIncomplete = gOp.getPreventIfPriorIncomplete();
        whoModified = gOp.getWhoModified();
        dateModified = gOp.getDateModified();
        snPopupType = gOp.getSnPopupType();
        attachmentGrpTemplate = gOp.getAttachmentGrpTemplate();
        routeCode = gOp.getRouteCode();
        reqToolUsage = gOp.getReqToolUsage();
        minToolsRequired = gOp.getMinToolsRequired();
        limitConfigAccess = gOp.getLimitConfigAccess();
        hostMrpType = gOp.getHostMrpType();
        hostOrganization = gOp.getHostOrganization();
        hostLastImportDate = gOp.getHostLastImportDate();
        launchExternalType = gOp.getLaunchExternalType();
        opControlFromHost = gOp.getOpControlFromHost();
        opControlInspection = gOp.getOpControlInspection();
        opControlManufacturing = gOp.getOpControlManufacturing();
        opControlOsp = gOp.getOpControlOsp();
        revision = gOp.getRevision();
        customPopupRevision = gOp.getCustomPopupRevision();
        useForFaiProcessing = gOp.getUseForFaiProcessing();
    }

    public Long getGOperationPk () {
        return GOperationPk;
    }

    public void setGOperationPk ( Long GOperationPk ) {
        this.GOperationPk = GOperationPk;
    }

    public String getOperationCode () {
        return operationCode;
    }

    public void setOperationCode ( String operationCode ) {
        this.operationCode = operationCode;
    }

    public String getOperationDesc () {
        return operationDesc;
    }

    public void setOperationDesc ( String operationDesc ) {
        this.operationDesc = operationDesc;
    }

    public String getPassFail () {
        return passFail;
    }

    public void setPassFail ( String passFail ) {
        this.passFail = passFail;
    }

    public String getWarnOfOpenNc () {
        return warnOfOpenNc;
    }

    public void setWarnOfOpenNc ( String warnOfOpenNc ) {
        this.warnOfOpenNc = warnOfOpenNc;
    }

    public String getAllowProWOpennc () {
        return allowProWOpennc;
    }

    public void setAllowProWOpennc ( String allowProWOpennc ) {
        this.allowProWOpennc = allowProWOpennc;
    }

    public String getAllowModsByUsr () {
        return allowModsByUsr;
    }

    public void setAllowModsByUsr ( String allowModsByUsr ) {
        this.allowModsByUsr = allowModsByUsr;
    }

    public BigDecimal getOperationOffset () {
        return operationOffset;
    }

    public void setOperationOffset ( BigDecimal operationOffset ) {
        this.operationOffset = operationOffset;
    }

    public Long getOperationOrder () {
        return operationOrder;
    }

    public void setOperationOrder ( Long operationOrder ) {
        this.operationOrder = operationOrder;
    }

    public String getRStatus () {
        return RStatus;
    }

    public void setRStatus ( String RStatus ) {
        this.RStatus = RStatus;
    }

    public Long getDefectPopupSn () {
        return defectPopupSn;
    }

    public void setDefectPopupSn ( Long defectPopupSn ) {
        this.defectPopupSn = defectPopupSn;
    }

    public String getAppliesToIp () {
        return appliesToIp;
    }

    public void setAppliesToIp ( String appliesToIp ) {
        this.appliesToIp = appliesToIp;
    }

    public String getAppliesToRouting () {
        return appliesToRouting;
    }

    public void setAppliesToRouting ( String appliesToRouting ) {
        this.appliesToRouting = appliesToRouting;
    }

    public String getAppliesToNc () {
        return appliesToNc;
    }

    public void setAppliesToNc ( String appliesToNc ) {
        this.appliesToNc = appliesToNc;
    }

    public String getAppliesToSpc () {
        return appliesToSpc;
    }

    public void setAppliesToSpc ( String appliesToSpc ) {
        this.appliesToSpc = appliesToSpc;
    }

    public String getAppliesToTc() {
        return appliesToTc;
    }

    public void setAppliesToTc(String appliesToTc) {
        this.appliesToTc = appliesToTc;
    }

    public String getAppliesToMfgPlan() {
        return appliesToMfgPlan;
    }

    public void setAppliesToMfgPlan(String appliesToMfgPlan) {
        this.appliesToMfgPlan = appliesToMfgPlan;
    }

    public String getBusinessUnit () {
        return businessUnit;
    }

    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
    }

    public String getUseAsDevhistRec () {
        return useAsDevhistRec;
    }

    public void setUseAsDevhistRec ( String useAsDevhistRec ) {
        this.useAsDevhistRec = useAsDevhistRec;
    }

    public String getPreventIfPriorIncomplete () {
        return preventIfPriorIncomplete;
    }

    public void setPreventIfPriorIncomplete ( String preventIfPriorIncomplete ) {
        this.preventIfPriorIncomplete = preventIfPriorIncomplete;
    }

    public String getWhoModified () {
        return whoModified;
    }

    public void setWhoModified ( String whoModified ) {
        this.whoModified = whoModified;
    }

    public Date getDateModified () {
        return dateModified;
    }

    public void setDateModified ( Date dateModified ) {
        this.dateModified = dateModified;
    }

    public String getSnPopupType () {
        return snPopupType;
    }

    public void setSnPopupType ( String snPopupType ) {
        this.snPopupType = snPopupType;
    }

    public Long getAttachmentGrpTemplate () {
        return attachmentGrpTemplate;
    }

    public void setAttachmentGrpTemplate ( Long attachmentGrpTemplate ) {
        this.attachmentGrpTemplate = attachmentGrpTemplate;
    }

    public String getRouteCode () {
        return routeCode;
    }

    public void setRouteCode ( String routeCode ) {
        this.routeCode = routeCode;
    }

    public String getReqToolUsage () {
        return reqToolUsage;
    }

    public void setReqToolUsage ( String reqToolUsage ) {
        this.reqToolUsage = reqToolUsage;
    }

    public Long getMinToolsRequired () {
        return minToolsRequired;
    }

    public void setMinToolsRequired ( Long minToolsRequired ) {
        this.minToolsRequired = minToolsRequired;
    }

    public String getLimitConfigAccess () {
        return limitConfigAccess;
    }

    public void setLimitConfigAccess ( String limitConfigAccess ) {
        this.limitConfigAccess = limitConfigAccess;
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

    public String getLaunchExternalType () {
        return launchExternalType;
    }

    public void setLaunchExternalType ( String launchExternalType ) {
        this.launchExternalType = launchExternalType;
    }

    public String getOpControlFromHost () {
        return opControlFromHost;
    }

    public void setOpControlFromHost ( String opControlFromHost ) {
        this.opControlFromHost = opControlFromHost;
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

    public Long getRevision () {
        return revision;
    }

    public void setRevision ( Long revision ) {
        this.revision = revision;
    }

    public Long getCustomPopupRevision () {
        return customPopupRevision;
    }

    public void setCustomPopupRevision ( Long customPopupRevision ) {
        this.customPopupRevision = customPopupRevision;
    }

    public String getUseForFaiProcessing () {
        return useForFaiProcessing;
    }

    public void setUseForFaiProcessing ( String useForFaiProcessing ) {
        this.useForFaiProcessing = useForFaiProcessing;
    }

}
